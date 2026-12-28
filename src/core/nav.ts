import { logWarn } from './logger';
import { RateLimitError, parseHtmlDoc, queuedRequest } from './queue';
import { remountForSoftNav, unmountNonPersistent } from './registry';
import { detectPage, detectSite, isPopupPage } from './router';
import type { PageType } from './types';
import { t } from '@/i18n';
import { toast } from '@/ui/kit';

export const NAV_MAX_CACHE_ENTRIES = 20;
export const NAV_LIST_TTL_MS = 5 * 60 * 1000;
export const NAV_DETAIL_TTL_MS = 15 * 60 * 1000;

const PROGRESS_ID = 'ehx-nav-progress';
const ELIGIBLE_PAGES = new Set<PageType>([
  'galleryList',
  'favorites',
  'galleryDetail',
  'torrents',
  'toplist',
  'ehPage',
  'uconfig',
  'mytags',
]);

export interface NavCacheEntry {
  url: string;
  title: string;
  bodyHtml: string;
  page: PageType;
  scrollY: number;
  cachedAt: number;
  scripts: string[];
  inlineScripts: string[];
}

export class NavLruCache {
  private readonly map = new Map<string, NavCacheEntry>();

  constructor(private readonly maxEntries = NAV_MAX_CACHE_ENTRIES) {}

  get(key: string, now = Date.now()): NavCacheEntry | null {
    const entry = this.map.get(key);
    if (!entry) return null;
    const ttl = entry.page === 'galleryDetail' ? NAV_DETAIL_TTL_MS : NAV_LIST_TTL_MS;
    if (now - entry.cachedAt > ttl) {
      this.map.delete(key);
      return null;
    }
    // Refresh recency
    this.map.delete(key);
    this.map.set(key, entry);
    return entry;
  }

  put(entry: NavCacheEntry): void {
    this.map.delete(entry.url);
    this.map.set(entry.url, entry);
    while (this.map.size > this.maxEntries) {
      const oldest = this.map.keys().next().value;
      if (oldest === undefined) break;
      this.map.delete(oldest);
    }
  }

  updateScroll(key: string, scrollY: number): void {
    const entry = this.map.get(key);
    if (entry) {
      entry.scrollY = scrollY;
    }
  }

  delete(key: string): boolean {
    return this.map.delete(key);
  }

  clear(): void {
    this.map.clear();
  }

  get size(): number {
    return this.map.size;
  }
}

const navCache = new NavLruCache(NAV_MAX_CACHE_ENTRIES);
const loadedExternalScripts = new Set<string>();
let navSeq = 0;
let pending: AbortController | null = null;
let swapSeq = 0;
function cancelPending() {
  pending?.abort();
  pending = null;
  ++navSeq;
  showProgress(false);
}
let displayedUrl: string | null = null;
const scrollPositions = new Map<string, number>();

export function getNavCacheSize(): number {
  return navCache.size;
}

export function clearNavCache(): void {
  navCache.clear();
}

export function invalidateNavCache(rawUrl: string): void {
  const norm = normalizeNavUrl(rawUrl);
  if (norm) navCache.delete(norm);
}

export function normalizeNavUrl(raw: string, base?: string): string | null {
  try {
    const resolvedBase =
      base ?? (typeof location !== 'undefined' ? location.href : undefined);
    const parsed = resolvedBase ? new URL(raw, resolvedBase) : new URL(raw);
    parsed.hash = '';
    return parsed.toString();
  } catch {
    return null;
  }
}

export function isSoftNavEligible(
  rawUrl: string,
  currentLoc?: Pick<Location, 'origin' | 'hostname' | 'pathname' | 'search'>,
): boolean {
  const loc =
    currentLoc ?? (typeof location !== 'undefined' ? location : undefined);
  if (!loc) return false;

  let parsed: URL;
  try {
    parsed = new URL(rawUrl, loc.origin + loc.pathname + loc.search);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return false;
  if (parsed.origin !== loc.origin) return false;

  const site = detectSite(parsed.hostname);
  if (site !== 'exhentai' && site !== 'ehentai') return false;

  if (isPopupPage({ pathname: parsed.pathname })) return false;
  if (/[?&](?:inline_set=|logout\b|act=Login\b)/i.test(parsed.search)) {
    return false;
  }

  const page = detectPage({
    hostname: parsed.hostname,
    pathname: parsed.pathname,
    search: parsed.search,
  });
  return ELIGIBLE_PAGES.has(page);
}

function showProgress(active: boolean): void {
  let bar = document.getElementById(PROGRESS_ID) as HTMLDivElement | null;
  if (active) {
    if (!bar) {
      bar = document.createElement('div');
      bar.id = PROGRESS_ID;
      bar.setAttribute('data-ehx-persist', '1');
      bar.style.cssText =
        'position:fixed;top:0;left:0;height:2px;width:0;z-index:2147483640;' +
        'background:var(--ehx-primary,#3b82f6);transition:width 220ms ease,opacity 180ms ease;pointer-events:none;';
      document.documentElement.appendChild(bar);
    }
    bar.style.opacity = '1';
    bar.style.width = '30%';
    requestAnimationFrame(() => {
      if (bar?.style.opacity === '1') bar.style.width = '78%';
    });
  } else if (bar) {
    bar.style.width = '100%';
    bar.style.opacity = '0';
    setTimeout(() => {
      if (bar && bar.style.opacity === '0') {
        bar.style.width = '0';
      }
    }, 220);
  }
}

function looksLikeErrorHtml(html: string): boolean {
  if (/kokomade|sadpanda/i.test(html) && html.length < 4000) return true;
  if (/bounce_login\.php/i.test(html) && !/id="nb"/i.test(html)) return true;
  return false;
}

function extractEntryFromDoc(
  url: string,
  doc: Document,
  page: PageType,
): NavCacheEntry {
  const scripts: string[] = [];
  const inlineScripts: string[] = [];

  for (const s of Array.from(doc.querySelectorAll('script'))) {
    const src = s.getAttribute('src');
    if (src) {
      try {
        const full = new URL(src, url);
        if (full.pathname.startsWith('/z/') && !full.username && !full.password &&
            (full.origin === new URL(url).origin || full.origin === 'https://ehgt.org')) {
          scripts.push(full.href);
        }
      } catch {
        // Skip invalid script URL
      }
      continue;
    }
    const text = s.textContent?.trim() ?? '';
    if (!text) continue;
    if (
      text.includes('messageID') ||
      text.includes('__ehxUserscriptLoaded') ||
      text.length > 25000
    ) {
      continue;
    }
    inlineScripts.push(text);
  }

  // Strip script tags from bodyHtml so we control script hydration order explicitly
  const bodyClone = doc.body.cloneNode(true) as HTMLElement;
  for (const node of Array.from(bodyClone.querySelectorAll('script, #ehx-root, [data-ehx-persist="1"]'))) {
    node.remove();
  }

  return {
    url,
    title: doc.title,
    bodyHtml: bodyClone.innerHTML,
    page,
    scrollY: 0,
    cachedAt: Date.now(),
    scripts,
    inlineScripts,
  };
}

function seedLoadedScripts(): void {
  for (const s of Array.from(document.querySelectorAll<HTMLScriptElement>('script[src]'))) {
    if (s.src) loadedExternalScripts.add(s.src);
  }
}

async function loadExternalScriptOnce(src: string): Promise<void> {
  if (loadedExternalScripts.has(src)) return;
  loadedExternalScripts.add(src);
  await new Promise<void>((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => {
      loadedExternalScripts.delete(src);
      resolve();
    };
    (document.head ?? document.documentElement).appendChild(script);
  });
}

async function hydrateScripts(entry: NavCacheEntry, swap: number): Promise<void> {
  for (const src of entry.scripts) {
    await loadExternalScriptOnce(src);
    if (swap !== swapSeq) return;
  }
  const hasRangebarScript = entry.inlineScripts.some((code) =>
    code.includes('rangebar'),
  );
  if (hasRangebarScript) {
    const rb = document.getElementById('rangebar');
    if (rb) rb.textContent = '';
  }
  for (const code of entry.inlineScripts) {
    try {
      const s = document.createElement('script');
      s.textContent = code;
      document.body.appendChild(s);
      s.remove();
    } catch (err) {
      logWarn('nav', `inline script hydration skipped: ${String(err)}`);
    }
  }
  if (entry.page === 'mytags') {
    const win = window as unknown as { jscolor?: { install?: () => void } };
    try {
      win.jscolor?.install?.();
    } catch {
      // Ignore jscolor re-init errors
    }
  }
}

function swapBodyPreservingPersistent(html: string): void {
  const body = document.body;
  if (!body) return;

  const toRemove: ChildNode[] = [];
  for (const child of Array.from(body.childNodes)) {
    if (
      child instanceof HTMLElement &&
      (child.id === 'ehx-root' || child.getAttribute('data-ehx-persist') === '1')
    ) {
      continue;
    }
    toRemove.push(child);
  }
  for (const node of toRemove) {
    body.removeChild(node);
  }

  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const anchor = document.getElementById('ehx-root');
  if (anchor && anchor.parentNode === body) {
    body.insertBefore(tpl.content, anchor);
  } else {
    body.appendChild(tpl.content);
  }
}

function seedCurrentPageCache(): void {
  if (typeof document === 'undefined' || !document.body) return;
  seedLoadedScripts();
}

export async function softNavigate(
  rawUrl: string,
  opts: {
    pushState?: boolean;
    forceRefresh?: boolean;
    restoreScroll?: boolean;
  } = {},
): Promise<boolean> {
  cancelPending();
  const normUrl = normalizeNavUrl(rawUrl);
  if (!normUrl || !isSoftNavEligible(normUrl)) {
    location.href = rawUrl;
    return false;
  }

  // During popstate location already points at the destination.
  const currentNorm = opts.restoreScroll ? displayedUrl : normalizeNavUrl(location.href);
  if (currentNorm) {
    navCache.updateScroll(currentNorm, window.scrollY);
    scrollPositions.delete(currentNorm);
    scrollPositions.set(currentNorm, window.scrollY);
    if (scrollPositions.size > NAV_MAX_CACHE_ENTRIES) {
      scrollPositions.delete(scrollPositions.keys().next().value!);
    }
  }

  const seq = navSeq;
  let entry = opts.forceRefresh ? null : navCache.get(normUrl);

  if (!entry) {
    const request = pending = new AbortController();
    showProgress(true);
    try {
      const res = await queuedRequest({
        method: 'GET',
        signal: request.signal,
        url: normUrl,
        priority: 15,
        kind: 'page',
        timeout: 20000,
      });
      if (seq !== navSeq) return false;
      if (res.status < 200 || res.status >= 300 || looksLikeErrorHtml(res.text) ||
          new URL(res.finalUrl || normUrl).origin !== location.origin) {
        showProgress(false);
        location.href = rawUrl;
        return false;
      }
      const doc = parseHtmlDoc(res.text);
      const parsedUrl = new URL(normUrl);
      const page = detectPage({
        hostname: parsedUrl.hostname,
        pathname: parsedUrl.pathname,
        search: parsedUrl.search,
      });
      entry = extractEntryFromDoc(normUrl, doc, page);
      navCache.put(entry);
    } catch (err) {
      if (seq !== navSeq) return false;
      showProgress(false);
      if (err instanceof RateLimitError) {
        toast({ title: t('antiban.toast'), variant: 'destructive' });
        return false;
      }
      location.href = rawUrl;
      return false;
    } finally {
      if (pending === request) pending = null;
    }
    showProgress(false);
  }

  if (seq !== navSeq) return false;

  unmountNonPersistent();

  if (opts.pushState !== false) {
    history.pushState({ ehxSpa: true, url: normUrl }, entry.title, rawUrl);
  }

  document.title = entry.title;
  displayedUrl = normUrl;
  // Hydration may cross multiple paints. Keep the new DOM covered until all
  // synchronous page enhancements finish, even on a cached history traversal.
  const root = document.documentElement;
  const marker = String(seq);
  const release = () => {
    if (root.dataset.ehxSwap === marker) delete root.dataset.ehxSwap;
  };
  if (root.matches('[data-ehx-ui~="shadcn"]')) root.dataset.ehxSwap = marker;
  const watchdog = setTimeout(release, 4000);
  try {
    swapBodyPreservingPersistent(entry.bodyHtml);
    // A newer request may still fail. Keep the current DOM mounted until
    // another successful response has actually replaced it.
    const swap = ++swapSeq;
    await hydrateScripts(entry, swap);
    if (swap !== swapSeq) return false;

    remountForSoftNav(entry.page);

    window.dispatchEvent(
      new CustomEvent('ehx:soft-nav', {
        detail: { url: normUrl, page: entry.page },
      }),
    );
    const hash = new URL(rawUrl, location.href).hash.slice(1);
    const target = hash && document.getElementById(hash === 'comments' ? 'cdiv' : hash);
    if (target && !opts.restoreScroll) target.scrollIntoView({block:'start', behavior:'instant'});
    else window.scrollTo({
      top: opts.restoreScroll ? (scrollPositions.get(normUrl) ?? entry.scrollY) : 0,
      behavior: 'instant',
    });
  } finally {
    clearTimeout(watchdog);
    release();
  }
  return true;
}

export function installSoftNav(): () => void {
  seedCurrentPageCache();
  displayedUrl = normalizeNavUrl(location.href);

  const onPaginationCapture = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const target = e.target as Element | null;
    const cell = target?.closest<HTMLTableCellElement>('table.ptt td, table.ptb td');
    if (!cell || cell.classList.contains('ptds') || cell.classList.contains('ptdd')) {
      return;
    }
    const anchor = cell.querySelector<HTMLAnchorElement>('a[href]');
    if (!anchor || anchor.hasAttribute('download') ||
        (anchor.target && anchor.target !== '_self') ||
        anchor.getAttribute('href')?.trim().startsWith('#')) return;
    if (!isSoftNavEligible(anchor.href)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    void softNavigate(anchor.href, { pushState: true });
  };

  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const target = e.target as Element | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[href]');
    if (!anchor) return;
    if (anchor.hasAttribute('download')) return;
    if (anchor.target && anchor.target !== '_self') return;
    const onclickAttr = anchor.getAttribute('onclick')?.trim() ?? '';
    if (onclickAttr && !/^return\s+false;?$/i.test(onclickAttr)) return;

    const rawHref = anchor.getAttribute('href') ?? '';
    if (!rawHref || rawHref.startsWith('#') || /^javascript:/i.test(rawHref)) {
      return;
    }

    if (!isSoftNavEligible(anchor.href)) return;

    // Same URL with hash only should scroll natively
    try {
      const targetUrl = new URL(anchor.href);
      if (
        targetUrl.hash &&
        targetUrl.origin === location.origin &&
        targetUrl.pathname === location.pathname &&
        targetUrl.search === location.search
      ) {
        return;
      }
    } catch {
      return;
    }

    e.preventDefault();
    void softNavigate(anchor.href, { pushState: true });
  };

  const onPopState = () => {
    if (displayedUrl === normalizeNavUrl(location.href)) {
      cancelPending();
      return;
    }
    if (isSoftNavEligible(location.href)) {
      void softNavigate(location.href, {
        pushState: false,
        restoreScroll: true,
      });
    } else {
      location.reload();
    }
  };

  document.addEventListener('click', onPaginationCapture, true);
  document.addEventListener('click', onClick);
  window.addEventListener('popstate', onPopState);

  return () => {
    cancelPending();
    document.removeEventListener('click', onPaginationCapture, true);
    document.removeEventListener('click', onClick);
    window.removeEventListener('popstate', onPopState);
    document.getElementById(PROGRESS_ID)?.remove();
  };
}

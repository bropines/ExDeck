import {
  isRateLimited,
  onRateLimitChange,
  parseHtmlDoc,
  queuedRequest,
} from '@/core/queue';
import { detectDisplayMode, isGalleryListLike } from '@/core/router';
import type { DisplayMode, EhxModule, ModuleContext } from '@/core/types';
import { onLanguageChange, t } from '@/i18n';
import {
  addKitStyles,
  el,
  ensureKit,
  getKitRoot,
  kitScope,
} from '@/ui/kit';
import {
  AUTOPAGER_MODULE_ID,
  buildNextGidUrl,
  countComments,
  extractGalleryThumbs,
  extractListItems,
  findNextGalleryThumbUrl,
  findNextListUrl,
  isCommentHash,
  loadAutopagerSettings,
} from './logic';

export * from './logic';

const KIT_STYLE_ID = 'ehx-autopager';
const HOST_STYLE_ID = 'ehx-ap-host';
const AD_STYLE_ID = 'ehx-abg';
const FW_STYLE_ID = 'ehx-fw-fallback';
const FW_ATTR = 'data-ehx-fw';

const ADS_BE_GONE_CSS =
  'iframe[src*="juicyads"] { display: none !important; visibility: hidden !important; }';

const FULL_WIDTH_FALLBACK_CSS =
  'html[data-ehx-fw="1"] #gdt, html[data-ehx-fw="1"] div.ido { max-width: none !important; margin-left: 16px !important; margin-right: 16px !important; }';

const HOST_LAYOUT_CSS = `
.ehx-ap-sep-cell {
  padding: 6px 0 !important;
  border: none !important;
  background: transparent !important;
}
.itg.gld > .ehx-ap-sep {
  grid-column: 1 / -1;
}
.ehx-ap-sentinel {
  width: 100%;
  height: 1px;
  pointer-events: none;
}
html[data-ehx-fw="1"] .ehx-ap-sep--top {
  max-width: none !important;
}
`;

const AUTOPAGER_KIT_CSS = `
.__P__-ap-sep {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  padding: 6px 12px;
  margin: 4px 0;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
}

.__P__-ap-sep--top {
  max-width: 1220px;
  margin: 8px auto 6px;
}

.__P__-ap-sep-link {
  color: var(--__P__-foreground);
  font-weight: 600;
  text-decoration: none;
  padding: 2px 6px;
  border-radius: 4px;
}

.__P__-ap-sep-link:hover {
  background: var(--__P__-accent);
  text-decoration: none;
}

.__P__-ap-sep-actions {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.__P__-ap-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border-radius: 4px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-secondary-foreground);
  font-family: var(--__P__-font);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.__P__-ap-btn:hover {
  background: var(--__P__-accent);
  color: var(--__P__-accent-foreground);
  border-color: var(--__P__-ring);
}

.__P__-ap-btn--primary {
  background: var(--__P__-primary);
  border-color: var(--__P__-primary);
  color: var(--__P__-primary-foreground);
}

.__P__-ap-btn--primary:hover {
  opacity: 0.9;
  background: var(--__P__-primary);
  color: var(--__P__-primary-foreground);
}

.__P__-ap-btn[hidden] {
  display: none;
}

.__P__-ap-pill {
  position: fixed;
  left: 12px;
  bottom: 12px;
  max-width:calc(100vw - 24px);
  flex-wrap:wrap;
  z-index: 80;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 11px;
  line-height: 1.2;
  opacity: 0.85;
  transition: opacity 140ms ease;
  box-sizing: border-box;
}

.__P__-ap-pill:hover {
  opacity: 1;
}

.__P__-ap-pill-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--__P__-muted-foreground);
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}

.__P__-ap-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--__P__-muted-foreground);
  flex: 0 0 auto;
}

.__P__-ap-dot--loading {
  background: var(--__P__-link, #3b82f6);
}

.__P__-ap-dot--paused {
  background: var(--__P__-warning, #f59e0b);
}

.__P__-ap-dot--done {
  background: var(--__P__-success, #22c55e);
}

.__P__-ap-pill-actions {
  display: inline-flex;
  flex-wrap:wrap;
  align-items: center;
  gap: 4px;
}
`;

function getStyleContainer(): HTMLElement | null {
  return document.head ?? document.documentElement;
}

function upsertStyleTag(id: string, cssText: string): void {
  const container = getStyleContainer();
  if (!container) return;
  let node = document.getElementById(id) as HTMLStyleElement | null;
  if (!node) {
    node = document.createElement('style');
    node.id = id;
    node.textContent = cssText;
    container.appendChild(node);
  } else {
    if (node.textContent !== cssText) node.textContent = cssText;
    if (document.head && node.parentElement !== document.head) {
      document.head.appendChild(node);
    }
  }
}

export function applyPerkStyles(): void {
  if (typeof document === 'undefined') return;
  const settings = loadAutopagerSettings();
  const html = document.documentElement;

  if (html) {
    if (settings.fullWidth) {
      html.setAttribute(FW_ATTR, '1');
    } else {
      html.removeAttribute(FW_ATTR);
    }
  }

  if (settings.adsBeGone) {
    upsertStyleTag(AD_STYLE_ID, ADS_BE_GONE_CSS);
  } else {
    document.getElementById(AD_STYLE_ID)?.remove();
  }

  upsertStyleTag(FW_STYLE_ID, FULL_WIDTH_FALLBACK_CSS);
}

function removePerkStyles(): void {
  if (typeof document === 'undefined') return;
  document.documentElement?.removeAttribute(FW_ATTR);
  document.getElementById(AD_STYLE_ID)?.remove();
  document.getElementById(FW_STYLE_ID)?.remove();
}

function canonicalUrl(raw: string): string {
  try {
    const parsed = new URL(raw, location.href);
    parsed.hash = '';
    return parsed.href;
  } catch {
    return raw;
  }
}

function getTableColumnCount(tbody: HTMLElement): number {
  const table = tbody.tagName === 'TABLE' ? tbody : tbody.closest('table');
  const rows = table ? Array.from(table.querySelectorAll('tr')) : [];
  let maxCols = 0;
  for (const row of rows) {
    let cols = 0;
    for (let i = 0; i < row.children.length; i += 1) {
      const cell = row.children[i] as HTMLTableCellElement | undefined;
      cols += cell && typeof cell.colSpan === 'number' && cell.colSpan > 0 ? cell.colSpan : 1;
    }
    if (cols > maxCols) maxCols = cols;
    if (maxCols >= 4 && row.querySelector('th')) break;
  }
  return maxCols > 0 ? maxCols : 4;
}

function dispatchPageAppended(pageNum: number): void {
  window.dispatchEvent(
    new CustomEvent('ehx:page-appended', { detail: { pageNum } }),
  );
}

interface SeparatorHandle {
  wrapper: HTMLElement;
  bar: HTMLElement;
  link: HTMLAnchorElement;
  btnTop: HTMLButtonElement;
  btnPrev: HTMLButtonElement;
  btnNext: HTMLButtonElement;
  btnBottom: HTMLButtonElement;
  btnPause: HTMLButtonElement;
  pageNum: number;
}

function setupListAutopager(): () => void {
  const settings = loadAutopagerSettings();
  if (!settings.infiniteList) return () => {};

  const detectedMode: DisplayMode | null = detectDisplayMode(document);
  if (!detectedMode) return () => {};
  const mode: DisplayMode = detectedMode;

  const foundContainer =
    mode === 't'
      ? document.querySelector<HTMLElement>('.itg.gld')
      : (document.querySelector<HTMLElement>('table.itg > tbody') ??
        document.querySelector<HTMLElement>('table.itg'));
  if (!foundContainer) return () => {};
  const container: HTMLElement = foundContainer;

  ensureKit({ mode: 'adopted' });
  addKitStyles(KIT_STYLE_ID, AUTOPAGER_KIT_CSS);
  upsertStyleTag(HOST_STYLE_ID, HOST_LAYOUT_CSS);

  const tableHost =
    mode === 't' ? container : (container.closest('table') ?? container);
  const sentinel = el('div', { className: 'ehx-ap-sentinel' });
  sentinel.setAttribute('aria-hidden', 'true');
  tableHost.insertAdjacentElement('afterend', sentinel);

  const loadedUrls = new Set<string>([canonicalUrl(location.href)]);
  const separators: SeparatorHandle[] = [];
  const appendedItems: Element[] = [];
  const observedLinks = new Set<Element>();

  let nextUrl: string | null = findNextListUrl(document, location.href);
  let pageNum = 1;
  let loadedCount = 0;
  let paused = false;
  let isLoading = false;
  let isDone = !nextUrl;
  let disposed = false;
  const requests = new AbortController();
  let lastLoadEndMs = 0;
  let delayTimer: number | null = null;
  let urlTimer: number | null = null;
  let lastReplacedUrl = location.href;

  let prefetched: { url: string; html: string } | null = null;
  let prefetchInFlightUrl: string | null = null;
  let prefetchPromise: Promise<{ url: string; html: string } | null> | null = null;

  function clearDelayTimer(): void {
    if (delayTimer !== null) {
      window.clearTimeout(delayTimer);
      delayTimer = null;
    }
  }

  function clearUrlTimer(): void {
    if (urlTimer !== null) {
      window.clearTimeout(urlTimer);
      urlTimer = null;
    }
  }

  function updateSeparatorLabels(): void {
    for (const sep of separators) {
      sep.link.textContent = `${t('ap.page')} ${sep.pageNum}`;
      sep.btnTop.textContent = t('ap.top');
      sep.btnPrev.textContent = t('ap.prev');
      sep.btnNext.textContent = t('ap.next');
      sep.btnBottom.textContent = t('ap.bottom');
      sep.btnPause.textContent = paused ? t('ap.resume') : t('ap.pause');
      sep.btnPause.setAttribute('aria-pressed', String(paused));
      sep.btnPause.classList.toggle('ehx-ap-btn--primary', paused);
    }
  }

  function createSeparator(
    num: number,
    href: string,
    asStandalone = false,
  ): SeparatorHandle {
    const link = el(
      'a',
      {
        className: 'ehx-ap-sep-link',
        href,
      },
      [`${t('ap.page')} ${num}`],
    );

    const btnTop = el(
      'button',
      {
        type: 'button',
        className: 'ehx-ap-btn',
        onClick: () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
      [t('ap.top')],
    );

    const btnPrev = el(
      'button',
      {
        type: 'button',
        className: 'ehx-ap-btn',
        onClick: () => {
          const idx = separators.findIndex((s) => s.pageNum === num);
          const prev = idx > 0 ? separators[idx - 1] : undefined;
          if (prev) {
            prev.wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            tableHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        },
      },
      [t('ap.prev')],
    );

    const btnNext = el(
      'button',
      {
        type: 'button',
        className: 'ehx-ap-btn',
        onClick: () => {
          const idx = separators.findIndex((s) => s.pageNum === num);
          const next = idx >= 0 ? separators[idx + 1] : undefined;
          if (next) {
            next.wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: 'smooth',
            });
          }
        },
      },
      [t('ap.next')],
    );

    const btnBottom = el(
      'button',
      {
        type: 'button',
        className: 'ehx-ap-btn',
        onClick: () => {
          window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth',
          });
        },
      },
      [t('ap.bottom')],
    );

    const btnPause = el(
      'button',
      {
        type: 'button',
        className: paused ? 'ehx-ap-btn ehx-ap-btn--primary' : 'ehx-ap-btn',
        onClick: () => {
          paused = !paused;
          updateSeparatorLabels();
          if (!paused && !isDone) {
            scheduleLoadIfVisible();
          }
        },
      },
      [paused ? t('ap.resume') : t('ap.pause')],
    );
    btnPause.setAttribute('aria-pressed', String(paused));

    const bar = kitScope(
      [
        link,
        el('div', { className: 'ehx-ap-sep-actions' }, [
          btnTop,
          btnPrev,
          btnNext,
          btnBottom,
          btnPause,
        ]),
      ],
      {
        theme: 'dark',
        className: asStandalone ? 'ehx-ap-sep ehx-ap-sep--top' : 'ehx-ap-sep',
      },
    );
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', `${t('ap.page')} ${num}`);

    let wrapper: HTMLElement = bar;
    if (mode !== 't' && !asStandalone) {
      const td = el('td', { className: 'ehx-ap-sep-cell' }, [bar]);
      td.colSpan = getTableColumnCount(container);
      wrapper = el('tr', {}, [td]);
    }

    return {
      wrapper,
      bar,
      link,
      btnTop,
      btnPrev,
      btnNext,
      btnBottom,
      btnPause,
      pageNum: num,
    };
  }

  function hasReachedMaxPages(): boolean {
    const cur = loadAutopagerSettings();
    return cur.maxPages > 0 && loadedCount >= cur.maxPages;
  }

  function startPrefetch(targetUrl: string): void {
    const cur = loadAutopagerSettings();
    if (
      !cur.prefetchNext ||
      disposed ||
      paused ||
      isDone ||
      hasReachedMaxPages() ||
      document.hidden ||
      isRateLimited()
    ) {
      return;
    }
    const key = canonicalUrl(targetUrl);
    if (loadedUrls.has(key)) return;
    if (prefetched && canonicalUrl(prefetched.url) === key) return;
    if (prefetchInFlightUrl === targetUrl) return;

    prefetchInFlightUrl = targetUrl;
    prefetchPromise = queuedRequest({ url: targetUrl, signal: requests.signal, redirect:'error', priority: 2 })
      .then((res) => {
        if (disposed || res.status < 200 || res.status >= 300 || new URL(res.finalUrl || targetUrl).origin !== location.origin) return null;
        const result = { url: targetUrl, html: res.text };
        if (prefetchInFlightUrl === targetUrl) {
          prefetched = result;
        }
        return result;
      })
      .catch(() => null)
      .finally(() => {
        if (prefetchInFlightUrl === targetUrl) {
          prefetchInFlightUrl = null;
          prefetchPromise = null;
        }
      });
  }

  // Optional live URL update via IntersectionObserver on gallery links
  let linkObserver: IntersectionObserver | null = null;
  if (settings.liveUrlUpdate && typeof IntersectionObserver !== 'undefined') {
    const visibleLinks = new Set<Element>();

    const flushUrlUpdate = () => {
      urlTimer = null;
      if (disposed || visibleLinks.size === 0) return;

      let topmost: { el: Element; top: number; href: string } | null = null;
      for (const linkEl of visibleLinks) {
        if (!linkEl.isConnected) {
          visibleLinks.delete(linkEl);
          continue;
        }
        const rect = linkEl.getBoundingClientRect();
        if (rect.bottom < 0) continue;
        const href = linkEl.getAttribute('href') ?? '';
        if (!topmost || rect.top < topmost.top) {
          topmost = { el: linkEl, top: rect.top, href };
        }
      }
      if (!topmost) return;
      const updated = buildNextGidUrl(topmost.href, location.href);
      if (updated && updated !== lastReplacedUrl) {
        if (location.href !== lastReplacedUrl) return;
        try {
          history.replaceState(history.state, '', updated);
          lastReplacedUrl = updated;
        } catch {
          // Ignore restricted history updates
        }
      }
    };

    linkObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleLinks.add(entry.target);
          else visibleLinks.delete(entry.target);
        }
        if (urlTimer === null) {
          urlTimer = window.setTimeout(flushUrlUpdate, 200);
        }
      },
      { threshold: 0.1 },
    );

    const observeGalleryLinks = (root: ParentNode) => {
      if (!linkObserver) return;
      const links = root.querySelectorAll('a[href*="/g/"]');
      for (let i = 0; i < links.length; i += 1) {
        const node = links[i];
        if (!node || observedLinks.has(node)) continue;
        observedLinks.add(node);
        linkObserver.observe(node);
      }
    };

    observeGalleryLinks(container);
    // Re-use via closure
    (container as { __ehxObserveLinks?: (root: ParentNode) => void }).__ehxObserveLinks =
      observeGalleryLinks;
  }

  function observeAppendedLinks(item: Element): void {
    const fn = (
      container as { __ehxObserveLinks?: (root: ParentNode) => void }
    ).__ehxObserveLinks;
    if (fn) fn(item);
  }

  async function fetchPageHtml(targetUrl: string): Promise<string | null> {
    const key = canonicalUrl(targetUrl);
    if (prefetched && canonicalUrl(prefetched.url) === key) {
      const hit = prefetched.html;
      prefetched = null;
      return hit;
    }
    if (prefetchInFlightUrl === targetUrl && prefetchPromise) {
      const res = await prefetchPromise;
      if (res && canonicalUrl(res.url) === key) {
        prefetched = null;
        return res.html;
      }
    }
    if (disposed || paused || isRateLimited()) return null;
    const res = await queuedRequest({ url: targetUrl, signal: requests.signal, redirect:'error', priority: 4 });
    if (res.status < 200 || res.status >= 300 || new URL(res.finalUrl || targetUrl).origin !== location.origin) return null;
    return res.text;
  }

  let sentinelVisible = false;

  async function loadNextPage(): Promise<void> {
    if (disposed || paused || isLoading || isDone || !nextUrl) return;
    if (document.hidden || isRateLimited()) return;
    if (hasReachedMaxPages()) {
      isDone = true;
      return;
    }

    const curSettings = loadAutopagerSettings();
    const waitMs = Math.max(0, curSettings.delayMs - (Date.now() - lastLoadEndMs));
    if (waitMs > 0) {
      if (delayTimer === null) {
        delayTimer = window.setTimeout(() => {
          delayTimer = null;
          if(sentinelVisible) void loadNextPage();
        }, waitMs);
      }
      return;
    }

    const targetUrl = nextUrl;
    const key = canonicalUrl(targetUrl);
    if (loadedUrls.has(key)) {
      isDone = true;
      return;
    }

    isLoading = true;
    loadedUrls.add(key);

    try {
      const html = await fetchPageHtml(targetUrl);
      if (disposed || paused) { loadedUrls.delete(key); return; }
      if (!html) {
        isDone = true;
        return;
      }

      const doc = parseHtmlDoc(html);
      const items = extractListItems(doc, mode);
      if (items.length === 0) {
        isDone = true;
        return;
      }

      pageNum += 1;
      loadedCount += 1;

      const sep = createSeparator(pageNum, targetUrl);
      separators.push(sep);
      container.appendChild(sep.wrapper);

      for (const item of items) {
        const imported = document.importNode(item, true);
        container.appendChild(imported);
        appendedItems.push(imported);
        observeAppendedLinks(imported);
      }

      nextUrl = findNextListUrl(doc, targetUrl);
      if (!nextUrl || loadedUrls.has(canonicalUrl(nextUrl)) || hasReachedMaxPages()) {
        isDone = true;
      }

      dispatchPageAppended(pageNum);

      if (!isDone && nextUrl) {
        startPrefetch(nextUrl);
      }
    } catch {
      // Stop auto-loading on repeated failure / rate limit
      loadedUrls.delete(key);
      paused = true;
      updateSeparatorLabels();
    } finally {
      isLoading = false;
      lastLoadEndMs = Date.now();
      if (sentinelVisible && !paused && !isDone && !disposed) {
        scheduleLoadIfVisible();
      }
    }
  }

  function scheduleLoadIfVisible(): void {
    if (!sentinelVisible || disposed || paused || isLoading || isDone || !nextUrl) return;
    if (hasReachedMaxPages()) {
      isDone = true;
      return;
    }
    void loadNextPage();
  }

  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          sentinelVisible = entry.isIntersecting;
          if (entry.isIntersecting) {
            scheduleLoadIfVisible();
          }
        }
      },
      { rootMargin: '0px 0px 600px 0px' },
    );
    observer.observe(sentinel);
  }

  const topSep = createSeparator(1, location.href, true);
  separators.push(topSep);
  tableHost.insertAdjacentElement('beforebegin', topSep.wrapper);

  if (nextUrl && !isDone && settings.prefetchNext) {
    startPrefetch(nextUrl);
  }

  const unsubLang = onLanguageChange(updateSeparatorLabels);
  const unsubRateLimit = onRateLimitChange(() => {
    if (isRateLimited()) {
      paused = true;
      clearDelayTimer();
      updateSeparatorLabels();
    }
  });
  const onVisibilityChange = () => {
    if (!document.hidden && sentinelVisible && !paused && !isDone && !disposed) {
      scheduleLoadIfVisible();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    disposed = true;
    requests.abort();
    clearDelayTimer();
    clearUrlTimer();
    unsubLang();
    unsubRateLimit();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    observer?.disconnect();
    linkObserver?.disconnect();
    delete (container as { __ehxObserveLinks?: unknown }).__ehxObserveLinks;
    sentinel.remove();
    for (const sep of separators) {
      sep.wrapper.remove();
    }
    for (const item of appendedItems) {
      item.remove();
    }
    document.getElementById(HOST_STYLE_ID)?.remove();
  };
}

function setupGalleryThumbAutopager(): () => void {
  const settings = loadAutopagerSettings();
  if (!settings.moreThumbs && !settings.commentPauseControl) return () => {};

  const gdt = document.querySelector<HTMLElement>('#gdt');
  if (!gdt) return () => {};

  // Legacy galleries may only have a top paginator, or hide the bottom one.
  const sentinel = el('div', {className:'ehx-ap-sentinel'});
  sentinel.style.cssText='height:1px;pointer-events:none';
  sentinel.setAttribute('aria-hidden','true');
  if(settings.moreThumbs)gdt.insertAdjacentElement('afterend',sentinel);
  const loadedUrls = new Set<string>([canonicalUrl(location.href)]);
  const appendedThumbs: Element[] = [];

  let nextUrl: string | null = findNextGalleryThumbUrl(document, location.href);
  let thumbCount = extractGalleryThumbs(document).length;
  let commentCount = countComments(document);
  const gpcText = document.querySelector('p.gpc')?.textContent ?? '';
  const totalMatch = /of\s+([\d,]+)/i.exec(gpcText);
  const totalImagesText = totalMatch?.[1] ?? '';
  let pageNum = 1;
  let loadedCount = 0;
  let paused = isCommentHash(location.hash);
  let isLoading = false;
  let isDone = !settings.moreThumbs || !nextUrl;
  let disposed = false;
  const requests = new AbortController();
  let lastLoadEndMs = 0;
  let delayTimer: number | null = null;
  let inFlightPromise: Promise<void> | null = null;

  let prefetched: { url: string; html: string } | null = null;
  let prefetchInFlightUrl: string | null = null;
  let prefetchPromise: Promise<{ url: string; html: string } | null> | null = null;

  function clearDelayTimer(): void {
    if (delayTimer !== null) {
      window.clearTimeout(delayTimer);
      delayTimer = null;
    }
  }

  // Optional bottom-left floating control pill in kit shadow root
  let pill: HTMLElement | null = null;
  let statusDot: HTMLElement | null = null;
  let statusText: HTMLElement | null = null;
  let btnComments: HTMLButtonElement | null = null;
  let btnResume: HTMLButtonElement | null = null;

  function updatePill(): void {
    if (!pill || !statusDot || !statusText || !btnComments || !btnResume) return;

    statusDot.classList.remove(
      'ehx-ap-dot--loading',
      'ehx-ap-dot--paused',
      'ehx-ap-dot--done',
    );

    let stateLabel = '';
    if (isLoading) {
      statusDot.classList.add('ehx-ap-dot--loading');
      stateLabel = t('ap.loading');
    } else if (paused) {
      statusDot.classList.add('ehx-ap-dot--paused');
      stateLabel = t('ap.paused');
    } else if (isDone) {
      statusDot.classList.add('ehx-ap-dot--done');
      stateLabel = t('ap.done');
    } else {
      stateLabel = t('ap.loading');
    }

    statusText.textContent = `${stateLabel} (${thumbCount})`;
    btnComments.textContent = `${t('ap.comments')} (${commentCount}) \u2193`;
    btnResume.textContent = `${t('ap.resume')} \u2191`;
    btnResume.hidden = !paused;
  }

  if (settings.commentPauseControl) {
    ensureKit({ mode: 'adopted' });
    addKitStyles(KIT_STYLE_ID, AUTOPAGER_KIT_CSS);

    const root = getKitRoot();
    statusDot = el('span', { className: 'ehx-ap-dot' });
    statusText = el('span', {});

    const statusWrap = el('span', { className: 'ehx-ap-pill-status' }, [
      statusDot,
      statusText,
    ]);
    statusWrap.setAttribute('aria-live', 'polite');

    btnComments = el(
      'button',
      {
        type: 'button',
        className: 'ehx-ap-btn',
        onClick: () => {
          void handleJumpToComments();
        },
      },
      [`${t('ap.comments')} (${commentCount}) \u2193`],
    );

    btnResume = el(
      'button',
      {
        type: 'button',
        className: 'ehx-ap-btn ehx-ap-btn--primary',
        hidden: !paused,
        onClick: () => {
          handleResumeThumbs();
        },
      },
      [`${t('ap.resume')} \u2191`],
    );

    pill = el('div', { className: 'ehx-ap-pill' }, [
      statusWrap,
      el('div', { className: 'ehx-ap-pill-actions' }, [btnComments, btnResume]),
    ]);
    pill.setAttribute('role', 'status');
    pill.setAttribute('aria-label', t('mod.gallery.autopager.name'));
    root.appendChild(pill);
    updatePill();
  }

  function hasReachedMaxPages(): boolean {
    const cur = loadAutopagerSettings();
    return cur.maxPages > 0 && loadedCount >= cur.maxPages;
  }

  function startPrefetch(targetUrl: string): void {
    const cur = loadAutopagerSettings();
    if (
      !cur.moreThumbs ||
      !cur.prefetchNext ||
      disposed ||
      paused ||
      isDone ||
      hasReachedMaxPages() ||
      document.hidden ||
      isRateLimited()
    ) {
      return;
    }
    const key = canonicalUrl(targetUrl);
    if (loadedUrls.has(key)) return;
    if (prefetched && canonicalUrl(prefetched.url) === key) return;
    if (prefetchInFlightUrl === targetUrl) return;

    prefetchInFlightUrl = targetUrl;
    prefetchPromise = queuedRequest({ url: targetUrl, signal: requests.signal, redirect:'error', priority: 2 })
      .then((res) => {
        if (disposed || res.status < 200 || res.status >= 300 || new URL(res.finalUrl || targetUrl).origin !== location.origin) return null;
        const result = { url: targetUrl, html: res.text };
        if (prefetchInFlightUrl === targetUrl) {
          prefetched = result;
        }
        return result;
      })
      .catch(() => null)
      .finally(() => {
        if (prefetchInFlightUrl === targetUrl) {
          prefetchInFlightUrl = null;
          prefetchPromise = null;
        }
      });
  }

  async function fetchPageHtml(targetUrl: string): Promise<string | null> {
    const key = canonicalUrl(targetUrl);
    if (prefetched && canonicalUrl(prefetched.url) === key) {
      const hit = prefetched.html;
      prefetched = null;
      return hit;
    }
    if (prefetchInFlightUrl === targetUrl && prefetchPromise) {
      const res = await prefetchPromise;
      if (res && canonicalUrl(res.url) === key) {
        prefetched = null;
        return res.html;
      }
    }
    if (disposed || paused || isRateLimited()) return null;
    const res = await queuedRequest({ url: targetUrl, signal: requests.signal, redirect:'error', priority: 4 });
    if (res.status < 200 || res.status >= 300 || new URL(res.finalUrl || targetUrl).origin !== location.origin) return null;
    return res.text;
  }

  function insertThumbs(thumbs: Element[]): void {
    if (!gdt) return;
    // Legacy layouts end `#gdt` with a clearing `<div class="c"></div>`
    const clearDiv = gdt.querySelector(':scope > .c');
    for (const node of thumbs) {
      const imported = document.importNode(node, true);
      if (clearDiv) {
        gdt.insertBefore(imported, clearDiv);
      } else {
        gdt.appendChild(imported);
      }
      appendedThumbs.push(imported);
    }
  }

  let triggerVisible = false;

  async function loadNextThumbPage(): Promise<void> {
    if (
      !settings.moreThumbs ||
      disposed ||
      paused ||
      isLoading ||
      isDone ||
      !nextUrl
    ) {
      return;
    }
    if (document.hidden || isRateLimited()) return;
    if (hasReachedMaxPages()) {
      isDone = true;
      updatePill();
      return;
    }

    const curSettings = loadAutopagerSettings();
    const waitMs = Math.max(0, curSettings.delayMs - (Date.now() - lastLoadEndMs));
    if (waitMs > 0) {
      if (delayTimer === null) {
        delayTimer = window.setTimeout(() => {
          delayTimer = null;
          if (triggerVisible) void loadNextThumbPage();
        }, waitMs);
      }
      return;
    }

    const targetUrl = nextUrl;
    const key = canonicalUrl(targetUrl);
    if (loadedUrls.has(key)) {
      isDone = true;
      updatePill();
      return;
    }

    isLoading = true;
    loadedUrls.add(key);
    updatePill();

    const task = (async () => {
      try {
        const html = await fetchPageHtml(targetUrl);
        if (disposed || paused) { loadedUrls.delete(key); return; }
        if (!html) {
          isDone = true;
          return;
        }

        const doc = parseHtmlDoc(html);
        const thumbs = extractGalleryThumbs(doc);
        if (thumbs.length === 0) {
          isDone = true;
          return;
        }

        insertThumbs(thumbs);
        pageNum += 1;
        loadedCount += 1;
        thumbCount += thumbs.length;
        commentCount = countComments(document);

        const toolbarCount = document.querySelector('.ehx-gtoolbar-count');
        if (toolbarCount && totalImagesText) {
          toolbarCount.textContent = `Showing 1 - ${thumbCount} of ${totalImagesText} images`;
        }

        nextUrl = findNextGalleryThumbUrl(doc, targetUrl);
        if (!nextUrl || loadedUrls.has(canonicalUrl(nextUrl)) || hasReachedMaxPages()) {
          isDone = true;
        }

        dispatchPageAppended(pageNum);

        if (!isDone && nextUrl && !paused) {
          startPrefetch(nextUrl);
        }
      } catch {
        loadedUrls.delete(key);
        paused = true;
      } finally {
        isLoading = false;
        inFlightPromise = null;
        lastLoadEndMs = Date.now();
        updatePill();
        if (triggerVisible && !paused && !isDone && !disposed) {
          void loadNextThumbPage();
        }
      }
    })();

    inFlightPromise = task;
    await task;
  }

  let observer: IntersectionObserver | null = null;

  function connectObserver(): void {
    if (!settings.moreThumbs || !sentinel.isConnected || disposed || observer || typeof IntersectionObserver === 'undefined') {
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          triggerVisible = entry.isIntersecting;
          if (entry.isIntersecting) {
            void loadNextThumbPage();
          }
        }
      },
      { rootMargin: '0px 0px 400px 0px' },
    );
    observer.observe(sentinel);
  }

  function disconnectObserver(): void {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    triggerVisible = false;
  }

  async function handleJumpToComments(): Promise<void> {
    paused = true;
    clearDelayTimer();
    disconnectObserver();
    updatePill();

    if (inFlightPromise) {
      await inFlightPromise;
    }
    if (disposed) return;

    commentCount = countComments(document);
    updatePill();
    document
      .getElementById('cdiv')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleResumeThumbs(): void {
    paused = false;
    updatePill();
    gdt?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!isDone) {
      connectObserver();
      if (nextUrl) startPrefetch(nextUrl);
    }
  }

  function onHashChange(): void {
    if (isCommentHash(location.hash)) {
      paused = true;
      clearDelayTimer();
      disconnectObserver();
      updatePill();
    }
  }

  window.addEventListener('hashchange', onHashChange);
  const unsubLang = onLanguageChange(updatePill);
  const unsubRateLimit = onRateLimitChange(() => {
    if (isRateLimited()) {
      paused = true;
      clearDelayTimer();
      updatePill();
    }
  });
  const onVisibilityChange = () => {
    if (!document.hidden && triggerVisible && !paused && !isDone && !disposed) {
      void loadNextThumbPage();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (settings.moreThumbs && !paused && !isDone) {
    connectObserver();
    if (nextUrl && settings.prefetchNext) {
      startPrefetch(nextUrl);
    }
  }

  return () => {
    disposed = true;
    requests.abort();
    clearDelayTimer();
    disconnectObserver();
    sentinel.remove();
    window.removeEventListener('hashchange', onHashChange);
    unsubLang();
    unsubRateLimit();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    for (const thumb of appendedThumbs) {
      thumb.remove();
    }
    pill?.remove();
  };
}

let activeCleanup: (() => void) | null = null;

function teardown(): void {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
  removePerkStyles();
}

export const autopagerModule: EhxModule = {
  id: AUTOPAGER_MODULE_ID,
  name: () => t('mod.gallery.autopager.name'),
  description: () => t('mod.gallery.autopager.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: ['galleryList', 'favorites', 'galleryDetail'],
  defaultEnabled: true,

  early() {
    applyPerkStyles();
  },

  mount(ctx: ModuleContext) {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    applyPerkStyles();

    const cleanup = isGalleryListLike(ctx.page)
      ? setupListAutopager()
      : ctx.page === 'galleryDetail'
        ? setupGalleryThumbAutopager()
        : () => {};

    activeCleanup = cleanup;
    ctx.onCleanup(() => {
      if (activeCleanup === cleanup) {
        activeCleanup = null;
      }
      cleanup();
      removePerkStyles();
    });
  },

  unmount() {
    teardown();
  },
};

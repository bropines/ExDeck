import { fetchShowPage } from '@/core/api';
import {
  getRateLimitProfile,
  isRateLimited,
  parseHtmlDoc,
  queuedRequest,
} from '@/core/queue';
import {
  cachePageImage,
  evictCachedPage,
  evictGalleryPageMeta,
  getCachedPageUrl,
  getGallerySessionCache,
  makePageCacheKey,
  rememberGalleryPageMeta,
  rememberGalleryShowkey,
} from './cache';
import {
  extractNextThumbPageUrl,
  extractThumbEntriesFromDoc,
  parseShowPageHtml,
  parseShowPageJson,
  type ReaderPageEntry,
} from './parser';

export interface GalleryResolverInit {
  gid: number;
  token?: string;
  pages: ReaderPageEntry[];
  totalPages: number;
  nextThumbPageUrl: string | null;
  initialShowkey?: string | null;
  cacheImages?: boolean;
}

export interface ResolvePageOptions {
  forceNl?: boolean;
}

export interface GalleryResolver {
  readonly gid: number;
  readonly token?: string;
  readonly pages: ReaderPageEntry[];
  getTotalPages(): number;
  resolvePage(index: number, opts?: ResolvePageOptions): Promise<ReaderPageEntry>;
  prefetchNext(
    currentIndex: number,
    enabled: boolean,
    onResolved?: (nextIndex: number, entry: ReaderPageEntry) => void,
  ): void;
  loadMoreThumbPagesIfNeeded(currentIndex: number): Promise<boolean>;
}

function appendNlParam(url: string, nl: string): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('nl', nl);
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}nl=${encodeURIComponent(nl)}`;
  }
}

export function createGalleryResolver(init: GalleryResolverInit): GalleryResolver {
  const session = getGallerySessionCache(init.gid);
  const cacheImages = init.cacheImages !== false;
  const pages: ReaderPageEntry[] = init.pages.map((p) => {
    const meta = session.pages.get(p.page);
    if (!meta || p.resolvedSrc) return { ...p };
    return {
      ...p,
      resolvedSrc: meta.resolvedSrc,
      nl: p.nl ?? meta.nl,
      fullImgUrl: p.fullImgUrl ?? meta.fullImgUrl,
    };
  });
  let totalPages = init.totalPages || pages.length;
  let showkey: string | null = init.initialShowkey || session.showkey || null;
  if (init.initialShowkey) rememberGalleryShowkey(init.gid, init.initialShowkey);
  let nextThumbPageUrl: string | null = init.nextThumbPageUrl;
  let loadingMorePromise: Promise<boolean> | null = null;
  const inFlight = new Map<number, Promise<ReaderPageEntry>>();
  const prefetchedSrcs = new Set<string>();

  function persistResolvedMeta(entry: ReaderPageEntry): void {
    if (!entry.resolvedSrc) return;
    rememberGalleryPageMeta(entry.gid, entry.page, {
      resolvedSrc: entry.resolvedSrc,
      nl: entry.nl,
      fullImgUrl: entry.fullImgUrl,
    });
    if (cacheImages) {
      const key = makePageCacheKey(entry.gid, entry.page, entry.imgkey);
      void cachePageImage(key, entry.resolvedSrc);
    }
  }

  async function fetchViaPageHtml(
    entry: ReaderPageEntry,
    forceNl: boolean,
  ): Promise<ReaderPageEntry> {
    const targetUrl =
      forceNl && entry.nl ? appendNlParam(entry.pageUrl, entry.nl) : entry.pageUrl;
    const res = await queuedRequest({
      method: 'GET',
      url: targetUrl,
      priority: 10,
      kind: 'page',
    });
    const parsed = parseShowPageHtml(res.text);
    if (parsed.showkey) {
      showkey = parsed.showkey;
      rememberGalleryShowkey(init.gid, parsed.showkey);
    }
    if (parsed.src) entry.resolvedSrc = parsed.src;
    if (parsed.nl) entry.nl = parsed.nl;
    if (parsed.fullImgUrl) entry.fullImgUrl = parsed.fullImgUrl;
    persistResolvedMeta(entry);
    return entry;
  }

  async function resolveInternal(
    index: number,
    forceNl: boolean,
  ): Promise<ReaderPageEntry> {
    const entry = pages[index];
    if (!entry) {
      throw new Error(`Page index ${index} out of range`);
    }
    const cacheKey = makePageCacheKey(entry.gid, entry.page, entry.imgkey);

    if (forceNl) {
      evictGalleryPageMeta(entry.gid, entry.page);
      await evictCachedPage(cacheKey);
    } else {
      if (cacheImages) {
        const cachedBlobUrl = await getCachedPageUrl(cacheKey);
        if (cachedBlobUrl) {
          entry.resolvedSrc = cachedBlobUrl;
          return entry;
        }
      }
      if (entry.resolvedSrc) {
        return entry;
      }
    }

    if (forceNl || !showkey) {
      return fetchViaPageHtml(entry, forceNl);
    }

    const resp = await fetchShowPage({
      gid: entry.gid,
      page: entry.page,
      imgkey: entry.imgkey,
      showkey,
    });
    const parsed = parseShowPageJson(resp);

    if (parsed.error && /showkey/i.test(parsed.error)) {
      showkey = null;
      return fetchViaPageHtml(entry, false);
    }
    if (parsed.error) {
      throw new Error(parsed.error);
    }

    if (parsed.src) entry.resolvedSrc = parsed.src;
    if (parsed.nl) entry.nl = parsed.nl;
    if (parsed.fullImgUrl) entry.fullImgUrl = parsed.fullImgUrl;

    if (!entry.resolvedSrc) {
      return fetchViaPageHtml(entry, false);
    }
    persistResolvedMeta(entry);
    return entry;
  }

  function resolvePage(
    index: number,
    opts?: ResolvePageOptions,
  ): Promise<ReaderPageEntry> {
    const forceNl = !!opts?.forceNl;
    if (!forceNl) {
      const existing = inFlight.get(index);
      if (existing) return existing;
    }

    const promise = resolveInternal(index, forceNl).finally(() => {
      if (inFlight.get(index) === promise) {
        inFlight.delete(index);
      }
    });
    inFlight.set(index, promise);
    return promise;
  }

  function prefetchNext(
    currentIndex: number,
    enabled: boolean,
    onResolved?: (nextIndex: number, entry: ReaderPageEntry) => void,
  ): void {
    if (!enabled) return;
    if (getRateLimitProfile() === 'safe') return;
    if (isRateLimited()) return;

    const nextIndex = currentIndex + 1;
    const nextEntry = pages[nextIndex];
    if (!nextEntry) return;

    if (nextEntry.resolvedSrc) {
      if (!prefetchedSrcs.has(nextEntry.resolvedSrc)) {
        prefetchedSrcs.add(nextEntry.resolvedSrc);
        const img = new Image();
        img.src = nextEntry.resolvedSrc;
      }
      return;
    }

    void resolvePage(nextIndex)
      .then((resolved) => {
        onResolved?.(nextIndex, resolved);
        if (resolved.resolvedSrc && !prefetchedSrcs.has(resolved.resolvedSrc)) {
          prefetchedSrcs.add(resolved.resolvedSrc);
          const img = new Image();
          img.src = resolved.resolvedSrc;
        }
      })
      .catch(() => {
        // Ignore background prefetch errors; active navigation will handle/show them.
      });
  }

  async function loadMoreThumbPagesIfNeeded(
    currentIndex: number,
  ): Promise<boolean> {
    if (pages.length - 1 - currentIndex > 3) return false;
    if (!nextThumbPageUrl || isRateLimited()) return false;
    if (loadingMorePromise) return loadingMorePromise;

    const targetUrl = nextThumbPageUrl;
    loadingMorePromise = (async () => {
      try {
        const res = await queuedRequest({
          method: 'GET',
          url: targetUrl,
          priority: 6,
          kind: 'page',
        });
        const doc = parseHtmlDoc(res.text);
        const baseUrl = res.finalUrl || targetUrl;
        const incoming = extractThumbEntriesFromDoc(doc, baseUrl);
        const existingPages = new Set(pages.map((p) => p.page));
        let added = 0;

        for (const item of incoming) {
          if (existingPages.has(item.page)) continue;
          existingPages.add(item.page);
          pages.push(item);
          added += 1;
        }
        pages.sort((a, b) => a.page - b.page);
        if (pages.length > totalPages) totalPages = pages.length;
        nextThumbPageUrl = extractNextThumbPageUrl(doc, baseUrl);
        return added > 0;
      } catch {
        return false;
      } finally {
        loadingMorePromise = null;
      }
    })();

    return loadingMorePromise;
  }

  return {
    gid: init.gid,
    token: init.token,
    pages,
    getTotalPages: () => Math.max(totalPages, pages.length),
    resolvePage,
    prefetchNext,
    loadMoreThumbPagesIfNeeded,
  };
}

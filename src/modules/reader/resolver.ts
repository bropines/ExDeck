import { fetchShowPage } from '@/core/api';
import {
  getRateLimitProfile,
  isRateLimited,
  parseHtmlDoc,
  queuedRequest,
} from '@/core/queue';
import {
  activePageUrl,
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
  extractFilename,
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
  // Dedicated batch exports share existing reader blobs but do not evict them.
  archiveSignal?: AbortSignal;
}

export interface ResolvePageOptions {
  forceNl?: boolean;
  signal?: AbortSignal;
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
  const {archiveSignal}=init;
  const session = archiveSignal ? undefined : getGallerySessionCache(init.gid);
  const cacheImages = init.cacheImages !== false;
  const pages = init.pages.map((p) => ({ ...p }));
  let totalPages = Math.max(init.totalPages || 0, pages.at(-1)?.page ?? 0, pages.length);
  let showkey: string | null = init.initialShowkey || session?.showkey || null;
  if (init.initialShowkey) rememberGalleryShowkey(init.gid, init.initialShowkey);
  let nextThumbPageUrl: string | null = init.nextThumbPageUrl;
  let loadingMorePromise: Promise<boolean> | null = null;
  const inFlight = new Map<number, Promise<ReaderPageEntry>>();
  let prefetching = false;

  function persistResolvedMeta(entry: ReaderPageEntry): void {
    if (archiveSignal || !entry.resolvedSrc) return;
    rememberGalleryPageMeta(entry.gid, entry.page, {
      resolvedSrc: entry.resolvedSrc,
      nl: entry.nl,
      fullImgUrl: entry.fullImgUrl,
    });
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
      signal:archiveSignal,
      priority: 10,
      kind: 'page',
    });
    const parsed = parseShowPageHtml(res.text);
    if (parsed.showkey) {
      showkey = parsed.showkey;
      if(!archiveSignal)rememberGalleryShowkey(init.gid, parsed.showkey);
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
      entry.resolvedSrc = undefined;
      evictGalleryPageMeta(entry.gid, entry.page);
      await evictCachedPage(cacheKey);
    } else {
      if (entry.resolvedSrc?.startsWith('blob:') && activePageUrl(cacheKey) !== entry.resolvedSrc) {
        entry.resolvedSrc = undefined;
      }
      if (entry.resolvedSrc) return entry;
      const meta = archiveSignal ? undefined : getGallerySessionCache(entry.gid).pages.get(entry.page);
      if (meta) {
        entry.nl ??= meta.nl;
        entry.fullImgUrl ??= meta.fullImgUrl;
      }
      const cachedUrl = cacheImages ? await getCachedPageUrl(cacheKey) : activePageUrl(cacheKey);
      if (cachedUrl) {
        entry.resolvedSrc = cachedUrl;
        return entry;
      }
      if (meta) return { ...entry, resolvedSrc: meta.resolvedSrc };
    }

    if (forceNl || !showkey) {
      return fetchViaPageHtml(entry, forceNl);
    }

    archiveSignal?.throwIfAborted();
    const resp = await fetchShowPage({
      gid: entry.gid,
      page: entry.page,
      imgkey: entry.imgkey,
      showkey,
    });
    archiveSignal?.throwIfAborted();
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
    if(opts?.signal?.aborted) return Promise.reject(opts.signal.reason);
    const forceNl = !!opts?.forceNl;
    const existing = inFlight.get(index);
    if (existing) return existing;

    const promise = resolveInternal(index, forceNl).then(async (resolved) => {
      const entry = pages[index]!;
      const url = resolved.resolvedSrc;
      if (!url) throw new Error('Missing gallery image');
      if(archiveSignal){
        archiveSignal.throwIfAborted();
        return resolved;
      }
      entry.filename ??= extractFilename(getGallerySessionCache(entry.gid).pages.get(entry.page)?.resolvedSrc ?? url);
      if (url.startsWith('blob:') || (!forceNl && init.pages[index]?.resolvedSrc === url)) {
        return entry;
      }
      // Never expose a remote src to the lightbox while downloading the blob.
      entry.resolvedSrc = undefined;
      const key = makePageCacheKey(entry.gid, entry.page, entry.imgkey);
      opts?.signal?.throwIfAborted();
      try {
        entry.resolvedSrc = await cachePageImage(key, url, cacheImages);
      } catch (error) {
        evictGalleryPageMeta(entry.gid, entry.page);
        throw error;
      }
      return entry;
    }).finally(() => {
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

    if (nextEntry.resolvedSrc || prefetching) return;
    prefetching = true;
    void resolvePage(nextIndex)
      .then((resolved) => onResolved?.(nextIndex, resolved))
      .catch(() => {
        // Active navigation can display the error and retry.
      })
      .finally(() => { prefetching = false; });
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
          signal:archiveSignal,
          priority: 6,
          kind: 'page',
        });
        const doc = parseHtmlDoc(res.text);
        const baseUrl = res.finalUrl || targetUrl;
        if (res.status !== 200 || new URL(baseUrl).pathname !== new URL(targetUrl).pathname ||
            new URL(baseUrl).origin !== new URL(targetUrl).origin) return false;
        const incoming = extractThumbEntriesFromDoc(doc, baseUrl);
        const existingPages = new Set(pages.map((p) => p.page));
        let added = 0;

        for (const item of incoming) {
          if (item.gid !== init.gid || existingPages.has(item.page)) continue;
          existingPages.add(item.page);
          pages.push(item);
          added += 1;
        }
        pages.sort((a, b) => a.page - b.page);
        totalPages = Math.max(totalPages, pages.at(-1)?.page ?? 0);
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

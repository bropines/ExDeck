import { parseHtmlDoc, queuedRequest } from '@/core/queue';
import { persistActivePage, activeBlob, cachedGalleryPages, fetchImageAsBlob, getGallerySessionCache, makePageCacheKey } from './cache';
import { createGalleryResolver, type GalleryResolver } from './resolver';
import { extractNextThumbPageUrl, extractThumbEntriesFromDoc, parseShowPageHtml, type ReaderPageEntry } from './parser';
import { loadReaderSettings } from './settings';

export interface GallerySource {
  gid: string;
  title: string;
  total: number;
  cachedPages(): Promise<number[]>;
  get(page:number,original:boolean,signal:AbortSignal): Promise<Blob>;
}

// Consumers may detach independently. A page already in flight can still be
// needed by the reader, even if a background job was paused.
const pending = new Map<string,Promise<Blob>>();
async function originalImage(entry: ReaderPageEntry): Promise<Blob> {
  const meta = getGallerySessionCache(entry.gid).pages.get(entry.page);
  let link = entry.fullImgUrl || meta?.fullImgUrl;
  if (!link) {
    const response = await queuedRequest({url:entry.pageUrl, kind:'page',redirect:'error'});
    if (response.status !== 200) throw Error('page');
    link = parseShowPageHtml(response.text).fullImgUrl || undefined;
  }
  if (!link) throw Error('originalUnavailable');
  const target = new URL(link,entry.pageUrl);
  const path = target.pathname.startsWith('/fullimg/'+entry.gid+'/'+entry.page+'/');
  const query = target.pathname === '/fullimg.php' &&
    Number(target.searchParams.get('gid')) === entry.gid && Number(target.searchParams.get('page')) === entry.page;
  if (target.origin !== new URL(entry.pageUrl).origin || !(path || query))
    throw Error('originalUnavailable');
  return fetchImageAsBlob(target.href);
}

async function fromStart(resolver:GalleryResolver) {
  if (!resolver.token) throw Error('missing');
  const url = location.origin+'/g/'+resolver.gid+'/'+resolver.token+'/';
  const res = await queuedRequest({url,kind:'page',redirect:'error'});
  const doc = parseHtmlDoc(res.text);
  const pages = extractThumbEntriesFromDoc(doc,url);
  if (res.status !== 200 || pages[0]?.page !== 1) throw Error('missing');
  return createGalleryResolver({gid:resolver.gid,token:resolver.token,pages,
    cacheImages:loadReaderSettings().cacheImages,totalPages:resolver.getTotalPages(),
    nextThumbPageUrl:extractNextThumbPageUrl(doc,url)});
}

export function gallerySource(resolver:GalleryResolver,onMore?:()=>void):GallerySource {
  // Opening the reader from a later thumbnail sheet must not shift slide indices.
  let earlier:Promise<GalleryResolver>|undefined;
  const total = resolver.getTotalPages();
  return {
    gid:String(resolver.gid),total,
    title:(typeof document !== 'undefined' && document.querySelector('#gn, #i1 h1')?.textContent?.trim()) || 'Gallery '+resolver.gid,
    cachedPages:()=>cachedGalleryPages(resolver.gid),
    async get(page,original,signal) {
      signal.throwIfAborted();
      if (!Number.isInteger(page) || page<1 || page>total) throw Error('range');
      let source=resolver;
      if (page < (resolver.pages[0]?.page ?? 1)) {
        earlier ??= fromStart(resolver).catch(error=>{earlier=undefined;throw error});
        source=await earlier;
      }
      while (page > (source.pages.at(-1)?.page ?? 0)) {
        signal.throwIfAborted();
        if (!await source.loadMoreThumbPagesIfNeeded(source.pages.length-1)) throw Error('pages');
        if (source===resolver) onMore?.();
      }
      signal.throwIfAborted();
      const idx=source.pages.findIndex(p=>p.page===page);
      const entry=source.pages[idx];
      if (!entry) throw Error('missing');
      const key=makePageCacheKey(entry.gid,page,entry.imgkey);
      const jobKey=(original?'original:':'reader:')+key;
      let task=pending.get(jobKey);
      if (!task) {
        const inMemory = !!activeBlob(key);
        task=(original ? originalImage(entry) : source.resolvePage(idx).then(async resolved=>{
          const blob=activeBlob(key);
          if (blob) {
            if (inMemory && loadReaderSettings().cacheImages) await persistActivePage(key);
            return blob;
          }
          if (!resolved.resolvedSrc || resolved.resolvedSrc.startsWith('blob:')) throw Error('missing');
          return fetchImageAsBlob(resolved.resolvedSrc);
        })).finally(()=>pending.delete(jobKey));
        pending.set(jobKey,task);
      }
      const blob=await task;
      signal.throwIfAborted();
      return blob;
    }
  };
}

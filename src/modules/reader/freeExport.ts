import { queuedRequest } from '@/core/queue';
import { archiveFilename, buildArchive, MAX_ARCHIVE_BYTES, MAX_ARCHIVE_PAGES, pageRange } from './archive';
import { gallerySource, type GallerySource } from './gallerySource';
import { extractNextThumbPageUrl, extractThumbEntriesFromDoc, extractTotalPagesFromDoc } from './parser';
import { createGalleryResolver } from './resolver';
import { loadReaderSettings } from './settings';

export function freeTarget(url: URL) {
  const match = /^\/(?:g|mpv)\/(\d+)\/([0-9a-f]{1,64})\/?$/i.exec(url.pathname);
  if (!match || !['https://e-hentai.org', 'https://exhentai.org'].includes(url.origin)
    || url.username || url.password) throw Error('gallery');
  const gid = Number(match[1]);
  if (!Number.isSafeInteger(gid) || gid < 1) throw Error('gallery');
  const token = match[2]!.toLowerCase();
  return { gid, token, url: url.origin + '/g/' + gid + '/' + token + '/' };
}

export type FreeTarget = ReturnType<typeof freeTarget>;

// Keep only parsed entries, never the listing document or a live SPA subtree.
export function readSheet(target: FreeTarget, doc: Document) {
  const pages = extractThumbEntriesFromDoc(doc, target.url);
  const totalPages = extractTotalPagesFromDoc(doc);
  if (!totalPages || pages[0]?.page !== 1 || pages.at(-1)!.page > totalPages) return;
  return {
    pages, totalPages, nextThumbPageUrl: extractNextThumbPageUrl(doc, target.url),
    title: doc.querySelector('#gn')?.textContent?.trim() || 'Gallery ' + target.gid,
  };
}

export async function freeSource(target: FreeTarget, signal: AbortSignal, sheet?: ReturnType<typeof readSheet>) {
  if (!sheet) {
    const response = await queuedRequest({ url: target.url, kind: 'page', signal, redirect: 'error' });
    signal.throwIfAborted();
    if (response.status !== 200 || (response.finalUrl && response.finalUrl !== target.url)) throw Error('gallery');
    const doc = document.implementation.createHTMLDocument('');
    const template = doc.createElement('template');
    template.innerHTML = response.text;
    doc.body.append(template.content);
    sheet = readSheet(target, doc);
  }
  if (!sheet) throw Error('gallery');
  const resolver = createGalleryResolver({
    gid: target.gid, token: target.token, ...sheet, cacheImages: loadReaderSettings().cacheImages,
  });
  return { ...gallerySource(resolver), title: sheet.title };
}

export function freePages(range: string, total: number) {
  return pageRange(range.trim() || '1-' + total, 1, total, Math.min(100000, total));
}

// The ZIP writer has a hard memory cap. Split at page boundaries, retaining
// the first blob of the next part so the size check never costs another fetch.
export async function exportZipParts(
  source: GallerySource, pages: number[], rtl: boolean, signal: AbortSignal,
  wait: () => Promise<void>, progress: (done: number, bytes: number) => void,
  save: (archive: Blob, name: string, count: number) => void,
) {
  const blobs = new Map<number, Blob>();
  let bytes = 0, partBytes = 0;
  async function flush() {
    const part = [...blobs.keys()];
    if (!part.length) return;
    await wait();
    const archive = await buildArchive(source.title, part, rtl, async n => {
      const blob = blobs.get(n)!;
      blobs.delete(n);
      return blob;
    }, signal, () => {});
    await wait();
    signal.throwIfAborted();
    const suffix = ' [' + source.gid + '] ' + part[0] + '-' + part.at(-1) + '.zip';
    save(archive, archiveFilename(source.title) + suffix, part.length);
    partBytes = 0;
  }
  for (const [i, page] of pages.entries()) {
    await wait();
    signal.throwIfAborted();
    const blob = await source.get(page, false, signal);
    if (blob.size > MAX_ARCHIVE_BYTES) throw Error('size');
    if (partBytes + blob.size > MAX_ARCHIVE_BYTES) await flush();
    blobs.set(page, blob);
    bytes += blob.size;
    partBytes += blob.size;
    progress(i + 1, bytes);
    if (blobs.size === MAX_ARCHIVE_PAGES) await flush();
  }
  await flush();
}

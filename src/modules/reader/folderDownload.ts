import { archiveFilename, imageExtension } from './archive';
import type { GallerySource } from './gallerySource';

// Keep editions and qualities separate. Limit UTF-8 bytes as well as UTF-16
// code units because many gallery titles are Japanese.
export function folderName(source: Pick<GallerySource, 'title' | 'gid'>, original: boolean) {
  if (!/^\d{1,16}$/.test(source.gid)) throw Error('gallery');
  const encoder = new TextEncoder();
  let title = '';
  for (const ch of archiveFilename(source.title)) {
    if (encoder.encode(title + ch).length > 180) break;
    title += ch;
  }
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(title)) title = '_' + title;
  return title.trimEnd() + ' [' + source.gid + '] ' + (original ? 'Original' : 'Reader');
}

export async function folderImageType(blob: Blob) {
  return imageExtension(new Uint8Array(await blob.slice(0, 12).arrayBuffer()));
}

export interface FolderProgress {
  done: number;
  reused: number;
  bytes: number;
  page: number;
}

async function saveNew(directory: FileSystemDirectoryHandle, name: string, image: Blob) {
  // The picker allows writing, but the user never authorized overwriting.
  try {
    await directory.getFileHandle(name);
    throw Error('conflict');
  } catch (error) {
    if ((error as Error).name !== 'NotFoundError') throw error;
  }
  const file = await directory.getFileHandle(name, { create: true });
  if ((await file.getFile()).size) throw Error('conflict');
  const writer = await file.createWritable();
  try {
    await writer.write(image);
    await writer.close();
  } catch (error) {
    await writer.abort().catch(() => undefined);
    throw error;
  }
}

// A closed file is the checkpoint. Reopening on another tab/domain, changing
// the page selection, or deleting a file all work without sharing disk paths.
export async function downloadFolder(
  source: GallerySource,
  parent: FileSystemDirectoryHandle,
  pages: number[],
  original: boolean,
  signal: AbortSignal,
  progress: (state: FolderProgress) => void,
  wait: () => Promise<void>,
) {
  signal.throwIfAborted();
  const name = folderName(source, original);
  const directory = parent.name === name ? parent : await parent.getDirectoryHandle(name, { create: true });
  const existing = new Map<string, string>();
  const width = Math.max(3, String(source.total).length);
  const entries = directory as FileSystemDirectoryHandle & { keys(): AsyncIterable<string> };
  for await (const filename of entries.keys()) {
    signal.throwIfAborted();
    const match = /^(\d+)\.(jpg|png|gif|webp|avif|bmp)$/i.exec(filename);
    if (match) existing.set(match[1]!, filename);
  }
  const state: FolderProgress = { done: 0, reused: 0, bytes: 0, page: 0 };
  for (const page of pages) {
    await wait();
    signal.throwIfAborted();
    state.page = page;
    progress({ ...state });
    const stem = String(page).padStart(width, '0');
    const filename = existing.get(stem);
    if (filename) {
      const file = await (await directory.getFileHandle(filename)).getFile();
      const ext = await folderImageType(file).catch(() => '');
      if (!ext || !filename.toLowerCase().endsWith('.' + ext)) throw Error('conflict');
      state.reused++;
    } else {
      const image = await source.get(page, original, signal);
      const ext = await folderImageType(image);
      signal.throwIfAborted();
      // Once a write has started, let close() commit atomically, even on cancel.
      await saveNew(directory, stem + '.' + ext, image);
      state.bytes += image.size;
    }
    state.done++;
    progress({ ...state });
  }
  return state;
}

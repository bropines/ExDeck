import { queuedRequest, triggerRateLimitCooldown, RateLimitError } from '@/core/queue';

const DB_NAME = 'ehx-reader-cache';
const DB_VERSION = 1;
const STORE_NAME = 'pages';
const MAX_CACHE_ENTRIES = 80;
const MAX_CACHE_BYTES = 80 * 1024 * 1024;
const BLOB_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const SESSION_META_TTL_MS = 15 * 60 * 1000;

interface CachedBlobRecord {
  key: string;
  blob: Blob;
  size: number;
  cachedAt: number;
  lastUsed: number;
}

export interface GalleryPageMeta {
  resolvedSrc: string;
  nl?: string;
  fullImgUrl?: string;
  cachedAt: number;
}

export interface GallerySessionCache {
  showkey: string | null;
  pages: Map<number, GalleryPageMeta>;
  updatedAt: number;
}

export interface ReaderCacheStats {
  count: number;
  bytes: number;
}

const sessionCache = new Map<number, GallerySessionCache>();
const objectUrls = new Map<string, { url: string; size: number; cachedAt: number; blob: Blob }>();
const inFlightCacheWrites = new Map<string, Promise<string>>();
let dbPromise: Promise<IDBDatabase | null> | null = null;

export function makePageCacheKey(
  gid: number,
  page: number,
  imgkey: string,
): string {
  return `${gid}:${page}:${imgkey}`;
}

export function getGallerySessionCache(gid: number): GallerySessionCache {
  const existing = sessionCache.get(gid);
  const now = Date.now();
  if (existing && now - existing.updatedAt <= SESSION_META_TTL_MS) {
    for (const [page, meta] of existing.pages) {
      if (now - meta.cachedAt > SESSION_META_TTL_MS) existing.pages.delete(page);
    }
    return existing;
  }
  const fresh: GallerySessionCache = {
    showkey: null,
    pages: new Map(),
    updatedAt: now,
  };
  sessionCache.set(gid, fresh);
  return fresh;
}

export function rememberGalleryShowkey(gid: number, showkey: string): void {
  if (!showkey) return;
  const entry = getGallerySessionCache(gid);
  entry.showkey = showkey;
  entry.updatedAt = Date.now();
}

export function rememberGalleryPageMeta(
  gid: number,
  page: number,
  meta: { resolvedSrc: string; nl?: string; fullImgUrl?: string },
): void {
  if (!meta.resolvedSrc || meta.resolvedSrc.startsWith('blob:')) return;
  const entry = getGallerySessionCache(gid);
  entry.pages.set(page, {
    resolvedSrc: meta.resolvedSrc,
    nl: meta.nl,
    fullImgUrl: meta.fullImgUrl,
    cachedAt: Date.now(),
  });
  entry.updatedAt = Date.now();
}

export function evictGalleryPageMeta(gid: number, page: number): void {
  const entry = sessionCache.get(gid);
  if (!entry) return;
  entry.pages.delete(page);
  entry.updatedAt = Date.now();
}

export function clearGallerySessionCache(): void {
  sessionCache.clear();
}

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function openDb(): Promise<IDBDatabase | null> {
  if (!hasIndexedDb()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

function revokeObjectUrl(key: string): void {
  const existing = objectUrls.get(key);
  if (existing && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
    try {
      URL.revokeObjectURL(existing.url);
    } catch {
      // Ignore revoke errors
    }
  }
  objectUrls.delete(key);
}

export function activePageUrl(key: string): string | null {
  const entry = objectUrls.get(key);
  if (!entry) return null;
  if (Date.now() - entry.cachedAt > BLOB_TTL_MS) {
    revokeObjectUrl(key);
    return null;
  }
  objectUrls.delete(key);
  objectUrls.set(key, entry);
  return entry.url;
}

function registerObjectUrl(key: string, blob: Blob, cachedAt: number): string | null {
  const existing = activePageUrl(key);
  if (existing) return existing;
  if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return null;
  }
  try {
    const url = URL.createObjectURL(blob);
    let bytes = blob.size;
    for (const entry of objectUrls.values()) bytes += entry.size;
    for (const [oldKey, entry] of objectUrls) {
      if (objectUrls.size < MAX_CACHE_ENTRIES && bytes <= MAX_CACHE_BYTES) break;
      bytes -= entry.size;
      revokeObjectUrl(oldKey);
    }
    objectUrls.set(key, { url, size: blob.size, cachedAt, blob });
    return url;
  } catch {
    return null;
  }
}

export async function getCachedPageUrl(key: string): Promise<string | null> {
  const memUrl = activePageUrl(key);
  if (memUrl) return memUrl;

  const db = await openDb();
  if (!db) return null;

  return new Promise<string | null>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(key);
      getReq.onsuccess = () => {
        const rec = getReq.result as CachedBlobRecord | undefined;
        if (!rec || !isImageBlob(rec.blob)) {
          resolve(null);
          return;
        }
        if (Date.now() - rec.cachedAt > BLOB_TTL_MS) {
          store.delete(key);
          resolve(null);
          return;
        }
        rec.lastUsed = Date.now();
        store.put(rec);
        resolve(registerObjectUrl(key, rec.blob, rec.cachedAt));
      };
      getReq.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function isImageBlob(blob: unknown): blob is Blob {
  return blob instanceof Blob && blob.size > 0 &&
    /^(?:image\/(?:jpeg|jpg|gif|png|webp|avif|bmp)|application\/octet-stream)(?:;|$)/i.test(blob.type);
}

export function activeBlob(key:string): Blob | undefined {
  return activePageUrl(key) ? objectUrls.get(key)?.blob : undefined;
}

export async function fetchImageAsBlob(url: string, signal?:AbortSignal): Promise<Blob> {
  const parsed = new URL(url);
  if (!/^https?:$/.test(parsed.protocol) || parsed.username || parsed.password ||
      !/(^|\.)(?:hath\.network|ehgt\.org|e-hentai\.org|exhentai\.org)$/i.test(parsed.hostname)) {
    throw new Error('Unsupported gallery image URL');
  }
  if (/\/509\.gif$/i.test(parsed.pathname)) {
    throw new RateLimitError(triggerRateLimitCooldown());
  }
  const { status, blob } = await queuedRequest({
    url, signal, responseType: 'blob', timeout: 25000, priority: 8,
    withCredentials: /(^|\.)(?:e-hentai\.org|exhentai\.org)$/i.test(parsed.hostname),
  });
  if (status !== 200 || !isImageBlob(blob)) {
    throw new Error('Invalid gallery image (HTTP ' + status + ')');
  }
  return blob;
}

async function pruneDb(db: IDBDatabase): Promise<void> {
  return new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const all = (req.result as CachedBlobRecord[] | undefined) ?? [];
        const now = Date.now();
        let totalBytes = 0;
        const alive: CachedBlobRecord[] = [];
        for (const rec of all) {
          if (!rec.blob || now - rec.cachedAt > BLOB_TTL_MS) {
            store.delete(rec.key);
            revokeObjectUrl(rec.key);
          } else {
            totalBytes += rec.size || rec.blob.size || 0;
            alive.push(rec);
          }
        }
        alive.sort((a, b) => (a.lastUsed || 0) - (b.lastUsed || 0));
        while (
          alive.length > MAX_CACHE_ENTRIES ||
          totalBytes > MAX_CACHE_BYTES
        ) {
          const oldest = alive.shift();
          if (!oldest) break;
          totalBytes -= oldest.size || oldest.blob.size || 0;
          store.delete(oldest.key);
          revokeObjectUrl(oldest.key);
        }
        resolve();
      };
      req.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

// Render and persist a single queued download. Memory URLs are bounded even
// when the user has disabled the persistent cache.
export function cachePageImage(key: string, url: string, persist: boolean): Promise<string> {
  const active = activePageUrl(key);
  if (active) return Promise.resolve(active);
  const existing = inFlightCacheWrites.get(key);
  if (existing) return existing;

  const task = fetchImageAsBlob(url).then(async (blob): Promise<string> => {
    const db = persist && blob.size <= 15 * 1024 * 1024 ? await openDb() : null;
    if (inFlightCacheWrites.get(key) !== task) throw new Error('Page cache invalidated');
    const now = Date.now();
    const src = registerObjectUrl(key, blob, now);
    if (!src) throw new Error('Could not create image URL');
    if (!db) return src;
    const record: CachedBlobRecord = {
      key,
      blob,
      size: blob.size,
      cachedAt: now,
      lastUsed: now,
    };

    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
        tx.onabort = () => resolve();
      } catch {
        resolve();
      }
    });

    await pruneDb(db);
    return src;
  }).finally(() => {
    if (inFlightCacheWrites.get(key) === task) inFlightCacheWrites.delete(key);
  });

  inFlightCacheWrites.set(key, task);
  return task;
}

export async function evictCachedPage(key: string): Promise<void> {
  inFlightCacheWrites.delete(key);
  revokeObjectUrl(key);
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function getReaderCacheStats(): Promise<ReaderCacheStats> {
  const db = await openDb();
  if (!db) return { count: 0, bytes: 0 };

  return new Promise<ReaderCacheStats>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const all = (req.result as CachedBlobRecord[] | undefined) ?? [];
        let bytes = 0;
        for (const rec of all) {
          bytes += rec.size || rec.blob?.size || 0;
        }
        resolve({ count: all.length, bytes });
      };
      req.onerror = () => resolve({ count: 0, bytes: 0 });
    } catch {
      resolve({ count: 0, bytes: 0 });
    }
  });
}

export async function clearReaderImageCache(): Promise<void> {
  inFlightCacheWrites.clear();
  for (const key of Array.from(objectUrls.keys())) {
    revokeObjectUrl(key);
  }
  clearGallerySessionCache();
  const db = await openDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

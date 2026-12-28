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
const objectUrls = new Map<string, string>();
const inFlightCacheWrites = new Map<string, Promise<void>>();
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
      URL.revokeObjectURL(existing);
    } catch {
      // Ignore revoke errors
    }
  }
  objectUrls.delete(key);
}

function registerObjectUrl(key: string, blob: Blob): string | null {
  const existing = objectUrls.get(key);
  if (existing) return existing;
  if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return null;
  }
  try {
    const url = URL.createObjectURL(blob);
    objectUrls.set(key, url);
    return url;
  } catch {
    return null;
  }
}

export async function getCachedPageUrl(key: string): Promise<string | null> {
  const memUrl = objectUrls.get(key);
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
        if (!rec || !rec.blob) {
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
        resolve(registerObjectUrl(key, rec.blob));
      };
      getReq.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function fetchImageAsBlob(url: string): Promise<Blob | null> {
  if (!url || url.startsWith('blob:') || url.startsWith('data:')) {
    return Promise.resolve(null);
  }
  if (typeof GM_xmlhttpRequest === 'function') {
    return new Promise<Blob | null>((resolve) => {
      try {
        GM_xmlhttpRequest({
          method: 'GET',
          url,
          responseType: 'blob',
          timeout: 25000,
          onload: (res) => {
            if (res.status >= 200 && res.status < 300 && res.response instanceof Blob) {
              if (res.response.size > 0) {
                resolve(res.response);
                return;
              }
            }
            resolve(null);
          },
          onerror: () => resolve(null),
          ontimeout: () => resolve(null),
        });
      } catch {
        resolve(null);
      }
    });
  }
  return Promise.resolve(null);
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

export async function cachePageImage(key: string, url: string): Promise<void> {
  if (!url || url.startsWith('blob:') || url.startsWith('data:')) return;
  if (objectUrls.has(key)) return;
  const existing = inFlightCacheWrites.get(key);
  if (existing) return existing;

  const task = (async () => {
    const db = await openDb();
    if (!db) return;

    const already = await getCachedPageUrl(key);
    if (already) return;

    const blob = await fetchImageAsBlob(url);
    if (!blob) return;

    // Skip abnormally huge files (>15 MB) so a single scan doesn't evict the cache.
    if (blob.size > 15 * 1024 * 1024) return;

    const now = Date.now();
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
  })().finally(() => {
    inFlightCacheWrites.delete(key);
  });

  inFlightCacheWrites.set(key, task);
  return task;
}

export async function evictCachedPage(key: string): Promise<void> {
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

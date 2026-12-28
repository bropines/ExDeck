import { readStored, writeStored, onStoredChange, readModuleSetting, writeModuleSetting } from '@/core/storage';
import { idbClearStore, idbDeleteEntry, idbPutEntry, idbReadAll } from './idb';

export const TRACKER_MODULE_ID = 'gallery.tracker';

export type StoreName = 'visited' | 'hidden' | 'downloaded';

export interface VisitRecord {
  ts: number;
  lastPage?: number;
  totalPages?: number;
}

export type TrackerStoreMap = Record<string, VisitRecord>;

export interface StoreEntry {
  key: string;
  record: VisitRecord;
}

const STORE_NAMES: readonly StoreName[] = ['visited', 'hidden', 'downloaded'];
const KEY_PATTERN = /^(\d+)\.([a-f0-9]+)$/i;
const URL_PATTERN = /\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/gi;
const TEXT_ENTRY_PATTERN = /\b(\d+)\.([a-f0-9]{2,16})(?::(\d+))?\b/gi;

const cache: Partial<Record<StoreName, TrackerStoreMap>> = {};
let listening = false;

function ensureStorageListener(): void {
  if (listening) return;
  listening = true;
  onStoredChange((storageKey, value) => {
    const prefix = `mod.${TRACKER_MODULE_ID}.`;
    if (!storageKey.startsWith(prefix)) return;
    const storeName = storageKey.slice(prefix.length) as StoreName;
    if (STORE_NAMES.includes(storeName)) {
      cache[storeName] = sanitizeStoreMap(value);
    }
  });
}

export function invalidateTrackerStoreCache(): void {
  delete cache.visited;
  delete cache.hidden;
  delete cache.downloaded;
}

export function parseKey(
  raw: string,
): { gid: number; token: string; key: string } | null {
  const trimmed = raw.trim();
  const m = KEY_PATTERN.exec(trimmed);
  if (!m || !m[1] || !m[2]) return null;
  const gid = Number.parseInt(m[1], 10);
  if (!Number.isFinite(gid) || gid <= 0) return null;
  const token = m[2].toLowerCase();
  return { gid, token, key: `${gid}.${token}` };
}

function normalizeKey(raw: string): string | null {
  return parseKey(raw)?.key ?? null;
}

function sanitizeRecord(raw: unknown): VisitRecord | null {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || raw < 0) return null;
    return { ts: Math.floor(raw) };
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const rec = raw as { ts?: unknown; lastPage?: unknown; totalPages?: unknown };
  const ts =
    typeof rec.ts === 'number' && Number.isFinite(rec.ts) && rec.ts >= 0
      ? Math.floor(rec.ts)
      : 0;
  const out: VisitRecord = { ts };
  if (
    typeof rec.lastPage === 'number' &&
    Number.isFinite(rec.lastPage) &&
    rec.lastPage > 0
  ) {
    out.lastPage = Math.floor(rec.lastPage);
  }
  if (
    typeof rec.totalPages === 'number' &&
    Number.isFinite(rec.totalPages) &&
    rec.totalPages > 0
  ) {
    out.totalPages = Math.floor(rec.totalPages);
  }
  return out;
}

function sanitizeStoreMap(raw: unknown): TrackerStoreMap {
  const result: TrackerStoreMap = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return result;
  for (const [rawKey, rawValue] of Object.entries(raw as Record<string, unknown>)) {
    const key = normalizeKey(rawKey);
    if (!key) continue;
    const record = sanitizeRecord(rawValue);
    if (!record) continue;
    result[key] = record;
  }
  return result;
}

function getStoreMap(store: StoreName): TrackerStoreMap {
  ensureStorageListener();
  const cached = cache[store];
  if (cached) return cached;
  const raw = readModuleSetting<unknown>(TRACKER_MODULE_ID, store, {});
  const sanitized = sanitizeStoreMap(raw);
  cache[store] = sanitized;
  return sanitized;
}

function persistStoreMap(store: StoreName, map: TrackerStoreMap): void {
  cache[store] = map;
  writeModuleSetting(TRACKER_MODULE_ID, store, map);
}

export function markVisited(
  key: string,
  progress?: { lastPage?: number; totalPages?: number },
): VisitRecord | null {
  const norm = normalizeKey(key);
  if (!norm) return null;
  const map = getStoreMap('visited');
  const prev = map[norm];
  const next: VisitRecord = {
    ts: Date.now(),
  };
  const lastPage = progress?.lastPage ?? prev?.lastPage;
  const totalPages = progress?.totalPages ?? prev?.totalPages;
  if (typeof lastPage === 'number' && Number.isFinite(lastPage) && lastPage > 0) {
    next.lastPage = Math.floor(lastPage);
  }
  if (
    typeof totalPages === 'number' &&
    Number.isFinite(totalPages) &&
    totalPages > 0
  ) {
    next.totalPages = Math.floor(totalPages);
  }
  map[norm] = next;
  persistStoreMap('visited', map);
  idbPutEntry('visited', norm, next);
  return { ...next };
}

export function isVisited(key: string): boolean {
  const norm = normalizeKey(key);
  if (!norm) return false;
  return norm in getStoreMap('visited');
}

export function getVisit(key: string): VisitRecord | null {
  const norm = normalizeKey(key);
  if (!norm) return null;
  const rec = getStoreMap('visited')[norm];
  return rec ? { ...rec } : null;
}

export function toggleHidden(key: string): boolean {
  const norm = normalizeKey(key);
  if (!norm) return false;
  const map = getStoreMap('hidden');
  if (norm in map) {
    delete map[norm];
    persistStoreMap('hidden', map);
    idbDeleteEntry('hidden', norm);
    return false;
  }
  const rec: VisitRecord = { ts: Date.now() };
  map[norm] = rec;
  persistStoreMap('hidden', map);
  idbPutEntry('hidden', norm, rec);
  return true;
}

export function isHidden(key: string): boolean {
  const norm = normalizeKey(key);
  if (!norm) return false;
  return norm in getStoreMap('hidden');
}

export function markDownloaded(key: string): VisitRecord | null {
  const norm = normalizeKey(key);
  if (!norm) return null;
  const map = getStoreMap('downloaded');
  const record: VisitRecord = { ts: Date.now() };
  map[norm] = record;
  persistStoreMap('downloaded', map);
  idbPutEntry('downloaded', norm, record);
  return { ...record };
}

export function isDownloaded(key: string): boolean {
  const norm = normalizeKey(key);
  if (!norm) return false;
  return norm in getStoreMap('downloaded');
}

export function deleteRecord(store: StoreName, key: string): boolean {
  const norm = normalizeKey(key);
  if (!norm) return false;
  const map = getStoreMap(store);
  if (!(norm in map)) return false;
  delete map[norm];
  if(store==='visited'){
    const titles=readStored<Record<string,string>>('reader.titles',{});
    delete titles[norm];writeStored('reader.titles',titles);
    const stamps=readStored<Record<string,unknown>>('reader.commentStamps',{});
    delete stamps[norm.split('.')[0]!];writeStored('reader.commentStamps',stamps);
  }
  persistStoreMap(store, map);
  idbDeleteEntry(store, norm);
  return true;
}

export function countStore(store: StoreName): number {
  return Object.keys(getStoreMap(store)).length;
}

export function listStoreEntries(store: StoreName): StoreEntry[] {
  const map = getStoreMap(store);
  return Object.entries(map)
    .map(([key, record]) => ({ key, record: { ...record } }))
    .sort((a, b) => b.record.ts - a.record.ts || a.key.localeCompare(b.key));
}

export function clearStore(store: StoreName): void {
  if(store==='visited'){
    writeStored('reader.titles',{});
    writeStored('reader.commentStamps',{});
  }
  persistStoreMap(store, {});
  idbClearStore(store);
}

export async function hydrateTrackerFromIdb(): Promise<boolean> {
  const all = await idbReadAll();
  let changed = false;
  for (const store of STORE_NAMES) {
    const incoming = all[store];
    if (!incoming) continue;
    const current = getStoreMap(store);
    let dirty = false;
    for (const [key, rec] of Object.entries(incoming)) {
      const existing = current[key];
      if (!existing) {
        current[key] = rec;
        dirty = true;
      } else {
        if (rec.ts > existing.ts) {
          existing.ts = rec.ts;
          dirty = true;
        }
        if (
          rec.lastPage !== undefined &&
          (existing.lastPage === undefined || rec.lastPage > existing.lastPage)
        ) {
          existing.lastPage = rec.lastPage;
          dirty = true;
        }
        if (rec.totalPages !== undefined && existing.totalPages === undefined) {
          existing.totalPages = rec.totalPages;
          dirty = true;
        }
      }
    }
    if (dirty) {
      persistStoreMap(store, current);
      changed = true;
    }
  }
  return changed;
}

export function formatRelativeTime(ts: number, lang: 'ru' | 'en'): string {
  if (!Number.isFinite(ts) || ts <= 0) {
    return '';
  }
  const diffMs = Math.max(0, Date.now() - ts);
  const seconds = Math.floor(diffMs / 1000);
  if (seconds < 60) {
    return lang === 'ru' ? 'только что' : 'just now';
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return lang === 'ru' ? `${minutes}м назад` : `${minutes}m ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return lang === 'ru' ? `${hours}ч назад` : `${hours}h ago`;
  }
  const days = Math.floor(hours / 24);
  if (days < 30) {
    return lang === 'ru' ? `${days}д назад` : `${days}d ago`;
  }
  if (days < 365) {
    const months = Math.min(11, Math.floor(days / 30));
    return lang === 'ru' ? `${months}мес назад` : `${months}mo ago`;
  }
  const years = Math.floor(days / 365);
  return lang === 'ru' ? `${years}г назад` : `${years}y ago`;
}

export function exportStoreText(store: StoreName): string {
  return listStoreEntries(store)
    .map(({ key, record }) => `${key}:${record.ts};`)
    .join('');
}

export function importStoreText(store: StoreName, raw: string): number {
  if (typeof raw !== 'string' || !raw.trim()) return 0;
  const map = getStoreMap(store);
  const now = Date.now();
  let added = 0;
  let dirty = false;

  const upsert = (gidStr: string, tokenStr: string, ts?: number) => {
    const gid = Number.parseInt(gidStr, 10);
    if (!Number.isFinite(gid) || gid <= 0) return;
    const key = `${gid}.${tokenStr.toLowerCase()}`;
    const validTs =
      typeof ts === 'number' && Number.isFinite(ts) && ts > 0
        ? Math.floor(ts)
        : now;
    const existing = map[key];
    if (!existing) {
      map[key] = { ts: validTs };
      added += 1;
      dirty = true;
    } else if (validTs > existing.ts && ts !== undefined) {
      existing.ts = validTs;
      dirty = true;
    }
  };

  URL_PATTERN.lastIndex = 0;
  let urlMatch: RegExpExecArray | null;
  while ((urlMatch = URL_PATTERN.exec(raw)) !== null) {
    if (urlMatch[1] && urlMatch[2]) {
      upsert(urlMatch[1], urlMatch[2]);
    }
  }

  const strippedUrls = raw.replace(URL_PATTERN, ' ');
  TEXT_ENTRY_PATTERN.lastIndex = 0;
  let entryMatch: RegExpExecArray | null;
  while ((entryMatch = TEXT_ENTRY_PATTERN.exec(strippedUrls)) !== null) {
    const gidStr = entryMatch[1];
    const tokenStr = entryMatch[2];
    const tsStr = entryMatch[3];
    if (!gidStr || !tokenStr) continue;
    const parsedTs = tsStr ? Number.parseInt(tsStr, 10) : undefined;
    if (parsedTs === undefined && /^\d+$/.test(tokenStr) && tokenStr.length < 4) {
      continue;
    }
    upsert(gidStr, tokenStr, parsedTs);
  }

  if (dirty) {
    persistStoreMap(store, map);
  }
  return added;
}

export function exportAllJson(): string {
  return JSON.stringify(
    {
      version: 1,
      visited: getStoreMap('visited'),
      hidden: getStoreMap('hidden'),
      downloaded: getStoreMap('downloaded'),
    },
    null,
    2,
  );
}

export function importAllJson(raw: string): {
  visited: number;
  hidden: number;
  downloaded: number;
} {
  const counts = { visited: 0, hidden: 0, downloaded: 0 };
  if (typeof raw !== 'string' || !raw.trim()) return counts;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return counts;
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return counts;
  }

  const payload = parsed as Record<string, unknown>;
  for (const store of STORE_NAMES) {
    const incoming = sanitizeStoreMap(payload[store]);
    const entries = Object.entries(incoming);
    if (entries.length === 0) continue;

    const current = getStoreMap(store);
    let dirty = false;
    for (const [key, rec] of entries) {
      const existing = current[key];
      if (!existing) {
        current[key] = rec;
        counts[store] += 1;
        dirty = true;
      } else {
        let updated = false;
        if (rec.ts > existing.ts) {
          existing.ts = rec.ts;
          updated = true;
        }
        if (
          rec.lastPage !== undefined &&
          (existing.lastPage === undefined || rec.lastPage > existing.lastPage)
        ) {
          existing.lastPage = rec.lastPage;
          updated = true;
        }
        if (rec.totalPages !== undefined && existing.totalPages === undefined) {
          existing.totalPages = rec.totalPages;
          updated = true;
        }
        if (updated) dirty = true;
      }
    }
    if (dirty) {
      persistStoreMap(store, current);
    }
  }

  return counts;
}

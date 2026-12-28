import { queuedRequest } from '@/core/queue';
import { detectSite } from '@/core/router';
import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import type { SiteId } from '@/core/types';
import { normalizeColorNamespace } from './namespaceColors';

export const TAG_COLORS_CHANGED = 'ehx:tag-colors-changed';
export const TAG_SUGGEST_MODULE_ID = 'search.tagSuggest';
const CACHE_SETTING_KEY = 'cache';
const SETTINGS_KEY = 'settings';
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 150;

export interface TagSuggestSettings {
  readonly galleryTagScale: number;
  readonly galleryTagHeight: number;
  readonly localTagsEnabled: boolean;
  readonly showTagSets: boolean;
  readonly showChips: boolean;
  readonly cacheTtlDays: number;
  readonly colors: Readonly<Record<string, string>>;
}

const DEFAULT_SETTINGS: TagSuggestSettings = {
  galleryTagScale: 100,
  galleryTagHeight: 208,
  localTagsEnabled: true, showTagSets: true,
  showChips: true,
  cacheTtlDays: 1,
  colors: {},
};

function sanitizeColors(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const namespace = normalizeColorNamespace(k);
    if (namespace && typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v.trim())) {
      out[namespace] = v.trim().toLowerCase();
    }
  }
  return out;
}

function dimension(value:unknown, fallback:number, low:number, high:number) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.max(low,Math.min(high,Math.round(value))) : fallback;
}

function clampTtlDays(days: unknown): number {
  if (typeof days !== 'number' || !Number.isFinite(days)) {
    return DEFAULT_SETTINGS.cacheTtlDays;
  }
  return Math.max(1, Math.min(365, Math.round(days)));
}

export function loadTagSuggestSettings(): TagSuggestSettings {
  const raw = readModuleSetting<Partial<TagSuggestSettings>>(
    TAG_SUGGEST_MODULE_ID,
    SETTINGS_KEY,
    {},
  );
  return {
    localTagsEnabled: raw?.localTagsEnabled !== false, showTagSets: raw?.showTagSets !== false,
    showChips:
      typeof raw?.showChips === 'boolean'
        ? raw.showChips
        : DEFAULT_SETTINGS.showChips,
    galleryTagScale: dimension(raw?.galleryTagScale, DEFAULT_SETTINGS.galleryTagScale, 80, 200),
    galleryTagHeight: dimension(raw?.galleryTagHeight, DEFAULT_SETTINGS.galleryTagHeight, 144, 360),
    cacheTtlDays: clampTtlDays(raw?.cacheTtlDays),
    colors: sanitizeColors(raw?.colors),
  };
}

export function saveTagSuggestSettings(
  patch: Partial<TagSuggestSettings>,
): TagSuggestSettings {
  const current = loadTagSuggestSettings();
  const next: TagSuggestSettings = {
    localTagsEnabled: patch.localTagsEnabled ?? current.localTagsEnabled, showTagSets: patch.showTagSets ?? current.showTagSets,
    showChips:
      typeof patch.showChips === 'boolean' ? patch.showChips : current.showChips,
    galleryTagScale: dimension(patch.galleryTagScale,current.galleryTagScale,80,200),
    galleryTagHeight: dimension(patch.galleryTagHeight,current.galleryTagHeight,144,360),
    cacheTtlDays:
      patch.cacheTtlDays !== undefined
        ? clampTtlDays(patch.cacheTtlDays)
        : current.cacheTtlDays,
    colors:
      patch.colors !== undefined ? sanitizeColors(patch.colors) : current.colors,
  };
  writeModuleSetting(TAG_SUGGEST_MODULE_ID, SETTINGS_KEY, next);
  if ((patch.colors !== undefined || patch.galleryTagScale !== undefined || patch.galleryTagHeight !== undefined) && typeof window !== 'undefined') {
    window.dispatchEvent(new Event(TAG_COLORS_CHANGED));
  }
  return next;
}

function getDefaultCacheTtlMs(): number {
  return loadTagSuggestSettings().cacheTtlDays * MS_PER_DAY;
}

export interface RawTagSuggestItem {
  ns?: unknown;
  tn?: unknown;
  mid?: unknown;
  mns?: unknown;
  mtn?: unknown;
}

export interface TagSuggestion {
  readonly id: string;
  readonly ns: string;
  readonly tn: string;
  readonly mid?: number;
  readonly mns?: string;
  readonly mtn?: string;
}

interface CacheEntry {
  readonly ts: number;
  readonly items: readonly TagSuggestion[];
}

type CacheMap = Record<string, CacheEntry>;

let memoryCache: Map<string, CacheEntry> | null = null;

export function parseTagSuggestResponse(raw: unknown): TagSuggestion[] {
  let payload: unknown = raw;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      return [];
    }
  }

  if (!payload || typeof payload !== 'object' || !('tags' in payload)) {
    return [];
  }

  const tags = (payload as { tags?: unknown }).tags;
  if (!tags || typeof tags !== 'object' || Array.isArray(tags)) {
    return [];
  }

  const results: TagSuggestion[] = [];
  for (const [id, value] of Object.entries(tags as Record<string, unknown>)) {
    if (!value || typeof value !== 'object') continue;
    const item = value as RawTagSuggestItem;
    if (typeof item.tn !== 'string' || item.tn.length === 0) continue;

    const ns = typeof item.ns === 'string' ? item.ns : '';
    const parsed: {
      id: string;
      ns: string;
      tn: string;
      mid?: number;
      mns?: string;
      mtn?: string;
    } = {
      id,
      ns,
      tn: item.tn,
    };

    if (typeof item.mid === 'number' && Number.isFinite(item.mid)) {
      parsed.mid = item.mid;
    }
    if (typeof item.mns === 'string' && item.mns.length > 0) {
      parsed.mns = item.mns;
    }
    if (typeof item.mtn === 'string' && item.mtn.length > 0) {
      parsed.mtn = item.mtn;
    }

    results.push(parsed);
  }

  return results;
}

function loadCache(now: number, ttlMs: number): Map<string, CacheEntry> {
  if (memoryCache) return memoryCache;

  const stored = readModuleSetting<CacheMap>(
    TAG_SUGGEST_MODULE_ID,
    CACHE_SETTING_KEY,
    {},
  );
  const map = new Map<string, CacheEntry>();

  if (stored && typeof stored === 'object') {
    for (const [key, entry] of Object.entries(stored)) {
      if (
        entry &&
        typeof entry === 'object' &&
        typeof entry.ts === 'number' &&
        Array.isArray(entry.items) &&
        now - entry.ts < ttlMs
      ) {
        map.set(key, entry);
      }
    }
  }

  trimLru(map);
  memoryCache = map;
  return map;
}

function trimLru(cache: Map<string, CacheEntry>): void {
  while (cache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey === undefined) break;
    cache.delete(oldestKey);
  }
}

function persistCache(cache: Map<string, CacheEntry>): void {
  const obj: CacheMap = {};
  for (const [key, entry] of cache.entries()) {
    obj[key] = entry;
  }
  writeModuleSetting(TAG_SUGGEST_MODULE_ID, CACHE_SETTING_KEY, obj);
}

export function clearTagSuggestCache(): void {
  memoryCache = new Map();
  writeModuleSetting<CacheMap>(TAG_SUGGEST_MODULE_ID, CACHE_SETTING_KEY, {});
}

export function purgeExpiredTagSuggestCache(days?: number): number {
  const now = Date.now();
  const ttlMs = (days !== undefined ? clampTtlDays(days) : loadTagSuggestSettings().cacheTtlDays) * MS_PER_DAY;
  const stored = readModuleSetting<CacheMap>(
    TAG_SUGGEST_MODULE_ID,
    CACHE_SETTING_KEY,
    {},
  );
  let removed = 0;
  const next: CacheMap = {};
  if (stored && typeof stored === 'object') {
    for (const [key, entry] of Object.entries(stored)) {
      if (
        entry &&
        typeof entry === 'object' &&
        typeof entry.ts === 'number' &&
        Array.isArray(entry.items) &&
        now - entry.ts < ttlMs
      ) {
        next[key] = entry;
      } else {
        removed += 1;
      }
    }
  }
  memoryCache = null;
  writeModuleSetting<CacheMap>(TAG_SUGGEST_MODULE_ID, CACHE_SETTING_KEY, next);
  return removed;
}

export function getTagSuggestCacheSize(): number {
  const now = Date.now();
  const ttlMs = getDefaultCacheTtlMs();
  const cache = loadCache(now, ttlMs);
  let count = 0;
  for (const entry of cache.values()) {
    if (now - entry.ts < ttlMs) {
      count += 1;
    }
  }
  return count;
}

export function hasCachedTagSuggestions(
  query: string,
  ttlMs: number = getDefaultCacheTtlMs(),
): boolean {
  const normalized = query.trim().toLowerCase();
  if (normalized.length < 2) return false;
  const now = Date.now();
  const cache = loadCache(now, ttlMs);
  const cached = cache.get(normalized);
  return Boolean(cached && now - cached.ts < ttlMs);
}

export function getTagSuggestEndpoint(site: SiteId = detectSite()): string {
  return site === 'exhentai'
    ? 'https://exhentai.org/api.php'
    : 'https://api.e-hentai.org/api.php';
}

export async function fetchTagSuggestions(
  query: string,
  options?: {
    site?: SiteId;
    ttlMs?: number;
    bypassCache?: boolean;
  },
): Promise<TagSuggestion[]> {
  const normalized = query.trim().toLowerCase();
  if (normalized.length < 2) return [];

  const ttlMs = options?.ttlMs ?? getDefaultCacheTtlMs();
  const now = Date.now();
  const cache = loadCache(now, ttlMs);

  if (!options?.bypassCache) {
    const cached = cache.get(normalized);
    if (cached && now - cached.ts < ttlMs) {
      // Refresh LRU position
      cache.delete(normalized);
      cache.set(normalized, cached);
      return [...cached.items];
    }
    if (cached) {
      cache.delete(normalized);
    }
  }

  const endpoint = getTagSuggestEndpoint(options?.site);
  const res = await queuedRequest({
    method: 'POST',
    url: endpoint,
    headers: {
      'Content-Type': 'application/json',
    },
    data: JSON.stringify({
      method: 'tagsuggest',
      text: normalized,
    }),
    kind: 'api',
    priority: 9,
  });

  if (res.status < 200 || res.status >= 300) {
    throw new Error(`Tag suggest request failed with HTTP ${res.status}`);
  }

  const items = parseTagSuggestResponse(res.text);
  cache.delete(normalized);
  cache.set(normalized, { ts: now, items });
  trimLru(cache);
  persistCache(cache);

  return items;
}

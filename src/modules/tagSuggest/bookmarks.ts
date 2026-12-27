import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { TAG_SUGGEST_MODULE_ID } from './api';

const BOOKMARKS_SETTING_KEY = 'bookmarks';
export const MAX_BOOKMARKS = 50;

export interface TagBookmark {
  readonly ns: string;
  readonly tn: string;
  readonly addedAt: number;
}

function normalizeNs(ns: string): string {
  return ns.trim().toLowerCase();
}

function normalizeTn(tn: string): string {
  return tn.trim().toLowerCase();
}

function bookmarkKey(ns: string, tn: string): string {
  return `${normalizeNs(ns)}:${normalizeTn(tn)}`;
}

export function listBookmarks(): TagBookmark[] {
  const raw = readModuleSetting<unknown>(
    TAG_SUGGEST_MODULE_ID,
    BOOKMARKS_SETTING_KEY,
    [],
  );
  if (!Array.isArray(raw)) return [];

  const seen = new Set<string>();
  const result: TagBookmark[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const rec = entry as { ns?: unknown; tn?: unknown; addedAt?: unknown };
    if (typeof rec.tn !== 'string' || rec.tn.trim().length === 0) continue;
    const ns = typeof rec.ns === 'string' ? normalizeNs(rec.ns) : '';
    const tn = normalizeTn(rec.tn);
    const key = bookmarkKey(ns, tn);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({
      ns,
      tn,
      addedAt: typeof rec.addedAt === 'number' ? rec.addedAt : 0,
    });
    if (result.length >= MAX_BOOKMARKS) break;
  }

  return result;
}

export function isBookmarked(ns: string, tn: string): boolean {
  const target = bookmarkKey(ns, tn);
  return listBookmarks().some((b) => bookmarkKey(b.ns, b.tn) === target);
}

export function toggleBookmark(ns: string, tn: string): boolean {
  const cleanNs = normalizeNs(ns);
  const cleanTn = normalizeTn(tn);
  if (!cleanTn) return false;

  const target = bookmarkKey(cleanNs, cleanTn);
  const existing = listBookmarks();
  const idx = existing.findIndex((b) => bookmarkKey(b.ns, b.tn) === target);

  if (idx >= 0) {
    const next = [...existing.slice(0, idx), ...existing.slice(idx + 1)];
    writeModuleSetting(TAG_SUGGEST_MODULE_ID, BOOKMARKS_SETTING_KEY, next);
    return false;
  }

  const next: TagBookmark[] = [
    { ns: cleanNs, tn: cleanTn, addedAt: Date.now() },
    ...existing,
  ].slice(0, MAX_BOOKMARKS);

  writeModuleSetting(TAG_SUGGEST_MODULE_ID, BOOKMARKS_SETTING_KEY, next);
  return true;
}

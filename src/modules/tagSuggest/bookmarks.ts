import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { TAG_SUGGEST_MODULE_ID } from './api';
import { KNOWN_QUALIFIERS } from './parser';

const BOOKMARKS_SETTING_KEY = 'bookmarks';
export const TAG_BOOKMARKS_CHANGED = 'ehx:tag-bookmarks-changed';
export const MAX_BOOKMARKS = 50;

export interface TagBookmark {
  readonly ns: string;
  readonly tn: string;
  readonly addedAt: number;
  readonly operator?: '' | '-' | '~';
  readonly qualifier?: string;
}

function normalizeNs(ns: string): string {
  return ns.trim().toLowerCase();
}

function normalizeTn(tn: string): string {
  return tn.trim().toLowerCase();
}

function normalizeOp(op: unknown): '' | '-' | '~' {
  return op === '-' || op === '~' ? op : '';
}

function normalizeQualifier(value: unknown): string {
  const qualifier = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return KNOWN_QUALIFIERS.has(qualifier) ? qualifier : '';
}

export function bookmarkPrefix(item: Pick<TagBookmark, 'operator' | 'qualifier'>): string {
  return (item.operator || '') + (item.qualifier ? item.qualifier + ':' : '');
}

export function bookmarkLabel(item: TagBookmark): string {
  return bookmarkPrefix(item) + (item.ns ? item.ns + ':' : '') + item.tn;
}

export interface BookmarkFilter {
  readonly namespace?: string;
  readonly query: string;
}

export function matchesBookmark({ namespace, query }: BookmarkFilter) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return (item: TagBookmark) => {
    if (namespace !== undefined && item.ns !== namespace) return false;
    const label = bookmarkLabel(item).toLowerCase();
    return terms.every(term => label.includes(term));
  };
}

function bookmarkKey(ns: string, tn: string): string {
  return JSON.stringify([normalizeNs(ns), normalizeTn(tn)]);
}

function saveBookmarks(next: TagBookmark[]): void {
  writeModuleSetting(TAG_SUGGEST_MODULE_ID, BOOKMARKS_SETTING_KEY, next);
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(TAG_BOOKMARKS_CHANGED));
}

/** Match both fields independently. A colon in an imported name is not a namespace separator. */
export function bookmarkMatcher(items: readonly TagBookmark[]) {
  const keys = new Set(items.map(item => bookmarkKey(item.ns, item.tn)));
  return (ns: string, tn: string) => keys.has(bookmarkKey(ns, tn));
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
    const rec = entry as {
      ns?: unknown;
      tn?: unknown;
      addedAt?: unknown;
      operator?: unknown;
      qualifier?: unknown;
    };
    if (typeof rec.tn !== 'string' || rec.tn.trim().length === 0) continue;
    const ns = typeof rec.ns === 'string' ? normalizeNs(rec.ns) : '';
    const tn = normalizeTn(rec.tn);
    const key = bookmarkKey(ns, tn);
    if (seen.has(key)) continue;
    seen.add(key);
    const operator = normalizeOp(rec.operator);
    const qualifier = normalizeQualifier(rec.qualifier);
    result.push({
      ns,
      tn,
      addedAt: typeof rec.addedAt === 'number' ? rec.addedAt : 0,
      ...(operator ? { operator } : {}),
      ...(qualifier ? { qualifier } : {}),
    });
    if (result.length >= MAX_BOOKMARKS) break;
  }

  return result;
}

export function isBookmarked(ns: string, tn: string): boolean {
  const target = bookmarkKey(ns, tn);
  return listBookmarks().some((b) => bookmarkKey(b.ns, b.tn) === target);
}

export function toggleBookmark(
  ns: string,
  tn: string,
  meta?: { operator?: '' | '-' | '~'; qualifier?: string },
): boolean {
  const cleanNs = normalizeNs(ns);
  const cleanTn = normalizeTn(tn);
  if (!cleanTn) return false;

  const target = bookmarkKey(cleanNs, cleanTn);
  const existing = listBookmarks();
  const idx = existing.findIndex((b) => bookmarkKey(b.ns, b.tn) === target);

  if (idx >= 0) {
    const next = [...existing.slice(0, idx), ...existing.slice(idx + 1)];
    saveBookmarks(next);
    return false;
  }

  const operator = normalizeOp(meta?.operator);
  const qualifier = normalizeQualifier(meta?.qualifier);
  const next: TagBookmark[] = [
    {
      ns: cleanNs,
      tn: cleanTn,
      addedAt: Date.now(),
      ...(operator ? { operator } : {}),
      ...(qualifier ? { qualifier } : {}),
    },
    ...existing,
  ].slice(0, MAX_BOOKMARKS);

  saveBookmarks(next);
  return true;
}

export function moveBookmark(index: number, delta: -1 | 1): TagBookmark[] {
  return moveBookmarkTo(index, index + delta);
}

export function moveBookmarkTo(index: number, target: number, filter?: BookmarkFilter): TagBookmark[] {
  const existing = listBookmarks();
  const matches = filter ? matchesBookmark(filter) : () => true;
  const visible = existing.filter(matches);
  if (
    !Number.isInteger(index) || !Number.isInteger(target) || index === target ||
    index < 0 ||
    index >= visible.length ||
    target < 0 ||
    target >= visible.length
  ) {
    return existing;
  }

  const [current] = visible.splice(index, 1);
  if (!current) return existing;
  visible.splice(target, 0, current);
  // A filtered reorder changes only the occupied slots of matching bookmarks.
  let cursor = 0;
  const next = existing.map(item => matches(item) ? visible[cursor++]! : item);
  saveBookmarks(next);
  return next;
}

export function exportBookmarksJson(): string {
  const exported = listBookmarks().map(({ ns, tn, operator, qualifier }) => ({
    ns,
    tn,
    ...(operator ? { operator } : {}),
    ...(qualifier ? { qualifier } : {}),
  }));
  return JSON.stringify(exported, null, 2);
}

export function importBookmarksJson(raw: string): number {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return 0;
  }

  if (!Array.isArray(parsed)) return 0;

  const existing = listBookmarks();
  const seen = new Set<string>(existing.map((b) => bookmarkKey(b.ns, b.tn)));
  const merged: TagBookmark[] = [...existing];
  const now = Date.now();
  let added = 0;

  for (const item of parsed) {
    if (merged.length >= MAX_BOOKMARKS) break;

    let ns = '';
    let tn = '';

    if (typeof item === 'string') {
      const trimmed = item.trim();
      if (!trimmed) continue;
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx >= 0) {
        ns = normalizeNs(trimmed.slice(0, colonIdx));
        tn = normalizeTn(trimmed.slice(colonIdx + 1));
      } else {
        tn = normalizeTn(trimmed);
      }
    } else if (item && typeof item === 'object') {
      const rec = item as { ns?: unknown; tn?: unknown };
      if (typeof rec.tn !== 'string') continue;
      ns = typeof rec.ns === 'string' ? normalizeNs(rec.ns) : '';
      tn = normalizeTn(rec.tn);
    } else {
      continue;
    }

    if (!tn) continue;
    const key = bookmarkKey(ns, tn);
    if (seen.has(key)) continue;

    seen.add(key);
    const operator = normalizeOp(item?.operator);
    const qualifier = normalizeQualifier(item?.qualifier);
    merged.push({
      ns, tn, addedAt: now,
      ...(operator ? { operator } : {}),
      ...(qualifier ? { qualifier } : {}),
    });
    added += 1;
  }

  if (added > 0) {
    saveBookmarks(merged.slice(0, MAX_BOOKMARKS));
  }

  return added;
}

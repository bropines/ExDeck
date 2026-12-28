import { readModuleSlice, writeModuleSlice } from '@/core/storage';
import type { DisplayMode } from '@/core/types';

export const AUTOPAGER_MODULE_ID = 'gallery.autopager';

export interface AutopagerSettings extends Record<string, unknown> {
  infiniteList: boolean;
  moreThumbs: boolean;
  commentPauseControl: boolean;
  prefetchNext: boolean;
  maxPages: number;
  delayMs: number;
  liveUrlUpdate: boolean;
  adsBeGone: boolean;
  fullWidth: boolean;
}

export const DEFAULT_AUTOPAGER_SETTINGS: AutopagerSettings = {
  infiniteList: true,
  moreThumbs: true,
  commentPauseControl: true,
  prefetchNext: false,
  maxPages: 15,
  delayMs: 1500,
  liveUrlUpdate: false,
  adsBeGone: true,
  fullWidth: false,
};

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function asBool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

export function normalizeAutopagerSettings(raw: unknown): AutopagerSettings {
  const input =
    raw && typeof raw === 'object' ? (raw as Partial<AutopagerSettings>) : {};
  return {
    infiniteList: asBool(
      input.infiniteList,
      DEFAULT_AUTOPAGER_SETTINGS.infiniteList,
    ),
    moreThumbs: asBool(input.moreThumbs, DEFAULT_AUTOPAGER_SETTINGS.moreThumbs),
    commentPauseControl: asBool(
      input.commentPauseControl,
      DEFAULT_AUTOPAGER_SETTINGS.commentPauseControl,
    ),
    prefetchNext: asBool(
      input.prefetchNext,
      DEFAULT_AUTOPAGER_SETTINGS.prefetchNext,
    ),
    maxPages: clampInt(input.maxPages, 0, 500, DEFAULT_AUTOPAGER_SETTINGS.maxPages),
    delayMs: clampInt(
      input.delayMs,
      500,
      10000,
      DEFAULT_AUTOPAGER_SETTINGS.delayMs,
    ),
    liveUrlUpdate: asBool(
      input.liveUrlUpdate,
      DEFAULT_AUTOPAGER_SETTINGS.liveUrlUpdate,
    ),
    adsBeGone: asBool(input.adsBeGone, DEFAULT_AUTOPAGER_SETTINGS.adsBeGone),
    fullWidth: asBool(input.fullWidth, DEFAULT_AUTOPAGER_SETTINGS.fullWidth),
  };
}

export function loadAutopagerSettings(): AutopagerSettings {
  return normalizeAutopagerSettings(
    readModuleSlice<AutopagerSettings>(
      AUTOPAGER_MODULE_ID,
      DEFAULT_AUTOPAGER_SETTINGS,
    ),
  );
}

export function saveAutopagerSettings(
  patch: Partial<AutopagerSettings>,
): AutopagerSettings {
  const merged = normalizeAutopagerSettings({
    ...loadAutopagerSettings(),
    ...patch,
  });
  writeModuleSlice<AutopagerSettings>(
    AUTOPAGER_MODULE_ID,
    DEFAULT_AUTOPAGER_SETTINGS,
    merged,
  );
  return merged;
}

function getFallbackBaseUrl(currentUrl?: string): string | undefined {
  if (currentUrl) return currentUrl;
  if (typeof location !== 'undefined' && typeof location.href === 'string') {
    return location.href;
  }
  return undefined;
}

function resolveCandidateHref(
  rawHref: string | null | undefined,
  currentUrl?: string,
): string | null {
  if (!rawHref) return null;
  const trimmed = rawHref.trim();
  if (!trimmed || trimmed === '#' || /^javascript:/i.test(trimmed)) {
    return null;
  }

  const base = getFallbackBaseUrl(currentUrl);
  if (base) {
    try {
      const resolved = new URL(trimmed, base);
      resolved.hash = '';
      const current = new URL(base);
      current.hash = '';
      if (resolved.href === current.href || resolved.origin !== current.origin ||
          resolved.protocol !== 'https:' || resolved.username || resolved.password) return null;
      const pathChanged = resolved.pathname.replace(/\/$/,'') !== current.pathname.replace(/\/$/,'');
      // Category and tag searches can paginate via the root search endpoint.
      if (pathChanged && (current.pathname.startsWith('/g/') || resolved.pathname !== '/' ||
          !resolved.searchParams.has('next'))) return null;
      if (['inline_set','logout','act'].some(key=>resolved.searchParams.has(key))) return null;
      return resolved.href;
    } catch {
      return null;
    }
  }

  if (currentUrl && trimmed === currentUrl.trim()) return null;
  return trimmed;
}

function findFirstValidLink(
  doc: Document,
  selectors: readonly string[],
  currentUrl?: string,
): string | null {
  for (const selector of selectors) {
    const nodes = doc.querySelectorAll(selector);
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (!node) continue;
      const rawHref =
        typeof node.getAttribute === 'function'
          ? node.getAttribute('href')
          : (node as HTMLAnchorElement).href;
      const valid = resolveCandidateHref(rawHref, currentUrl);
      if (valid) return valid;
    }
  }
  return null;
}

const LIST_NEXT_SELECTORS = [
  '#dnext',
  '#unext',
  '.searchnav a[href*="next="]',
  '.ptt td.ptds + td > a',
  '.ptt td:last-child > a',
  '.ptb td.ptds + td > a',
  '.ptb td:last-child > a',
] as const;

const THUMB_NEXT_SELECTORS = [
  '.ptt td.ptds + td > a',
  '.ptt td:last-child > a',
  '.ptb td.ptds + td > a',
  '.ptb td:last-child > a',
] as const;

export function findNextListUrl(
  doc: Document,
  currentUrl?: string,
): string | null {
  return findFirstValidLink(doc, LIST_NEXT_SELECTORS, currentUrl);
}

export function findNextGalleryThumbUrl(
  doc: Document,
  currentUrl?: string,
): string | null {
  return findFirstValidLink(doc, THUMB_NEXT_SELECTORS, currentUrl);
}

export function extractListItems(doc: Document, mode: DisplayMode): Element[] {
  if (mode === 't') {
    return Array.from(doc.querySelectorAll('.itg.gld > .gl1t'));
  }

  const rows = Array.from(doc.querySelectorAll('table.itg > tbody > tr'));
  return rows.filter((row) => {
    if (row.querySelector('th')) return false;
    if (row.classList?.contains('itd')) return false;
    if (row.querySelector('.itd')) return false;
    if (!row.children || row.children.length <= 1) return false;
    return true;
  });
}

export function extractGalleryThumbs(doc: Document): Element[] {
  const modern = Array.from(doc.querySelectorAll('#gdt > a'));
  if (modern.length > 0) return modern;
  return Array.from(doc.querySelectorAll('#gdt > .gdtm, #gdt > .gdtl'));
}

export function countComments(doc: Document): number {
  return doc.querySelectorAll('#cdiv > .c1').length;
}

export function isCommentHash(hash: string): boolean {
  return /^#(?:comments|cdiv|c\d+)$/i.test(hash);
}

export function buildNextGidUrl(
  galleryHref: string,
  baseUrl: string,
): string | null {
  const match = /\/g\/(\d+)\/[a-f0-9]+/i.exec(galleryHref);
  if (!match || !match[1]) return null;
  const gid = Number(match[1]);
  if (!Number.isFinite(gid) || gid <= 0) return null;

  try {
    const url = new URL(baseUrl);
    url.searchParams.set('next', String(gid + 1));
    url.searchParams.delete('prev');
    return url.href;
  } catch {
    return null;
  }
}

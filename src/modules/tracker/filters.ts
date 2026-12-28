import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { TRACKER_MODULE_ID } from './store';

const SETTINGS_KEY = 'settings';

export interface TrackerSettings {
  softHide: boolean;
  hideVisited: boolean;
  showHidden: boolean;
  filtersEnabled: boolean;
  minPages: number;
  minRating: number;
  titleRegex: string;
  uploaderRegex: string;
  tagRegex: string;
  tagPreviewOnHover: boolean;
  showRelativeTime: boolean;
  showBar: boolean;
}

export const DEFAULT_TRACKER_SETTINGS: TrackerSettings = {
  softHide: true,
  hideVisited: false,
  showHidden: false,
  filtersEnabled: true,
  minPages: 0,
  minRating: 0,
  titleRegex: '',
  uploaderRegex: '',
  tagRegex: '',
  tagPreviewOnHover: true,
  showRelativeTime: true,
  showBar: true,
};

export type FilterReason =
  | 'hidden'
  | 'visited'
  | 'title'
  | 'uploader'
  | 'tag'
  | 'pages'
  | 'rating';

export interface GalleryEvalMeta {
  key: string;
  title: string;
  uploader: string;
  tags: readonly string[];
  pages: number;
  rating: number | null;
  isVisited: boolean;
  isHidden: boolean;
}

function normalizeSettings(raw: Partial<TrackerSettings> | null | undefined): TrackerSettings {
  const src = raw && typeof raw === 'object' ? raw : {};
  const minPagesRaw =
    typeof src.minPages === 'number' && Number.isFinite(src.minPages)
      ? Math.max(0, Math.floor(src.minPages))
      : DEFAULT_TRACKER_SETTINGS.minPages;
  const minRatingRaw =
    typeof src.minRating === 'number' && Number.isFinite(src.minRating)
      ? Math.max(0, Math.min(5, src.minRating))
      : DEFAULT_TRACKER_SETTINGS.minRating;

  return {
    softHide:
      typeof src.softHide === 'boolean'
        ? src.softHide
        : DEFAULT_TRACKER_SETTINGS.softHide,
    hideVisited:
      typeof src.hideVisited === 'boolean'
        ? src.hideVisited
        : DEFAULT_TRACKER_SETTINGS.hideVisited,
    showHidden:
      typeof src.showHidden === 'boolean'
        ? src.showHidden
        : DEFAULT_TRACKER_SETTINGS.showHidden,
    filtersEnabled:
      typeof src.filtersEnabled === 'boolean'
        ? src.filtersEnabled
        : DEFAULT_TRACKER_SETTINGS.filtersEnabled,
    minPages: minPagesRaw,
    minRating: minRatingRaw,
    titleRegex:
      typeof src.titleRegex === 'string'
        ? src.titleRegex
        : DEFAULT_TRACKER_SETTINGS.titleRegex,
    uploaderRegex:
      typeof src.uploaderRegex === 'string'
        ? src.uploaderRegex
        : DEFAULT_TRACKER_SETTINGS.uploaderRegex,
    tagRegex:
      typeof src.tagRegex === 'string'
        ? src.tagRegex
        : DEFAULT_TRACKER_SETTINGS.tagRegex,
    tagPreviewOnHover:
      typeof src.tagPreviewOnHover === 'boolean'
        ? src.tagPreviewOnHover
        : DEFAULT_TRACKER_SETTINGS.tagPreviewOnHover,
    showRelativeTime:
      typeof src.showRelativeTime === 'boolean'
        ? src.showRelativeTime
        : DEFAULT_TRACKER_SETTINGS.showRelativeTime,
    showBar:
      typeof src.showBar === 'boolean'
        ? src.showBar
        : DEFAULT_TRACKER_SETTINGS.showBar,
  };
}

export function loadTrackerSettings(): TrackerSettings {
  const saved = readModuleSetting<Partial<TrackerSettings>>(
    TRACKER_MODULE_ID,
    SETTINGS_KEY,
    {},
  );
  return normalizeSettings(saved);
}

export function saveTrackerSettings(
  patch: Partial<TrackerSettings>,
): TrackerSettings {
  const next = normalizeSettings({ ...loadTrackerSettings(), ...patch });
  writeModuleSetting(TRACKER_MODULE_ID, SETTINGS_KEY, next);
  return next;
}

export function parseFilterRegexList(raw: string): RegExp[] {
  if (typeof raw !== 'string' || !raw) return [];
  const result: RegExp[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    try {
      result.push(new RegExp(trimmed, 'i'));
    } catch {
      // Ignore invalid regex line safely
    }
  }
  return result;
}

const regexCache = new Map<string, RegExp[]>();
const MAX_REGEX_CACHE = 32;

function getCachedRegexList(raw: string): readonly RegExp[] {
  if (!raw) return [];
  const hit = regexCache.get(raw);
  if (hit) return hit;
  const compiled = parseFilterRegexList(raw);
  if (regexCache.size >= MAX_REGEX_CACHE) {
    regexCache.clear();
  }
  regexCache.set(raw, compiled);
  return compiled;
}

export function evaluateGalleryFilter(
  meta: GalleryEvalMeta,
  settings: TrackerSettings,
): FilterReason | null {
  if (meta.isHidden && !settings.showHidden) {
    return 'hidden';
  }
  if (meta.isVisited && settings.hideVisited) {
    return 'visited';
  }
  if (!settings.filtersEnabled) {
    return null;
  }
  if (settings.minPages > 0 && meta.pages > 0 && meta.pages < settings.minPages) {
    return 'pages';
  }
  if (
    settings.minRating > 0 &&
    meta.rating !== null &&
    meta.rating < settings.minRating
  ) {
    return 'rating';
  }

  const titlePatterns = getCachedRegexList(settings.titleRegex);
  if (titlePatterns.some((re) => re.test(meta.title))) {
    return 'title';
  }

  const uploaderPatterns = getCachedRegexList(settings.uploaderRegex);
  if (uploaderPatterns.some((re) => re.test(meta.uploader))) {
    return 'uploader';
  }

  const tagPatterns = getCachedRegexList(settings.tagRegex);
  if (
    tagPatterns.length > 0 &&
    meta.tags.some((tag) => tagPatterns.some((re) => re.test(tag)))
  ) {
    return 'tag';
  }

  return null;
}

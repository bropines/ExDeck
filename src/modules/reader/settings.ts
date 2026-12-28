import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { DEFAULT_SHORTCUTS, normalizeShortcuts, type ReaderShortcuts } from './readingControls';

export const READER_MODULE_ID = 'gallery.reader';
export const CACHE_LIMITS = {
  cacheAhead: { min: 0, max: 2000 },
  cacheSizeMB: { min: 16, max: 8192 },
} as const;
export const CACHE_DEFAULTS = { autoCache: false, cacheAhead: 0, cacheSizeMB: 512 };
const SETTINGS_KEY = 'settings';

export type ReaderViewMode = 'single' | 'double' | 'scroll-v' | 'scroll-h';
export type ReaderWheelAction = 'zoom' | 'page';
export type LensEraseMode = 'patch' | 'hull';
export type LensReflowMode = 'off' | 'auto' | 'on';
export type LensVerticalMode = 'auto' | 'keep' | 'horizontal';
export type LensTextAlign = 'auto' | 'left' | 'center' | 'right';
export type LensTileMode = 'auto' | 'off';

export interface ReaderSettings {
  interceptThumbs: boolean;
  wheelPaging: boolean;
  wheelAction: ReaderWheelAction;
  rtl: boolean;
  prefetchNext: boolean;
  cacheImages: boolean;
  autoCache: boolean;
  cacheAhead: number;
  cacheSizeMB: number;
  showThumbnails: boolean;
  animations: boolean;
  viewMode: ReaderViewMode;
  firstPageSingle: boolean;
  autoWideSingle: boolean;
  autoLongPages: boolean;
  scrollSpeed: number;
  shortcuts: ReaderShortcuts;
  // Chrome Lens & Manga translation settings
  lensEnabled: boolean;
  lensTargetLang: string;
  lensSourceLang: string;
  lensOcrLang: string;
  lensTileLongImages: LensTileMode;
  lensMangaMode: boolean;
  lensBubbleShape: boolean;
  lensReflowHorizontal: LensReflowMode;
  lensMangaBoxGrowth: number;
  lensMangaMinPx: number;
  lensVerticalText: LensVerticalMode;
  lensFitToBox: boolean;
  lensKeepMinSize: boolean;
  lensLineSpacing: number;
  lensTextAlign: LensTextAlign;
  lensDrawBackground: boolean;
  lensEraseMode: LensEraseMode;
  lensHullPadding: number;
  lensPatchPadding: number;
  lensFillColor: string;
  lensFontFamily: string;
  lensFontWeight: number;
  lensTextColor: string;
  lensOutlineColor: string;
  lensOutlineScale: number;
  lensMinReadablePx: number;
  lensSupersample: number;
  lensJpegQuality: number;
  lensMaxSide: number;
  lensPersistCache: boolean;
}

export const LENS_RENDER_DEFAULTS = {
  lensMangaMode: true,
  lensBubbleShape: true,
  lensReflowHorizontal: 'auto' as LensReflowMode,
  lensMangaBoxGrowth: 1.45,
  lensMangaMinPx: 14,
  lensVerticalText: 'auto' as LensVerticalMode,
  lensFitToBox: true,
  lensKeepMinSize: false,
  lensLineSpacing: 1.25,
  lensTextAlign: 'auto' as LensTextAlign,
  lensDrawBackground: true,
  lensEraseMode: 'patch' as LensEraseMode,
  lensHullPadding: 0.45,
  lensPatchPadding: 1.0,
  lensFillColor: '',
  lensFontFamily: '',
  lensFontWeight: 400,
  lensTextColor: '',
  lensOutlineColor: '',
  lensOutlineScale: 1.0,
  lensMinReadablePx: 12,
  lensSupersample: 2,
};

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  interceptThumbs: true,
  wheelPaging: true,
  wheelAction: 'zoom',
  rtl: false,
  prefetchNext: true,
  cacheImages: true,
  ...CACHE_DEFAULTS,
  showThumbnails: true,
  animations: true,
  viewMode: 'single',
  firstPageSingle: true,
  autoWideSingle: true,
  autoLongPages: false,
  scrollSpeed: 60,
  shortcuts: { ...DEFAULT_SHORTCUTS },
  lensEnabled: true,
  lensTargetLang: 'ru',
  lensSourceLang: '',
  lensOcrLang: '',
  lensTileLongImages: 'auto',
  lensJpegQuality: 0.4,
  lensMaxSide: 1600,
  lensPersistCache: true,
  ...LENS_RENDER_DEFAULTS,
};

const VALID_VIEW_MODES = new Set<string>([
  'single',
  'double',
  'scroll-v',
  'scroll-h',
]);
const VALID_WHEEL_ACTIONS = new Set<string>(['zoom', 'page']);
const VALID_ERASE_MODES = new Set<string>(['patch', 'hull']);
const VALID_REFLOW_MODES = new Set<string>(['off', 'auto', 'on']);
const VALID_VERTICAL_MODES = new Set<string>(['auto', 'keep', 'horizontal']);
const VALID_TEXT_ALIGNS = new Set<string>(['auto', 'left', 'center', 'right']);
const VALID_TILE_MODES = new Set<string>(['auto', 'off']);
const VALID_FONT_WEIGHTS = new Set<number>([300, 400, 500, 600, 700, 800]);
const VALID_SUPERSAMPLES = new Set<number>([1, 2, 3]);
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function clampNum(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : typeof value === 'string' ? Number.parseFloat(value) : Number.NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function normHex(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return HEX_COLOR.test(trimmed) ? trimmed.toLowerCase() : '';
}

export function normalizeReaderSettings(raw: unknown): ReaderSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_READER_SETTINGS };
  }
  const obj = raw as Record<string, unknown>;
  const bool = (key: keyof ReaderSettings): boolean =>
    typeof obj[key] === 'boolean'
      ? (obj[key] as boolean)
      : (DEFAULT_READER_SETTINGS[key] as boolean);

  const viewMode: ReaderViewMode =
    obj.viewMode === 'scroll'
      ? 'scroll-v'
      : typeof obj.viewMode === 'string' && VALID_VIEW_MODES.has(obj.viewMode)
        ? (obj.viewMode as ReaderViewMode)
        : DEFAULT_READER_SETTINGS.viewMode;

  const wheelAction =
    typeof obj.wheelAction === 'string' && VALID_WHEEL_ACTIONS.has(obj.wheelAction)
      ? (obj.wheelAction as ReaderWheelAction)
      : DEFAULT_READER_SETTINGS.wheelAction;

  // Migrate legacy blur/solid values to 'hull'
  const lensEraseMode: LensEraseMode =
    obj.lensEraseMode === 'blur' || obj.lensEraseMode === 'solid'
      ? 'hull'
      : typeof obj.lensEraseMode === 'string' &&
          VALID_ERASE_MODES.has(obj.lensEraseMode)
        ? (obj.lensEraseMode as LensEraseMode)
        : DEFAULT_READER_SETTINGS.lensEraseMode;

  const lensReflowHorizontal: LensReflowMode =
    obj.lensReflowHorizontal === true
      ? 'on'
      : obj.lensReflowHorizontal === false
        ? 'off'
        : typeof obj.lensReflowHorizontal === 'string' &&
            VALID_REFLOW_MODES.has(obj.lensReflowHorizontal)
          ? (obj.lensReflowHorizontal as LensReflowMode)
          : DEFAULT_READER_SETTINGS.lensReflowHorizontal;

  const lensVerticalText: LensVerticalMode =
    typeof obj.lensVerticalText === 'string' &&
    VALID_VERTICAL_MODES.has(obj.lensVerticalText)
      ? (obj.lensVerticalText as LensVerticalMode)
      : DEFAULT_READER_SETTINGS.lensVerticalText;

  const lensTextAlign: LensTextAlign =
    typeof obj.lensTextAlign === 'string' &&
    VALID_TEXT_ALIGNS.has(obj.lensTextAlign)
      ? (obj.lensTextAlign as LensTextAlign)
      : DEFAULT_READER_SETTINGS.lensTextAlign;

  const lensTileLongImages: LensTileMode =
    typeof obj.lensTileLongImages === 'string' &&
    VALID_TILE_MODES.has(obj.lensTileLongImages)
      ? (obj.lensTileLongImages as LensTileMode)
      : DEFAULT_READER_SETTINGS.lensTileLongImages;

  const lensTargetLang =
    typeof obj.lensTargetLang === 'string' && obj.lensTargetLang.trim()
      ? obj.lensTargetLang.trim()
      : DEFAULT_READER_SETTINGS.lensTargetLang;

  const lensSourceLang =
    typeof obj.lensSourceLang === 'string' ? obj.lensSourceLang.trim() : '';

  const lensOcrLang =
    typeof obj.lensOcrLang === 'string' ? obj.lensOcrLang.trim() : '';

  const lensFontFamily =
    typeof obj.lensFontFamily === 'string' ? obj.lensFontFamily.trim() : '';

  const rawWeight = Math.round(clampNum(obj.lensFontWeight, DEFAULT_READER_SETTINGS.lensFontWeight, 300, 800));
  const lensFontWeight = VALID_FONT_WEIGHTS.has(rawWeight) ? rawWeight : DEFAULT_READER_SETTINGS.lensFontWeight;

  const rawSs = Math.round(clampNum(obj.lensSupersample, DEFAULT_READER_SETTINGS.lensSupersample, 1, 3));
  const lensSupersample = VALID_SUPERSAMPLES.has(rawSs) ? rawSs : DEFAULT_READER_SETTINGS.lensSupersample;
  const cacheImages = bool('cacheImages');
  const cacheValue = (key: keyof typeof CACHE_LIMITS) => {
    const { min, max } = CACHE_LIMITS[key];
    return Math.round(clampNum(obj[key], CACHE_DEFAULTS[key], min, max));
  };

  return {
    interceptThumbs: bool('interceptThumbs'),
    wheelPaging: bool('wheelPaging'),
    wheelAction,
    rtl: bool('rtl'),
    prefetchNext: bool('prefetchNext'),
    cacheImages,
    autoCache: cacheImages && bool('autoCache'),
    cacheAhead: cacheValue('cacheAhead'),
    cacheSizeMB: cacheValue('cacheSizeMB'),
    showThumbnails: bool('showThumbnails'),
    animations: bool('animations'),
    viewMode,
    firstPageSingle: bool('firstPageSingle'),
    autoWideSingle: bool('autoWideSingle'),
    autoLongPages: bool('autoLongPages'),
    scrollSpeed: Math.round(clampNum(obj.scrollSpeed, DEFAULT_READER_SETTINGS.scrollSpeed, 10, 300)),
    shortcuts: normalizeShortcuts(obj.shortcuts),
    lensEnabled: bool('lensEnabled'),
    lensTargetLang,
    lensSourceLang,
    lensOcrLang,
    lensTileLongImages,
    lensMangaMode: bool('lensMangaMode'),
    lensBubbleShape: bool('lensBubbleShape'),
    lensReflowHorizontal,
    lensMangaBoxGrowth: Math.round(clampNum(obj.lensMangaBoxGrowth, DEFAULT_READER_SETTINGS.lensMangaBoxGrowth, 1, 3) * 100) / 100,
    lensMangaMinPx: Math.round(clampNum(obj.lensMangaMinPx, DEFAULT_READER_SETTINGS.lensMangaMinPx, 0, 64)),
    lensVerticalText,
    lensFitToBox: bool('lensFitToBox'),
    lensKeepMinSize: bool('lensKeepMinSize'),
    lensLineSpacing: Math.round(clampNum(obj.lensLineSpacing, DEFAULT_READER_SETTINGS.lensLineSpacing, 0.8, 2) * 100) / 100,
    lensTextAlign,
    lensDrawBackground: bool('lensDrawBackground'),
    lensEraseMode,
    lensHullPadding: Math.round(clampNum(obj.lensHullPadding, DEFAULT_READER_SETTINGS.lensHullPadding, 0, 2) * 100) / 100,
    lensPatchPadding: Math.round(clampNum(obj.lensPatchPadding, DEFAULT_READER_SETTINGS.lensPatchPadding, 0, 3) * 100) / 100,
    lensFillColor: normHex(obj.lensFillColor),
    lensFontFamily,
    lensFontWeight,
    lensTextColor: normHex(obj.lensTextColor),
    lensOutlineColor: normHex(obj.lensOutlineColor),
    lensOutlineScale: Math.round(clampNum(obj.lensOutlineScale, DEFAULT_READER_SETTINGS.lensOutlineScale, 0, 8) * 10) / 10,
    lensMinReadablePx: Math.round(clampNum(obj.lensMinReadablePx, DEFAULT_READER_SETTINGS.lensMinReadablePx, 0, 64)),
    lensSupersample,
    lensJpegQuality: Math.round(clampNum(obj.lensJpegQuality, DEFAULT_READER_SETTINGS.lensJpegQuality, 0.1, 1) * 100) / 100,
    lensMaxSide: Math.round(clampNum(obj.lensMaxSide, DEFAULT_READER_SETTINGS.lensMaxSide, 400, 8000)),
    lensPersistCache: bool('lensPersistCache'),
  };
}

export function loadReaderSettings(): ReaderSettings {
  const raw = readModuleSetting<unknown>(
    READER_MODULE_ID,
    SETTINGS_KEY,
    DEFAULT_READER_SETTINGS,
  );
  return normalizeReaderSettings(raw);
}

export function saveReaderSettings(
  patch: Partial<ReaderSettings>,
): ReaderSettings {
  const next = normalizeReaderSettings({
    ...loadReaderSettings(),
    ...patch,
  });
  writeModuleSetting(READER_MODULE_ID, SETTINGS_KEY, next);
  return next;
}

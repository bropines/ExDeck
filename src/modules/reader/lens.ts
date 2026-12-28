import {
  cacheKey,
  clearCache,
  getCached,
  getRender,
  putCached,
  putRender,
  renderKey,
} from '@/vendor/lens/cache';
import { acquireSource, identify, markStrips, targetSize, type Source } from '@/vendor/lens/image';
import { askLens } from '@/vendor/lens/lens/ask';
import { tilingTag } from '@/vendor/lens/lens/tiles';
import { ocrOnly } from '@/vendor/lens/lens/translation';
import { renderToBlob, renderToCanvas } from '@/vendor/lens/render/canvas';
import { clearStored, getStored, putStored, storedStats, type Near } from '@/vendor/lens/store';
import type {
  CacheOptions,
  LensOptions,
  LensResult,
  RenderOptions,
} from '@/vendor/lens/types';
import { loadReaderSettings } from './settings';

type ActiveLensConfig = LensOptions & RenderOptions & CacheOptions;

const LENS_API_KEY = 'AIzaSyDr2UxVnv_U85AbhhY8XSHSIavUW0DC-sY';
const MB = 1024 * 1024;

function currentLensSettings(): ActiveLensConfig {
  const s = loadReaderSettings();
  return {
    targetLang: s.lensTargetLang || 'ru',
    sourceLang: s.lensSourceLang || '',
    ocrLang: s.lensOcrLang || '',
    region: 'US',
    timeZone: 'America/New_York',
    apiKey: LENS_API_KEY,
    timeoutMs: 60000,
    maxArea: 1500000,
    maxSide: s.lensMaxSide,
    tileLongImages: s.lensTileLongImages,
    jpegQuality: s.lensJpegQuality,
    fontFamily: s.lensFontFamily,
    fontWeight: s.lensFontWeight,
    textColor: s.lensTextColor,
    outlineColor: s.lensOutlineColor,
    fillColor: s.lensFillColor,
    drawBackground: s.lensDrawBackground,
    patchPadding: s.lensPatchPadding,
    verticalText: s.lensVerticalText,
    minReadablePx: s.lensMinReadablePx,
    supersample: s.lensSupersample,
    maxCanvasSide: 8000,
    mangaMinPx: s.lensMangaMinPx,
    mangaMode: s.lensMangaMode,
    mangaBoxGrowth: s.lensMangaBoxGrowth,
    outlineScale: s.lensOutlineScale,
    eraseMode: s.lensEraseMode,
    hullPadding: s.lensHullPadding,
    reflowHorizontal: s.lensReflowHorizontal,
    bubbleShape: s.lensBubbleShape,
    fitToBox: s.lensFitToBox,
    keepMinSize: s.lensKeepMinSize,
    lineSpacing: s.lensLineSpacing,
    textAlign: s.lensTextAlign,
    cacheBytes: 32 * MB,
    storeBytes: 32 * MB,
    persistCache: s.lensPersistCache,
  };
}

type DisplayListener = (draft: boolean) => void;
const displayListeners = new Set<DisplayListener>();

export function onLensDisplayChange(listener: DisplayListener): () => void {
  displayListeners.add(listener);
  return () => displayListeners.delete(listener);
}

export function notifyLensDisplayPreview(): void {
  for (const listener of displayListeners) listener(true);
}

export function notifyLensDisplayChanged(): void {
  for (const listener of displayListeners) listener(false);
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image for translation'));
    img.src = url;
  });
}

interface Pixels {
  source: Source;
  width: number;
  height: number;
  release(): void;
}

const MAX_PICTURES = 2;
const pictures = new Map<string, Promise<Pixels>>();
const pendingAnswers = new Map<string, Promise<LensResult>>();
// OCR without translation remains editable for recent pages but never
// satisfies a translation lookup or suppresses the user's next retry.
const recentOcr = new Map<string, LensResult>();
const MAX_LIVE_URLS = 24;
const liveUrls = new Map<string, string>();

function getPixels(url: string): Promise<Pixels> {
  const existing = pictures.get(url);
  if (existing) {
    pictures.delete(url);
    pictures.set(url, existing);
    return existing;
  }
  const loading = loadImage(url).then((element) =>
    acquireSource({ element, kind: 'img', url, pointable: true }),
  );
  loading.catch(() => pictures.delete(url));
  pictures.set(url, loading);
  while (pictures.size > MAX_PICTURES) {
    const oldest = pictures.keys().next();
    if (oldest.done) break;
    void pictures.get(oldest.value)?.then(
      (px) => setTimeout(() => px.release(), 30000),
      () => {},
    );
    pictures.delete(oldest.value);
  }
  return loading;
}

export class NothingToTranslate extends Error {}

function usableAnswer(result: LensResult | null): LensResult | null {
  return result && ocrOnly(result) ? null : result;
}

async function readAnswer(
  url: string,
  settings: ActiveLensConfig,
  pixels: Pixels,
): Promise<LensResult> {
  const key = cacheKey(url, settings);
  const size = { width: pixels.width, height: pixels.height };
  let result: LensResult | null = usableAnswer(getCached(key, settings, size));
  const identity = !result && settings.persistCache
    ? identify(pixels.source, pixels.width, pixels.height) : null;
  const tag = tilingTag(pixels.width, pixels.height, settings);
  const hash = identity?.hash ? identity.hash + tag : '';
  const target = targetSize(size.width, size.height, settings);
  const near: Near | undefined = identity?.face ? {
    ...size, face:identity.face, tag, size:Math.max(target.width, target.height),
    sample:boxes => markStrips(pixels.source, size.width, size.height, boxes),
  } : undefined;

  if (!result && hash && settings.persistCache) {
    result = usableAnswer(await getStored(hash, settings, near));
    if (result) putCached(key, result, settings, size);
  }
  if (!result) {
    result = await askLens(pixels.source, settings);
    if (ocrOnly(result)) {
      if (!recentOcr.has(key)) recentOcr.set(key, result);
      if (recentOcr.size > 8) recentOcr.delete(recentOcr.keys().next().value!);
      throw new NothingToTranslate('No translation returned');
    }
    putCached(key, result, settings, size);
    if (settings.persistCache && hash) {
      await putStored(hash, result, settings, near).catch(() => {});
    }
  }
  if (!result.blocks.length) {
    throw new NothingToTranslate('No text detected');
  }
  return result;
}

function getAnswer(
  url: string,
  settings: ActiveLensConfig,
  pixels: Pixels,
): Promise<LensResult> {
  const key = cacheKey(url, settings);
  const pending = pendingAnswers.get(key);
  if (pending) return pending;
  const task = readAnswer(url, settings, pixels).finally(() =>
    pendingAnswers.delete(key),
  );
  pendingAnswers.set(key, task);
  return task;
}

function displayedWidthOf(width: number, height: number): number {
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 800;
  const fitted = width * Math.min(1, vw / width, vh / height);
  return Math.max(100, Math.round(fitted / 50) * 50);
}

function revokeUnlessLive(url: string): void {
  for (const live of liveUrls.values()) {
    if (live === url) return;
  }
  URL.revokeObjectURL(url);
}

function reuseUrl(key: string): string | undefined {
  const url = liveUrls.get(key);
  if (url) {
    liveUrls.delete(key);
    liveUrls.set(key, url);
  }
  return url;
}

function keepUrl(key: string, blob: Blob): string {
  const existing = reuseUrl(key);
  if (existing) return existing;
  const url = URL.createObjectURL(blob);
  liveUrls.set(key, url);
  while (liveUrls.size > MAX_LIVE_URLS) {
    const oldest = liveUrls.entries().next();
    if (oldest.done) break;
    const [k, u] = oldest.value;
    liveUrls.delete(k);
    revokeUnlessLive(u);
  }
  return url;
}

// Editing only uses an existing answer. Never send an image to start an edit.
export function editableTranslation(url: string) {
  const settings = currentLensSettings();
  const key = cacheKey(url, settings);
  return getCached(key, settings) ?? recentOcr.get(key);
}

export async function renderTranslationCanvas(
  url: string,
  draft = false,
): Promise<HTMLCanvasElement> {
  const settings = currentLensSettings();
  if (draft) settings.supersample = 1;
  const pixels = await getPixels(url);
  const result = await getAnswer(url, settings, pixels);
  return renderToCanvas(
    pixels.source,
    pixels.width,
    pixels.height,
    result.blocks,
    settings,
    displayedWidthOf(pixels.width, pixels.height),
    result.edits,
  );
}

export async function translateImageToUrl(
  url: string,
  forceRefresh = false,
): Promise<string> {
  const settings = currentLensSettings();
  const pixels = await getPixels(url);
  const size = { width: pixels.width, height: pixels.height };
  const displayedWidth = displayedWidthOf(pixels.width, pixels.height);
  const result = await getAnswer(url, settings, pixels);
  const renderedKey = renderKey(cacheKey(url, settings), settings, displayedWidth, result.edits);

  if (!forceRefresh) {
    const live = reuseUrl(renderedKey);
    if (live) return live;
    const cachedBlob = getRender(renderedKey, settings, size);
    if (cachedBlob) return keepUrl(renderedKey, cachedBlob);
  }

  const blob = await renderToBlob(
    pixels.source,
    pixels.width,
    pixels.height,
    result.blocks,
    settings,
    displayedWidth,
    result.edits,
  );
  putRender(renderedKey, blob, settings, size);
  return keepUrl(renderedKey, blob);
}

export function getLensCacheStats(): Promise<{
  entries: number;
  bytes: number;
}> {
  return storedStats();
}

export async function clearLensTranslationCache(): Promise<{
  entries: number;
  bytes: number;
}> {
  const stats = await storedStats();
  clearCache();
  recentOcr.clear();
  await clearStored();
  for (const url of liveUrls.values()) {
    URL.revokeObjectURL(url);
  }
  liveUrls.clear();
  return stats;
}

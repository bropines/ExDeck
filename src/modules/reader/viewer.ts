import { gallerySource } from './gallerySource';
import { mountAutoCache } from './autoCache';
import { openFolderPanel, isFolderPanelOpen, closeFolderPanel } from './folderPanel';
import {
  RateLimitError,
  getRateLimitProfile,
  isRateLimited,
  onRateLimitChange,
} from '@/core/queue';
import { resolveLang, t } from '@/i18n';
import { markVisited } from '@/modules/tracker/store';
import {
  addKitStyles,
  button,
  el,
  lightbox,
  setActionState,
  setTooltip,
  svgEl,
  toast,
  tooltip,
  type LightboxHandle,
  type LightboxItem,
  type LightboxOrigin,
} from '@/ui/kit';
import {
  NothingToTranslate,
  onLensDisplayChange,
  renderTranslationCanvas,
  translateImageToUrl,
} from './lens';
import { imageClients } from '../imageClients';
import { nextGif } from './parser';
import { activeBlob, activePageUrl, makePageCacheKey, getGallerySessionCache } from './cache';
import { createLensPanel } from './lensPanel';
import { editableTranslation } from './lens';
import { openLensEditor } from './lensEditor';
import { commentChapters } from './chapters';
import type { ReaderPageEntry } from './parser';
import type { GalleryResolver } from './resolver';
import {
  saveReaderSettings,
  type ReaderSettings,
  type ReaderViewMode,
  type ReaderWheelAction,
} from './settings';
import {
  compositeSpreadCanvas,
  computeSpreadStep,
  getSpreadPartnerIndex,
  isWideImage,
} from './spread';
import { wheelPager } from './wheelPager';
import { actions, createAutoScroll, isLongPage } from './readingControls';
import { archivePanel } from './archivePanel';
import { deviceSettings, devicePanel, orientationKey, wakeManager, holdLoupe } from './readerDevice';
import { readingPanel } from './readingPanel';

const STYLE_ID = 'ehx-reader-lightbox';

const PLACEHOLDER_SRC =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
  );

const READER_CSS = `
@media (max-width: 1030px) {
  .__P__-reader-window .__P__-ui-lightbox__actions {
    left: max(12px,env(safe-area-inset-left));
    right: max(12px,env(safe-area-inset-right));
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
    scrollbar-width: thin;
    gap: 5px;
  }
  .__P__-reader-window .__P__-ui-lightbox__actions > * { flex: none; }
  .__P__-reader-window .__P__-ui-lightbox__actions > :last-child {
    position:sticky; right:0; z-index:2; margin-left:auto; box-shadow:-5px 0 0 #09090b;
  }
  .__P__-reader-window .__P__-ui-lightbox__counter {
    top: calc(max(16px,env(safe-area-inset-top)) + 48px);
  }
  .__P__-reader-window .__P__-reader-name {
    left: auto; right:max(16px,env(safe-area-inset-right));
    top:calc(max(16px,env(safe-area-inset-top)) + 48px);
  }
}
.__P__-reader-name {left:16px;top:56px}
.__P__-reader-status {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 92%, transparent);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  font-weight: 500;
  box-shadow: var(--__P__-shadow);
  pointer-events: none;
  white-space: nowrap;
}

.__P__-reader-status[hidden] {
  display: none;
}

.__P__-reader-status--error {
  border-color: var(--__P__-destructive);
  color: var(--__P__-destructive);
}

/* When Scroll mode is active inside native lightbox(), keep floating chrome & hide canvas/arrows/strip */
.__P__-reader-scroll-active .__P__-ui-zoom,
.__P__-reader-scroll-active .__P__-ui-lightbox__nav,
.__P__-reader-scroll-active .__P__-ui-lightbox__bottom {
  display: none !important;
}

.__P__-lb-scroll-vp {
  position: fixed;
  inset: 0;
  z-index: 1;
  display: block;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  scroll-behavior: auto;
}

.__P__-lb-scroll-vp[hidden] {
  display: none !important;
}

.__P__-lb-scroll-vp[data-layout="scroll-h"] {
  overflow-x: auto;
  overflow-y: hidden;
  white-space: nowrap;
}

.__P__-lb-scroll-canvas {
  box-sizing: border-box;
  margin: 0 auto;
  height: auto;
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 58px 12px 58px;
  width: 100%;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  height: 100%;
  min-width: 100%;
  vertical-align: top;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"][data-rtl="1"] {
  direction: rtl;
}

.__P__-lb-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  min-height: 85vh;
  background: rgba(17, 17, 20, 0.55);
  border-radius: 6px;
  overflow: hidden;
  direction: ltr;
  flex: 0 0 auto;
  box-sizing: border-box;
  transition: max-width 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot {
  max-width: var(--__P__-scroll-max-w, 100%);
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] .__P__-lb-slot {
  width: auto;
  min-width: 65vw;
  min-height: 0;
  height: calc(100vh - 36px);
  max-width: none;
}

.__P__-lb-slot--loaded {
  min-height: 0 !important;
  height: auto;
  background: transparent;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] .__P__-lb-slot--loaded {
  min-width: 0;
  width: auto;
  height: calc(100vh - 36px);
}

.__P__-lb-slot img {
  display: block;
  border-radius: 4px;
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot[data-ehx-zoom="fit"] img {
  max-width: 100%;
  max-height: 92vh;
  width: auto;
  height: auto;
  object-fit: contain;
}
.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot[data-ehx-zoom="fit"] img[data-long] {
  max-height: none;
  width: min(100%, 940px);
}

.__P__-lb-scroll-canvas[data-layout="scroll-v"] .__P__-lb-slot:not([data-ehx-zoom="fit"]) img {
  width: 100%;
  height: auto;
  max-width: 100%;
  max-height: none;
}

.__P__-lb-scroll-canvas[data-layout="scroll-h"] .__P__-lb-slot img {
  height: 100%;
  width: auto;
  max-width: none;
  max-height: 100%;
}

.__P__-lb-placeholder {
  font-size: 12px;
  color: var(--__P__-muted-foreground);
  padding: 36px 12px;
}

.__P__-lb-error {
  color: var(--__P__-destructive);
}

.__P__-lens-panel {
  position: fixed;
  right: 16px;
  top: 64px;
  width: 310px;
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  z-index: 25;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 94%, transparent);
  backdrop-filter: blur(12px);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: var(--__P__-font);
  font-size: 12px;
  box-sizing: border-box;
}

.__P__-lens-panel[hidden] {
  display: none !important;
}
.__P__-reading-panel {
  width: min(330px, calc(100vw - 32px));
  max-height: calc(100dvh - 82px);
  overscroll-behavior: contain;
  gap: 8px;
}
.__P__-reading-panel > * { flex-shrink: 0; }
.__P__-reading-panel .__P__-key-binding { min-width: 90px; }
.__P__-reading-hint { color: var(--__P__-muted-foreground); line-height: 1.4; }

.__P__-lens-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
}

.__P__-lens-panel-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.__P__-lens-panel-btn {
  width: 26px;
  height: 26px;
  min-width: 26px;
  padding: 0;
}

.__P__-lens-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-lens-group h4 {
  margin: 2px 0 0;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--__P__-muted-foreground);
}

.__P__-lens-row {
  transition: opacity 120ms ease;
}

.__P__-lens-row--inactive {
  opacity: 0.42;
}

.__P__-lens-row--check {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.__P__-lens-row--range {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
`;

function iconSvg(
  shapes: ReadonlyArray<
    readonly [keyof SVGElementTagNameMap, Record<string, string | number>]
  >,
): SVGSVGElement {
  const node = svgEl('svg', {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  for (const [tag, attrs] of shapes) {
    node.appendChild(svgEl(tag, attrs));
  }
  return node;
}

const ICONS = {
  keyboard: () => iconSvg([
    ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
    ['path', { d: 'M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8' }],
  ]),
  pause: () => iconSvg([['path', { d: 'M8 5v14M16 5v14', 'stroke-width': 4 }]]),
  double: () =>
    iconSvg([
      ['path', { d: 'M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z' }],
      ['path', { d: 'M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z' }],
    ]),
  offset: () =>
    iconSvg([
      ['path', { d: 'M5 12h14' }],
      ['path', { d: 'M12 5v14' }],
    ]),
  scrollV: () =>
    iconSvg([
      ['rect', { x: 4, y: 3, width: 9, height: 8, rx: 1.5 }],
      ['rect', { x: 4, y: 13, width: 9, height: 8, rx: 1.5 }],
      ['path', { d: 'M18 4v16' }],
      ['path', { d: 'm15 17 3 3 3-3' }],
    ]),
  scrollH: () =>
    iconSvg([
      ['rect', { x: 3, y: 4, width: 8, height: 9, rx: 1.5 }],
      ['rect', { x: 13, y: 4, width: 8, height: 9, rx: 1.5 }],
      ['path', { d: 'M4 18h16' }],
      ['path', { d: 'm17 15 3 3-3 3' }],
    ]),
  translate: () =>
    iconSvg([
      ['path', { d: 'm5 8 6 6' }],
      ['path', { d: 'm4 14 6-6 2-3' }],
      ['path', { d: 'M2 5h12' }],
      ['path', { d: 'M7 2h1' }],
      ['path', { d: 'm22 22-5-10-5 10' }],
      ['path', { d: 'M14 18h6' }],
    ]),
  sliders: () =>
    iconSvg([
      ['line', { x1: 4, y1: 21, x2: 4, y2: 14 }],
      ['line', { x1: 4, y1: 10, x2: 4, y2: 3 }],
      ['line', { x1: 12, y1: 21, x2: 12, y2: 12 }],
      ['line', { x1: 12, y1: 8, x2: 12, y2: 3 }],
      ['line', { x1: 20, y1: 21, x2: 20, y2: 16 }],
      ['line', { x1: 20, y1: 12, x2: 20, y2: 3 }],
      ['line', { x1: 1, y1: 14, x2: 7, y2: 14 }],
      ['line', { x1: 9, y1: 8, x2: 15, y2: 8 }],
      ['line', { x1: 17, y1: 16, x2: 23, y2: 16 }],
    ]),
  wheel: () =>
    iconSvg([
      ['rect', { x: 6, y: 2, width: 12, height: 20, rx: 6 }],
      ['line', { x1: 12, y1: 6, x2: 12, y2: 10 }],
    ]),
  rtl: () =>
    iconSvg([
      ['path', { d: 'm17 2 4 4-4 4' }],
      ['path', { d: 'M3 11v-1a4 4 0 0 1 4-4h14' }],
      ['path', { d: 'm7 22-4-4 4-4' }],
      ['path', { d: 'M21 13v1a4 4 0 0 1-4 4H3' }],
    ]),
  reload: () =>
    iconSvg([
      ['path', { d: 'M21 12a9 9 0 1 1-2.64-6.36' }],
      ['path', { d: 'M21 3v6h-6' }],
    ]),
  external: () =>
    iconSvg([
      ['path', { d: 'M15 3h6v6' }],
      ['path', { d: 'M10 14 21 3' }],
      ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
    ]),
  download: () =>
    iconSvg([
      ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }],
      ['polyline', { points: '7 10 12 15 17 10' }],
      ['line', { x1: 12, y1: 15, x2: 12, y2: 3 }],
    ]),
};

function loadHtmlImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = url;
  });
}

function toLightboxItem(entry: ReaderPageEntry): LightboxItem<ReaderPageEntry> {
  return {
    src: entry.resolvedSrc || PLACEHOLDER_SRC,
    thumb: entry.thumbSrc,
    width: entry.width,
    height: entry.height,
    alt: `Page ${entry.page}`,
    data: entry,
  };
}

let activeBox: LightboxHandle<ReaderPageEntry> | null = null;

export function closeActiveReader(): void {
  if (!activeBox) return;
  const box = activeBox;
  activeBox = null;
  box.close();
}

export const closeActiveLightbox = closeActiveReader;

export interface OpenGalleryLightboxOptions {
  resolver: GalleryResolver;
  startIndex: number;
  galleryKey: string | null;
  origin?: LightboxOrigin<ReaderPageEntry>;
  settings: ReaderSettings;
}

export function openGalleryLightbox(opts: OpenGalleryLightboxOptions): void {
  closeActiveReader();
  addKitStyles(STYLE_ID, READER_CSS);

  const { resolver, galleryKey, settings } = opts;
  if (resolver.pages.length === 0) return;

  let autoCache: ReturnType<typeof mountAutoCache> | undefined;
  const source = galleryKey ? gallerySource(resolver, () => {
    if (disposed) return;
    syncItemsWithResolver();
    if (scrollBuilt) appendScrollSlots();
  }) : null;
  const device=deviceSettings();
  const orientationMode = ():ReaderViewMode => {
    const mode=device[orientationKey()];
    return mode==='default'?settings.viewMode:mode;
  };
  let viewMode: ReaderViewMode = orientationMode();
  let refreshWake: (()=>Promise<void>) | undefined;
  const filename=el('div',{className:'ehx-reader-name'});
  filename.style.cssText='position:fixed;z-index:10;max-width:min(360px,55vw);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none;color:white;background:#111b;padding:4px 8px;font-size:12px;border-radius:6px';
  filename.hidden=true;
  let wheelAction: ReaderWheelAction = settings.wheelAction;
  let rtl = settings.rtl;
  let offset = 0;
  let translateMode = false;
  let showingSpread = false;
  let renderToken = 0;
  let currentHasPartner = false;
  let scrollZoomPct = 0; // 0 = Fit
  let currentScrollIdx = Math.max(
    0,
    Math.min(resolver.pages.length - 1, opts.startIndex),
  );
  let wheelAbort: AbortController | null = null;
  let progressTimer: ReturnType<typeof setTimeout> | null = null;
  let reloadingNl = false;
  let disposed = false;
  let manualMode = device[orientationKey()]!=='default';
  const ru = resolveLang() === 'ru';
  const controlsTitle = ru ? 'Управление чтением' : 'Reading controls';
  const slideLabel = ru ? 'Слайд-шоу' : 'Slideshow';
  let panel: ReturnType<typeof readingPanel> | undefined;
  let controlsBtn: HTMLButtonElement | null = null;

  const isScrollMode = (m: ReaderViewMode) => m === 'scroll-v' || m === 'scroll-h';

  const items: LightboxItem<ReaderPageEntry>[] = resolver.pages.map(toLightboxItem);
  const clampedStart = Math.max(0, Math.min(items.length - 1, opts.startIndex));

  const statusPill = el('div', { className: 'ehx-reader-status' });
  statusPill.hidden = true;

  const showStatus = (message: string, isError = false): void => {
    statusPill.textContent = message;
    statusPill.classList.toggle('ehx-reader-status--error', isError);
    statusPill.hidden = false;
  };

  const hideStatus = (): void => {
    statusPill.hidden = true;
    statusPill.classList.remove('ehx-reader-status--error');
  };

  // Scroll container mounted INSIDE lightbox()'s root element (preserving native floating chrome!)
  const scrollVp = el('div', { className: 'ehx-lb-scroll-vp' });
  const scrollCanvas = el('div', { className: 'ehx-lb-scroll-canvas' });
  scrollVp.hidden = true;
  scrollVp.appendChild(scrollCanvas);

  const slotNodes: HTMLElement[] = [];
  const slotImgs = new Map<number, HTMLImageElement>();
  const slotOrigSrc = new Map<number, string>();
  const loadingSlots = new Set<number>();
  const failedSlots = new Set<number>();
  const translatingSlots = new Set<number>();
  const visibleIndices = new Set<number>();
  let scrollPumping = false;
  let scrollObserving = false;
  let scrollBuilt = false;

  let box: LightboxHandle<ReaderPageEntry> | null = null;
  let nativeLinkBtn: HTMLAnchorElement | null = null;
  let downloadBtn: HTMLAnchorElement | null = null;
  let doubleBtn: HTMLButtonElement | null = null;
  let offsetBtn: HTMLButtonElement | null = null;
  let scrollVBtn: HTMLButtonElement | null = null;
  let scrollHBtn: HTMLButtonElement | null = null;
  let wheelBtn: HTMLButtonElement | null = null;
  let rtlBtn: HTMLButtonElement | null = null;
  let translateBtn: HTMLButtonElement | null = null;
  let editBtn: HTMLButtonElement | undefined;
  let editor: ReturnType<typeof openLensEditor> | undefined;
  // The lightbox swallows keydown events during window capture, before the textarea.
  const editorKeys = (ev: KeyboardEvent) => {
    if (isFolderPanelOpen() && !ev.isComposing) {
      ev.stopImmediatePropagation();
      if (ev.key==='Escape') {ev.preventDefault();closeFolderPanel()}
      return;
    }
    if (!editor?.dialog.open || ev.isComposing) return;
    ev.stopImmediatePropagation();
    if (ev.key === 'Escape' || ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter')) {
      ev.preventDefault();
      if (ev.repeat) return;
      if (ev.key === 'Escape') editor.dialog.close();
      else editor.save();
    }
  };
  let lensPanelBtn: HTMLButtonElement | null = null;
  let lensPanelEl: HTMLElement | null = null;
  let lensPanelOpen = false;
  let peekingOriginal = false;
  let unsubLensDisplay: (() => void) | null = null;
  let peekAbort: AbortController | null = null;

  const auto = createAutoScroll({
    viewport:scrollVp,
    horizontal:() => viewMode === 'scroll-h',
    speed:() => settings.scrollSpeed,
    canRun:() => !disposed && isScrollMode(viewMode) && !failedSlots.has(currentScrollIdx),
    ready:() => !!slotImgs.get(currentScrollIdx)?.naturalWidth,
    onChange:running => {
      if (!controlsBtn) return;
      const label = running ? (ru ? 'Остановить прокрутку' : 'Stop auto-scroll') : controlsTitle;
      controlsBtn.querySelector('svg')?.replaceWith(running ? ICONS.pause() : ICONS.keyboard());
      controlsBtn.setAttribute('aria-label', label);
      setTooltip(controlsBtn, label);
      setActionState(controlsBtn, running);
    },
  });

  const syncLinks = (entry: ReaderPageEntry | undefined): void => {
    if (!entry) return;
    const blob = activeBlob(makePageCacheKey(entry.gid,entry.page,entry.imgkey));
    if(blob?.type==='image/gif')entry.originalType='gif';
    const gif = entry.originalType==='gif' || /\.gif$/i.test(entry.filename??'');
    filename.textContent=(gif?'GIF · ':'')+(entry.filename || (gif?'#'+entry.page:''));
    filename.hidden=!device.filename || !filename.textContent;
    if (nativeLinkBtn) nativeLinkBtn.href = entry.pageUrl;
    if (downloadBtn) {
      downloadBtn.href = entry.fullImgUrl || entry.resolvedSrc || entry.pageUrl;
      if(entry.filename && downloadBtn.href.startsWith('blob:')) downloadBtn.download=entry.filename;
      else downloadBtn.removeAttribute('download');
    }
  };

  const position = (idx: number): string =>
    `${resolver.pages[idx]?.page ?? idx + 1} / ${resolver.getTotalPages()}`;
  const syncFloatingCounter = (idx: number): void => {
    const counterEl = box?.element()?.querySelector<HTMLElement>('.ehx-ui-lightbox__counter');
    if (counterEl) {
      counterEl.textContent = position(idx);
      counterEl.hidden = resolver.getTotalPages() < 2;
    }
  };

  const scheduleProgress = (pageNumber: number): void => {
    if (!galleryKey || pageNumber <= 0) return;
    autoCache?.go(pageNumber);
    if (progressTimer !== null) clearTimeout(progressTimer);
    progressTimer = setTimeout(() => {
      progressTimer = null;
      markVisited(galleryKey, {
        lastPage: pageNumber,
        totalPages: resolver.getTotalPages(),
      });
    }, 1500);
  };

  const updateScrollZoom = (nextPct: number) => {
    scrollZoomPct =
      nextPct === 0 ? 0 : Math.max(40, Math.min(200, Math.round(nextPct)));
    const mode = scrollZoomPct === 0 ? 'fit' : 'custom';
    scrollCanvas.style.setProperty(
      '--ehx-scroll-max-w',
      scrollZoomPct === 0 ? '100%' : `${scrollZoomPct}vw`,
    );
    for (const slot of slotNodes) slot.dataset.ehxZoom = mode;
  };

  const translateSlotIfNeeded = async (idx: number, forceRefresh = false): Promise<void> => {
    if (!translateMode || disposed) return;
    const img = slotImgs.get(idx);
    const orig = slotOrigSrc.get(idx);
    if (!img || !orig || translatingSlots.has(idx)) return;
    translatingSlots.add(idx);
    try {
      const translatedUrl = await translateImageToUrl(orig, forceRefresh);
      if (disposed || !translateMode) return;
      if (slotImgs.get(idx) === img) img.src = translatedUrl;
    } catch (err) {
      if (!(err instanceof NothingToTranslate)) {
        toast({
          title: err instanceof Error ? err.message : t('reader.lensTranslate'),
          variant: 'destructive',
          duration: 2400,
        });
      }
    } finally {
      translatingSlots.delete(idx);
    }
  };

  const restoreOriginalSlots = () => {
    for (const [idx, img] of slotImgs.entries()) {
      const orig = slotOrigSrc.get(idx);
      if (orig && img.src !== orig) img.src = orig;
    }
  };

  const loadSlot = async (idx: number): Promise<void> => {
    if (disposed || loadingSlots.has(idx) || slotImgs.has(idx)) return;
    const slot = slotNodes[idx];
    const entry = resolver.pages[idx];
    if (!slot || !entry) return;
    loadingSlots.add(idx);
    try {
      const resolved = await resolver.resolvePage(idx);
      if (disposed || !resolved.resolvedSrc) return;
      items[idx] = toLightboxItem(resolved);
      if(idx===currentScrollIdx) syncLinks(resolved);
      const img = document.createElement('img');
      img.alt = `Page ${resolved.page}`;
      img.loading = 'eager';
      const loaded = new Promise<void>((res, reject) => {
        img.addEventListener('load', () => res(), { once: true });
        img.addEventListener('error', () => reject(new Error('Invalid image')), { once: true });
      });
      img.src = resolved.resolvedSrc;
      slot.replaceChildren(img);
      slotImgs.set(idx, img);
      slotOrigSrc.set(idx, resolved.resolvedSrc);
      await loaded;
      if (disposed || slotImgs.get(idx) !== img) return;
      img.toggleAttribute('data-long', settings.autoLongPages && isLongPage(img.naturalWidth, img.naturalHeight));
      slot.classList.add('ehx-lb-slot--loaded');
      failedSlots.delete(idx);
      if (translateMode) void translateSlotIfNeeded(idx);
    } catch (err) {
      if (disposed) return;
      // Do not immediately retry a failed page forever while it remains visible.
      failedSlots.add(idx);
      slotImgs.delete(idx);
      slotOrigSrc.delete(idx);
      slot.classList.remove('ehx-lb-slot--loaded');
      const msg =
        err instanceof RateLimitError
          ? err.message
          : `${t('reader.loadingPage')} ${entry.page} failed`;
      slot.replaceChildren(
        el('div', { className: 'ehx-lb-placeholder ehx-lb-error', textContent: msg }),
      );
    } finally {
      loadingSlots.delete(idx);
    }
  };

  const pumpScrollLoads = async (): Promise<void> => {
    if (scrollPumping || disposed || !isScrollMode(viewMode)) return;
    scrollPumping = true;
    try {
      while (!disposed && isScrollMode(viewMode) && !isRateLimited()) {
        const lookahead = getRateLimitProfile() === 'safe' ? 0 : 2;
        const candidates = new Set<number>([currentScrollIdx, ...visibleIndices]);
        for (let d = 1; d <= lookahead; d += 1) {
          const next = currentScrollIdx + d;
          if (next < resolver.pages.length) candidates.add(next);
        }
        const pending = Array.from(candidates)
          .filter(
            (i) =>
              i >= 0 &&
              i < resolver.pages.length &&
              Math.abs(i - currentScrollIdx) <= 3 &&
              !failedSlots.has(i) &&
              !slotImgs.has(i) &&
              !loadingSlots.has(i),
          )
          .sort((a, b) => {
            const aAhead = a >= currentScrollIdx ? 0 : 1;
            const bAhead = b >= currentScrollIdx ? 0 : 1;
            if (aAhead !== bAhead) return aAhead - bAhead;
            return Math.abs(a - currentScrollIdx) - Math.abs(b - currentScrollIdx);
          });
        const nextIdx = pending[0];
        if (nextIdx === undefined) break;
        await loadSlot(nextIdx);
        void resolver.loadMoreThumbPagesIfNeeded(nextIdx).then((added) => {
          if (added && !disposed) {
            appendScrollSlots();
            syncItemsWithResolver();
          }
        });
      }
    } finally {
      scrollPumping = false;
    }
  };

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      for (const obs of entries) {
        const idx = Number.parseInt(
          (obs.target as HTMLElement).dataset.ehxIdx || '-1',
          10,
        );
        if (idx < 0) continue;
        if (obs.isIntersecting) {
          visibleIndices.add(idx);
          failedSlots.delete(idx);
        } else visibleIndices.delete(idx);
      }
      if (isScrollMode(viewMode) && visibleIndices.size > 0) {
        void pumpScrollLoads();
      }
    },
    { root: scrollVp, rootMargin: '250px 250px', threshold: 0.01 },
  );

  const inViewport = new Set<number>();
  const currentObserver = new IntersectionObserver(
    (entries) => {
      if (!isScrollMode(viewMode)) return;
      for (const obs of entries) {
        const idx = Number.parseInt(
          (obs.target as HTMLElement).dataset.ehxIdx || '-1',
          10,
        );
        if (idx < 0) continue;
        if (obs.isIntersecting) inViewport.add(idx);
        else inViewport.delete(idx);
      }
      // Tall strips may never hit a 35% intersection ratio. Count visible pixels
      // so that a sliver of the next page doesn't steal progress or pause playback.
      const horizontal = viewMode === 'scroll-h';
      const bounds = scrollVp.getBoundingClientRect();
      let idx = currentScrollIdx;
      let best = 0;
      for (const candidate of inViewport) {
        const rect = slotNodes[candidate]?.getBoundingClientRect();
        if (!rect) continue;
        const visible = horizontal
          ? Math.min(bounds.right, rect.right) - Math.max(bounds.left, rect.left)
          : Math.min(bounds.bottom, rect.bottom) - Math.max(bounds.top, rect.top);
        if (visible > best) {
          best = visible;
          idx = candidate;
        }
      }
      if (!best) return;
      currentScrollIdx = idx;
      syncFloatingCounter(idx);
      const entry = resolver.pages[idx];
      syncLinks(entry);
      if (entry) scheduleProgress(entry.page);
      void pumpScrollLoads();
    },
    { root: scrollVp, threshold: [0, 0.35, 0.5, 0.65] },
  );

  const appendScrollSlots = () => {
    for (let i = slotNodes.length; i < resolver.pages.length; i += 1) {
      const entry = resolver.pages[i];
      if (!entry) continue;
      const slot = el(
        'div',
        {
          className: 'ehx-lb-slot',
          dataset: {
            ehxIdx: String(i),
            ehxZoom: scrollZoomPct === 0 ? 'fit' : 'custom',
          },
        },
        [
          el('div', {
            className: 'ehx-lb-placeholder',
            textContent: `${t('reader.loadingPage')} ${entry.page}...`,
          }),
        ],
      );
      slotNodes.push(slot);
      scrollCanvas.appendChild(slot);
      if (scrollObserving) {
        visibilityObserver.observe(slot);
        currentObserver.observe(slot);
      }
    }
  };

  const syncModeUI = () => {
    const root = box?.element();
    const scrollActive = isScrollMode(viewMode);
    if (root) {
      root.classList.toggle('ehx-reader-scroll-active', scrollActive);
    }
    scrollVp.hidden = !scrollActive;
    if (doubleBtn) setActionState(doubleBtn, viewMode === 'double');
    if (offsetBtn) offsetBtn.hidden = viewMode !== 'double';
    if (scrollVBtn) setActionState(scrollVBtn, viewMode === 'scroll-v');
    if (scrollHBtn) setActionState(scrollHBtn, viewMode === 'scroll-h');
    if (wheelBtn) wheelBtn.hidden = scrollActive;
    const slide = box?.toolbar()?.querySelector<HTMLButtonElement>(`[aria-label="${slideLabel}"]`);
    if (slide) slide.hidden = scrollActive;
  };

  const activateScrollMode = (startIdx: number) => {
    currentScrollIdx = Math.max(0, Math.min(resolver.pages.length - 1, startIdx));
    if (!scrollBuilt) {
      scrollBuilt = true;
      appendScrollSlots();
    }
    scrollVp.dataset.layout = viewMode;
    scrollVp.dir = viewMode === 'scroll-h' && rtl ? 'rtl' : 'ltr';
    scrollCanvas.dataset.layout = viewMode;
    scrollCanvas.dataset.rtl = rtl ? '1' : '0';
    updateScrollZoom(scrollZoomPct);
    hideStatus();
    syncModeUI();
    syncFloatingCounter(currentScrollIdx);

    const target = slotNodes[currentScrollIdx];
    if (target) target.scrollIntoView({ block: 'start', inline: 'center' });

    requestAnimationFrame(() => {
      if (disposed || !isScrollMode(viewMode)) return;
      if (target) target.scrollIntoView({ block: 'start', inline: 'center' });
      if (!scrollObserving) {
        scrollObserving = true;
        for (const slot of slotNodes) {
          visibilityObserver.observe(slot);
          currentObserver.observe(slot);
        }
      }
      if (translateMode) {
        void translateSlotIfNeeded(currentScrollIdx);
        void translateSlotIfNeeded(currentScrollIdx + 1);
      }
      void pumpScrollLoads();
    });
  };

  const setViewMode = (next: ReaderViewMode, persist = true) => {
    auto.stop();
    box?.pause();
    const prevScroll = isScrollMode(viewMode);
    const nextScroll = isScrollMode(next);
    const anchorIdx = prevScroll ? currentScrollIdx : (box?.index() ?? clampedStart);

    viewMode = next;
    if (persist) {
      manualMode = true;
      if(device[orientationKey()]==='default') {
        settings.viewMode=next;
        saveReaderSettings({ viewMode:next });
      }
    }

    if (nextScroll) {
      renderToken += 1;
      activateScrollMode(anchorIdx);
    } else {
      inViewport.clear();
      syncModeUI();
      if (box && box.isOpen()) {
        if (prevScroll) {
          box.go(anchorIdx);
          box.view()?.resize();
        } else {
          recomposeCurrent();
        }
      }
    }
  };

  const stepPage = (direction: 1 | -1): void => {
    auto.stop();
    if (!box || !box.isOpen()) return;
    if (isScrollMode(viewMode)) {
      const nextIdx = Math.max(
        0,
        Math.min(resolver.pages.length - 1, currentScrollIdx + direction),
      );
      currentScrollIdx = nextIdx;
      slotNodes[nextIdx]?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'center',
      });
      syncFloatingCounter(nextIdx);
      return;
    }
    const idx = box.index();
    const total = items.length;
    if (viewMode === 'double') {
      const nextIdx = computeSpreadStep(idx, direction, total, {
        firstPageSingle: settings.firstPageSingle,
        offset,
        hasPartner: currentHasPartner,
      });
      if (nextIdx !== idx) box.go(nextIdx);
      return;
    }
    if (direction > 0) box.next();
    else box.prev();
  };

  const composeDisplay = async (
    idx: number,
    img: HTMLImageElement,
    draft = false,
  ): Promise<void> => {
    if (!box || !box.isOpen() || box.index() !== idx || isScrollMode(viewMode)) return;
    const token = ++renderToken;
    currentHasPartner = false;

    const primaryEntry = resolver.pages[idx];
    const primarySrc = primaryEntry?.resolvedSrc || img.src;
    if (!primarySrc || primarySrc === PLACEHOLDER_SRC) {
      box.setDisplay(null);
      return;
    }

    const wantDouble = viewMode === 'double';
    const currentIsWide =
      settings.autoWideSingle && isWideImage(img.naturalWidth, img.naturalHeight);
    const partnerIdx = wantDouble
      ? getSpreadPartnerIndex(idx, resolver.pages.length, {
          firstPageSingle: settings.firstPageSingle,
          offset,
          currentIsWide,
        })
      : null;

    if (!wantDouble && (!translateMode || peekingOriginal)) {
      if (showingSpread) {
        showingSpread = false;
        box.view()?.setSource(img, {
          size: { width: img.naturalWidth || img.width, height: img.naturalHeight || img.height },
          transition: { type: 'fade' },
        });
      }
      box.setDisplay(null);
      return;
    }

    if (translateMode && !peekingOriginal && !draft) showStatus(t('reader.lensTranslating'));

    let partnerImg: HTMLImageElement | null = null;
    let partnerSrc: string | null = null;

    if (partnerIdx !== null) {
      try {
        const partnerEntry = await resolver.resolvePage(partnerIdx);
        if (token !== renderToken || !box.isOpen() || box.index() !== idx) return;
        if (partnerEntry.resolvedSrc) {
          items[partnerIdx] = toLightboxItem(partnerEntry);
          const loadedPartner = await loadHtmlImage(partnerEntry.resolvedSrc);
          if (token !== renderToken || !box.isOpen() || box.index() !== idx) return;
          const nextWide =
            settings.autoWideSingle &&
            isWideImage(loadedPartner.naturalWidth, loadedPartner.naturalHeight);
          if (!nextWide) {
            partnerImg = loadedPartner;
            partnerSrc = partnerEntry.resolvedSrc;
            currentHasPartner = true;
          }
        }
      } catch {
        // Fall back to single page
      }
    }

    let primaryDrawable: HTMLImageElement | HTMLCanvasElement = img;
    let partnerDrawable: HTMLImageElement | HTMLCanvasElement | null = partnerImg;

    if (translateMode && !peekingOriginal) {
      try {
        primaryDrawable = await renderTranslationCanvas(primarySrc, draft);
      } catch (err) {
        if (token !== renderToken || !box.isOpen()) return;
        if (err instanceof NothingToTranslate && !partnerImg) {
          hideStatus();
          toast({ title: t('reader.lensNoText'), duration: 2000 });
          box.setDisplay(null);
          return;
        }
      }
      if (partnerImg && partnerSrc) {
        try {
          partnerDrawable = await renderTranslationCanvas(partnerSrc, draft);
        } catch {
          // Keep original partner
        }
      }
      if (token !== renderToken || !box.isOpen() || box.index() !== idx) return;
      hideStatus();
    }

    if (partnerDrawable) {
      const spread = compositeSpreadCanvas(primaryDrawable, partnerDrawable, rtl);
      showingSpread = true;
      box.setDisplay(null);
      box.view()?.setSource(spread, {
        size: { width: spread.width, height: spread.height },
        transition: { type: 'fade' },
      });
    } else {
      if (showingSpread) {
        showingSpread = false;
        box.view()?.setSource(img, {
          size: { width: img.naturalWidth || img.width, height: img.naturalHeight || img.height },
          transition: { type: 'fade' },
        });
      }
      box.setDisplay(primaryDrawable !== img ? primaryDrawable : null);
    }
  };

  const recomposeCurrent = (draft = false): void => {
    if (!box || !box.isOpen() || isScrollMode(viewMode)) return;
    const img = box.image();
    if (!img || !box.loaded() || img.src === PLACEHOLDER_SRC) return;
    void composeDisplay(box.index(), img, draft);
  };

  const toggleLensPanel = (force?: boolean): void => {
    if (!settings.lensEnabled || !box) return;
    const next = force !== undefined ? force : !lensPanelOpen;
    lensPanelOpen = next;
    if (lensPanelBtn) setActionState(lensPanelBtn, next);
    if (next) {
      if (!lensPanelEl) {
        lensPanelEl = createLensPanel(() => toggleLensPanel(false));
        box.element()?.appendChild(lensPanelEl);
      }
      lensPanelEl.hidden = false;
    } else if (lensPanelEl) {
      lensPanelEl.hidden = true;
    }
  };

  const handleReloadNl = async (): Promise<void> => {
    if (!box || !box.isOpen() || reloadingNl) return;
    const idx = isScrollMode(viewMode) ? currentScrollIdx : box.index();
    const entry = resolver.pages[idx];
    if (!entry) return;
    reloadingNl = true;
    showStatus(`${t('reader.loadingPage')} ${entry.page}...`);
    try {
      const updated = await resolver.resolvePage(idx, { forceNl: true });
      if (!box.isOpen()) return;
      if (updated.resolvedSrc) {
        items[idx] = toLightboxItem(updated);
        syncLinks(updated);
        if (isScrollMode(viewMode)) {
          slotImgs.delete(idx);
          slotOrigSrc.delete(idx);
          slotNodes[idx]?.classList.remove('ehx-lb-slot--loaded');
          void loadSlot(idx);
        } else if (box.index() === idx) {
          box.setItems(items, idx);
        }
      }
      hideStatus();
    } catch (err) {
      const msg =
        err instanceof RateLimitError
          ? err.message
          : err instanceof Error
            ? err.message
            : t('reader.reloadNl');
      showStatus(msg, true);
      toast({ title: msg, variant: 'destructive' });
    } finally {
      reloadingNl = false;
    }
  };

  const syncItemsWithResolver = (): void => {
    if (!box || !box.isOpen()) return;
    if (resolver.pages.length <= items.length) return;
    for (let i = items.length; i < resolver.pages.length; i += 1) {
      const p = resolver.pages[i];
      if (p) items.push(toLightboxItem(p));
    }
    if (!isScrollMode(viewMode)) {
      box.setItems(items, box.index());
    }
  };

  const toggleTranslate = (): void => {
    if (!settings.lensEnabled) return;
    translateMode = !translateMode;
    if (editBtn) editBtn.hidden = !translateMode;
    if (translateBtn) setActionState(translateBtn, translateMode);
    if (isScrollMode(viewMode)) {
      if (translateMode) {
        void translateSlotIfNeeded(currentScrollIdx);
        void translateSlotIfNeeded(currentScrollIdx + 1);
      } else {
        restoreOriginalSlots();
      }
    } else {
      recomposeCurrent();
    }
  };

  const toggleAuto = () => {
    if (auto.running()) return auto.stop();
    if (isRateLimited()) return;
    if (!isScrollMode(viewMode)) setViewMode('scroll-v', false);
    auto.start();
  };
  const toggleControls = () => {
    if (auto.running()) return auto.stop();
    if (panel) return panel.close();
    const root = box?.element();
    if (!controlsBtn || !root) return;
    toggleLensPanel(false);
    box?.pause();
    const wasAutoLong = settings.autoLongPages;
    controlsBtn.setAttribute('aria-expanded', 'true');
    const folder=button({label:t('reader.downloadFolder'),variant:'outline',size:'sm'});
    folder.onclick=()=>{if(source) openFolderPanel(source)};
    const archive=archivePanel(resolver,rtl,ru,()=>{
      if(disposed) return;
      syncItemsWithResolver();
      if(scrollBuilt) appendScrollSlots();
    });
    let selected=device[orientationKey()];
    const display=devicePanel(device,ru,()=>{
      void refreshWake?.();
      if(selected!==device[orientationKey()]) {
        selected=device[orientationKey()];
        manualMode=selected!=='default';
        setViewMode(orientationMode(),false);
      }
      syncLinks(resolver.pages[isScrollMode(viewMode)?currentScrollIdx:box?.index()??0]);
    });
    const currentIndex=()=>isScrollMode(viewMode)?currentScrollIdx:box?.index()??0;
    const clients=imageClients(()=>{
      const entry=resolver.pages[currentIndex()];
      if(!entry)return;
      const blob=activeBlob(makePageCacheKey(entry.gid,entry.page,entry.imgkey));
      const url=getGallerySessionCache(entry.gid).pages.get(entry.page)?.resolvedSrc||entry.resolvedSrc||'';
      if(url||blob)return {url,name:entry.filename,blob};
    },ru);
    const jump=(idx:number)=>{
      if (!isScrollMode(viewMode)) return box?.go(idx);
      currentScrollIdx = idx;
      slotNodes[idx]?.scrollIntoView({block:'start',inline:'center'});
    };
    const gifIndex=nextGif(resolver.pages,currentIndex());
    const gif=button({label:(ru?'Следующий GIF':'Next GIF')+' · #'+resolver.pages[gifIndex]?.page,
      variant:'outline',size:'sm',onClick:()=>{panel?.close();jump(gifIndex)}});
    panel = readingPanel({
      extras:[...(gifIndex<0?[]:[gif]),display,...(source?[folder]:[]),archive.panel,clients],
      root, trigger:controlsBtn, settings, start:toggleAuto,
      chapters:commentChapters(resolver.pages, resolver.getTotalPages()),
      jump,
      onClose:() => {
        archive.cancel();
        panel = undefined;
        controlsBtn?.setAttribute('aria-expanded', 'false');
        if (disposed || settings.autoLongPages === wasAutoLong) return;
        for (const img of slotImgs.values()) {
          img.toggleAttribute('data-long', settings.autoLongPages && isLongPage(img.naturalWidth, img.naturalHeight));
        }
        const current = box?.image();
        if (settings.autoLongPages && current && !isScrollMode(viewMode) &&
          isLongPage(current.naturalWidth, current.naturalHeight)) {
          manualMode = false;
          setViewMode('scroll-v', false);
        }
      },
    });
  };

  box = lightbox<ReaderPageEntry>({
    items,
    index: clampedStart,
    preload: 0,
    loop: false,
    counter: true,
    labels: { position: oneBased => position(oneBased - 1), slideshow:slideLabel },
    thumbnails: settings.showThumbnails && items.some((it) => !!it.thumb),
    animate: settings.animations,
    controls: ['zoom', 'rotate', 'fullscreen', 'slideshow'],
    actions: () => {
      controlsBtn = tooltip(button({
        icon:ICONS.keyboard(), variant:'secondary', size:'icon',
        ariaLabel:controlsTitle, onClick:toggleControls,
      }), { text:controlsTitle, side:'bottom' });
      controlsBtn.setAttribute('aria-expanded','false');
      doubleBtn = tooltip(
        button({
          icon: ICONS.double(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.modeDouble'),
          onClick: () => setViewMode(viewMode === 'double' ? 'single' : 'double'),
        }),
        { text: t('reader.modeDouble'), side: 'bottom' },
      );
      setActionState(doubleBtn, viewMode === 'double');

      offsetBtn = tooltip(
        button({
          icon: ICONS.offset(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.offsetToggle'),
          onClick: () => {
            offset = offset ? 0 : 1;
            if (offsetBtn) setActionState(offsetBtn, offset === 1);
            recomposeCurrent();
          },
        }),
        { text: t('reader.offsetToggle'), side: 'bottom' },
      );
      offsetBtn.hidden = viewMode !== 'double';
      setActionState(offsetBtn, offset === 1);

      scrollVBtn = tooltip(
        button({
          icon: ICONS.scrollV(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.modeScrollV'),
          onClick: () => setViewMode(viewMode === 'scroll-v' ? 'single' : 'scroll-v'),
        }),
        { text: t('reader.modeScrollV'), side: 'bottom' },
      );
      setActionState(scrollVBtn, viewMode === 'scroll-v');

      scrollHBtn = tooltip(
        button({
          icon: ICONS.scrollH(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.modeScrollH'),
          onClick: () => setViewMode(viewMode === 'scroll-h' ? 'single' : 'scroll-h'),
        }),
        { text: t('reader.modeScrollH'), side: 'bottom' },
      );
      setActionState(scrollHBtn, viewMode === 'scroll-h');

      const editTitle = ru ? 'Правка перевода' : 'Edit translation';
      editBtn = tooltip(button({
        icon:iconSvg([['path',{d:'M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3'}]]),
        variant:'secondary', size:'icon', ariaLabel:editTitle,
        onClick:() => {
          const root = box?.element();
          if (!box || !root || editor?.dialog.open) return;
          const scrolling = isScrollMode(viewMode);
          const idx = scrolling ? currentScrollIdx : box.index();
          const src = scrolling ? slotOrigSrc.get(idx) : resolver.pages[idx]?.resolvedSrc || box.image()?.src;
          const answer = src && editableTranslation(src);
          if (!answer || (!answer.blocks.length && !answer.ocr.length)) {
            toast({title:ru ? 'У страницы пока нет перевода' : 'No translation available for this page yet'});
            return;
          }
          auto.stop();
          box.pause();
          panel?.close(false);
          toggleLensPanel(false);
          editor = openLensEditor(root, answer, () => {
            if (scrolling) void translateSlotIfNeeded(idx, true);
            else recomposeCurrent();
          }, resolver.pages[idx]?.page ?? idx + 1);
        },
      }), {text:editTitle, side:'bottom'});
      editBtn.hidden = !translateMode;
      translateBtn = settings.lensEnabled
        ? tooltip(
            button({
              icon: ICONS.translate(),
              variant: 'secondary',
              size: 'icon',
              ariaLabel: t('reader.lensTranslate'),
              onClick: toggleTranslate,
            }),
            { text: t('reader.lensTranslate'), side: 'bottom' },
          )
        : null;
      if (translateBtn) setActionState(translateBtn, translateMode);

      lensPanelBtn = settings.lensEnabled
        ? tooltip(
            button({
              icon: ICONS.sliders(),
              variant: 'secondary',
              size: 'icon',
              ariaLabel: t('reader.panel.title'),
              onClick: () => toggleLensPanel(),
            }),
            { text: t('reader.panel.title'), side: 'bottom' },
          )
        : null;
      if (lensPanelBtn) setActionState(lensPanelBtn, lensPanelOpen);

      wheelBtn = tooltip(
        button({
          icon: ICONS.wheel(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.wheelAction'),
          onClick: () => {
            wheelAction = wheelAction === 'zoom' ? 'page' : 'zoom';
            saveReaderSettings({ wheelAction });
            if (wheelBtn) setActionState(wheelBtn, wheelAction === 'page');
            toast({
              title: `${t('reader.wheelAction')}: ${wheelAction === 'zoom' ? t('reader.wheelZoom') : t('reader.wheelPage')}`,
              duration: 1500,
            });
          },
        }),
        { text: t('reader.wheelToggleHint'), side: 'bottom' },
      );
      wheelBtn.hidden = isScrollMode(viewMode);
      setActionState(wheelBtn, wheelAction === 'page');

      rtlBtn = tooltip(
        button({
          icon: ICONS.rtl(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.rtlToggle'),
          onClick: () => {
            rtl = !rtl;
            auto.stop();
            scrollVp.dir = viewMode === 'scroll-h' && rtl ? 'rtl' : 'ltr';
            if (rtlBtn) setActionState(rtlBtn, rtl);
            saveReaderSettings({ rtl });
            scrollCanvas.dataset.rtl = rtl ? '1' : '0';
            recomposeCurrent();
          },
        }),
        { text: t('reader.rtlToggle'), side: 'bottom' },
      );
      setActionState(rtlBtn, rtl);

      const reloadBtn = tooltip(
        button({
          icon: ICONS.reload(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.reloadNl'),
          onClick: () => {
            void handleReloadNl();
          },
        }),
        { text: t('reader.reloadNl'), side: 'bottom' },
      );

      nativeLinkBtn = tooltip(
        button({
          href: resolver.pages[clampedStart]?.pageUrl || '#',
          target: '_blank',
          icon: ICONS.external(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.openNative'),
        }),
        { text: t('reader.openNative'), side: 'bottom' },
      );

      downloadBtn = tooltip(
        button({
          href:
            resolver.pages[clampedStart]?.fullImgUrl ||
            resolver.pages[clampedStart]?.resolvedSrc ||
            '#',
          target: '_blank',
          icon: ICONS.download(),
          variant: 'secondary',
          size: 'icon',
          ariaLabel: t('reader.downloadPage'),
        }),
        { text: t('reader.downloadPage'), side: 'bottom' },
      );

      return [
        doubleBtn,
        offsetBtn,
        scrollVBtn,
        scrollHBtn,
        controlsBtn,
        ...(translateBtn ? [translateBtn, editBtn] : []),
        ...(lensPanelBtn ? [lensPanelBtn] : []),
        wheelBtn,
        rtlBtn,
        reloadBtn,
        nativeLinkBtn,
        downloadBtn,
      ];
    },
    layer: () => statusPill,
    ownsKey: (event) => {
      if (editor?.dialog.open) return true;
      if (!box) return false;
      if (panel) {
        panel.handleKey(event);
        return true;
      }
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return true;
      const target = event.composedPath()[0];
      if (event.code === 'Space' && target instanceof Element && target.closest('button')) return true;
      const action = actions.find(key => event.code && settings.shortcuts[key] === event.code);
      if (!action) {
        // Do not let the lightbox re-activate a reassigned arrow or its hidden slideshow.
        auto.stop();
        return event.key === 'ArrowLeft' || event.key === 'ArrowRight' ||
          (isScrollMode(viewMode) && event.code === 'KeyP');
      }
      event.preventDefault();
      if (event.repeat && !['left','right','next'].includes(action)) return true;
      switch (action) {
        case 'left': stepPage(rtl ? 1 : -1); break;
        case 'right': stepPage(rtl ? -1 : 1); break;
        case 'next': stepPage(1); break;
        case 'autoScroll': toggleAuto(); break;
        case 'translate': toggleTranslate(); break;
        case 'vertical': scrollVBtn?.click(); break;
        case 'horizontal': scrollHBtn?.click(); break;
        case 'double': doubleBtn?.click(); break;
      }
      return true;
    },
    onOpen: (handle) => {
      const root = handle.element();
      const zoomEl = handle.view()?.element;
      if (root && zoomEl && zoomEl.parentNode === root) {
        root.insertBefore(scrollVp, zoomEl.nextSibling);
      }

      wheelAbort = new AbortController();
      const signal=wheelAbort.signal;
      refreshWake=wakeManager(device,ru,signal);
      if(root) {
        root.classList.add('ehx-reader-window');
        root.append(filename);
        if (source && settings.autoCache && settings.cacheImages) {
          autoCache=mountAutoCache(root,source,settings.cacheAhead);
          autoCache.go(resolver.pages[clampedStart]!.page);
        }
        holdLoupe(root,handle.view()?.canvas,device,signal);
      }
      let orientation=orientationKey();
      let anchor={idx:currentScrollIdx,fraction:0.5};
      const capture=()=>{
        if(!isScrollMode(viewMode) || orientationKey()!==orientation) return;
        const bounds=scrollVp.getBoundingClientRect();
        const horizontal=viewMode==='scroll-h';
        const center=horizontal?bounds.left+bounds.width/2:bounds.top+bounds.height/2;
        for(const idx of inViewport) {
          const rect=slotNodes[idx]?.getBoundingClientRect();
          if(!rect) continue;
          const extent=horizontal?rect.width:rect.height;
          const fraction=(center-(horizontal?rect.left:rect.top))/extent;
          if(fraction>=0 && fraction<=1) { anchor={idx,fraction}; break; }
        }
      };
      scrollVp.addEventListener('scroll',capture,{signal,passive:true});
      matchMedia('(orientation: portrait)').addEventListener('change',()=>{
        orientation=orientationKey();
        const wasScroll=isScrollMode(viewMode);
        const oldMode=viewMode;
        const prev=anchor;
        if(wasScroll && inViewport.has(prev.idx)) currentScrollIdx=prev.idx;
        manualMode=device[orientation]!=='default';
        const next=orientationMode();
        if(next!==viewMode) setViewMode(next,false);
        if(!wasScroll || !isScrollMode(viewMode)) return;
        const idx=currentScrollIdx;
        requestAnimationFrame(()=>{
          if(disposed || viewMode!==next) return;
          const slot=slotNodes[idx];
          if(!slot) return;
          const bounds=scrollVp.getBoundingClientRect();
          const rect=slot.getBoundingClientRect();
          const fraction=idx===prev.idx && oldMode===next ? prev.fraction : .5;
          if(next==='scroll-h') scrollVp.scrollLeft+=rect.left+rect.width*fraction-bounds.left-bounds.width/2;
          else scrollVp.scrollTop+=rect.top+rect.height*fraction-bounds.top-bounds.height/2;
        });
      },{signal});
      const unsubscribe = onRateLimitChange(() => { if (isRateLimited()) auto.stop(); });
      wheelAbort.signal.addEventListener('abort', unsubscribe, { once:true });
      const stopOptions = { signal:wheelAbort.signal, passive:true };
      document.addEventListener('visibilitychange', auto.stop, stopOptions);
      window.addEventListener('blur', auto.stop, stopOptions);
      window.addEventListener('pagehide', auto.stop, stopOptions);
      scrollVp.addEventListener('pointerdown', auto.stop, stopOptions);
      scrollVp.addEventListener('wheel', auto.stop, stopOptions);
      const page = wheelPager(
        () => stepPage(rtl ? 1 : -1),
        () => stepPage(rtl ? -1 : 1),
      );
      zoomEl?.addEventListener(
        'wheel',
        (event) => {
          if (wheelAction === 'page') {
            if (event.ctrlKey) return;
            page(event);
            return;
          }
          if (event.shiftKey) page(event);
        },
        { capture: true, passive: false, signal: wheelAbort.signal },
      );

      scrollVp.addEventListener(
        'wheel',
        (event) => {
          if (!isScrollMode(viewMode)) return;
          if (event.ctrlKey) {
            event.preventDefault();
            const base = scrollZoomPct === 0 ? 100 : scrollZoomPct;
            updateScrollZoom(base + (event.deltaY < 0 ? 10 : -10));
            return;
          }
          if (viewMode === 'scroll-h' && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            event.preventDefault();
            scrollVp.scrollLeft += rtl ? -event.deltaY : event.deltaY;
          }
        },
        { passive: false, signal: wheelAbort.signal },
      );

      if (isScrollMode(viewMode)) {
        activateScrollMode(clampedStart);
      } else {
        syncModeUI();
      }

      if (settings.lensEnabled) {
        unsubLensDisplay = onLensDisplayChange((draft) => {
          if (!translateMode || disposed) return;
          if (isScrollMode(viewMode)) {
            if (!draft) {
              const targets = new Set<number>([currentScrollIdx, ...visibleIndices]);
              for (const idx of targets) void translateSlotIfNeeded(idx, true);
            }
          } else {
            recomposeCurrent(draft);
          }
        });

        peekAbort = new AbortController();
        window.addEventListener(
          'keydown',
          (ev) => {
            if (!editor?.dialog.open && ev.code === 'Backquote' && !ev.repeat && translateMode && !isScrollMode(viewMode)) {
              peekingOriginal = true;
              recomposeCurrent(true);
            }
          },
          { signal: peekAbort.signal },
        );
        window.addEventListener(
          'keyup',
          (ev) => {
            if (ev.code === 'Backquote' && peekingOriginal) {
              peekingOriginal = false;
              recomposeCurrent(false);
            }
          },
          { signal: peekAbort.signal },
        );
      }
    },
    onChange: (idx, item, handle) => {
      if (isScrollMode(viewMode)) return;
      syncFloatingCounter(idx);
      renderToken += 1;
      currentHasPartner = false;
      showingSpread = false;
      const entry = item.data ?? resolver.pages[idx];
      if (!entry) return;

      syncLinks(entry);
      scheduleProgress(entry.page);

      void resolver.loadMoreThumbPagesIfNeeded(idx).then((added) => {
        if (added) {
          syncItemsWithResolver();
          if (scrollBuilt) appendScrollSlots();
        }
      });

      if (entry.resolvedSrc?.startsWith('blob:') &&
          activePageUrl(makePageCacheKey(entry.gid, entry.page, entry.imgkey)) !== entry.resolvedSrc) {
        entry.resolvedSrc = undefined;
      }
      if (!entry.resolvedSrc) {
        showStatus(`${t('reader.loadingPage')} ${entry.page}...`);
        void resolver
          .resolvePage(idx)
          .then((resolved) => {
            if (!handle.isOpen()) return;
            items[idx] = toLightboxItem(resolved);
            if (handle.index() === idx) {
              syncLinks(resolved);
              hideStatus();
              if (resolved.resolvedSrc) {
                handle.setItems(items, idx);
              }
            }
          })
          .catch((err) => {
            if (!handle.isOpen() || handle.index() !== idx) return;
            const msg =
              err instanceof RateLimitError
                ? err.message
                : err instanceof Error
                  ? err.message
                  : `Failed to load page ${entry.page}`;
            showStatus(msg, true);
          });
      } else {
        hideStatus();
      }
    },
    onLoad: (img, item, handle) => {
      if (isScrollMode(viewMode) || img.src === PLACEHOLDER_SRC) return;
      hideStatus();
      const idx = handle.index();
      if (settings.autoLongPages && !manualMode && isLongPage(img.naturalWidth, img.naturalHeight)) {
        setViewMode('scroll-v', false);
        return;
      }
      const entry = item.data ?? resolver.pages[idx];
      syncLinks(entry);
      void composeDisplay(idx, img);
      resolver.prefetchNext(idx, !autoCache && settings.prefetchNext, (nextIdx, resolved) => {
        items[nextIdx] = toLightboxItem(resolved);
      });
    },
    onClose: () => {
      disposed = true;
      autoCache?.destroy();
      closeFolderPanel();
      window.removeEventListener('keydown', editorKeys, true);
      editor?.dialog.close();
      auto.stop();
      panel?.close(false);
      renderToken += 1;
      wheelAbort?.abort();
      wheelAbort = null;
      peekAbort?.abort();
      peekAbort = null;
      unsubLensDisplay?.();
      unsubLensDisplay = null;
      lensPanelEl?.remove();
      lensPanelEl = null;
      lensPanelOpen = false;
      peekingOriginal = false;
      visibilityObserver.disconnect();
      currentObserver.disconnect();
      scrollVp.remove();
      if (progressTimer !== null) {
        clearTimeout(progressTimer);
        progressTimer = null;
      }
      if (activeBox === box) activeBox = null;
    },
  });

  activeBox = box;
  window.addEventListener('keydown', editorKeys, true);
  box.open(clampedStart, opts.origin ? { from: opts.origin } : undefined);
}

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
import { createScrollViewport, isScrollMode, nextScrollPage } from './scrollViewport';
import { READER_CSS } from './viewerStyles';
import { ICONS } from './viewerIcons';

const STYLE_ID = 'ehx-reader-lightbox';

const PLACEHOLDER_SRC =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
  );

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
  const slideLabel = t('reader.slideshow');
  let panel: ReturnType<typeof readingPanel> | undefined;
  let controlsBtn: HTMLButtonElement | null = null;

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
  let scrollPumping = false;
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
    if (autoCache?.handleKey(ev)) return;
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
        const nextIdx = nextScrollPage({
          current: currentScrollIdx,
          count: resolver.pages.length,
          visible: viewport.visible,
          safe: getRateLimitProfile() === 'safe',
          available: (i) => !failedSlots.has(i) && !slotImgs.has(i) && !loadingSlots.has(i),
        });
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

  const viewport = createScrollViewport({
    root: scrollVp,
    slots: slotNodes,
    mode: () => viewMode,
    onEnter: (idx) => failedSlots.delete(idx),
    onVisible: pumpScrollLoads,
    onCurrent(idx) {
      currentScrollIdx = idx;
      syncFloatingCounter(idx);
      const entry = resolver.pages[idx];
      syncLinks(entry);
      if (entry) scheduleProgress(entry.page);
      void pumpScrollLoads();
    },
  });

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
      viewport.observe(slot);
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
      viewport.start();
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
      viewport.clearCurrent();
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
  const jump = (idx: number) => {
    if (disposed || !resolver.pages[idx]) return;
    if (!isScrollMode(viewMode)) return box?.go(idx);
    currentScrollIdx = idx;
    slotNodes[idx]?.scrollIntoView({ block: 'start', inline: 'center' });
  };
  const jumpToPage = (page: number) => {
    if (disposed) return;
    // A reader opened from a later thumbnail sheet need not begin on page 1.
    const idx = resolver.pages.findIndex(entry => entry.page === page);
    if (idx === -1) {
      toast({ title: ru
        ? `Страница ${page} пока недоступна в этой сессии чтения`
        : `Page ${page} is not available in this reading session yet` });
      return;
    }
    jump(idx);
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
    labels: {
      position: oneBased => position(oneBased - 1),
      slideshow: slideLabel, zoomIn: t('reader.zoomIn'), zoomOut: t('reader.zoomOut'),
      rotate: t('reader.rotate'), fullscreen: t('reader.fullscreen'), retry: t('common.retry'),
      thumbnails: t('reader.thumbnails'),
    },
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
        icon: ICONS.edit(),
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
          autoCache = mountAutoCache(root, source, settings.cacheAhead, jumpToPage);
          autoCache.go(resolver.pages[clampedStart]!.page);
        }
        holdLoupe(root,handle.view()?.canvas,device,signal);
      }
      let orientation=orientationKey();
      let anchor={idx:currentScrollIdx,fraction:0.5};
      const capture=()=>{
        if(!isScrollMode(viewMode) || orientationKey()!==orientation) return;
        anchor = viewport.centerAnchor() ?? anchor;
      };
      scrollVp.addEventListener('scroll',capture,{signal,passive:true});
      matchMedia('(orientation: portrait)').addEventListener('change',()=>{
        orientation=orientationKey();
        const wasScroll=isScrollMode(viewMode);
        const oldMode=viewMode;
        const prev=anchor;
        if(wasScroll && viewport.contains(prev.idx)) currentScrollIdx=prev.idx;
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
              const targets = new Set<number>([currentScrollIdx, ...viewport.visible]);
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
      viewport.disconnect();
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

import { extractGidToken } from '@/core/api';
import { isRateLimited } from '@/core/queue';
import { resolveLang, t } from '@/i18n';
import { cachePageImage } from '@/modules/reader/cache';
import { getVisit, markVisited } from '@/modules/tracker/store';
import { addKitStyles, button, el, getKitRoot, toast } from '@/ui/kit';

const LIGHT_STYLE_ID = 'ehx-enh-mpv-light';
const SHADOW_STYLE_ID = 'ehx-enh-mpv-shadow';
const FIT_ATTR = 'data-ehx-mpv-fit';

const MPV_LIGHT_CSS = `
html[${FIT_ATTR}="height"] #pane_images img {
  max-height: 100vh !important;
  width: auto !important;
  max-width: 100vw !important;
  object-fit: contain;
}

html[${FIT_ATTR}="width"] #pane_images img {
  width: 100% !important;
  max-width: 100vw !important;
  height: auto !important;
}

html[data-ehx-mpv-zoom="custom"] #pane_images img {
  width: calc(var(--ehx-mpv-zoom, 100) * 1%) !important;
  max-width: none !important;
  max-height: none !important;
  height: auto !important;
}

@media (hover: hover) and (pointer: fine) {
#bar3 {
  opacity: 0.14;
  transition: opacity 160ms ease;
}

#bar3:hover,
#bar3:focus-within {
  opacity: 1;
}

#pane_thumbs {
  opacity: 0.2;
  transition: opacity 160ms ease;
}

#pane_thumbs:hover,
#pane_thumbs:focus-within {
  opacity: 1;
}
}
`;

const MPV_SHADOW_CSS = `
.__P__-mpv-bar {
  position: fixed;
  left: 50%;
  bottom: max(14px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  z-index: 75;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: max-content;
  max-width: calc(100vw - 16px);
  max-height: 45dvh;
  overflow: auto;
  flex-wrap: wrap;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 92%, transparent);
  color: var(--__P__-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  user-select: none;
}

@media (max-width: 760px) {
  .__P__-mpv-bar {
    border-radius: 16px;
    gap: 3px;
    padding: 5px;
  }
  .__P__-mpv-bar > button {
    padding-inline: 7px;
    font-size: 11px;
  }
}

.__P__-mpv-page,
.__P__-mpv-zoom-val {
  font: inherit;
  background: transparent;
  border: none;
  color: inherit;
}

.__P__-mpv-page {
  min-width: 60px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--__P__-foreground);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
}

.__P__-mpv-page:hover {
  background: var(--__P__-accent);
}

.__P__-mpv-jump-input {
  width: 56px;
  height: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--__P__-ring);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-size: 12px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  outline: none;
}

.__P__-mpv-zoom-val {
  min-width: 40px;
  text-align: center;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--__P__-muted-foreground);
  cursor: pointer;
}

.__P__-mpv-zoom-val:hover {
  color: var(--__P__-foreground);
}
`;

function getPageContainers(): HTMLElement[] {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>('#pane_images > .mi0, #pane_images > div[id^="image_"]'),
  );
  if (nodes.length > 0) return nodes;
  return Array.from(document.querySelectorAll<HTMLElement>('#pane_images img'));
}

export function getCurrentPageIndex(containers: HTMLElement[], viewportHeight = window.innerHeight): number {
  if (containers.length === 0) return 0;
  const targetY = viewportHeight * 0.35;
  let bestIdx = 0;
  let bestDist = Number.POSITIVE_INFINITY;
  for (let i = 0; i < containers.length; i++) {
    const node = containers[i];
    if (!node) continue;
    const rect = node.getBoundingClientRect();
    if (rect.bottom <= rect.top) continue;
    const dist = Math.min(Math.abs(rect.top - targetY), Math.abs(rect.bottom - targetY));
    if (rect.top <= targetY && rect.bottom >= targetY) {
      return i;
    }
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'BUTTON' ||
    tag === 'A' ||
    target.isContentEditable
  );
}

export function isMpvPlaceholder(src: string): boolean {
  return !src || /^data:/i.test(src) || /\/(?:blank|loading)\.(?:png|gif|webp)(?:[?#]|$)/i.test(src);
}

export function mountMpv(): () => void {
  addKitStyles(SHADOW_STYLE_ID, MPV_SHADOW_CSS);
  const root = getKitRoot();

  const styleEl = document.createElement('style');
  styleEl.id = LIGHT_STYLE_ID;
  styleEl.textContent = MPV_LIGHT_CSS;
  (document.head ?? document.documentElement).appendChild(styleEl);

  let fitMode: 'height' | 'width' = 'height';
  let zoomPct = 100;
  let keepLoaded = true;
  const loadedSrcs = new WeakMap<HTMLElement, string>();
  const ru = resolveLang() === 'ru';
  document.documentElement.setAttribute(FIT_ATTR, fitMode);

  const galleryInfo = extractGidToken(location.href);
  const savedVisit = galleryInfo ? getVisit(galleryInfo.key) : null;
  let saveProgressTimer: ReturnType<typeof setTimeout> | null = null;

  const pageLabel = el('button', { type: 'button', className: 'ehx-mpv-page', textContent: '1 / 1' });
  pageLabel.title = t('reader.jumpPrompt');

  const zoomLabel = el('button', { type: 'button', className: 'ehx-mpv-zoom-val', textContent: '100%' });
  zoomLabel.title = t('reader.panel.reset');

  const applyZoom = (next: number) => {
    zoomPct = Math.max(50, Math.min(200, Math.round(next)));
    zoomLabel.textContent = `${zoomPct}%`;
    if (zoomPct === 100) {
      document.documentElement.removeAttribute('data-ehx-mpv-zoom');
      document.documentElement.style.removeProperty('--ehx-mpv-zoom');
    } else {
      document.documentElement.setAttribute('data-ehx-mpv-zoom', 'custom');
      document.documentElement.style.setProperty('--ehx-mpv-zoom', String(zoomPct));
    }
  };
  zoomLabel.addEventListener('click', () => applyZoom(100));

  const zoomOutBtn = button({
    label: '-',
    variant: 'ghost',
    size: 'sm',
    ariaLabel: ru ? 'Уменьшить' : 'Zoom out',
    onClick: () => applyZoom(zoomPct - 15),
  });
  const zoomInBtn = button({
    label: '+',
    variant: 'ghost',
    size: 'sm',
    ariaLabel: ru ? 'Увеличить' : 'Zoom in',
    onClick: () => applyZoom(zoomPct + 15),
  });

  const keepLabel = ru ? 'Хранить' : 'Keep';
  const keepBtn = button({
    label: keepLabel,
    variant: 'outline',
    size: 'sm',
    ariaLabel: ru ? 'Сохранять загруженные изображения' : 'Keep loaded images in DOM',
    onClick: () => {
      keepLoaded = !keepLoaded;
      const labelSpan = keepBtn.querySelector('span');
      if (labelSpan) labelSpan.textContent = keepLoaded ? keepLabel : t('common.lang.auto');
      keepBtn.setAttribute('aria-pressed', String(keepLoaded));
    },
  });
  keepBtn.setAttribute('aria-pressed', String(keepLoaded));

  const fitBtn = button({
    label: t('enh.fitHeight'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      applyZoom(100);
      fitMode = fitMode === 'height' ? 'width' : 'height';
      document.documentElement.setAttribute(FIT_ATTR, fitMode);
      const labelSpan = fitBtn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent =
          fitMode === 'height' ? t('enh.fitHeight') : t('enh.fitWidth');
      }
    },
  });

  let disposed = false;
  let restoring = false;
  const overrides = new Map<HTMLImageElement, { original: string | null; blob: string; url: string }>();

  const displayImage = async (img: HTMLImageElement, url: string, manual: boolean) => {
    if (restoring || disposed || isRateLimited()) return;
    const previous = img.getAttribute('src');
    restoring = true;
    try {
      const key = manual ? `mpv:${url}:${Date.now()}` : `mpv:${url}`;
      const blob = await cachePageImage(key, url, false);
      if (disposed || (!manual && !keepLoaded) || !img.isConnected ||
          img.getAttribute('src') !== previous) return;
      const prior = overrides.get(img);
      const original = prior?.blob === previous ? prior.original : previous;
      overrides.set(img, { original, blob, url });
      img.src = blob;
    } catch (error) {
      if (manual && !disposed && error instanceof Error) {
        toast({ title: error.message, variant: 'destructive' });
      }
    } finally {
      restoring = false;
    }
  };

  const reloadCurrentImage = () => {
    if (restoring || isRateLimited()) return;
    const containers = getPageContainers();
    const idx = getCurrentPageIndex(containers);
    const current = containers[idx];
    if (!current) return;
    const reloadLink = current.querySelector<HTMLElement>(
      'a[onclick*="reload"], .mimg ~ a, a.mr',
    );
    if (reloadLink) {
      reloadLink.click();
      return;
    }
    const img =
      current instanceof HTMLImageElement
        ? current
        : current.querySelector<HTMLImageElement>('img');
    if (img) {
      const url = /^https?:/.test(img.src) && !isMpvPlaceholder(img.src)
        ? img.src : overrides.get(img)?.url ?? loadedSrcs.get(current);
      if (url) void displayImage(img, url, true);
    }
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  };

  const reloadBtn = button({
    label: t('reader.reload'),
    variant: 'ghost',
    size: 'sm',
    onClick: reloadCurrentImage,
  });

  const fsBtn = button({
    label: t('reader.fullscreen'),
    variant: 'ghost',
    size: 'sm',
    onClick: toggleFullscreen,
  });

  let resumeBtn: HTMLButtonElement | null = null;

  const bar = el('div', { className: 'ehx-mpv-bar' }, [
    pageLabel,
    zoomOutBtn,
    zoomLabel,
    zoomInBtn,
    fitBtn,
    keepBtn,
    reloadBtn,
    fsBtn,
  ]);
  root.appendChild(bar);

  const scheduleSaveProgress = (current: number, total: number) => {
    if (!galleryInfo || total <= 0) return;
    if (saveProgressTimer !== null) clearTimeout(saveProgressTimer);
    saveProgressTimer = setTimeout(() => {
      saveProgressTimer = null;
      markVisited(galleryInfo.key, { lastPage: current, totalPages: total });
    }, 2000);
  };

  const updatePageIndicator = () => {
    const containers = getPageContainers();
    if (!containers.length) {
      pageLabel.textContent = '– / –';
      return;
    }
    const total = containers.length;
    const current = getCurrentPageIndex(containers) + 1;
    cacheLoadedImages(containers, current - 1);
    pageLabel.textContent = `${current} / ${total}`;
    if (resumeBtn && savedVisit?.lastPage && current >= savedVisit.lastPage) {
      resumeBtn.remove();
      resumeBtn = null;
    }
    if (!resumeBtn || current > 1) scheduleSaveProgress(current, total);
  };

  const jumpToPage = (index: number) => {
    const containers = getPageContainers();
    if (containers.length === 0) return;
    const clamped = Math.max(0, Math.min(containers.length - 1, index));
    containers[clamped]?.scrollIntoView({ behavior: 'auto', block: 'start' });
    updatePageIndicator();
  };

  if (savedVisit?.lastPage && savedVisit.lastPage > 1) {
    const targetPage = savedVisit.lastPage;
    resumeBtn = button({
      label: `${t('reader.resume')} ${targetPage}`,
      variant: 'default',
      size: 'sm',
      onClick: () => {
        jumpToPage(targetPage - 1);
        resumeBtn?.remove();
        resumeBtn = null;
      },
    });
    bar.insertBefore(resumeBtn, bar.firstChild);
  }

  // Clickable page elevator
  pageLabel.addEventListener('click', () => {
    const containers = getPageContainers();
    const total = Math.max(1, containers.length);
    const current = Math.min(total, getCurrentPageIndex(containers) + 1);
    const jumpInput = document.createElement('input');
    jumpInput.type = 'number';
    jumpInput.min = '1';
    jumpInput.max = String(total);
    jumpInput.value = String(current);
    jumpInput.className = 'ehx-mpv-jump-input';

    const restore = () => {
      if (jumpInput.parentNode === bar) {
        bar.replaceChild(pageLabel, jumpInput);
      }
      updatePageIndicator();
    };

    jumpInput.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        const val = Number.parseInt(jumpInput.value, 10);
        restore();
        if (Number.isFinite(val) && val >= 1) {
          jumpToPage(val - 1);
        }
      } else if (e.key === 'Escape') {
        restore();
      }
    });
    jumpInput.addEventListener('blur', restore);
    bar.replaceChild(jumpInput, pageLabel);
    jumpInput.focus();
    jumpInput.select();
  });

  const onWheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    applyZoom(zoomPct + (e.deltaY < 0 ? 10 : -10));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (isEditableTarget(e.composedPath()[0] ?? e.target)) return;

    const containers = getPageContainers();
    const cur = getCurrentPageIndex(containers);

    switch (e.key) {
      case 'ArrowRight':
      case ' ':
        e.preventDefault();
        if (containers.length > 0) jumpToPage(cur + 1);
        else window.scrollBy(0, window.innerHeight * 0.9);
        break;
      case 'ArrowLeft':
      case 'Backspace':
        e.preventDefault();
        if (containers.length > 0) jumpToPage(cur - 1);
        else window.scrollBy(0, -window.innerHeight * 0.9);
        break;
      case 'Home':
        e.preventDefault();
        jumpToPage(0);
        break;
      case 'End':
        e.preventDefault();
        jumpToPage(containers.length - 1);
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        if (!e.repeat) reloadCurrentImage();
        break;
    }
  };

  let scrollRaf: number | null = null;
  const onScroll = () => {
    if (scrollRaf !== null) return;
    scrollRaf = window.requestAnimationFrame(() => {
      scrollRaf = null;
      updatePageIndicator();
    });
  };

  const cacheLoadedImages = (containers: HTMLElement[], index: number) => {
    for (const [img, entry] of overrides) {
      if (!img.isConnected || img.src !== entry.blob) overrides.delete(img);
    }
    for (const c of containers.slice(Math.max(0, index - 1), index + 2)) {
      const img = c instanceof HTMLImageElement ? c : c.querySelector<HTMLImageElement>('img');
      if (!img) continue;
      if (img.complete && img.naturalWidth > 0 && /^https?:/.test(img.src) && !isMpvPlaceholder(img.src)) {
        loadedSrcs.set(c, img.src);
      } else if (keepLoaded && !restoring && isMpvPlaceholder(img.src)) {
        const cached = loadedSrcs.get(c);
        if (cached && c === containers[index] && !isRateLimited()) {
          loadedSrcs.delete(c);
          void displayImage(img, cached, false);
        }
      }
    }
  };

  const pane = document.getElementById('pane_images');
  const observer = pane
    ? new MutationObserver(onScroll)
    : null;
  if (pane && observer) {
    observer.observe(pane, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  pane?.addEventListener('scroll', onScroll, { passive: true });
  pane?.addEventListener('load', onScroll, true);
  window.addEventListener('resize', onScroll);
  window.addEventListener('wheel', onWheel, { passive: false });
  document.addEventListener('keydown', onKeyDown);
  updatePageIndicator();

  return () => {
    disposed = true;
    window.removeEventListener('scroll', onScroll);
    pane?.removeEventListener('scroll', onScroll);
    pane?.removeEventListener('load', onScroll, true);
    window.removeEventListener('resize', onScroll);
    window.removeEventListener('wheel', onWheel);
    document.removeEventListener('keydown', onKeyDown);
    if (scrollRaf !== null) {
      window.cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    }
    if (saveProgressTimer !== null) {
      clearTimeout(saveProgressTimer);
      saveProgressTimer = null;
    }
    observer?.disconnect();
    for (const [img, { original, blob }] of overrides) {
      if (!img.isConnected || img.src !== blob) continue;
      if (original === null) img.removeAttribute('src');
      else img.setAttribute('src', original);
    }
    overrides.clear();
    bar.remove();
    styleEl.remove();
    document.documentElement.removeAttribute(FIT_ATTR);
    document.documentElement.removeAttribute('data-ehx-mpv-zoom');
    document.documentElement.style.removeProperty('--ehx-mpv-zoom');
  };
}

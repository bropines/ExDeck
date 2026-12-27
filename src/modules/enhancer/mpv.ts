import { t } from '@/i18n';
import { addKitStyles, button, el, getKitRoot } from '@/ui/kit';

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
`;

const MPV_SHADOW_CSS = `
.__P__-mpv-bar {
  position: fixed;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  z-index: 75;
  display: inline-flex;
  align-items: center;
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

.__P__-mpv-page {
  min-width: 60px;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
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

function getCurrentPageIndex(containers: HTMLElement[]): number {
  if (containers.length === 0) return 0;
  const targetY = window.innerHeight * 0.35;
  let bestIdx = 0;
  let bestDist = Number.POSITIVE_INFINITY;
  for (let i = 0; i < containers.length; i++) {
    const node = containers[i];
    if (!node) continue;
    const rect = node.getBoundingClientRect();
    const dist = Math.abs(rect.top - targetY);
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
    target.isContentEditable
  );
}

export function mountMpv(): () => void {
  addKitStyles(SHADOW_STYLE_ID, MPV_SHADOW_CSS);
  const root = getKitRoot();

  const styleEl = document.createElement('style');
  styleEl.id = LIGHT_STYLE_ID;
  styleEl.textContent = MPV_LIGHT_CSS;
  (document.head ?? document.documentElement).appendChild(styleEl);

  let fitMode: 'height' | 'width' = 'height';
  document.documentElement.setAttribute(FIT_ATTR, fitMode);

  const pageLabel = el('span', { className: 'ehx-mpv-page', textContent: '1 / 1' });

  const fitBtn = button({
    label: t('enh.fitHeight'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      fitMode = fitMode === 'height' ? 'width' : 'height';
      document.documentElement.setAttribute(FIT_ATTR, fitMode);
      const labelSpan = fitBtn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent =
          fitMode === 'height' ? t('enh.fitHeight') : t('enh.fitWidth');
      }
    },
  });

  const reloadCurrentImage = () => {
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
    if (img?.src) {
      try {
        const u = new URL(img.src);
        u.searchParams.set('ehx_r', String(Date.now()));
        img.src = u.toString();
      } catch {
        // Ignore invalid src
      }
    }
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void document.documentElement.requestFullscreen?.();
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

  const bar = el('div', { className: 'ehx-mpv-bar' }, [
    pageLabel,
    fitBtn,
    reloadBtn,
    fsBtn,
  ]);
  root.appendChild(bar);

  const updatePageIndicator = () => {
    const containers = getPageContainers();
    const total = Math.max(1, containers.length);
    const current = Math.min(total, getCurrentPageIndex(containers) + 1);
    pageLabel.textContent = `${current} / ${total}`;
  };

  const jumpToPage = (index: number) => {
    const containers = getPageContainers();
    if (containers.length === 0) return;
    const clamped = Math.max(0, Math.min(containers.length - 1, index));
    containers[clamped]?.scrollIntoView({ behavior: 'auto', block: 'start' });
    updatePageIndicator();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (isEditableTarget(e.target)) return;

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
        reloadCurrentImage();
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

  const pane = document.getElementById('pane_images');
  const observer = pane
    ? new MutationObserver(() => {
        updatePageIndicator();
      })
    : null;
  if (pane && observer) {
    observer.observe(pane, { childList: true });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('keydown', onKeyDown);
  updatePageIndicator();

  return () => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('keydown', onKeyDown);
    if (scrollRaf !== null) {
      window.cancelAnimationFrame(scrollRaf);
      scrollRaf = null;
    }
    observer?.disconnect();
    bar.remove();
    styleEl.remove();
    document.documentElement.removeAttribute(FIT_ATTR);
  };
}

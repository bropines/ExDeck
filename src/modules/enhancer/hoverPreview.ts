import { addKitStyles, el, getKitRoot } from '@/ui/kit';
import type { EnhancerSettings } from './settings';

const STYLE_ID = 'ehx-enh-hover';
const VIEWPORT_PAD = 12;
const MIN_SCALE = 0.4;
const MAX_SCALE = 4;

const HOVER_CSS = `
.__P__-hp-box {
  position: fixed;
  z-index: 80;
  display: flex;
  flex-direction: column;
  width: 340px;
  height: 440px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 24px);
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-popover);
  box-shadow: var(--__P__-shadow);
  overflow: hidden;
  cursor: grab;
  user-select: none;
  box-sizing: border-box;
}

.__P__-hp-box[hidden] {
  display: none;
}

.__P__-hp-box--drag {
  cursor: grabbing;
}

.__P__-hp-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  pointer-events: none;
  background: var(--__P__-background);
}

.__P__-hp-img--cover {
  object-fit: cover;
}

.__P__-hp-hud {
  position: absolute;
  right: 6px;
  bottom: 6px;
  padding: 2px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--__P__-background) 85%, transparent);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 10px;
  font-weight: 600;
  pointer-events: none;
}
`;

function extractThumbUrl(target: Element): { src: string; host: Element } | null {
  const host = target.closest('.gl1t, #gdt > a, #gdt > div');
  if (!host) return null;

  const img =
    target instanceof HTMLImageElement
      ? target
      : host.querySelector<HTMLImageElement>('img');
  if (img) {
    const src = img.currentSrc || img.getAttribute('src') || '';
    if (src) return { src, host };
  }

  const styled = host.matches('[style*="background"]')
    ? (host as HTMLElement)
    : host.querySelector<HTMLElement>('[style*="background"]');
  if (styled) {
    const bg = styled.style.backgroundImage || styled.style.background || '';
    const match = bg.match(/url\(["']?([^"')]+)["']?\)/i);
    if (match?.[1]) {
      return { src: match[1], host };
    }
  }

  return null;
}

export function mountHoverPreview(settings: EnhancerSettings): () => void {
  addKitStyles(STYLE_ID, HOVER_CSS);
  const root = getKitRoot();

  const img = el('img', { className: 'ehx-hp-img', alt: '' });
  const hud = el('div', { className: 'ehx-hp-hud' });
  const box = el('div', { className: 'ehx-hp-box', hidden: true }, [img, hud]);
  root.appendChild(box);

  let delayTimer: number | null = null;
  let hideTimer: number | null = null;
  let activeHost: Element | null = null;
  let visible = false;
  let coverMode = false;
  let scale = 1;
  let baseWidth = 340;
  let baseHeight = 440;
  let posLeft = 0;
  let posTop = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOrigLeft = 0;
  let dragOrigTop = 0;
  let pointerInsideBox = false;

  const updateHud = () => {
    const pct = Math.round(scale * 100);
    hud.textContent = `${pct}% · ${coverMode ? 'Cover' : 'Contain'}`;
  };

  const applyGeometry = () => {
    const maxW = Math.max(120, window.innerWidth - VIEWPORT_PAD * 2);
    const maxH = Math.max(120, window.innerHeight - VIEWPORT_PAD * 2);
    const w = Math.min(maxW, Math.max(160, Math.round(baseWidth * scale)));
    const h = Math.min(maxH, Math.max(160, Math.round(baseHeight * scale)));
    const left = Math.max(
      VIEWPORT_PAD,
      Math.min(posLeft, window.innerWidth - w - VIEWPORT_PAD),
    );
    const top = Math.max(
      VIEWPORT_PAD,
      Math.min(posTop, window.innerHeight - h - VIEWPORT_PAD),
    );
    box.style.width = `${w}px`;
    box.style.height = `${h}px`;
    box.style.left = `${Math.round(left)}px`;
    box.style.top = `${Math.round(top)}px`;
    posLeft = left;
    posTop = top;
    updateHud();
  };

  const positionNearPointer = (x: number, y: number) => {
    const offset = 18;
    const w = Math.round(baseWidth * scale);
    const h = Math.round(baseHeight * scale);
    const preferRight = x + offset + w < window.innerWidth - VIEWPORT_PAD;
    posLeft = preferRight ? x + offset : x - offset - w;
    posTop = y - Math.round(h / 2);
    applyGeometry();
  };

  const clearTimers = () => {
    if (delayTimer !== null) {
      window.clearTimeout(delayTimer);
      delayTimer = null;
    }
    if (hideTimer !== null) {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    }
  };

  const hide = () => {
    clearTimers();
    visible = false;
    activeHost = null;
    dragging = false;
    box.classList.remove('ehx-hp-box--drag');
    box.hidden = true;
  };

  const show = (src: string, host: Element) => {
    activeHost = host;
    scale = 1;
    coverMode = false;
    img.classList.remove('ehx-hp-img--cover');
    img.src = src;
    box.hidden = false;
    visible = true;
    positionNearPointer(lastPointerX, lastPointerY);
  };

  const onMouseOver = (e: MouseEvent) => {
    const target = e.target as Element | null;
    if (!target) return;
    const info = extractThumbUrl(target);
    if (!info) return;
    if (info.host === activeHost && visible) {
      if (hideTimer !== null) {
        window.clearTimeout(hideTimer);
        hideTimer = null;
      }
      return;
    }
    if (info.host === activeHost && delayTimer !== null) return;

    clearTimers();
    activeHost = info.host;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;

    const delay = Math.max(0, settings.hoverPreviewDelayMs);
    delayTimer = window.setTimeout(() => {
      delayTimer = null;
      show(info.src, info.host);
    }, delay);
  };

  const onMouseMove = (e: MouseEvent) => {
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  };

  const onMouseOut = (e: MouseEvent) => {
    if (!activeHost) return;
    const related = e.relatedTarget as Node | null;
    if (related && activeHost.contains(related)) return;
    if (pointerInsideBox) return;
    if (!visible) {
      clearTimers();
      activeHost = null;
      return;
    }
    if (hideTimer !== null) window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      if (!pointerInsideBox) hide();
    }, 120);
  };

  const onWheel = (e: WheelEvent) => {
    if (!visible) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1 : -1;
    scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale * Math.pow(1.2, delta)));
    applyGeometry();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!visible) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      hide();
      return;
    }
    if (e.code === 'Space' || e.key === ' ') {
      const active = document.activeElement;
      if (
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        active instanceof HTMLSelectElement ||
        (active instanceof HTMLElement && active.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      coverMode = !coverMode;
      img.classList.toggle('ehx-hp-img--cover', coverMode);
      updateHud();
    }
  };

  const onBoxEnter = () => {
    pointerInsideBox = true;
    if (hideTimer !== null) {
      window.clearTimeout(hideTimer);
      hideTimer = null;
    }
  };

  const onBoxLeave = () => {
    pointerInsideBox = false;
    if (visible && !dragging) {
      hide();
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !visible) return;
    e.preventDefault();
    dragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragOrigLeft = posLeft;
    dragOrigTop = posTop;
    box.classList.add('ehx-hp-box--drag');
    box.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!dragging) return;
    posLeft = dragOrigLeft + (e.clientX - dragStartX);
    posTop = dragOrigTop + (e.clientY - dragStartY);
    applyGeometry();
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    box.classList.remove('ehx-hp-box--drag');
    box.releasePointerCapture?.(e.pointerId);
  };

  const onImgLoad = () => {
    if (!visible || img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    if (ratio >= 1) {
      baseWidth = Math.min(480, Math.max(300, Math.round(320 * ratio)));
      baseHeight = Math.round(baseWidth / ratio);
    } else {
      baseHeight = Math.min(520, Math.max(320, 440));
      baseWidth = Math.round(baseHeight * ratio);
    }
    applyGeometry();
  };

  img.addEventListener('load', onImgLoad);
  box.addEventListener('mouseenter', onBoxEnter);
  box.addEventListener('mouseleave', onBoxLeave);
  box.addEventListener('pointerdown', onPointerDown);
  box.addEventListener('pointermove', onPointerMove);
  box.addEventListener('pointerup', onPointerUp);
  box.addEventListener('pointercancel', onPointerUp);
  document.addEventListener('mouseover', onMouseOver, true);
  document.addEventListener('mousemove', onMouseMove, true);
  document.addEventListener('mouseout', onMouseOut, true);
  document.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('wheel', onWheel, { passive: false });

  return () => {
    hide();
    img.removeEventListener('load', onImgLoad);
    box.removeEventListener('mouseenter', onBoxEnter);
    box.removeEventListener('mouseleave', onBoxLeave);
    box.removeEventListener('pointerdown', onPointerDown);
    box.removeEventListener('pointermove', onPointerMove);
    box.removeEventListener('pointerup', onPointerUp);
    box.removeEventListener('pointercancel', onPointerUp);
    document.removeEventListener('mouseover', onMouseOver, true);
    document.removeEventListener('mousemove', onMouseMove, true);
    document.removeEventListener('mouseout', onMouseOut, true);
    document.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('wheel', onWheel);
    box.remove();
  };
}

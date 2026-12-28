export interface SpreadOptions {
  firstPageSingle: boolean;
  offset: number;
  currentIsWide?: boolean;
  nextIsWide?: boolean;
}

export interface SpreadStepOptions {
  firstPageSingle: boolean;
  offset: number;
  hasPartner: boolean;
}

export function isWideImage(width: number, height: number): boolean {
  return width > 0 && height > 0 && width > height * 1.05;
}

export function getSpreadPartnerIndex(
  index: number,
  totalLoaded: number,
  opts: SpreadOptions,
): number | null {
  if (index < 0 || index >= totalLoaded) return null;
  if (opts.currentIsWide || opts.nextIsWide) return null;
  const offset = opts.offset & 1;
  if (opts.firstPageSingle && index === 0 && offset === 0) {
    return null;
  }
  const shifted = index - (opts.firstPageSingle ? 1 : 0) + offset;
  if (shifted < 0) return null;
  if (shifted % 2 !== 0) return null;
  const partner = index + 1;
  return partner < totalLoaded ? partner : null;
}

export function computeSpreadStep(
  index: number,
  direction: 1 | -1,
  totalLoaded: number,
  opts: SpreadStepOptions,
): number {
  if (totalLoaded <= 0) return 0;
  const maxIndex = totalLoaded - 1;
  if (direction > 0) {
    const step = opts.hasPartner ? 2 : 1;
    return Math.min(maxIndex, index + step);
  }

  const offset = opts.offset & 1;
  if (opts.firstPageSingle && offset === 0) {
    if (index === 1) return 0;
    if (index === 2) return 1;
    if (index === 3) return 1;
  }
  return Math.max(0, index - 2);
}

type DrawableSource = HTMLImageElement | HTMLCanvasElement;

function getDrawableSize(src: DrawableSource): { w: number; h: number } {
  if ('naturalWidth' in src) {
    return { w: src.naturalWidth || src.width, h: src.naturalHeight || src.height };
  }
  return { w: src.width, h: src.height };
}

export function compositeSpreadCanvas(
  primary: DrawableSource,
  partner: DrawableSource,
  rtl: boolean,
  gapPx = 0,
): HTMLCanvasElement {
  const pSize = getDrawableSize(primary);
  const sSize = getDrawableSize(partner);
  const targetHeight = Math.max(1, pSize.h, sSize.h);

  const pWidth = Math.max(1, Math.round((pSize.w / Math.max(1, pSize.h)) * targetHeight));
  const sWidth = Math.max(1, Math.round((sSize.w / Math.max(1, sSize.h)) * targetHeight));
  const gap = Math.max(0, Math.round(gapPx));

  const canvas = document.createElement('canvas');
  canvas.width = pWidth + sWidth + gap;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  if (rtl) {
    ctx.drawImage(partner, 0, 0, sWidth, targetHeight);
    ctx.drawImage(primary, sWidth + gap, 0, pWidth, targetHeight);
  } else {
    ctx.drawImage(primary, 0, 0, pWidth, targetHeight);
    ctx.drawImage(partner, pWidth + gap, 0, sWidth, targetHeight);
  }

  return canvas;
}

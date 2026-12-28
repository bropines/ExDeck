import { extractGidToken } from '@/core/api';
import { parseHtmlDoc, queuedRequest } from '@/core/queue';
import { t } from '@/i18n';
import { NothingToTranslate, translateImageToUrl } from '@/modules/reader/lens';
import {
  extractNextThumbPageUrl,
  extractTotalPagesFromDoc,
  parseReaderPageUrl,
  parseShowPageHtml,
  type ReaderPageEntry,
} from '@/modules/reader/parser';
import { createGalleryResolver } from '@/modules/reader/resolver';
import { loadReaderSettings } from '@/modules/reader/settings';
import { openGalleryLightbox } from '@/modules/reader/viewer';
import { svgEl, toast } from '@/ui/kit';

type FitMode = 'screen' | 'width' | 'height' | 'original';

interface StripThumb extends ReaderPageEntry {
  bgImage?: string;
  bgPosition?: string;
  bgSize?: string;
  thumbW?: number;
  thumbH?: number;
}

interface GalleryStripCache {
  thumbs: StripThumb[];
  totalPages: number;
  nextUrl: string | null;
}

const FIT_KEY = 'ehx:sp-fit';
const STRIP_KEY = 'ehx:sp-strip';
const FIT_ATTR = 'data-ehx-sp-fit';
const ZOOM_ATTR = 'data-ehx-sp-zoom';
const STRIP_CACHE = new Map<string, GalleryStripCache>();

declare global {
  interface Window {
    load_image?: (page: number, imgkey: string) => boolean | void;
  }
}

function makeIcon(
  shapes: ReadonlyArray<
    readonly [keyof SVGElementTagNameMap, Record<string, string | number>]
  >,
  size = 15,
): SVGSVGElement {
  const node = svgEl('svg', {
    width: size,
    height: size,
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
  back: () => makeIcon([['path', { d: 'm15 18-6-6 6-6' }]], 16),
  first: () =>
    makeIcon([
      ['polyline', { points: '11 17 6 12 11 7' }],
      ['polyline', { points: '18 17 13 12 18 7' }],
    ]),
  prev: () => makeIcon([['polyline', { points: '15 18 9 12 15 6' }]]),
  next: () => makeIcon([['polyline', { points: '9 18 15 12 9 6' }]]),
  last: () =>
    makeIcon([
      ['polyline', { points: '13 17 18 12 13 7' }],
      ['polyline', { points: '6 17 11 12 6 7' }],
    ]),
  translate: () =>
    makeIcon([
      ['path', { d: 'm5 8 6 6' }],
      ['path', { d: 'm4 14 6-6 2-3' }],
      ['path', { d: 'M2 5h12' }],
      ['path', { d: 'M7 2h1' }],
      ['path', { d: 'm22 22-5-10-5 10' }],
      ['path', { d: 'M14 18h6' }],
    ]),
  lightbox: () =>
    makeIcon([
      ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
      ['path', { d: 'M8 14l3-3 4 4 3-3' }],
    ]),
  reload: () =>
    makeIcon([
      ['path', { d: 'M21 12a9 9 0 1 1-2.64-6.36' }],
      ['path', { d: 'M21 3v6h-6' }],
    ]),
  download: () =>
    makeIcon([
      ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }],
      ['polyline', { points: '7 10 12 15 17 10' }],
      ['line', { x1: 12, y1: 15, x2: 12, y2: 3 }],
    ]),
  similar: () =>
    makeIcon([
      ['circle', { cx: 11, cy: 11, r: 8 }],
      ['path', { d: 'm21 21-4.3-4.3' }],
    ]),
  fullscreen: () =>
    makeIcon([
      ['path', { d: 'M8 3H5a2 2 0 0 0-2 2v3' }],
      ['path', { d: 'M21 8V5a2 2 0 0 0-2-2h-3' }],
      ['path', { d: 'M3 16v3a2 2 0 0 0 2 2h3' }],
      ['path', { d: 'M16 21h3a2 2 0 0 0 2-2v-3' }],
    ]),
  strip: () =>
    makeIcon([
      ['rect', { x: 3, y: 3, width: 18, height: 12, rx: 2 }],
      ['rect', { x: 3, y: 18, width: 5, height: 3, rx: 1 }],
      ['rect', { x: 9.5, y: 18, width: 5, height: 3, rx: 1 }],
      ['rect', { x: 16, y: 18, width: 5, height: 3, rx: 1 }],
    ]),
};

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable
  );
}

function readFitMode(): FitMode {
  try {
    const raw = localStorage.getItem(FIT_KEY);
    if (raw === 'screen' || raw === 'width' || raw === 'height' || raw === 'original') {
      return raw;
    }
  } catch {
    // Ignore storage errors
  }
  return 'screen';
}

function readStripOpen(): boolean {
  try {
    const raw = localStorage.getItem(STRIP_KEY);
    if (raw === '0') return false;
  } catch {
    // Ignore storage errors
  }
  return true;
}

function parseStripThumbs(doc: Document, baseUrl: string): StripThumb[] {
  const anchors = Array.from(doc.querySelectorAll<HTMLAnchorElement>('#gdt a[href*="/s/"]'));
  const seen = new Set<number>();
  const out: StripThumb[] = [];

  for (const anchor of anchors) {
    const rawHref = anchor.getAttribute('href') || '';
    let absHref = rawHref;
    try {
      absHref = new URL(rawHref, baseUrl).toString();
    } catch {
      // Keep raw href
    }
    const parsed = parseReaderPageUrl(absHref);
    if (!parsed || seen.has(parsed.page)) continue;
    seen.add(parsed.page);

    const thumb: StripThumb = {
      page: parsed.page,
      imgkey: parsed.imgkey,
      gid: parsed.gid,
      pageUrl: absHref,
    };

    const img = anchor.querySelector('img');
    const imgSrc = img?.getAttribute('src') || '';
    if (imgSrc && !imgSrc.startsWith('data:')) {
      try {
        thumb.thumbSrc = new URL(imgSrc, baseUrl).toString();
      } catch {
        thumb.thumbSrc = imgSrc;
      }
    } else {
      const spriteNode =
        anchor.querySelector<HTMLElement>('div[style*="background"]') ||
        (anchor.firstElementChild as HTMLElement | null) ||
        anchor;
      const inlineStyle = spriteNode.style;
      const styleAttr =
        spriteNode.getAttribute('style') || anchor.getAttribute('style') || '';

      const bgImg = inlineStyle?.backgroundImage || '';
      const urlMatch = (bgImg || styleAttr).match(
        /url\(\s*['"]?([^'")]+)['"]?\s*\)/i,
      );
      const posMatch = (inlineStyle?.backgroundPosition || styleAttr).match(
        /(-?\d+(?:px)?\s+-?\d+(?:px)?)/i,
      );
      const wVal =
        Number.parseInt(inlineStyle?.width || '', 10) ||
        Number.parseInt(
          styleAttr.match(/(?:^|;|\s)width\s*:\s*(\d+)px/i)?.[1] || '',
          10,
        );
      const hVal =
        Number.parseInt(inlineStyle?.height || '', 10) ||
        Number.parseInt(
          styleAttr.match(/(?:^|;|\s)height\s*:\s*(\d+)px/i)?.[1] || '',
          10,
        );

      if (urlMatch?.[1]) {
        thumb.bgImage = `url("${urlMatch[1]}")`;
        if (posMatch?.[1]) thumb.bgPosition = posMatch[1];
        if (Number.isFinite(wVal) && wVal > 0) thumb.thumbW = wVal;
        if (Number.isFinite(hVal) && hVal > 0) thumb.thumbH = hVal;
      }
    }

    out.push(thumb);
  }

  return out.sort((a, b) => a.page - b.page);
}

function getInlineShowkey(): string | null {
  for (const script of Array.from(document.querySelectorAll('script'))) {
    const text = script.textContent || '';
    if (!text.includes('showkey')) continue;
    const parsed = parseShowPageHtml(text);
    if (parsed.showkey) return parsed.showkey;
  }
  return null;
}

export function enhanceReaderPage(): () => void {
  const i1 = document.getElementById('i1');
  if (!i1) return () => {};
  if (document.querySelector('.ehx-sp-header')) return () => {};

  const hiddenNodes: Array<{ el: HTMLElement; prev: string | null }> = [];
  const hideLegacy = (el: Element | null) => {
    if (!(el instanceof HTMLElement)) return;
    hiddenNodes.push({ el, prev: el.getAttribute('data-ehx-replaced') });
    el.setAttribute('data-ehx-replaced', '1');
  };

  hideLegacy(i1.querySelector('h1'));
  hideLegacy(document.getElementById('i2'));
  hideLegacy(document.getElementById('i4'));
  hideLegacy(document.getElementById('i5'));
  hideLegacy(document.getElementById('i6'));
  hideLegacy(document.getElementById('i7'));
  hideLegacy(document.querySelector('.dp'));

  let fitMode: FitMode = readFitMode();
  let zoomPct = 100;
  let stripOpen = readStripOpen();
  let translating = false;
  let translatedForSrc: string | null = null;
  let origImgSrc: string | null = null;
  let disposed = false;

  const galleryLinkEl = document.querySelector<HTMLAnchorElement>('#i5 a[href*="/g/"]');
  const galleryUrl = galleryLinkEl?.href || '/';
  const titleText = (i1.querySelector('h1')?.textContent || document.title || '').trim();

  const header = document.createElement('header');
  header.className = 'ehx-sp-header';

  // Left: Exit / Back to Gallery + Title + File Meta
  const left = document.createElement('div');
  left.className = 'ehx-sp-group ehx-sp-left';

  const backBtn = document.createElement('a');
  backBtn.className = 'ehx-sp-btn ehx-sp-back';
  backBtn.href = galleryUrl;
  backBtn.title = t('sp.backToGallery');
  backBtn.append(ICONS.back());
  const backLabel = document.createElement('span');
  backLabel.textContent = t('sp.backToGallery');
  backBtn.append(backLabel);

  const metaWrap = document.createElement('div');
  metaWrap.className = 'ehx-sp-meta';
  const titleEl = document.createElement('div');
  titleEl.className = 'ehx-sp-title';
  titleEl.textContent = titleText;
  titleEl.title = titleText;
  const infoEl = document.createElement('div');
  infoEl.className = 'ehx-sp-info';
  metaWrap.append(titleEl, infoEl);
  left.append(backBtn, metaWrap);

  // Center: Navigation Pill
  const center = document.createElement('div');
  center.className = 'ehx-sp-group ehx-sp-nav';

  const makeBtn = (
    icon: SVGSVGElement,
    title: string,
    onClick: () => void,
    extraCls = '',
  ): HTMLButtonElement => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = extraCls ? `ehx-sp-btn ${extraCls}` : 'ehx-sp-btn';
    b.title = title;
    b.setAttribute('aria-label', title);
    b.append(icon);
    b.addEventListener('click', (e) => {
      e.preventDefault();
      onClick();
    });
    return b;
  };

  const clickNativeNav = (idx: number) => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#i2 .sn a'));
    // Expected order in #i2 .sn: [first, prev, next, last]
    if (idx === 0) links[0]?.click();
    else if (idx === 1) document.querySelector<HTMLAnchorElement>('#i2 #prev')?.click();
    else if (idx === 2) document.querySelector<HTMLAnchorElement>('#i2 #next')?.click();
    else if (idx === 3) links[links.length - 1]?.click();
  };

  const firstBtn = makeBtn(ICONS.first(), t('sp.first'), () => clickNativeNav(0), 'ehx-sp-icon-btn');
  const prevBtn = makeBtn(ICONS.prev(), t('sp.previous'), () => clickNativeNav(1), 'ehx-sp-icon-btn');
  const counterEl = document.createElement('span');
  counterEl.className = 'ehx-sp-counter';
  counterEl.textContent = '1 / 1';
  const nextBtn = makeBtn(ICONS.next(), t('sp.next'), () => clickNativeNav(2), 'ehx-sp-icon-btn');
  const lastBtn = makeBtn(ICONS.last(), t('sp.last'), () => clickNativeNav(3), 'ehx-sp-icon-btn');
  center.append(firstBtn, prevBtn, counterEl, nextBtn, lastBtn);

  // Right: Fit Modes, Zoom, Translate, Lightbox, Reload, Download, Similar, Fullscreen, Strip
  const right = document.createElement('div');
  right.className = 'ehx-sp-group ehx-sp-right';

  const fitGroup = document.createElement('div');
  fitGroup.className = 'ehx-sp-seg';
  const fitButtons = new Map<FitMode, HTMLButtonElement>();
  const fitDefs: Array<{ mode: FitMode; label: string; title: string }> = [
    { mode: 'screen', label: t('sp.fitScreen'), title: `${t('sp.fitScreen')} (1)` },
    { mode: 'width', label: t('sp.fitWidth'), title: `${t('sp.fitWidth')} (2)` },
    { mode: 'height', label: t('sp.fitHeight'), title: `${t('sp.fitHeight')} (3)` },
    { mode: 'original', label: '1:1', title: `${t('sp.fitOriginal')} (4)` },
  ];

  const applyChromeHeight = () => {
    const stripH = stripOpen ? 116 : 0;
    document.documentElement.style.setProperty('--ehx-sp-chrome', `${56 + stripH}px`);
  };

  const applyZoom = (nextPct: number) => {
    zoomPct = Math.max(50, Math.min(250, Math.round(nextPct)));
    zoomLabel.textContent = `${zoomPct}%`;
    if (zoomPct === 100) {
      document.documentElement.removeAttribute(ZOOM_ATTR);
      document.documentElement.style.removeProperty('--ehx-sp-zoom');
    } else {
      document.documentElement.setAttribute(ZOOM_ATTR, 'custom');
      document.documentElement.style.setProperty('--ehx-sp-zoom', String(zoomPct));
    }
  };

  const applyFit = (next: FitMode) => {
    fitMode = next;
    applyZoom(100);
    document.documentElement.setAttribute(FIT_ATTR, next);
    for (const [m, b] of fitButtons.entries()) {
      b.dataset.active = m === next ? '1' : '0';
    }
    try {
      localStorage.setItem(FIT_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  for (const def of fitDefs) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ehx-sp-seg-btn';
    b.textContent = def.label;
    b.title = def.title;
    b.addEventListener('click', () => applyFit(def.mode));
    fitButtons.set(def.mode, b);
    fitGroup.append(b);
  }

  const zoomGroup = document.createElement('div');
  zoomGroup.className = 'ehx-sp-seg';
  const zoomOutBtn = document.createElement('button');
  zoomOutBtn.type = 'button';
  zoomOutBtn.className = 'ehx-sp-seg-btn';
  zoomOutBtn.textContent = '−';
  zoomOutBtn.title = t('reader.zoomOut');
  zoomOutBtn.addEventListener('click', () => applyZoom(zoomPct - 15));
  const zoomLabel = document.createElement('button');
  zoomLabel.type = 'button';
  zoomLabel.className = 'ehx-sp-seg-btn ehx-sp-zoom-lbl';
  zoomLabel.textContent = '100%';
  zoomLabel.title = t('sp.zoomReset');
  zoomLabel.addEventListener('click', () => applyZoom(100));
  const zoomInBtn = document.createElement('button');
  zoomInBtn.type = 'button';
  zoomInBtn.className = 'ehx-sp-seg-btn';
  zoomInBtn.textContent = '+';
  zoomInBtn.title = t('reader.zoomIn');
  zoomInBtn.addEventListener('click', () => applyZoom(zoomPct + 15));
  zoomGroup.append(zoomOutBtn, zoomLabel, zoomInBtn);

  const trBtn = makeBtn(
    ICONS.translate(),
    `${t('reader.lensTranslate')} (T)`,
    () => {
      const img = document.getElementById('img') as HTMLImageElement | null;
      if (!img || translating) return;
      if (translatedForSrc && origImgSrc && img.src !== origImgSrc) {
        img.src = origImgSrc;
        trBtn.dataset.active = '0';
        return;
      }
      const src = img.currentSrc || img.src;
      if (!src) return;
      origImgSrc = src;
      translating = true;
      trBtn.dataset.active = '1';
      void translateImageToUrl(src)
        .then((url) => {
          if (disposed) return;
          const liveImg = document.getElementById('img') as HTMLImageElement | null;
          if (liveImg) {
            translatedForSrc = url;
            liveImg.src = url;
          }
        })
        .catch((err) => {
          trBtn.dataset.active = '0';
          if (err instanceof NothingToTranslate) {
            toast({ title: t('reader.lensNoText'), duration: 2000 });
          } else {
            toast({
              title: err instanceof Error ? err.message : t('reader.lensTranslate'),
              variant: 'destructive',
              duration: 2400,
            });
          }
        })
        .finally(() => {
          translating = false;
        });
    },
    'ehx-sp-icon-btn',
  );

  let stripData: GalleryStripCache = STRIP_CACHE.get(galleryUrl) ?? {
    thumbs: [],
    totalPages: 0,
    nextUrl: null,
  };

  const openLightbox = () => {
    const parsed = parseReaderPageUrl(location.href);
    const imgEl = document.getElementById('img') as HTMLImageElement | null;
    const htmlParsed = parseShowPageHtml(document.documentElement.innerHTML || '');
    const currentSrc = origImgSrc || imgEl?.currentSrc || imgEl?.src || htmlParsed.src || undefined;
    const gInfo = extractGidToken(galleryUrl);

    const pages: ReaderPageEntry[] =
      stripData.thumbs.length > 0
        ? stripData.thumbs.map((th) => ({
            page: th.page,
            imgkey: th.imgkey,
            gid: th.gid,
            pageUrl: th.pageUrl,
            thumbSrc: th.thumbSrc,
            resolvedSrc: parsed && th.page === parsed.page ? currentSrc : undefined,
            nl: parsed && th.page === parsed.page ? htmlParsed.nl || undefined : undefined,
            fullImgUrl:
              parsed && th.page === parsed.page ? htmlParsed.fullImgUrl || undefined : undefined,
          }))
        : parsed
          ? [
              {
                page: parsed.page,
                imgkey: parsed.imgkey,
                gid: parsed.gid,
                pageUrl: location.href,
                resolvedSrc: currentSrc,
                nl: htmlParsed.nl || undefined,
                fullImgUrl: htmlParsed.fullImgUrl || undefined,
              },
            ]
          : [];

    if (pages.length === 0) return;
    const startIdx = parsed
      ? Math.max(
          0,
          pages.findIndex((p) => p.page === parsed.page),
        )
      : 0;

    const resolver = createGalleryResolver({
      gid: gInfo?.gid ?? parsed?.gid ?? 0,
      token: gInfo?.token,
      pages,
      totalPages: stripData.totalPages || pages.length,
      cacheImages: loadReaderSettings().cacheImages,
      nextThumbPageUrl: stripData.nextUrl,
      initialShowkey: getInlineShowkey() || htmlParsed.showkey,
    });

    openGalleryLightbox({
      resolver,
      startIndex: startIdx,
      galleryKey: gInfo?.key ?? null,
      origin: imgEl || undefined,
      settings: loadReaderSettings(),
    });
  };

  const lbBtn = makeBtn(ICONS.lightbox(), t('sp.lightbox'), openLightbox, 'ehx-sp-icon-btn');

  const reloadBtn = makeBtn(
    ICONS.reload(),
    `${t('reader.reloadNl')} (R)`,
    () => {
      document.querySelector<HTMLAnchorElement>('#i6 #loadfail')?.click();
    },
    'ehx-sp-icon-btn',
  );

  const dlLink = document.createElement('a');
  dlLink.className = 'ehx-sp-btn ehx-sp-icon-btn';
  dlLink.target = '_blank';
  dlLink.rel = 'noopener noreferrer';
  dlLink.title = t('reader.downloadPage');
  dlLink.append(ICONS.download());

  const simLink = document.createElement('a');
  simLink.className = 'ehx-sp-btn ehx-sp-icon-btn';
  simLink.title = t('sp.similar');
  simLink.append(ICONS.similar());

  const fsBtn = makeBtn(
    ICONS.fullscreen(),
    `${t('reader.fullscreen')} (F)`,
    () => {
      if (document.fullscreenElement) void document.exitFullscreen?.();
      else void document.documentElement.requestFullscreen?.();
    },
    'ehx-sp-icon-btn',
  );

  const stripToggleBtn = makeBtn(
    ICONS.strip(),
    `${t('sp.toggleStrip')} (G)`,
    () => {
      stripOpen = !stripOpen;
      strip.dataset.collapsed = stripOpen ? '0' : '1';
      stripToggleBtn.dataset.active = stripOpen ? '1' : '0';
      applyChromeHeight();
      try {
        localStorage.setItem(STRIP_KEY, stripOpen ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
    },
    'ehx-sp-icon-btn',
  );
  stripToggleBtn.dataset.active = stripOpen ? '1' : '0';

  right.append(
    fitGroup,
    zoomGroup,
    trBtn,
    lbBtn,
    reloadBtn,
    dlLink,
    simLink,
    fsBtn,
    stripToggleBtn,
  );
  header.append(left, center, right);

  // Bottom gallery filmstrip
  const strip = document.createElement('div');
  strip.className = 'ehx-sp-strip';
  strip.dataset.collapsed = stripOpen ? '0' : '1';

  const stripTrack = document.createElement('div');
  stripTrack.className = 'ehx-sp-strip-track';
  strip.append(stripTrack);

  i1.insertBefore(header, i1.firstChild);
  document.body.appendChild(strip);

  const syncFromNativeDom = () => {
    const spans = Array.from(document.querySelectorAll('#i2 .sn div span'));
    const curPage = spans[0]?.textContent?.trim() || '1';
    const totPages = spans[1]?.textContent?.trim() || '?';
    const count = `${curPage} / ${totPages}`;
    if (counterEl.textContent !== count) counterEl.textContent = count;

    const infoText = document.querySelector('#i4 > div:first-child')?.textContent?.trim() || '';
    if (infoEl.textContent !== infoText) infoEl.textContent = infoText;

    const fullA = document.querySelector<HTMLAnchorElement>('#i7 a[href*="fullimg"]');
    const imgEl = document.getElementById('img') as HTMLImageElement | null;
    dlLink.href = fullA?.href || imgEl?.currentSrc || imgEl?.src || '#';

    const simA = document.querySelector<HTMLAnchorElement>('#i6 a[href*="f_shash"]');
    if (simA?.href) {
      simLink.href = simA.href;
      simLink.hidden = false;
    } else {
      simLink.hidden = true;
    }

    const curNum = Number.parseInt(curPage, 10);
    const items = Array.from(stripTrack.querySelectorAll<HTMLElement>('.ehx-sp-thumb'));
    let activeThumb: HTMLElement | null = null;
    for (const item of items) {
      const p = Number.parseInt(item.dataset.page || '0', 10);
      const isAct = p === curNum;
      item.dataset.active = isAct ? '1' : '0';
      if (isAct) activeThumb = item;
    }
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    // Reset Lens button state when ExHentai swaps to a new page
    if (imgEl && imgEl.src !== translatedForSrc) {
      origImgSrc = imgEl.currentSrc || imgEl.src || null;
      translatedForSrc = null;
      trBtn.dataset.active = '0';
    }
  };

  let loadingStrip = false;
  let stripError: string | null = null;
  const renderStrip = () => {
    stripTrack.replaceChildren();
    if (stripData.thumbs.length === 0) {
      const msg = document.createElement('span');
      msg.className = 'ehx-sp-strip-msg';
      if (loadingStrip) {
        msg.textContent = t('sp.loadingStrip');
      } else if (stripError) {
        msg.textContent = stripError + ' ';
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'ehx-sp-btn';
        retry.textContent = t('common.retry');
        retry.addEventListener('click', () => {
          if (galleryLinkEl?.href) void fetchStripPage(galleryLinkEl.href);
        });
        stripTrack.append(msg, retry);
        return;
      }
      stripTrack.append(msg);
      return;
    }

    const curParsed = parseReaderPageUrl(location.href);
    for (const th of stripData.thumbs) {
      const a = document.createElement('a');
      a.className = 'ehx-sp-thumb';
      a.href = th.pageUrl;
      a.dataset.page = String(th.page);
      a.dataset.active = curParsed?.page === th.page ? '1' : '0';
      a.title = `${t('ap.page')} ${th.page}`;

      if (th.thumbSrc) {
        const img = document.createElement('img');
        img.src = th.thumbSrc;
        img.alt = String(th.page);
        img.loading = 'lazy';
        a.append(img);
      } else if (th.bgImage) {
        const box = document.createElement('div');
        box.className = 'ehx-sp-thumb-sprite';
        box.style.backgroundImage = th.bgImage;
        if (th.bgPosition) box.style.backgroundPosition = th.bgPosition;
        if (th.thumbW) box.style.width = `${th.thumbW}px`;
        if (th.thumbH) box.style.height = `${th.thumbH}px`;
        a.append(box);
      }

      const num = document.createElement('span');
      num.className = 'ehx-sp-thumb-num';
      num.textContent = String(th.page);
      a.append(num);

      a.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
        if (typeof window.load_image === 'function') {
          e.preventDefault();
          window.load_image(th.page, th.imgkey);
        }
      });

      stripTrack.append(a);
    }

    if (stripData.nextUrl) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'ehx-sp-more-btn';
      moreBtn.textContent = t('sp.loadMore');
      moreBtn.addEventListener('click', () => {
        if (stripData.nextUrl) void fetchStripPage(stripData.nextUrl);
      });
      stripTrack.append(moreBtn);
    }

    syncFromNativeDom();
  };

  const fetchStripPage = async (url: string) => {
    if (loadingStrip || disposed) return;
    loadingStrip = true;
    stripError = null;
    if (stripData.thumbs.length === 0) renderStrip();
    try {
      const res = await queuedRequest({
        method: 'GET',
        url,
        priority: 6,
        kind: 'page',
      });
      if (disposed) return;
      const doc = parseHtmlDoc(res.text);
      const base = res.finalUrl || url;
      const incoming = parseStripThumbs(doc, base);
      const existing = new Set(stripData.thumbs.map((x) => x.page));
      for (const th of incoming) {
        if (!existing.has(th.page)) {
          existing.add(th.page);
          stripData.thumbs.push(th);
        }
      }
      stripData.thumbs.sort((a, b) => a.page - b.page);
      const tot = extractTotalPagesFromDoc(doc);
      if (tot > 0) stripData.totalPages = tot;
      stripData.nextUrl = extractNextThumbPageUrl(doc, base);
      STRIP_CACHE.set(galleryUrl, stripData);
    } catch (err) {
      stripError =
        t('sp.loadError') + (err instanceof Error && err.message ? ' (' + err.message + ')' : '');
    } finally {
      loadingStrip = false;
      if (!disposed) renderStrip();
    }
  };

  applyFit(fitMode);
  applyChromeHeight();
  syncFromNativeDom();

  if (stripData.thumbs.length > 0) {
    renderStrip();
  } else if (galleryLinkEl?.href) {
    void fetchStripPage(galleryLinkEl.href);
  }

  const onWheel = (e: WheelEvent) => {
    if (!e.ctrlKey) return;
    e.preventDefault();
    applyZoom(zoomPct + (e.deltaY < 0 ? 10 : -10));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey || isEditable(e.target)) return;
    switch (e.key) {
      case '1':
        e.preventDefault();
        applyFit('screen');
        break;
      case '2':
        e.preventDefault();
        applyFit('width');
        break;
      case '3':
        e.preventDefault();
        applyFit('height');
        break;
      case '4':
        e.preventDefault();
        applyFit('original');
        break;
      case 't':
      case 'T':
        e.preventDefault();
        trBtn.click();
        break;
      case 'g':
      case 'G':
        e.preventDefault();
        stripToggleBtn.click();
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        fsBtn.click();
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        reloadBtn.click();
        break;
    }
  };

  const observer = new MutationObserver((records) => {
    // Our header lives inside #i1. Never feed its own updates back into sync.
    if (records.every(record => header.contains(record.target))) return;
    // Re-hide refreshed legacy bars if ExHentai replaced their inner nodes
    for (const id of ['i2', 'i4', 'i5', 'i6', 'i7']) {
      const node = document.getElementById(id);
      if (node && !node.hasAttribute('data-ehx-replaced')) {
        hideLegacy(node);
      }
    }
    syncFromNativeDom();
  });
  observer.observe(i1, { childList: true, subtree: true });

  window.addEventListener('wheel', onWheel, { passive: false });
  document.addEventListener('keydown', onKeyDown);

  return () => {
    disposed = true;
    observer.disconnect();
    window.removeEventListener('wheel', onWheel);
    document.removeEventListener('keydown', onKeyDown);
    header.remove();
    strip.remove();
    for (const h of hiddenNodes) {
      if (h.prev === null) h.el.removeAttribute('data-ehx-replaced');
      else h.el.setAttribute('data-ehx-replaced', h.prev);
    }
    document.documentElement.removeAttribute(FIT_ATTR);
    document.documentElement.removeAttribute(ZOOM_ATTR);
    document.documentElement.style.removeProperty('--ehx-sp-zoom');
    document.documentElement.style.removeProperty('--ehx-sp-chrome');
  };
}

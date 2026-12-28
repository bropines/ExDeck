import { button } from '@/ui/kit';
import { gallerySource } from './gallerySource';
import { openFolderPanel, closeFolderPanel } from './folderPanel';
import { onStoredChange } from '@/core/storage';
import { archiveQueueButton } from './archiveQueue';
import { deviceSettings } from './readerDevice';
import { thumbnailMetadata } from './parser';
import { extractGidToken } from '@/core/api';
import type { EhxModule, ModuleContext } from '@/core/types';
import { t } from '@/i18n';
import { getVisit } from '@/modules/tracker/store';
import {
  extractNextThumbPageUrl,
  extractThumbEntriesFromDoc,
  extractTotalPagesFromDoc,
  parseReaderPageUrl,
  parseShowPageHtml,
  type ReaderPageEntry,
} from './parser';
import { createGalleryResolver, type GalleryResolver } from './resolver';
import { loadReaderSettings, READER_MODULE_ID } from './settings';
import { closeActiveReader, openGalleryLightbox } from './viewer';

export {
  DEFAULT_READER_SETTINGS,
  LENS_RENDER_DEFAULTS,
  loadReaderSettings,
  normalizeReaderSettings,
  READER_MODULE_ID,
  saveReaderSettings,
  type LensEraseMode,
  type LensReflowMode,
  type LensTextAlign,
  type LensTileMode,
  type LensVerticalMode,
  type ReaderSettings,
  type ReaderViewMode,
  type ReaderWheelAction,
} from './settings';

export {
  clearGallerySessionCache,
  clearReaderImageCache,
  getReaderCacheStats,
  type ReaderCacheStats,
} from './cache';

export {
  clearLensTranslationCache,
  getLensCacheStats,
  NothingToTranslate,
  renderTranslationCanvas,
  translateImageToUrl,
} from './lens';

export {
  computeSpreadStep,
  getSpreadPartnerIndex,
  isWideImage,
} from './spread';

export {
  extractNextThumbPageUrl,
  extractThumbEntriesFromDoc,
  extractTotalPagesFromDoc,
  parseReaderPageUrl,
  parseShowPageHtml,
  parseShowPageJson,
  type ParsedShowPageHtml,
  type ParsedShowPageJson,
  type ReaderPageEntry,
} from './parser';

const BTN_ATTR = 'data-ehx-reader-btn';

function isModifiedClick(e: MouseEvent): boolean {
  return (
    e.button !== 0 ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    e.altKey ||
    e.defaultPrevented
  );
}

function getInlineShowkey(): string | null {
  const scripts = Array.from(document.querySelectorAll('script'));
  for (const script of scripts) {
    const text = script.textContent || '';
    if (!text.includes('showkey')) continue;
    const parsed = parseShowPageHtml(text);
    if (parsed.showkey) return parsed.showkey;
  }
  return null;
}

function mountGalleryDetail(ctx: ModuleContext): void {
  document.querySelectorAll(`[${BTN_ATTR}="1"]`).forEach((n) => n.remove());

  const galleryInfo = extractGidToken(location.href);
  if (!galleryInfo) return;

  let resolver: GalleryResolver | null = null;
  let cacheEnabled: boolean | undefined;
  const getResolver = (): GalleryResolver => {
    const cacheImages=loadReaderSettings().cacheImages;
    if (resolver && cacheImages===cacheEnabled) return resolver;
    cacheEnabled=cacheImages;
    const pages = extractThumbEntriesFromDoc(document, location.href);
    const totalPages = extractTotalPagesFromDoc(document);
    const nextThumbPageUrl = extractNextThumbPageUrl(document, location.href);
    resolver = createGalleryResolver({
      gid: galleryInfo.gid,
      token: galleryInfo.token,
      pages,
      totalPages,
      nextThumbPageUrl,
      cacheImages,
    });
    return resolver;
  };

  const openAtIndex = (
    startIndex: number,
    originEl?: Element | null,
  ): void => {
    const res = getResolver();
    if (res.pages.length === 0) return;
    const settings = loadReaderSettings();
    openGalleryLightbox({
      resolver: res,
      startIndex,
      galleryKey: galleryInfo.key,
      settings,
      origin: originEl
        ? (_idx, item) => {
            const entry = item.data;
            if (!entry) return originEl;
            const match = document.querySelector(
              `#gdt a[href*="/s/${entry.imgkey}/"] img`,
            );
            return match || originEl;
          }
        : undefined,
    });
  };

  // Inject compact Read / Resume button into #gd2 or #gdo
  const targetHost =
    document.getElementById('gd2') || document.getElementById('gdo');
  if (targetHost) {
    const visit = getVisit(galleryInfo.key);
    const resumePage =
      visit?.lastPage && visit.lastPage > 1 ? visit.lastPage : 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute(BTN_ATTR, '1');
    btn.textContent = resumePage
      ? `${t('reader.resumeBtn')} ${resumePage}`
      : t('reader.openBtn');
    btn.style.cssText =
      'margin: 6px 6px 0 0; padding: 4px 12px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-primary, #f4f4f5); color: var(--ehx-primary-foreground, #09090b);';

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const res = getResolver();
      if (resumePage > 0) {
        const idx = res.pages.findIndex((p) => p.page === resumePage);
        openAtIndex(idx >= 0 ? idx : 0);
      } else {
        openAtIndex(0);
      }
    });

    const queue=archiveQueueButton(()=>new Set([galleryInfo.key]));
    const folder=button({label:t('reader.downloadFolder'),variant:'outline',size:'sm'});
    folder.onclick=()=>openFolderPanel(gallerySource(getResolver()));
    targetHost.append(btn);
    (document.querySelector('.ehx-hero-head-meta')??targetHost).append(folder,queue.button);
    ctx.onCleanup(() => {btn.remove();folder.remove();closeFolderPanel();queue.cancel();queue.button.remove()});
  }

  // Intercept thumbnail clicks on #gdt when enabled
  const gdt = document.getElementById('gdt');
  if (gdt) {
    const style=document.createElement('style');
    style.textContent=`
      #gdt a.ehx-file-thumb {position:relative;display:inline-block}
      #gdt .ehx-file-label {position:absolute;bottom:4px;left:4px;right:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none;border-radius:5px;font:500 11px/1.5 system-ui;color:#fafafa;background:#09090bd9;padding:2px 5px;text-align:center}
    `;
    document.head.append(style);
    const refresh=()=>{
      const visible=deviceSettings().filename;
      for(const a of gdt.querySelectorAll<HTMLAnchorElement>('a[href*="/s/"]')){
        const {filename,originalType}=thumbnailMetadata(a);
        const label=a.querySelector('.ehx-file-label');
        if(!visible||(!filename&&!originalType)){
          label?.remove();a.classList.remove('ehx-file-thumb');continue;
        }
        const value=filename||originalType!.toUpperCase();
        if(label?.textContent===value)continue;
        const span=label??document.createElement('span');
        span.className='ehx-file-label';span.textContent=value;
        a.classList.add('ehx-file-thumb');if(!label)a.append(span);
      }
    };
    refresh();
    ctx.onCleanup(onStoredChange(key=>{if(key==='mod.'+READER_MODULE_ID+'.device')refresh()}));
    const observer=new MutationObserver(refresh);
    observer.observe(gdt,{childList:true,subtree:true,attributes:true,attributeFilter:['title','data-orgtype']});
    ctx.onCleanup(()=>{
      observer.disconnect();style.remove();
      gdt.querySelectorAll('.ehx-file-label').forEach(el=>el.remove());
      gdt.querySelectorAll('.ehx-file-thumb').forEach(el=>el.classList.remove('ehx-file-thumb'));
    });
    const onThumbClick = (e: MouseEvent) => {
      if (isModifiedClick(e)) return;
      const settings = loadReaderSettings();
      if (!settings.interceptThumbs) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href*="/s/"]');
      if (!anchor || !gdt.contains(anchor)) return;
      const parsed = parseReaderPageUrl(anchor.href);
      if (!parsed) return;

      const res = getResolver();
      const idx = res.pages.findIndex((p) => p.page === parsed.page);
      if (idx < 0) return;

      e.preventDefault();
      openAtIndex(idx, anchor.querySelector('img') || anchor);
    };

    gdt.addEventListener('click', onThumbClick);
    ctx.onCleanup(() => gdt.removeEventListener('click', onThumbClick));
  }
}

function mountReaderPage(ctx: ModuleContext): void {
  document.querySelectorAll(`[${BTN_ATTR}="1"]`).forEach((n) => n.remove());
  // When the redesigned /s/ header is active, Lightbox is already in the top bar.
  if (document.querySelector('.ehx-sp-header')) return;

  const parsed = parseReaderPageUrl(location.href);
  if (!parsed) return;

  const targetHost =
    document.getElementById('i2') || document.getElementById('i1');
  if (!targetHost) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute(BTN_ATTR, '1');
  btn.textContent = t('reader.lightboxBtn');
  btn.style.cssText =
    'margin: 4px 0 6px; padding: 3px 10px; font-size: 12px; font-weight: 600; cursor: pointer; border-radius: 6px; border: 1px solid var(--ehx-border, #52525b); background: var(--ehx-secondary, #27272a); color: var(--ehx-foreground, #fafafa);';

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const imgEl = document.getElementById('img') as HTMLImageElement | null;
    const htmlParsed = parseShowPageHtml(
      document.documentElement.innerHTML || '',
    );
    const currentEntry: ReaderPageEntry = {
      page: parsed.page,
      imgkey: parsed.imgkey,
      gid: parsed.gid,
      pageUrl: location.href,
      resolvedSrc: imgEl?.currentSrc || imgEl?.src || htmlParsed.src || undefined,
      nl: htmlParsed.nl || undefined,
      fullImgUrl: htmlParsed.fullImgUrl || undefined,
    };

    const resolver = createGalleryResolver({
      gid: parsed.gid,
      pages: [currentEntry],
      totalPages: 1,
      nextThumbPageUrl: null,
      initialShowkey: getInlineShowkey() || htmlParsed.showkey,
      cacheImages: loadReaderSettings().cacheImages,
    });

    openGalleryLightbox({
      resolver,
      startIndex: 0,
      galleryKey: null,
      origin: imgEl || undefined,
      settings: loadReaderSettings(),
    });
  });

  targetHost.appendChild(btn);
  ctx.onCleanup(() => btn.remove());
}

export const readerModule: EhxModule = {
  id: READER_MODULE_ID,
  name: () => t('mod.gallery.reader.name'),
  description: () => t('mod.gallery.reader.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: ['galleryDetail', 'reader'],
  defaultEnabled: true,
  mount(ctx) {
    if (ctx.page === 'galleryDetail') {
      mountGalleryDetail(ctx);
    } else if (ctx.page === 'reader') {
      mountReaderPage(ctx);
    }
    ctx.onCleanup(() => {
      closeActiveReader();
    });
  },
  unmount() {
    closeActiveReader();
  },
};

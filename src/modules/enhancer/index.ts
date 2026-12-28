import { mountListFavorites } from './listFavorites';
import {
  extractGidToken,
  fetchGDataBatch,
  scrapeFavCategoriesFromDocument,
} from '@/core/api';
import { queuedRequest } from '@/core/queue';
import { captureEncounter } from '../shadcnSite/encounters';
import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import type { EhxModule, ModuleContext } from '@/core/types';
import { t } from '@/i18n';
import { addKitStyles, button, el, getKitRoot, svgEl, toast } from '@/ui/kit';
import { mountComments } from './comments';
import { buildCrossDomainUrl } from './helpers';
import { mountHoverPreview } from './hoverPreview';
import { mountMpv } from './mpv';
import { mountPopups } from './popups';
import { mountQuickFav } from './quickFav';
import { mountTagActions } from './tagActions';
import { mountTorrentTable } from './torrentTable';
import { ENHANCER_MODULE_ID, loadEnhancerSettings } from './settings';

export {
  DEFAULT_ENHANCER_SETTINGS,
  ENHANCER_MODULE_ID,
  loadEnhancerSettings,
  saveEnhancerSettings,
  type EnhancerSettings,
} from './settings';

export {
  buildCrossDomainUrl,
  computeAlternativeRating,
  extractMagnetFromUrl,
  shouldHideComment,
  splitTextWithUrls,
  type AlternativeRatingResult,
  type AlternativeRatingTier,
  type UrlTextToken,
} from './helpers';

const JUMP_STYLE_ID = 'ehx-enh-jump';
const LIGHT_STYLE_ID = 'ehx-enh-light';
const DAWN_KEY = 'dawnDate';
const NAV_ATTR = 'data-ehx-nav';
const KB_CLASS = 'ehx-kb-active';
const GALLERY_LINK_SEL =
  '.gl1t a[href*="/g/"], .gl3c a[href*="/g/"], .gl3e a[href*="/g/"], .glname a[href*="/g/"], .glthumb a[href*="/g/"]';
const CARD_SEL = '.gl1t, table.itg.gltc tr, table.itg.glte tr, table.itg.gltm tr';

const JUMP_CSS = `
.__P__-enh-jump {
  position: fixed;
  right: 12px;
  bottom: 52px;
  z-index: 65;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.__P__-enh-jump-btn {
  width: 32px;
  height: 32px;
  min-width: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  opacity: 0.78;
  transition: opacity 120ms ease;
}

.__P__-enh-jump-btn:hover {
  opacity: 1;
}
`;

const LIGHT_CSS = `
.${KB_CLASS} {
  outline: 2px solid var(--ehx-primary, #3b82f6) !important;
  outline-offset: 2px !important;
}
`;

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

function getUtcDateStamp(): string {
  return new Date().toISOString().slice(0, 10);
}

function extractTagQueryFromAnchor(anchor: HTMLAnchorElement): string | null {
  const id = anchor.id || '';
  if (id.startsWith('ta_')) {
    return id.slice(3).replace(/_/g, ' ').trim() || null;
  }
  const href = anchor.getAttribute('href') || '';
  const match = href.match(/\/tag\/([^?#]+)/i);
  if (match?.[1]) {
    try {
      return decodeURIComponent(match[1].replace(/\+/g, ' ')).trim() || null;
    } catch {
      return match[1].replace(/\+/g, ' ').trim() || null;
    }
  }
  const text = anchor.textContent?.trim();
  return text || null;
}

function findPaginationLink(dir: 'prev' | 'next'): HTMLAnchorElement | null {
  if (dir === 'next') {
    const direct = document.querySelector<HTMLAnchorElement>(
      'a#unext, a#dnext, .searchnav a#unext',
    );
    if (direct?.href) return direct;
  } else {
    const direct = document.querySelector<HTMLAnchorElement>(
      'a#uprev, a#dprev, .searchnav a#uprev',
    );
    if (direct?.href) return direct;
  }

  const tables = document.querySelectorAll('.ptt, .ptb');
  for (const table of Array.from(tables)) {
    const links = Array.from(table.querySelectorAll<HTMLAnchorElement>('a[href]'));
    for (const a of links) {
      const txt = a.textContent?.trim() ?? '';
      if (dir === 'next' && (txt === '>' || txt === 'Next >' || /^next/i.test(txt))) {
        return a;
      }
      if (dir === 'prev' && (txt === '<' || txt === '< Prev' || /^prev/i.test(txt))) {
        return a;
      }
    }
  }
  return null;
}

let activeCleanup: (() => void) | null = null;

import { mountForum } from './forum';
function mountEnhancer(ctx: ModuleContext): () => void {
  const settings = loadEnhancerSettings();
  const cleanups: Array<() => void> = [];
  let disposed = false;

  // Opportunistically keep favorite category names synced
  if (ctx.page === 'favorites' || ctx.page === 'uconfig') {
    scrapeFavCategoriesFromDocument(document);
  }

  if(ctx.page==='galleryList'||ctx.page==='favorites')cleanups.push(mountListFavorites());
  // 1. Quick Favorite picker on gallery detail
  if (settings.quickFavorite && ctx.page === 'galleryDetail') {
    cleanups.push(mountQuickFav());
  }

  // 2. Better in-page popups & magnet buttons (all pages)
  let rebindPopups: (() => void) | null = null;
  if (settings.betterPopups || settings.copyMagnet || settings.quickSingleTorrent) {
    const popups = mountPopups(ctx.page, settings);
    rebindPopups = popups.bindCards;
    cleanups.push(popups.cleanup);
  }

  // 2b. Inline Download / Magnet buttons in /torrents.php table
  let rebindTorrentTable: (() => void) | null = null;
  if (ctx.page === 'torrents' && location.pathname.startsWith('/torrents.php')) {
    const tt = mountTorrentTable(settings);
    rebindTorrentTable = tt.apply;
    cleanups.push(tt.cleanup);
  }

  // 2c. Clickable tags + inline copy button & right-click copy on lists/galleries
  let rebindTagActions: (() => void) | null = null;
  if (
    ctx.page === 'galleryList' ||
    ctx.page === 'favorites' ||
    ctx.page === 'galleryDetail'
  ) {
    const ta = mountTagActions(ctx.page);
    rebindTagActions = ta.apply;
    cleanups.push(ta.cleanup);
  }

  // 3. Thumbnail hover preview
  if (
    settings.thumbHoverPreview &&
    (ctx.page === 'galleryList' ||
      ctx.page === 'favorites' ||
      ctx.page === 'galleryDetail')
  ) {
    cleanups.push(mountHoverPreview(settings));
  }

  // 4. Comments linkification, hiding & alternative rating badge
  if (
    ctx.page === 'galleryDetail' &&
    (settings.commentUrlLinks ||
      settings.commentHideUsers.trim() ||
      settings.commentHideKeywords.trim() ||
      settings.alternativeRating)
  ) {
    cleanups.push(mountComments(settings));
  }

  // 5. MPV viewer enhancements
  if (settings.mpvEnhancer && ctx.page === 'mpv') {
    cleanups.push(mountMpv());
  }

  // 6. Japanese tab title on /g/ and /mpv/
  if (
    settings.japaneseTabTitle &&
    (ctx.page === 'galleryDetail' || ctx.page === 'mpv')
  ) {
    const prevTitle = document.title;
    const jpEl = document.getElementById('gj');
    const jpInline = jpEl?.textContent?.trim();
    if (jpInline) {
      document.title = jpInline;
    } else {
      const info = extractGidToken(location.href);
      if (info) {
        void fetchGDataBatch([{ gid: info.gid, token: info.token }])
          .then((map) => {
            if (disposed) return;
            const titleJpn = map.get(info.key)?.title_jpn?.trim();
            if (titleJpn) document.title = titleJpn;
          })
          .catch(() => {
            // Keep original title on failure
          });
      }
    }
    cleanups.push(() => {
      document.title = prevTitle;
    });
  }

  // 7. Improved #nb navigation bar
  if (settings.improvedNavBar) {
    const nb = document.getElementById('nb');
    if (nb) {
      nb.querySelectorAll(`[${NAV_ATTR}="1"]`).forEach((n) => n.remove());
      const added: HTMLElement[] = [];
      const addNavLink = (label: string, href: string, external = false) => {
        const wrapper = document.createElement('div');
        wrapper.setAttribute(NAV_ATTR, '1');
        wrapper.setAttribute('data-ehx-nav-ext', '1');
        const a = document.createElement('a');
        a.href = href;
        a.textContent = label;
        if (external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        wrapper.appendChild(a);
        nb.appendChild(wrapper);
        added.push(wrapper);
      };

      const targetSite = ctx.site === 'exhentai' ? 'ehentai' : 'exhentai';
      addNavLink(
        targetSite === 'ehentai' ? t('enh.switchEH') : t('enh.switchEX'),
        buildCrossDomainUrl(location.href, targetSite),
      );

      if (ctx.site === 'exhentai') {
        if (!nb.querySelector('a[href*="forums.e-hentai.org"]')) {
          addNavLink(t('enh.forums'), 'https://forums.e-hentai.org/', true);
        }
        if (!nb.querySelector('a[href*="ehwiki.org"]')) {
          addNavLink(t('enh.wiki'), 'https://ehwiki.org/', true);
        }
      }

      cleanups.push(() => {
        for (const node of added) node.remove();
      });
    }
  }

  // 8. Jump Top / Bottom floating buttons (above dock on right side)
  if (settings.jumpButtons) {
    addKitStyles(JUMP_STYLE_ID, JUMP_CSS);
    const root = getKitRoot();

    const topIcon = svgEl(
      'svg',
      {
        width: 14,
        height: 14,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2.2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      },
      [
        svgEl('path', { d: 'M12 19V5' }),
        svgEl('path', { d: 'm5 12 7-7 7 7' }),
      ],
    );
    const bottomIcon = svgEl(
      'svg',
      {
        width: 14,
        height: 14,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2.2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true',
      },
      [
        svgEl('path', { d: 'M12 5v14' }),
        svgEl('path', { d: 'm19 12-7 7-7-7' }),
      ],
    );
    const topBtn = button({
      label: '',
      variant: 'secondary',
      size: 'sm',
      className: 'ehx-enh-jump-btn',
      ariaLabel: t('ap.top'),
      onClick: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    });
    topBtn.title = t('ap.top');
    topBtn.appendChild(topIcon);
    const bottomBtn = button({
      label: '',
      variant: 'secondary',
      size: 'sm',
      className: 'ehx-enh-jump-btn',
      ariaLabel: t('ap.bottom'),
      onClick: () => {
        const maxY = Math.max(
          document.documentElement.scrollHeight,
          document.body?.scrollHeight ?? 0,
        );
        window.scrollTo({ top: maxY, behavior: 'smooth' });
      },
    });
    bottomBtn.title = t('ap.bottom');
    bottomBtn.appendChild(bottomIcon);

    const stack = el('div', { className: 'ehx-enh-jump' }, [topBtn, bottomBtn]);
    root.appendChild(stack);
    cleanups.push(() => stack.remove());
  }

  // 9. Open gallery links in new tab
  const modifiedLinks = new Map<
    HTMLAnchorElement,
    { target: string | null; rel: string | null }
  >();
  const applyOpenInNewTab = () => {
    if (!settings.openInNewTab) return;
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(GALLERY_LINK_SEL),
    );
    for (const a of links) {
      if (modifiedLinks.has(a)) continue;
      modifiedLinks.set(a, {
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel'),
      });
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
  };
  if (settings.openInNewTab) {
    applyOpenInNewTab();
    cleanups.push(() => {
      for (const [a, prev] of modifiedLinks) {
        if (prev.target === null) a.removeAttribute('target');
        else a.setAttribute('target', prev.target);
        if (prev.rel === null) a.removeAttribute('rel');
        else a.setAttribute('rel', prev.rel);
      }
      modifiedLinks.clear();
    });
  }

  // 10. Keyboard navigation (J/K step cards, ArrowLeft/ArrowRight pagination)
  let refreshCards = () => {};
  if (
    settings.keyboardNav &&
    (ctx.page === 'galleryList' ||
      ctx.page === 'favorites' ||
      ctx.page === 'galleryDetail')
  ) {
    const styleEl = document.createElement('style');
    styleEl.id = LIGHT_STYLE_ID;
    styleEl.textContent = LIGHT_CSS;
    (document.head ?? document.documentElement).appendChild(styleEl);

    let cards: HTMLElement[] = [];
    let activeIdx = -1;

    const getNavCards = (): HTMLElement[] =>
      Array.from(document.querySelectorAll<HTMLElement>(CARD_SEL)).filter((el) =>
        Boolean(el.querySelector('a[href*="/g/"]')),
      );

    refreshCards = () => {
      cards = getNavCards();
    };
    refreshCards();

    const clearHighlight = () => {
      for (const node of cards) node.classList.remove(KB_CLASS);
      const stray = document.querySelectorAll(`.${KB_CLASS}`);
      for (const node of Array.from(stray)) node.classList.remove(KB_CLASS);
    };

    const selectCard = (idx: number) => {
      if (cards.length === 0) refreshCards();
      if (cards.length === 0) return;
      clearHighlight();
      activeIdx = Math.max(0, Math.min(cards.length - 1, idx));
      const card = cards[activeIdx];
      if (!card) return;
      card.classList.add(KB_CLASS);
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      if (ctx.page === 'galleryList' || ctx.page === 'favorites') {
        if (e.key === 'j' || e.key === 'J') {
          e.preventDefault();
          selectCard(activeIdx < 0 ? 0 : activeIdx + 1);
          return;
        }
        if (e.key === 'k' || e.key === 'K') {
          e.preventDefault();
          selectCard(activeIdx < 0 ? 0 : activeIdx - 1);
          return;
        }
      }

      if (e.key === 'ArrowLeft') {
        const prev = findPaginationLink('prev');
        if (prev?.href) {
          e.preventDefault();
          location.href = prev.href;
        }
      } else if (e.key === 'ArrowRight') {
        const next = findPaginationLink('next');
        if (next?.href) {
          e.preventDefault();
          location.href = next.href;
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    cleanups.push(() => {
      document.removeEventListener('keydown', onKeyDown);
      clearHighlight();
      styleEl.remove();
    });
  }

  // 11. Alt+click tag search on #taglist and .ehx-hero-tag
  if (settings.galleryTagSearch && ctx.page === 'galleryDetail') {
    const onTagClick = (e: MouseEvent) => {
      if (!e.altKey || e.button !== 0) return;
      const target = e.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>(
        '#taglist a, .ehx-hero-tag > a',
      );
      if (!anchor) return;
      const query = extractTagQueryFromAnchor(anchor);
      if (!query) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.href = `${location.origin}/?f_search=${encodeURIComponent(query)}`;
    };
    document.addEventListener('click', onTagClick, true);
    cleanups.push(() => {
      document.removeEventListener('click', onTagClick, true);
    });
  }

  // 12. Daily Dawn reward silent fetch (once per UTC day)
  if (settings.collectDawnReward) {
    const today = getUtcDateStamp();
    const lastDate = readModuleSetting<string>(ENHANCER_MODULE_ID, DAWN_KEY, '');
    if (lastDate !== today) {
      writeModuleSetting(ENHANCER_MODULE_ID, DAWN_KEY, today);
      void queuedRequest({
        method: 'GET',
        url: 'https://e-hentai.org/news.php',
        priority: 1,
      })
        .then((res) => {
          if (res.status < 200 || res.status >= 300) return;
          if (!res.finalUrl || res.finalUrl === 'https://e-hentai.org/news.php') captureEncounter(res.text);
          if (disposed) return;
          if (/eventpane|It is the dawn of a new day|Hath/i.test(res.text)) {
            toast({ title: t('enh.dawnCollected'), variant: 'success' });
          }
        })
        .catch(() => {
          // Silently ignore background reward check failure
        });
    }
  }

  // 13. Re-bind dynamic elements when autopager appends a page
  const onPageAppended = () => {
    rebindPopups?.();
    rebindTorrentTable?.();
    rebindTagActions?.();
    applyOpenInNewTab();
    refreshCards();
  };
  window.addEventListener('ehx:page-appended', onPageAppended);
  cleanups.push(() => {
    window.removeEventListener('ehx:page-appended', onPageAppended);
  });

  return () => {
    disposed = true;
    for (let i = cleanups.length - 1; i >= 0; i--) {
      try {
        cleanups[i]?.();
      } catch {
        // Continue running remaining cleanups
      }
    }
  };
}

export const enhancerModule: EhxModule = {
  id: ENHANCER_MODULE_ID,
  name: () => t('mod.gallery.enhancer.name'),
  description: () => t('mod.gallery.enhancer.desc'),
  sites: ['exhentai', 'ehentai', 'forums'],
  pages: 'any',
  defaultEnabled: true,
  mount(ctx) {
    activeCleanup?.();
    const cleanup = ctx.site === 'forums' ? mountForum() : mountEnhancer(ctx);
    activeCleanup = cleanup;
    ctx.onCleanup(() => {
      cleanup();
      if (activeCleanup === cleanup) activeCleanup = null;
    });
  },
  unmount() {
    activeCleanup?.();
    activeCleanup = null;
  },
};

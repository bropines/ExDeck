import { readModuleSlice, writeModuleSlice } from '@/core/storage';
import type { EhxModule } from '@/core/types';
import { t } from '@/i18n';
import { buildShadcnSiteCss } from './css';
import { cloakPage, revealPage } from './cloak';
import { MOBILE_NAV } from './navOrder';
import { enhanceSiteDom } from './enhanceDom';
import { enhanceAllSelects } from './customSelect';
import { mountGalleryHero } from './galleryHero';
import {
  SHADCN_ACCENT_IDS,
  SHADCN_BACKDROP_IDS,
  SHADCN_PRESET_IDS,
  SHADCN_RADIUS_IDS,
  paletteCss,
  type ShadcnAccentId,
  type ShadcnBackdropId,
  type ShadcnPresetId,
  type ShadcnRadiusId,
} from './palette';
import { scopeCss } from './scopeCss';
import { tagPaletteCss } from './styles/lists';
import { loadTagSuggestSettings, TAG_COLORS_CHANGED } from '../tagSuggest/api';

export { SHADCN_ACCENT_IDS, SHADCN_BACKDROP_IDS, SHADCN_PRESET_IDS, SHADCN_RADIUS_IDS };
export type { ShadcnAccentId, ShadcnBackdropId, ShadcnPresetId, ShadcnRadiusId };

export const SHADCN_MODULE_ID = 'ui.shadcn';
export const SHADCN_NAV_MODES = ['text', 'icons', 'both'] as const;
export type ShadcnNavMode = typeof SHADCN_NAV_MODES[number];

const ATTR = 'data-ehx-ui';
const NAV_MODE_ATTR = 'data-ehx-nav-mode';

const FLAG = 'shadcn';
const SCOPE = `html[${ATTR}~="${FLAG}"]`;
const BASE_STYLE_ID = 'ehx-shadcn-base';
const PALETTE_STYLE_ID = 'ehx-shadcn-palette';

export const RANGE_VIEWS = ['bars', 'dots', 'numbers', 'both'] as const;

export interface ShadcnSiteSettings extends Record<string, unknown> {
  preset: ShadcnPresetId;
  accent: ShadcnAccentId;
  rangeView: typeof RANGE_VIEWS[number];
  backdrop: ShadcnBackdropId;
  radius: ShadcnRadiusId;
  navMode: ShadcnNavMode;
  mobileNavMode: ShadcnNavMode;
}

const DEFAULT_SETTINGS: ShadcnSiteSettings = {
  preset: 'zinc',
  accent: 'theme',
  rangeView: 'bars',
  backdrop: 'none',
  radius: 'default',
  navMode: 'text',
  mobileNavMode: 'icons',
};

function isOneOf<T extends string>(
  list: readonly T[],
  value: unknown,
): value is T {
  return typeof value === 'string' && (list as readonly string[]).includes(value);
}

function normalizeSettings(raw: Partial<ShadcnSiteSettings>): ShadcnSiteSettings {
  return {
    preset: isOneOf(SHADCN_PRESET_IDS, raw.preset)
      ? raw.preset
      : DEFAULT_SETTINGS.preset,
    accent: isOneOf(SHADCN_ACCENT_IDS, raw.accent)
      ? raw.accent
      : DEFAULT_SETTINGS.accent,
    rangeView: isOneOf(RANGE_VIEWS, raw.rangeView) ? raw.rangeView : DEFAULT_SETTINGS.rangeView,
    backdrop: isOneOf(SHADCN_BACKDROP_IDS, raw.backdrop)
      ? raw.backdrop
      : DEFAULT_SETTINGS.backdrop,
    radius: isOneOf(SHADCN_RADIUS_IDS, raw.radius)
      ? raw.radius
      : DEFAULT_SETTINGS.radius,
    navMode: isOneOf(SHADCN_NAV_MODES, raw.navMode)
      ? raw.navMode
      : DEFAULT_SETTINGS.navMode,
    mobileNavMode: isOneOf(SHADCN_NAV_MODES, raw.mobileNavMode)
      ? raw.mobileNavMode
      : DEFAULT_SETTINGS.mobileNavMode,
  };
}

export function loadShadcnSettings(): ShadcnSiteSettings {
  const slice = readModuleSlice<ShadcnSiteSettings>(
    SHADCN_MODULE_ID,
    DEFAULT_SETTINGS,
  );
  return normalizeSettings(slice);
}

export function saveShadcnSettings(
  patch: Partial<ShadcnSiteSettings>,
): ShadcnSiteSettings {
  const next = normalizeSettings(
    writeModuleSlice<ShadcnSiteSettings>(
      SHADCN_MODULE_ID,
      DEFAULT_SETTINGS,
      patch,
    ),
  );
  if (hasFlag() || document.getElementById(PALETTE_STYLE_ID)) {
    applyShadcnPalette();
  }
  return next;
}

function hasFlag(): boolean {
  const html = document.documentElement;
  if (!html) return false;
  return (html.getAttribute(ATTR) ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .includes(FLAG);
}

function setFlag(on: boolean): void {
  const html = document.documentElement;
  if (!html) return;
  const flags = new Set(
    (html.getAttribute(ATTR) ?? '').split(/\s+/).filter(Boolean),
  );
  if (on) flags.add(FLAG);
  else flags.delete(FLAG);
  if (flags.size > 0) html.setAttribute(ATTR, [...flags].join(' '));
  else html.removeAttribute(ATTR);
}

function getStyleContainer(): HTMLElement | null {
  return document.head ?? document.documentElement;
}

let cachedBaseCss: string | null = null;

function getScopedBaseCss(): string {
  if (cachedBaseCss === null) {
    cachedBaseCss = scopeCss(buildShadcnSiteCss(), SCOPE);
  }
  return cachedBaseCss;
}

function ensureBaseStyle(): HTMLStyleElement | null {
  const container = getStyleContainer();
  if (!container) return null;

  let node = document.getElementById(BASE_STYLE_ID) as HTMLStyleElement | null;
  if (!node) {
    node = document.createElement('style');
    node.id = BASE_STYLE_ID;
    node.textContent = getScopedBaseCss();
    container.appendChild(node);
  } else if (document.head && node.parentElement !== document.head) {
    document.head.appendChild(node);
  }
  return node;
}

export function applyShadcnPalette(): void {
  const container = getStyleContainer();
  if (!container) return;

  const settings = loadShadcnSettings();
  document.documentElement.dataset.ehxRangeView = settings.rangeView;
  document.documentElement.setAttribute(NAV_MODE_ATTR,
    window.matchMedia(MOBILE_NAV).matches ? settings.mobileNavMode : settings.navMode);
  const { colors, galleryTagScale, galleryTagHeight } = loadTagSuggestSettings();
  const sizing = '.ehx-hero-tags { --tag-size:' + 12 * galleryTagScale / 100 + 'px; --tag-height:' + galleryTagHeight + 'px; }';
  const key = `${settings.preset}|${settings.accent}|${settings.radius}|${settings.backdrop}|${sizing}|${JSON.stringify(colors)}`;

  let node = document.getElementById(
    PALETTE_STYLE_ID,
  ) as HTMLStyleElement | null;
  if (!node) {
    node = document.createElement('style');
    node.id = PALETTE_STYLE_ID;
  }

  if (node.dataset.key !== key) {
    node.dataset.key = key;
    node.textContent = paletteCss(settings, SCOPE) + '\n' + scopeCss(sizing + tagPaletteCss(colors), SCOPE);
  }

  const base = document.getElementById(BASE_STYLE_ID);
  if (base && base.parentNode) {
    if (base.nextElementSibling !== node) base.after(node);
  } else if (!node.isConnected || (document.head && node.parentElement !== document.head)) {
    container.appendChild(node);
  }
}

function activate(): void {
  setFlag(true);
  ensureBaseStyle();
  applyShadcnPalette();
}

function deactivate(): void {
  setFlag(false);
  document.documentElement?.removeAttribute('data-ehx-range-view');
  document.documentElement?.removeAttribute(NAV_MODE_ATTR);
  document.getElementById(BASE_STYLE_ID)?.remove();
  document.getElementById(PALETTE_STYLE_ID)?.remove();
}

export const shadcnSiteModule: EhxModule = {
  id: SHADCN_MODULE_ID,
  name: () => t('mod.ui.shadcn.name'),
  description: () => t('mod.ui.shadcn.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: 'any',
  defaultEnabled: true,
  persistent: true,
  early() {
    cloakPage();
    activate();
  },
  mount(ctx) {
    activate();
    const mobile = window.matchMedia(MOBILE_NAV);
    mobile.addEventListener('change', applyShadcnPalette);
    ctx.onCleanup(() => mobile.removeEventListener('change', applyShadcnPalette));
    window.addEventListener(TAG_COLORS_CHANGED, applyShadcnPalette);
    ctx.onCleanup(() => window.removeEventListener(TAG_COLORS_CHANGED, applyShadcnPalette));
    let cleanupDom = enhanceSiteDom(ctx.page);
    let cleanupSelects = enhanceAllSelects();
    let cleanupHero =
      ctx.page === 'galleryDetail' ? mountGalleryHero() : () => {};

    const onSoftNav = (ev: Event) => {
      const nextPage = (ev as CustomEvent<{ page?: typeof ctx.page }>).detail?.page ?? ctx.page;
      cleanupHero();
      cleanupSelects();
      cleanupDom();
      activate();
      cleanupDom = enhanceSiteDom(nextPage);
      cleanupSelects = enhanceAllSelects();
      cleanupHero =
        nextPage === 'galleryDetail' ? mountGalleryHero() : () => {};
    };
    window.addEventListener('ehx:soft-nav', onSoftNav);

    const onPageShow = (ev: PageTransitionEvent) => {
      if (ev.persisted) {
        activate();
        revealPage();
      }
    };
    window.addEventListener('pageshow', onPageShow);

    ctx.onCleanup(() => {
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('ehx:soft-nav', onSoftNav);
      cleanupHero();
      cleanupSelects();
      cleanupDom();
      deactivate();
    });
  },
  unmount() {
    revealPage();
    deactivate();
  },
};

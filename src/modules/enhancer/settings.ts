import { readModuleSetting, writeModuleSetting } from '@/core/storage';

export const ENHANCER_MODULE_ID = 'gallery.enhancer';
const SETTINGS_KEY = 'settings';

export interface EnhancerSettings {
  quickFavorite: boolean;
  listFavorites: boolean;
  batchFavorites: boolean;
  betterPopups: boolean;
  copyMagnet: boolean;
  quickSingleTorrent: boolean;
  torrentTableActions: boolean;
  torrentMirror: boolean;
  newsTranslate: boolean;
  bountyTranslate: boolean;
  japaneseTabTitle: boolean;
  thumbHoverPreview: boolean;
  hoverPreviewDelayMs: number;
  commentUrlLinks: boolean;
  commentHideUsers: string;
  commentHideKeywords: string;
  alternativeRating: boolean;
  jumpButtons: boolean;
  openInNewTab: boolean;
  improvedNavBar: boolean;
  collectDawnReward: boolean;
  keyboardNav: boolean;
  mpvEnhancer: boolean;
  galleryTagSearch: boolean;
}

export const DEFAULT_ENHANCER_SETTINGS: EnhancerSettings = {
  quickFavorite: true,
  listFavorites: true,
  batchFavorites: true,
  betterPopups: true,
  copyMagnet: true,
  quickSingleTorrent: false,
  torrentTableActions: true,
  torrentMirror: true,
  newsTranslate: true,
  bountyTranslate: true,
  japaneseTabTitle: true,
  thumbHoverPreview: false,
  hoverPreviewDelayMs: 600,
  commentUrlLinks: true,
  commentHideUsers: '',
  commentHideKeywords: '',
  alternativeRating: true,
  jumpButtons: true,
  openInNewTab: false,
  improvedNavBar: true,
  collectDawnReward: true,
  keyboardNav: true,
  mpvEnhancer: true,
  galleryTagSearch: true,
};

function clampDelay(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_ENHANCER_SETTINGS.hoverPreviewDelayMs;
  }
  return Math.max(0, Math.min(5000, Math.round(value)));
}

function asBool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function asStr(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

export function loadEnhancerSettings(): EnhancerSettings {
  const raw = readModuleSetting<Partial<EnhancerSettings>>(
    ENHANCER_MODULE_ID,
    SETTINGS_KEY,
    {},
  );
  const d = DEFAULT_ENHANCER_SETTINGS;
  return {
    quickFavorite: asBool(raw?.quickFavorite, d.quickFavorite),
    listFavorites: asBool(raw?.listFavorites, d.listFavorites),
    batchFavorites: asBool(raw?.batchFavorites, d.batchFavorites),
    betterPopups: asBool(raw?.betterPopups, d.betterPopups),
    copyMagnet: asBool(raw?.copyMagnet, d.copyMagnet),
    quickSingleTorrent: asBool(raw?.quickSingleTorrent, d.quickSingleTorrent),
    torrentTableActions: asBool(raw?.torrentTableActions, d.torrentTableActions),
    torrentMirror: asBool(raw?.torrentMirror, d.torrentMirror),
    newsTranslate: asBool(raw?.newsTranslate, d.newsTranslate),
    bountyTranslate: asBool(raw?.bountyTranslate, d.bountyTranslate),
    japaneseTabTitle: asBool(raw?.japaneseTabTitle, d.japaneseTabTitle),
    thumbHoverPreview: asBool(raw?.thumbHoverPreview, d.thumbHoverPreview),
    hoverPreviewDelayMs: clampDelay(raw?.hoverPreviewDelayMs),
    commentUrlLinks: asBool(raw?.commentUrlLinks, d.commentUrlLinks),
    commentHideUsers: asStr(raw?.commentHideUsers, d.commentHideUsers),
    commentHideKeywords: asStr(raw?.commentHideKeywords, d.commentHideKeywords),
    alternativeRating: asBool(raw?.alternativeRating, d.alternativeRating),
    jumpButtons: asBool(raw?.jumpButtons, d.jumpButtons),
    openInNewTab: asBool(raw?.openInNewTab, d.openInNewTab),
    improvedNavBar: asBool(raw?.improvedNavBar, d.improvedNavBar),
    collectDawnReward: asBool(raw?.collectDawnReward, d.collectDawnReward),
    keyboardNav: asBool(raw?.keyboardNav, d.keyboardNav),
    mpvEnhancer: asBool(raw?.mpvEnhancer, d.mpvEnhancer),
    galleryTagSearch: asBool(raw?.galleryTagSearch, d.galleryTagSearch),
  };
}

export function saveEnhancerSettings(
  patch: Partial<EnhancerSettings>,
): EnhancerSettings {
  const current = loadEnhancerSettings();
  const next: EnhancerSettings = {
    quickFavorite: asBool(patch.quickFavorite, current.quickFavorite),
    listFavorites: asBool(patch.listFavorites, current.listFavorites),
    batchFavorites: asBool(patch.batchFavorites, current.batchFavorites),
    betterPopups: asBool(patch.betterPopups, current.betterPopups),
    copyMagnet: asBool(patch.copyMagnet, current.copyMagnet),
    quickSingleTorrent: asBool(patch.quickSingleTorrent, current.quickSingleTorrent),
    torrentTableActions: asBool(patch.torrentTableActions, current.torrentTableActions),
    torrentMirror: asBool(patch.torrentMirror, current.torrentMirror),
    newsTranslate: asBool(patch.newsTranslate, current.newsTranslate),
    bountyTranslate: asBool(patch.bountyTranslate, current.bountyTranslate),
    japaneseTabTitle: asBool(patch.japaneseTabTitle, current.japaneseTabTitle),
    thumbHoverPreview: asBool(patch.thumbHoverPreview, current.thumbHoverPreview),
    hoverPreviewDelayMs:
      patch.hoverPreviewDelayMs !== undefined
        ? clampDelay(patch.hoverPreviewDelayMs)
        : current.hoverPreviewDelayMs,
    commentUrlLinks: asBool(patch.commentUrlLinks, current.commentUrlLinks),
    commentHideUsers: asStr(patch.commentHideUsers, current.commentHideUsers),
    commentHideKeywords: asStr(
      patch.commentHideKeywords,
      current.commentHideKeywords,
    ),
    alternativeRating: asBool(patch.alternativeRating, current.alternativeRating),
    jumpButtons: asBool(patch.jumpButtons, current.jumpButtons),
    openInNewTab: asBool(patch.openInNewTab, current.openInNewTab),
    improvedNavBar: asBool(patch.improvedNavBar, current.improvedNavBar),
    collectDawnReward: asBool(patch.collectDawnReward, current.collectDawnReward),
    keyboardNav: asBool(patch.keyboardNav, current.keyboardNav),
    mpvEnhancer: asBool(patch.mpvEnhancer, current.mpvEnhancer),
    galleryTagSearch: asBool(patch.galleryTagSearch, current.galleryTagSearch),
  };
  writeModuleSetting(ENHANCER_MODULE_ID, SETTINGS_KEY, next);
  return next;
}

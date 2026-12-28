import { CENTER, centerSettings } from '@/modules/downloadCenter/settings';
import { SITE_LANGUAGE_KEY, SITE_LOCALE, siteLanguage } from '@/modules/siteLocale/settings';
import { getRateLimitProfile } from '@/core/queue';
import { listModules } from '@/core/registry';
import { deviceSettings } from '@/modules/reader/readerDevice';
import { readOrder } from '@/modules/shadcnSite/navOrder';
import { readSets, tagKey } from '@/modules/tagSuggest/localTags';
import { readStored, readModuleSetting } from '@/core/storage';
import {
  ACTIVE_TRANSLATE_PROVIDERS, loadTranslateSettings, TRANSLATE_MODULE_ID,
} from '@/core/translateSettings';
import { getLangPref } from '@/i18n';
import { getDockPosition } from '@/modules/auth/panel';
import {
  AUTOPAGER_MODULE_ID, loadAutopagerSettings, normalizeAutopagerSettings,
} from '@/modules/autopager/logic';
import { ENHANCER_MODULE_ID, loadEnhancerSettings } from '@/modules/enhancer/settings';
import { CACHE_DEFAULTS, loadReaderSettings, normalizeReaderSettings, READER_MODULE_ID } from '@/modules/reader/settings';
import {
  loadShadcnSettings, SHADCN_MODULE_ID, SHADCN_ACCENT_IDS, SHADCN_NAV_MODES,
  SHADCN_PRESET_IDS, SHADCN_RADIUS_IDS, SHADCN_BACKDROP_IDS, RANGE_VIEWS,
} from '@/modules/shadcnSite';
import { loadTagSuggestSettings, TAG_SUGGEST_MODULE_ID } from '@/modules/tagSuggest/api';
import { listBookmarks, MAX_BOOKMARKS } from '@/modules/tagSuggest/bookmarks';
import { normalizeColorNamespace } from '@/modules/tagSuggest/namespaceColors';
import { KNOWN_QUALIFIERS } from '@/modules/tagSuggest/parser';
import { loadTrackerSettings } from '@/modules/tracker/filters';
import { TRACKER_MODULE_ID } from '@/modules/tracker/store';

export const MAX_BACKUP_BYTES = 512 * 1024;
const FORMAT = 'ExDeck.settings';
const VERSION = 1;

// A portable snapshot is deliberately separate from GM storage. Never enumerate
// the store, copy API credentials, or change the endpoint used with a local key.
function snapshot() {
  const modules = listModules();
  const hidden = readModuleSetting<string[]>('settings', 'hiddenModules', []);
  const {provider, language, fallback, fallbackOrder, deeplTier} = loadTranslateSettings();
  return {
    downloads: centerSettings(),
    extras: {
      desktop: readOrder('desktop'), mobile: readOrder('mobile'), device: deviceSettings(),
      filters: readStored('tracker.localFilters', {limit:0, ai:'all', torrents:'all'}),
      localSets: readSets(),
    },
    format: FORMAT, version: VERSION,
    siteLanguage: siteLanguage(), language: getLangPref(), dock: getDockPosition(), profile: getRateLimitProfile(),
    modules: Object.fromEntries(modules.filter(m => !m.locked).map(m => [m.id, m.enabled])),
    hidden: modules.filter(m => Array.isArray(hidden) && hidden.includes(m.id)).map(m => m.id),
    appearance: loadShadcnSettings(), autopager: loadAutopagerSettings(),
    enhancer: loadEnhancerSettings(), reader: loadReaderSettings(),
    translation: {provider, language, fallback, fallbackOrder, deeplTier},
    tracker: loadTrackerSettings(), tags: loadTagSuggestSettings(), bookmarks: listBookmarks(),
  };
}
type Backup = ReturnType<typeof snapshot>;

function check(ok: unknown): asserts ok {
  if (!ok) throw new Error('Invalid ExDeck settings');
}

function object(value: unknown): asserts value is Record<string, unknown> {
  check(value && typeof value === 'object' && !Array.isArray(value));
}

/** Match fixed fields, including nested keyboard bindings, before accessing them. */
function shape(value: unknown, sample: object, dynamic: string[] = []) {
  object(value);
  check(Object.keys(value).length === Object.keys(sample).length);
  for (const [key, expected] of Object.entries(sample)) {
    check(Object.hasOwn(value, key));
    if (dynamic.includes(key)) continue;
    const item = value[key];
    check(typeof item === typeof expected);
    if (typeof item === 'object') shape(item, expected);
    if (typeof item === 'number') check(Number.isFinite(item));
    if (typeof item === 'string') check(item.length <= 32768 && !item.includes('\0'));
  }
}

function unchanged(input: object, normalized: object) {
  for (const [key, value] of Object.entries(normalized)) {
    const raw = (input as Record<string, unknown>)[key];
    if (typeof value === 'object') unchanged(raw as object, value);
    else check(raw === value);
  }
}

export function parseBackup(text: string): Backup {
  check(text.length <= MAX_BACKUP_BYTES && new TextEncoder().encode(text).length <= MAX_BACKUP_BYTES);
  const data = JSON.parse(text) as Backup;
  object(data);
  const sample = snapshot();
  object(data.modules);
  if (!Object.hasOwn(data,'downloads')) {
    data.downloads = sample.downloads;
    if (Object.hasOwn(sample.modules,CENTER) && !Object.hasOwn(data.modules,CENTER)) data.modules[CENTER] = sample.modules[CENTER]!;
  }
  if (!Object.hasOwn(data, 'siteLanguage')) {
    data.siteLanguage = 'follow';
    if (Object.hasOwn(sample.modules, SITE_LOCALE) && !Object.hasOwn(data.modules, SITE_LOCALE))
      data.modules[SITE_LOCALE] = false;
  }
  check(['follow', 'ru'].includes(data.siteLanguage));
  if (!Object.hasOwn(data,'extras')) Object.assign(data,{extras:sample.extras});
  object(data.appearance);
  if (!Object.hasOwn(data.appearance, 'rangeView')) data.appearance.rangeView = 'bars';
  if (!Object.hasOwn(data.appearance, 'backdrop')) data.appearance.backdrop = 'none';
  // Older exports have no background cache controls. Never opt them in on import.
  object(data.reader);
  if (Object.keys(CACHE_DEFAULTS).every(key => !Object.hasOwn(data.reader, key))) {
    Object.assign(data.reader, CACHE_DEFAULTS);
  }
  object(data.enhancer);
  for (const key of ['listFavorites','batchFavorites','torrentMirror','newsTranslate','bountyTranslate']) {
    if (!Object.hasOwn(data.enhancer,key)) Object.assign(data.enhancer,{[key]:true});
  }
  shape(data, sample, ['hidden', 'bookmarks', 'tags', 'extras']);
  const extra=data.extras;
  shape(extra,sample.extras,['desktop','mobile','localSets']);
  for(const order of [extra.desktop,extra.mobile]){
    check(Array.isArray(order)&&order.length<=128&&new Set(order).size===order.length);
    check(order.every(id=>typeof id==='string'&&/^[a-z0-9._/-]{1,128}$/i.test(id)));
  }
  for(const mode of [extra.device.portrait,extra.device.landscape])
    check(['default','single','double','scroll-v','scroll-h'].includes(mode));
  const {limit,ai,torrents}=extra.filters;
  check(Number.isInteger(limit)&&limit>=0&&limit<=99999);
  check(['all','without','only'].includes(ai)&&['all','yes','no'].includes(torrents));
  const local=extra.localSets;
  shape(local,sample.extras.localSets,['sets']);
  check(Array.isArray(local.sets));
  const names=new Set<string>();
  for(const set of local.sets){
    shape(set,{name:'',rules:[]},['rules']);
    check(set.name.trim()&&!names.has(set.name)&&Array.isArray(set.rules));
    names.add(set.name);
    const keys=new Set<string>();
    for(const rule of set.rules){
      shape(rule,{key:'',weight:0,color:''});
      check(rule.key&&tagKey(rule.key)===rule.key&&!keys.has(rule.key));
      keys.add(rule.key);
      check(Number.isInteger(rule.weight)&&Math.abs(rule.weight)<=9999&&/^#[a-f0-9]{6}$/i.test(rule.color));
    }
  }
  check(!local.active||names.has(local.active));
  check(data.format === FORMAT && data.version === VERSION);
  check(['auto','ru','en'].includes(data.language) && ['br','bl','tr','tl'].includes(data.dock));
  check(['safe','balanced','fast'].includes(data.profile));
  const ids = new Set(listModules().map(m => m.id));
  check(Array.isArray(data.hidden) && data.hidden.every(id => ids.has(id)));
  check(new Set(data.hidden).size === data.hidden.length);
  const ui = data.appearance;
  check(SHADCN_PRESET_IDS.includes(ui.preset) && SHADCN_ACCENT_IDS.includes(ui.accent));
  check(SHADCN_RADIUS_IDS.includes(ui.radius) && SHADCN_NAV_MODES.includes(ui.navMode));
  check(SHADCN_NAV_MODES.includes(ui.mobileNavMode));
  check(RANGE_VIEWS.includes(ui.rangeView));
  check(SHADCN_BACKDROP_IDS.includes(ui.backdrop));
  unchanged(data.autopager, normalizeAutopagerSettings(data.autopager));
  unchanged(data.reader, normalizeReaderSettings(data.reader));
  const lang = /^[a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{1,8}){0,2}$/;
  const tx = data.translation;
  check(lang.test(tx.language) && lang.test(data.reader.lensTargetLang));
  check([data.reader.lensSourceLang, data.reader.lensOcrLang].every(v => !v || lang.test(v)));
  check(data.reader.lensFontFamily.length <= 256 && !/[;{}<>\r\n()]/.test(data.reader.lensFontFamily));
  check(tx.provider === 'none' || ACTIVE_TRANSLATE_PROVIDERS.includes(tx.provider));
  check(['free', 'pro'].includes(tx.deeplTier));
  check(!tx.fallbackOrder || tx.fallbackOrder.split(',').every(name =>
    ACTIVE_TRANSLATE_PROVIDERS.some(provider => provider === name.trim())));
  const delay = data.enhancer.hoverPreviewDelayMs;
  check(Number.isInteger(delay) && delay >= 0 && delay <= 5000);
  const tracker = data.tracker;
  check(Number.isSafeInteger(tracker.minPages) && tracker.minPages >= 0);
  check(tracker.minRating >= 0 && tracker.minRating <= 5);
  for (const value of [tracker.titleRegex, tracker.tagRegex, tracker.uploaderRegex]) {
    for (const line of value.split(/\r?\n/).map(s => s.trim())) {
      if (line && !line.startsWith('#')) new RegExp(line, 'i');
    }
  }
  object(data.tags);
  for (const key of ['localTagsEnabled','showTagSets']) {
    if (!Object.hasOwn(data.tags,key)) Object.assign(data.tags,{[key]:true});
  }
  if (!Object.hasOwn(data.tags,'galleryTagScale')) Object.assign(data.tags,{galleryTagScale:100});
  if (!Object.hasOwn(data.tags,'galleryTagHeight')) Object.assign(data.tags,{galleryTagHeight:208});
  const {galleryTagScale, galleryTagHeight} = data.tags;
  check(Number.isInteger(galleryTagScale) && galleryTagScale >= 80 && galleryTagScale <= 200);
  check(Number.isInteger(galleryTagHeight) && galleryTagHeight >= 144 && galleryTagHeight <= 360);
  shape(data.tags, loadTagSuggestSettings(), ['colors']);
  const {cacheTtlDays, colors} = data.tags;
  check(Number.isInteger(cacheTtlDays) && cacheTtlDays >= 1 && cacheTtlDays <= 365);
  object(colors);
  for (const [ns, color] of Object.entries(colors)) {
    check(normalizeColorNamespace(ns) === ns && typeof color === 'string' && /^#[\da-f]{6}$/i.test(color));
  }
  check(Array.isArray(data.bookmarks) && data.bookmarks.length <= MAX_BOOKMARKS);
  const seen = new Set<string>();
  for (const bm of data.bookmarks) {
    object(bm);
    check(Object.keys(bm).every(key => ['ns','tn','addedAt','operator','qualifier'].includes(key)));
    check(typeof bm.ns === 'string' && typeof bm.tn === 'string' && bm.tn.trim());
    check(bm.ns.length <= 64 && bm.tn.length <= 1024 && !/[\r\n\0]/.test(bm.ns + bm.tn));
    check(Number.isSafeInteger(bm.addedAt) && bm.addedAt >= 0);
    check(bm.operator === undefined || bm.operator === '-' || bm.operator === '~');
    check(bm.qualifier === undefined || KNOWN_QUALIFIERS.has(bm.qualifier));
    const key = JSON.stringify([bm.ns.trim().toLowerCase(), bm.tn.trim().toLowerCase()]);
    check(!seen.has(key));
    seen.add(key);
  }
  return data;
}

export function exportBackup(): string {
  const text = JSON.stringify(snapshot(), null, 2);
  parseBackup(text);
  return text;
}

// Apply only after a full validation and explicit confirmation. The caller
// reloads the document so module toggles cannot cause partial live remounts.
export function restoreBackup(text: string) {
  const data = parseBackup(text);
  const writes: [string, unknown][] = [
    [SITE_LANGUAGE_KEY, data.siteLanguage], ['core.lang', data.language], ['core.dockPosition', data.dock], ['core.queue.profile', data.profile],
    ['nav.order.desktop',data.extras.desktop], ['nav.order.mobile',data.extras.mobile],
    ['tracker.localFilters',data.extras.filters],
    ['mod.' + READER_MODULE_ID + '.device',data.extras.device],
    ['mod.' + TAG_SUGGEST_MODULE_ID + '.localSets',data.extras.localSets],
    ['mod.settings.hiddenModules', data.hidden],
    ['mod.' + SHADCN_MODULE_ID + '.state', data.appearance],
    ['mod.' + AUTOPAGER_MODULE_ID + '.state', data.autopager],
    ['mod.' + CENTER + '.settings', data.downloads],
    ['mod.' + ENHANCER_MODULE_ID + '.settings', data.enhancer],
    ['mod.' + READER_MODULE_ID + '.settings', data.reader],
    ['mod.' + TRACKER_MODULE_ID + '.settings', data.tracker],
    ['mod.' + TAG_SUGGEST_MODULE_ID + '.settings', data.tags],
    ['mod.' + TAG_SUGGEST_MODULE_ID + '.bookmarks', data.bookmarks],
    ['mod.' + TRANSLATE_MODULE_ID + '.settings', {...loadTranslateSettings(), ...data.translation}],
  ];
  for (const [id, enabled] of Object.entries(data.modules)) writes.push(['mod.' + id + '.enabled', enabled]);
  // Use the throwing GM calls here, as silent failures would leave a mixed profile.
  const before = new Map<string, unknown>();
  try {
    for (const [key, value] of writes) {
      const encoded = typeof value === 'object' ? JSON.stringify(value) : value;
      const previous = GM_getValue<unknown>(key, null);
      if (previous === encoded) continue;
      before.set(key, previous);
      GM_setValue(key, encoded);
      if (GM_getValue<unknown>(key, null) !== encoded) throw new Error('Write failed');
    }
  } catch (error) {
    for (const [key, value] of before) {
      try { GM_setValue(key, value); } catch { /* Continue restoring remaining fields. */ }
    }
    throw error;
  }
}

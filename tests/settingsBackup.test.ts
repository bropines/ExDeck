import { afterEach, beforeEach, expect, test } from 'bun:test';
import { exportBackup, MAX_BACKUP_BYTES, parseBackup, restoreBackup } from '../src/ui/settingsBackup';
import { loadTranslateSettings } from '../src/core/translateSettings';
import { registerModules } from '../src/core/registry';
import { BUILTIN_MODULES } from '../src/modules';
import {
  bookmarkPrefix, exportBookmarksJson, importBookmarksJson, listBookmarks, moveBookmarkTo, toggleBookmark,
} from '../src/modules/tagSuggest/bookmarks';

const globals = globalThis as Record<string, unknown>;
const originalGet = globals.GM_getValue;
const originalSet = globals.GM_setValue;
const db = new Map<string, unknown>();
beforeEach(() => {
  db.clear();
  globals.GM_getValue = (key: string, fallback: unknown) => db.get(key) ?? fallback;
  globals.GM_setValue = (key: string, value: unknown) => db.set(key, value);
});
afterEach(() => {
  registerModules([]);
  if (originalGet === undefined) delete globals.GM_getValue;
  else globals.GM_getValue = originalGet;
  if (originalSet === undefined) delete globals.GM_setValue;
  else globals.GM_setValue = originalSet;
});

test('drag ordering and the bookmark-only import preserve operators and qualifiers', () => {
  toggleBookmark('artist', 'one');
  toggleBookmark('artist', 'two');
  toggleBookmark('artist', 'three', {operator:'~',qualifier:'weak'});
  const top = listBookmarks()[0];
  moveBookmarkTo(0, 2);
  expect(listBookmarks().map(b => b.tn)).toEqual(['two','one','three']);
  expect(listBookmarks()[2]).toEqual(top);
  moveBookmarkTo(1, NaN);
  const text = exportBookmarksJson();
  db.clear();
  expect(importBookmarksJson(text)).toBe(3);
  expect(exportBookmarksJson()).toBe(text);
  expect(listBookmarks().map(item => bookmarkPrefix(item) + item.ns)).toEqual([
    'artist', 'artist', '~weak:artist',
  ]);
});

test('all built-in modules survive export, clean restore and next boot', () => {
  registerModules(BUILTIN_MODULES);
  const settings = parseBackup(exportBackup());
  expect(Object.keys(settings.modules).sort()).toEqual(BUILTIN_MODULES.filter(m => !m.locked).map(m => m.id).sort());
  for (const id of Object.keys(settings.modules)) settings.modules[id] = false;
  settings.hidden = ['auth', 'gallery.tracker'];
  settings.dock = 'tl';
  settings.language = 'en';
  settings.profile = 'safe';
  Object.assign(settings.appearance, {preset:'paper', accent:'cyan', radius:'round', navMode:'icons', mobileNavMode:'both', backdrop:'ocean'});
  Object.assign(settings.autopager, {maxPages:34,delayMs:1234});
  Object.assign(settings.enhancer, {hoverPreviewDelayMs:750, commentHideUsers:'foo',commentHideKeywords:'word'});
  Object.assign(settings.reader, {
    viewMode:'scroll-h', autoLongPages:true, scrollSpeed:119, lensFillColor:'#aaff22',
    lensSourceLang:'ja', lensOcrLang:'zh-TW', lensTargetLang:'en', lensFontFamily:'"Noto Sans", sans-serif',
  });
  settings.reader.shortcuts.translate = 'KeyY';
  Object.assign(settings.translation, {provider:'google', language:'ja', fallbackOrder:'google,yandex', deeplTier:'pro'});
  Object.assign(settings.tracker, {minRating:3.5, minPages:5, titleRegex:'^test', tagRegex:'abc.*',uploaderRegex:'abc'});
  Object.assign(settings.tags, {cacheTtlDays:77, colors:{new_ns:'#192a33',artist:'#ffccbb'}});
  for (const section of [settings.autopager, settings.reader, settings.enhancer, settings.tags, settings.tracker, settings.translation]) {
    for (const [k,v] of Object.entries(section)) if (typeof v === 'boolean') Object.assign(section,{[k]:!v});
  }
  // Background downloads require image storage.
  Object.assign(settings.reader, { cacheImages: true, autoCache: true, cacheAhead: 32, cacheSizeMB: 1024 });
  settings.bookmarks.push({ns:'artist',tn:'test',operator:'-',qualifier:'weak',addedAt:55});
  restoreBackup(JSON.stringify(settings));
  registerModules(BUILTIN_MODULES);
  const text = exportBackup();
  expect(parseBackup(text)).toEqual(settings);
  db.clear();
  registerModules(BUILTIN_MODULES);
  restoreBackup(text);
  registerModules(BUILTIN_MODULES);
  expect(parseBackup(exportBackup())).toEqual(settings);
  expect(db.has('mod.auth.enabled')).toBe(false);
});

test('round trip preserves preferences and excludes private stores, keys and endpoints', () => {
  db.set('core.lang', 'ru');
  db.set('mod.search.tagSuggest.settings', JSON.stringify({colors:{ temp:'#ff00bb' }}));
  db.set('mod.gallery.tracker.visited', 'PRIVATE_HISTORY');
  db.set('mod.auth.settings', 'PRIVATE_LOGIN');
  db.set('ehx.hv.encounter', 'PRIVATE_ENCOUNTER');
  db.set('mod.search.tagSuggest.cache', 'PRIVATE_CACHE');
  db.set('mod.ui.shadcn.state', JSON.stringify({unknown:'PRIVATE_VALUE'}));
  db.set('mod.core.translate.settings', JSON.stringify({
    provider:'gemini', openaiApiKey:'PRIVATE_KEY', openaiBaseUrl:'https://PRIVATE_SERVER',
    geminiApiKey:'PRIVATE_GEMINI', deeplApiKey:'PRIVATE_DEEPL', openaiModel:'PRIVATE_MODEL',
  }));
  toggleBookmark('temp', 'tag', {operator:'-'});
  const text = exportBackup();
  expect(text).not.toContain('PRIVATE');
  db.clear();
  db.set('mod.core.translate.settings', JSON.stringify({
    openaiApiKey:'local', openaiBaseUrl:'https://local', geminiApiKey:'local2',
  }));
  db.set('core.queue.cooldownUntil', 505);
  restoreBackup(text);
  expect(loadTranslateSettings()).toMatchObject({
    provider:'gemini', openaiApiKey:'local', openaiBaseUrl:'https://local', geminiApiKey:'local2',
  });
  expect(db.get('core.queue.cooldownUntil')).toBe(505);
  expect(exportBackup()).toBe(text);
});

test('pre-cache backups remain valid without inheriting background downloads', () => {
  const legacy = JSON.parse(exportBackup());
  for (const key of ['autoCache', 'cacheAhead', 'cacheSizeMB']) delete legacy.reader[key];
  db.set('mod.gallery.reader.settings', JSON.stringify({ autoCache: true, cacheAhead: 40 }));
  restoreBackup(JSON.stringify(legacy));
  expect(parseBackup(exportBackup()).reader).toMatchObject({ autoCache: false, cacheAhead: 0, cacheSizeMB: 512 });
});

test('legacy backups restore a plain background and never allow external pictures', () => {
  const data = JSON.parse(exportBackup());
  delete data.appearance.backdrop;
  db.set('mod.ui.shadcn.state', JSON.stringify({backdrop:'aurora'}));
  restoreBackup(JSON.stringify(data));
  expect(parseBackup(exportBackup()).appearance.backdrop).toBe('none');
  data.appearance.backdrop = 'image';
  expect(() => restoreBackup(JSON.stringify(data))).toThrow();
});

test('invalid backups fail before writing anything', () => {
  const source = exportBackup();
  for (const patch of [
    {version:2}, {format:'other'}, {modules:{auth:false}}, {hidden:['unknown']},
    {bookmarks:[{ns:'', tn:'x', addedAt:0, operator:'invalid'}]},
    {profile:'turbo'}, {dock:'abc'}, {appearance:null},
    {reader:{...JSON.parse(source).reader, lensMaxSide:9001}},
    {reader:{...JSON.parse(source).reader, cacheImages:false, autoCache:true}},
    {reader:{...JSON.parse(source).reader, cacheSizeMB:8193}},
    {reader:{...JSON.parse(source).reader, cacheAhead:-1}},
    {translation:{...JSON.parse(source).translation, openaiBaseUrl:'https://invalid'}},
    {tags:{...JSON.parse(source).tags,colors:{temp:'red;'}}},
    {tracker:{...JSON.parse(source).tracker,titleRegex:'['}},
  ]) {
    expect(() => restoreBackup(JSON.stringify({...JSON.parse(source), ...patch}))).toThrow();
  }
  expect(() => parseBackup(source.replace('"modules": {}','"modules": {"__proto__": true}'))).toThrow();
  expect(() => parseBackup(' '.repeat(MAX_BACKUP_BYTES) + source)).toThrow();
  expect(db.size).toBe(0);
});

test('storage failures restore earlier preferences', () => {
  const text = exportBackup();
  db.set('core.lang', 'ru');
  globals.GM_setValue = (key: string, value: unknown) => {
    if (key !== 'core.dockPosition') db.set(key, value);
  };
  expect(() => restoreBackup(text)).toThrow();
  expect(db.get('core.lang')).toBe('ru');
});

test('portable profiles preserve separate orders and accept older snapshots',()=>{
  const legacy=JSON.parse(exportBackup());
  delete legacy.extras;
  db.set('nav.order.desktop','["/popular","/"]');
  db.set('nav.order.mobile','["/","/popular"]');
  const current=exportBackup();
  db.clear();
  restoreBackup(current);
  restoreBackup(JSON.stringify(legacy));
  expect(db.get('nav.order.mobile')).toBe('["/","/popular"]');
  expect(db.get('nav.order.desktop')).toBe('["/popular","/"]');
  const bad=JSON.parse(current);
  bad.extras.mobile=['/','/'];
  expect(()=>restoreBackup(JSON.stringify(bad))).toThrow();
  bad.extras.mobile=[];
  bad.extras.localSets={active:'x',sets:[{name:'x',rules:[{key:'language:english',weight:2,color:'url(x)'}]}]};
  expect(()=>restoreBackup(JSON.stringify(bad))).toThrow();
});

test('gallery tag dimensions migrate from 2.5.0 and reject invalid heights', () => {
  const data = JSON.parse(exportBackup());
  delete data.tags.galleryTagScale;
  delete data.tags.galleryTagHeight;
  expect(parseBackup(JSON.stringify(data)).tags).toMatchObject({galleryTagScale:100,galleryTagHeight:208});
  data.tags.galleryTagHeight = -1;
  expect(()=>parseBackup(JSON.stringify(data))).toThrow();
});

test('site translation preference survives backup and older exports keep the original site', () => {
  registerModules(BUILTIN_MODULES);
  const old = JSON.parse(exportBackup());
  delete old.siteLanguage;
  delete old.modules['ui.siteLocale'];
  expect(parseBackup(JSON.stringify(old)).modules['ui.siteLocale']).toBe(false);
  db.set('mod.ui.siteLocale.language','ru');
  expect(parseBackup(exportBackup()).siteLanguage).toBe('ru');
});

test('range views persist, migrate to bars and reject unknown values', () => {
  const data = JSON.parse(exportBackup());
  delete data.appearance.rangeView;
  expect(parseBackup(JSON.stringify(data)).appearance.rangeView).toBe('bars');
  for (const mode of ['dots','numbers','both','bars'] as const) {
    data.appearance.rangeView = mode;
    expect(parseBackup(JSON.stringify(data)).appearance.rangeView).toBe(mode);
  }
  data.appearance.rangeView = 'bad';
  expect(() => parseBackup(JSON.stringify(data))).toThrow();
});

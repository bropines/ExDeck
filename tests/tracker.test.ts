import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import {
  DEFAULT_TRACKER_SETTINGS,
  evaluateGalleryFilter,
  loadTrackerSettings,
  parseFilterRegexList,
  saveTrackerSettings,
  type GalleryEvalMeta,
} from '../src/modules/tracker/filters';
import {
  clearStore,
  countStore,
  deleteRecord,
  exportAllJson,
  exportStoreText,
  formatRelativeTime,
  getVisit,
  importAllJson,
  importStoreText,
  invalidateTrackerStoreCache,
  isDownloaded,
  isHidden,
  isVisited,
  listStoreEntries,
  markDownloaded,
  markVisited,
  toggleHidden,
} from '../src/modules/tracker/store';

describe('tracker store CRUD & serialization', () => {
  const originalGet = (globalThis as Record<string, unknown>).GM_getValue;
  const originalSet = (globalThis as Record<string, unknown>).GM_setValue;
  const storage = new Map<string, unknown>();

  beforeEach(() => {
    storage.clear();
    invalidateTrackerStoreCache();
    (globalThis as Record<string, unknown>).GM_getValue = (
      key: string,
      def: unknown,
    ) => (storage.has(key) ? storage.get(key) : def);
    (globalThis as Record<string, unknown>).GM_setValue = (
      key: string,
      val: unknown,
    ) => {
      storage.set(key, val);
    };
  });

  afterEach(() => {
    storage.clear();
    invalidateTrackerStoreCache();
    if (originalGet === undefined) {
      delete (globalThis as Record<string, unknown>).GM_getValue;
    } else {
      (globalThis as Record<string, unknown>).GM_getValue = originalGet;
    }
    if (originalSet === undefined) {
      delete (globalThis as Record<string, unknown>).GM_setValue;
    } else {
      (globalThis as Record<string, unknown>).GM_setValue = originalSet;
    }
  });

  test('markVisited, isVisited, getVisit, progress merging, and deleteRecord', () => {
    expect(isVisited('1001.ABCDEF')).toBe(false);
    expect(getVisit('1001.abcdef')).toBeNull();

    const rec = markVisited('1001.ABCDEF', { lastPage: 5, totalPages: 24 });
    expect(rec).not.toBeNull();
    expect(isVisited('1001.abcdef')).toBe(true);
    expect(getVisit('1001.abcdef')?.lastPage).toBe(5);
    expect(getVisit('1001.abcdef')?.totalPages).toBe(24);
    expect(countStore('visited')).toBe(1);

    // Revisit without progress preserves existing page numbers
    markVisited('1001.abcdef');
    expect(getVisit('1001.abcdef')?.lastPage).toBe(5);
    expect(getVisit('1001.abcdef')?.totalPages).toBe(24);

    // Invalid keys are ignored
    expect(markVisited('not-a-key')).toBeNull();
    expect(countStore('visited')).toBe(1);

    expect(deleteRecord('visited', '1001.abcdef')).toBe(true);
    expect(deleteRecord('visited', '1001.abcdef')).toBe(false);
    expect(isVisited('1001.abcdef')).toBe(false);
    expect(countStore('visited')).toBe(0);
  });

  test('toggleHidden and markDownloaded', () => {
    expect(isHidden('2002.deadbeef')).toBe(false);
    expect(toggleHidden('2002.DEADBEEF')).toBe(true);
    expect(isHidden('2002.deadbeef')).toBe(true);
    expect(countStore('hidden')).toBe(1);

    expect(toggleHidden('2002.deadbeef')).toBe(false);
    expect(isHidden('2002.deadbeef')).toBe(false);
    expect(countStore('hidden')).toBe(0);

    expect(isDownloaded('3003.cafebabe')).toBe(false);
    markDownloaded('3003.CAFEBABE');
    expect(isDownloaded('3003.cafebabe')).toBe(true);
    expect(countStore('downloaded')).toBe(1);

    clearStore('downloaded');
    expect(countStore('downloaded')).toBe(0);
  });

  test('listStoreEntries returns entries sorted newest first', () => {
    importStoreText('visited', '100.aaa:1000;200.bbb:3000;300.ccc:2000;');
    expect(listStoreEntries('visited').map((e) => e.key)).toEqual([
      '200.bbb',
      '300.ccc',
      '100.aaa',
    ]);
  });

  test('exportStoreText and importStoreText handle compact format and raw URLs', () => {
    const addedCompact = importStoreText(
      'visited',
      '111.aaaa:1700000000000;222.bbbb:1700000005000;',
    );
    expect(addedCompact).toBe(2);
    expect(exportStoreText('visited')).toBe(
      '222.bbbb:1700000005000;111.aaaa:1700000000000;',
    );

    // Re-importing same compact text adds 0 duplicates
    expect(importStoreText('visited', exportStoreText('visited'))).toBe(0);

    // Importing raw /g/ URLs and mixed text
    const addedUrls = importStoreText(
      'visited',
      [
        'https://exhentai.org/g/333/ccdd/',
        'https://e-hentai.org/g/444/EEFF/?p=2',
        '/g/111/aaaa/', // duplicate of existing
        '555.abcd', // key without timestamp
      ].join('\n'),
    );
    expect(addedUrls).toBe(3);
    expect(isVisited('333.ccdd')).toBe(true);
    expect(isVisited('444.eeff')).toBe(true);
    expect(isVisited('555.abcd')).toBe(true);
    expect(countStore('visited')).toBe(5);
  });

  test('exportAllJson and importAllJson round-trip and merge cleanly', () => {
    importStoreText('visited', '10.aa:100;');
    importStoreText('hidden', '20.bb:200;');
    importStoreText('downloaded', '30.cc:300;');

    const json = exportAllJson();
    clearStore('visited');
    clearStore('hidden');
    clearStore('downloaded');

    expect(countStore('visited')).toBe(0);
    expect(countStore('hidden')).toBe(0);
    expect(countStore('downloaded')).toBe(0);

    const imported = importAllJson(json);
    expect(imported).toEqual({ visited: 1, hidden: 1, downloaded: 1 });
    expect(getVisit('10.aa')?.ts).toBe(100);
    expect(isHidden('20.bb')).toBe(true);
    expect(isDownloaded('30.cc')).toBe(true);

    // Invalid JSON returns zero counts safely
    expect(importAllJson('not-json')).toEqual({
      visited: 0,
      hidden: 0,
      downloaded: 0,
    });
    expect(importAllJson('[]')).toEqual({
      visited: 0,
      hidden: 0,
      downloaded: 0,
    });
  });

  test('loads and saves tracker settings with clamping', () => {
    expect(loadTrackerSettings()).toEqual(DEFAULT_TRACKER_SETTINGS);
    const saved = saveTrackerSettings({
      minPages: -10,
      minRating: 9,
      hideVisited: true,
      titleRegex: 'test',
    });
    expect(saved.minPages).toBe(0);
    expect(saved.minRating).toBe(5);
    expect(saved.hideVisited).toBe(true);
    expect(saved.titleRegex).toBe('test');
    expect(loadTrackerSettings()).toEqual(saved);
  });
});

describe('formatRelativeTime', () => {
  test('formats timestamps in EN and RU across units', () => {
    const now = Date.now();
    expect(formatRelativeTime(0, 'en')).toBe('');
    expect(formatRelativeTime(now - 10_000, 'en')).toBe('just now');
    expect(formatRelativeTime(now - 10_000, 'ru')).toBe('только что');
    expect(formatRelativeTime(now - 5 * 60_000, 'en')).toBe('5m ago');
    expect(formatRelativeTime(now - 5 * 60_000, 'ru')).toBe('5м назад');
    expect(formatRelativeTime(now - 3 * 3_600_000, 'en')).toBe('3h ago');
    expect(formatRelativeTime(now - 3 * 3_600_000, 'ru')).toBe('3ч назад');
    expect(formatRelativeTime(now - 7 * 86_400_000, 'en')).toBe('7d ago');
    expect(formatRelativeTime(now - 7 * 86_400_000, 'ru')).toBe('7д назад');
    expect(formatRelativeTime(now - 65 * 86_400_000, 'en')).toBe('2mo ago');
    expect(formatRelativeTime(now - 65 * 86_400_000, 'ru')).toBe('2мес назад');
    expect(formatRelativeTime(now - 400 * 86_400_000, 'en')).toBe('1y ago');
    expect(formatRelativeTime(now - 400 * 86_400_000, 'ru')).toBe('1г назад');
  });
});

describe('parseFilterRegexList & evaluateGalleryFilter', () => {
  const baseMeta: GalleryEvalMeta = {
    key: '1.abc',
    title: 'Sample Gallery Title',
    uploader: 'GoodUploader',
    tags: ['language:english', 'female:glasses', 'artist:someone'],
    pages: 24,
    rating: 4.5,
    isVisited: false,
    isHidden: false,
  };

  test('parseFilterRegexList ignores blanks, comments, and invalid regexes', () => {
    const raw = [
      '',
      '   ',
      '# comment line',
      'foo.*bar',
      '[unclosed',
      '  hello  ',
    ].join('\n');

    const list = parseFilterRegexList(raw);
    expect(list.length).toBe(2);
    expect(list[0]?.test('FOO123BAR')).toBe(true);
    expect(list[1]?.test('Hello')).toBe(true);
  });

  test('evaluateGalleryFilter covers every filter reason', () => {
    // Hidden
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, isHidden: true },
        { ...DEFAULT_TRACKER_SETTINGS, showHidden: false },
      ),
    ).toBe('hidden');
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, isHidden: true },
        { ...DEFAULT_TRACKER_SETTINGS, showHidden: true },
      ),
    ).toBeNull();

    // Visited
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, isVisited: true },
        { ...DEFAULT_TRACKER_SETTINGS, hideVisited: true },
      ),
    ).toBe('visited');
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, isVisited: true },
        { ...DEFAULT_TRACKER_SETTINGS, hideVisited: false },
      ),
    ).toBeNull();

    // Filters disabled still hides explicit hidden / visited
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, pages: 5 },
        { ...DEFAULT_TRACKER_SETTINGS, filtersEnabled: false, minPages: 20 },
      ),
    ).toBeNull();
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, isHidden: true },
        { ...DEFAULT_TRACKER_SETTINGS, filtersEnabled: false, showHidden: false },
      ),
    ).toBe('hidden');

    // Pages
    expect(
      evaluateGalleryFilter(baseMeta, {
        ...DEFAULT_TRACKER_SETTINGS,
        minPages: 30,
      }),
    ).toBe('pages');
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, pages: 0 },
        { ...DEFAULT_TRACKER_SETTINGS, minPages: 30 },
      ),
    ).toBeNull();

    // Rating
    expect(
      evaluateGalleryFilter(baseMeta, {
        ...DEFAULT_TRACKER_SETTINGS,
        minRating: 4.8,
      }),
    ).toBe('rating');
    expect(
      evaluateGalleryFilter(
        { ...baseMeta, rating: null },
        { ...DEFAULT_TRACKER_SETTINGS, minRating: 4.8 },
      ),
    ).toBeNull();

    // Title regex
    expect(
      evaluateGalleryFilter(baseMeta, {
        ...DEFAULT_TRACKER_SETTINGS,
        titleRegex: '# ignored\nsample\\s+gallery',
      }),
    ).toBe('title');

    // Uploader regex
    expect(
      evaluateGalleryFilter(baseMeta, {
        ...DEFAULT_TRACKER_SETTINGS,
        uploaderRegex: '^gooduploader$',
      }),
    ).toBe('uploader');

    // Tag regex
    expect(
      evaluateGalleryFilter(baseMeta, {
        ...DEFAULT_TRACKER_SETTINGS,
        tagRegex: 'female:glass',
      }),
    ).toBe('tag');

    // Pass all filters
    expect(
      evaluateGalleryFilter(baseMeta, {
        ...DEFAULT_TRACKER_SETTINGS,
        minPages: 10,
        minRating: 4.0,
        titleRegex: 'nope',
        uploaderRegex: 'nope',
        tagRegex: 'nope',
      }),
    ).toBeNull();
  });

  test('formatRelativeTime clamps 360-364 days to 11mo instead of 0y', () => {
    const dayMs = 24 * 60 * 60 * 1000;
    const ts362 = Date.now() - 362 * dayMs;
    expect(formatRelativeTime(ts362, 'en')).toBe('11mo ago');
    expect(formatRelativeTime(ts362, 'ru')).toBe('11мес назад');
  });

  test('importStoreText ignores short decimals and version strings', () => {
    const added = importStoreText('visited', 'version 1.2 and 3.45 but 12345.abcdef1234:1700000000000;');
    expect(added).toBe(1);
    expect(isVisited('12345.abcdef1234')).toBe(true);
    expect(isVisited('1.2')).toBe(false);
    expect(isVisited('3.45')).toBe(false);
  });
});

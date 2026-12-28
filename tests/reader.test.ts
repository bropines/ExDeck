import { describe, expect, test } from 'bun:test';
import { splitText } from '../src/core/translate';
import {
  DEFAULT_TRANSLATE_SETTINGS,
  isProviderReady,
  normalizeTranslateSettings,
  resolveLanguage,
  translationChain,
} from '../src/core/translateSettings';
import {
  clearGallerySessionCache,
  evictGalleryPageMeta,
  getGallerySessionCache,
  makePageCacheKey,
  rememberGalleryPageMeta,
  rememberGalleryShowkey,
} from '../src/modules/reader/cache';
import {
  extractNextThumbPageUrl,
  extractThumbEntriesFromDoc,
  extractTotalPagesFromDoc,
  parseReaderPageUrl,
  parseShowPageHtml,
  parseShowPageJson,
} from '../src/modules/reader/parser';
import {
  DEFAULT_READER_SETTINGS,
  normalizeReaderSettings,
} from '../src/modules/reader/settings';
import {
  computeSpreadStep,
  getSpreadPartnerIndex,
  isWideImage,
} from '../src/modules/reader/spread';

function makeAnchor(
  href: string,
  imgSrc?: string,
): {
  getAttribute(name: string): string | null;
  querySelector(selector: string): { getAttribute(name: string): string | null } | null;
} {
  return {
    getAttribute: (name: string) => (name === 'href' ? href : null),
    querySelector: (selector: string) =>
      selector === 'img' && imgSrc !== undefined
        ? { getAttribute: (name: string) => (name === 'src' ? imgSrc : null) }
        : null,
  };
}

describe('parseReaderPageUrl', () => {
  test('parses valid /s/{imgkey}/{gid}-{page} URLs', () => {
    expect(
      parseReaderPageUrl('https://exhentai.org/s/AbCdEf0123/123456-7'),
    ).toEqual({
      imgkey: 'abcdef0123',
      gid: 123456,
      page: 7,
    });
  });

  test('returns null for invalid URLs', () => {
    expect(parseReaderPageUrl('https://exhentai.org/g/123456/abcdef/')).toBeNull();
    expect(parseReaderPageUrl('https://exhentai.org/s/badkey/0-1')).toBeNull();
    expect(parseReaderPageUrl('https://exhentai.org/s/abcdef/123-0')).toBeNull();
  });
});

describe('extractThumbEntriesFromDoc', () => {
  test('deduplicates, sorts by page, and ignores data: / sprite thumbnails', () => {
    const anchors = [
      makeAnchor('https://exhentai.org/s/aaaabbbb/1000-1'),
      makeAnchor('https://exhentai.org/s/bbbb2222/999-3', 'https://ehgt.org/t/3.jpg'),
      makeAnchor('https://exhentai.org/s/aaaa1111/999-1', 'data:image/gif;base64,R0lGODlh'),
      makeAnchor('https://exhentai.org/s/cccc3333/999-2'),
      makeAnchor('https://exhentai.org/s/aaaa1111/999-1', 'https://ehgt.org/t/dup.jpg'),
      makeAnchor('https://exhentai.org/g/999/deadbeef/'),
    ];
    const doc = {
      querySelectorAll: (sel: string) =>
        sel === '#gdt a[href*="/s/"]' ? anchors : [],
    } as unknown as Document;

    const entries = extractThumbEntriesFromDoc(doc, 'https://exhentai.org/g/999/deadbeef/');
    expect(entries.length).toBe(3);
    expect(entries.map((e) => e.page)).toEqual([1, 2, 3]);
    expect(entries[0]?.thumbSrc).toBeUndefined();
    expect(entries[1]?.thumbSrc).toBeUndefined();
    expect(entries[2]?.thumbSrc).toBe('https://ehgt.org/t/3.jpg');
  });
});

describe('extractTotalPagesFromDoc & extractNextThumbPageUrl', () => {
  test('uses the entire gallery count, not the current thumbnail sheet', () => {
    const doc = {
      querySelectorAll: () => [],
      querySelector: () => ({ textContent: 'Showing 1 - 20 of 29 images' }),
    } as unknown as Document;
    expect(extractTotalPagesFromDoc(doc)).toBe(29);
  });
  test('rejects pagination into another gallery', () => {
    const doc = { querySelector: () => makeAnchor('/g/555/abcdef/?p=1') } as unknown as Document;
    expect(extractNextThumbPageUrl(doc, 'https://exhentai.org/g/999/deadbeef/')).toBeNull();
  });
  test('extracts total page count from #gdd td.gdt2', () => {
    const doc = {
      querySelectorAll: (sel: string) =>
        sel === '#gdd td.gdt2'
          ? [{ textContent: 'English' }, { textContent: '42 pages' }]
          : [],
    } as unknown as Document;

    expect(extractTotalPagesFromDoc(doc)).toBe(42);
  });

  test('extracts next thumbnail page URL and rejects invalid links', () => {
    const validDoc = {
      querySelector: (sel: string) =>
        sel === '.ptt td.ptds + td > a'
          ? { getAttribute: () => '?p=1' }
          : null,
    } as unknown as Document;
    expect(
      extractNextThumbPageUrl(validDoc, 'https://exhentai.org/g/999/deadbeef/'),
    ).toBe('https://exhentai.org/g/999/deadbeef/?p=1');

    const badDoc = {
      querySelector: () => ({ getAttribute: () => 'javascript:void(0)' }),
    } as unknown as Document;
    expect(
      extractNextThumbPageUrl(badDoc, 'https://exhentai.org/g/999/deadbeef/'),
    ).toBeNull();
  });
});

describe('parseShowPageHtml & parseShowPageJson', () => {
  test('extracts showkey, img src, nl token, and fullimg URL from HTML', () => {
    const html = `
      <script>var showkey="abc987xyz";</script>
      <img alt="page" id="img" src="https://hath.example/h/img.jpg?a=1&amp;b=2" style="width:100%" />
      <a id="loadfail" onclick="return nl('12345-67890')">Click here</a>
      <a href="https://exhentai.org/fullimg/999/1/key/?x=1&amp;y=2">Download original</a>
    `;
    expect(parseShowPageHtml(html)).toEqual({
      showkey: 'abc987xyz',
      src: 'https://hath.example/h/img.jpg?a=1&b=2',
      nl: '12345-67890',
      fullImgUrl: 'https://exhentai.org/fullimg/999/1/key/?x=1&y=2',
    });
  });

  test('parses showpage JSON response and preserves error', () => {
    const ok = parseShowPageJson({
      i3: '<a href="#"><img id="img" src="https://hath.example/2.png" /></a>',
      i6: '<a onclick="return nl(\'555-666\')">Reload</a>',
      i7: '<a href="https://exhentai.org/fullimg/999/2/key/">Full</a>',
    });
    expect(ok).toEqual({
      src: 'https://hath.example/2.png',
      nl: '555-666',
      fullImgUrl: 'https://exhentai.org/fullimg/999/2/key/',
      error: undefined,
    });

    const err = parseShowPageJson({ error: 'Invalid showkey' });
    expect(err.error).toBe('Invalid showkey');
    expect(err.src).toBeNull();
  });
});

describe('normalizeReaderSettings', () => {
  test('returns defaults for invalid input and applies valid overrides', () => {
    expect(normalizeReaderSettings(null)).toEqual(DEFAULT_READER_SETTINGS);
    expect(
      normalizeReaderSettings({
        rtl: true,
        prefetchNext: false,
        wheelPaging: 'nope',
        viewMode: 'double',
        lensEraseMode: 'hull',
        lensTargetLang: 'ja',
      }),
    ).toEqual({
      ...DEFAULT_READER_SETTINGS,
      rtl: true,
      prefetchNext: false,
      viewMode: 'double',
      lensEraseMode: 'hull',
      lensTargetLang: 'ja',
    });
  });

  test('falls back on invalid enum values and migrates legacy erase modes', () => {
    const out = normalizeReaderSettings({
      viewMode: 'invalid',
      wheelAction: 'spin',
      lensEraseMode: 'magic',
      lensTargetLang: '   ',
      lensMangaBoxGrowth: 99,
      lensSupersample: 9,
      lensFontWeight: 455,
      lensTextColor: 'not-a-hex',
      lensOutlineColor: '#AABBCC',
    });
    expect(out.viewMode).toBe('single');
    expect(out.wheelAction).toBe('zoom');
    expect(out.lensEraseMode).toBe('patch');
    expect(out.lensTargetLang).toBe('ru');
    expect(out.lensMangaBoxGrowth).toBe(3);
    expect(out.lensSupersample).toBe(3);
    expect(out.lensFontWeight).toBe(400);
    expect(out.lensTextColor).toBe('');
    expect(out.lensOutlineColor).toBe('#aabbcc');

    expect(normalizeReaderSettings({ lensEraseMode: 'blur' }).lensEraseMode).toBe('hull');
    expect(normalizeReaderSettings({ lensEraseMode: 'solid' }).lensEraseMode).toBe('hull');
    expect(normalizeReaderSettings({ wheelAction: 'page' }).wheelAction).toBe('page');
    expect(normalizeReaderSettings({ viewMode: 'scroll' }).viewMode).toBe('scroll-v');
    expect(normalizeReaderSettings({ viewMode: 'scroll-h' }).viewMode).toBe('scroll-h');
  });
});

describe('multi-provider text translator helpers', () => {
  test('splitText respects max length and rejoins cleanly', () => {
    const text = 'First line.\nSecond line.\nThird line.';
    const pieces = splitText(text, 16);
    expect(pieces.every((p) => p.length <= 16)).toBe(true);
    expect(pieces.join('')).toBe(text);
  });

  test('isProviderReady and translationChain filter unconfigured paid providers', () => {
    const s = normalizeTranslateSettings({
      provider: 'gemini',
      fallback: true,
      fallbackOrder: 'google,deepl,yandex',
      geminiApiKey: '',
      deeplApiKey: '',
    });
    expect(isProviderReady('google', s)).toBe(true);
    expect(isProviderReady('gemini', s)).toBe(false);
    expect(isProviderReady('deepl', s)).toBe(false);
    expect(translationChain(s)).toEqual(['google', 'yandex']);

    expect(
      translationChain({ ...DEFAULT_TRANSLATE_SETTINGS, provider: 'none' }),
    ).toEqual([]);
  });

  test('resolveLanguage matches codes and values', () => {
    expect(resolveLanguage('ru').code).toBe('ru');
    expect(resolveLanguage('japanese').code).toBe('ja');
    expect(resolveLanguage('zh-TW').code).toBe('zh-TW');
  });
});

describe('double-page spread helpers', () => {
  test('isWideImage detects landscape spreads with 1.05 threshold', () => {
    expect(isWideImage(1600, 1000)).toBe(true);
    expect(isWideImage(1000, 1400)).toBe(false);
    expect(isWideImage(1000, 1000)).toBe(false);
    expect(isWideImage(0, 1000)).toBe(false);
  });

  test('getSpreadPartnerIndex respects firstPageSingle, offset, and wide pages', () => {
    // Cover page alone when firstPageSingle=true and offset=0
    expect(
      getSpreadPartnerIndex(0, 6, { firstPageSingle: true, offset: 0 }),
    ).toBeNull();
    // Pages 1+2 pair together
    expect(
      getSpreadPartnerIndex(1, 6, { firstPageSingle: true, offset: 0 }),
    ).toBe(2);
    // Offset=1 pairs 0+1
    expect(
      getSpreadPartnerIndex(0, 6, { firstPageSingle: true, offset: 1 }),
    ).toBe(1);
    // Wide current or next page disables pairing
    expect(
      getSpreadPartnerIndex(1, 6, {
        firstPageSingle: true,
        offset: 0,
        currentIsWide: true,
      }),
    ).toBeNull();
    expect(
      getSpreadPartnerIndex(1, 6, {
        firstPageSingle: true,
        offset: 0,
        nextIsWide: true,
      }),
    ).toBeNull();
    // Last page alone
    expect(
      getSpreadPartnerIndex(5, 6, { firstPageSingle: true, offset: 0 }),
    ).toBeNull();
  });

  test('computeSpreadStep moves forward/backward cleanly', () => {
    expect(
      computeSpreadStep(0, 1, 6, {
        firstPageSingle: true,
        offset: 0,
        hasPartner: false,
      }),
    ).toBe(1);
    expect(
      computeSpreadStep(1, 1, 6, {
        firstPageSingle: true,
        offset: 0,
        hasPartner: true,
      }),
    ).toBe(3);
    expect(
      computeSpreadStep(3, -1, 6, {
        firstPageSingle: true,
        offset: 0,
        hasPartner: true,
      }),
    ).toBe(1);
    expect(
      computeSpreadStep(1, -1, 6, {
        firstPageSingle: true,
        offset: 0,
        hasPartner: true,
      }),
    ).toBe(0);
  });
});

describe('reader session cache', () => {
  test('makePageCacheKey formats stable cache keys', () => {
    expect(makePageCacheKey(123, 4, 'abcd')).toBe('123:4:abcd');
  });

  test('stores, reuses, evicts, and clears gallery session metadata', () => {
    clearGallerySessionCache();
    rememberGalleryShowkey(42, 'sk_test');
    rememberGalleryPageMeta(42, 1, {
      resolvedSrc: 'https://hath.example/1.jpg',
      nl: '11-22',
      fullImgUrl: 'https://exhentai.org/fullimg/42/1/',
    });
    // Blob URLs should not overwrite session metadata
    rememberGalleryPageMeta(42, 2, {
      resolvedSrc: 'blob:https://exhentai.org/temp-id',
    });

    const session = getGallerySessionCache(42);
    expect(session.showkey).toBe('sk_test');
    expect(session.pages.get(1)?.resolvedSrc).toBe('https://hath.example/1.jpg');
    expect(session.pages.get(1)?.nl).toBe('11-22');
    expect(session.pages.get(2)).toBeUndefined();

    evictGalleryPageMeta(42, 1);
    expect(getGallerySessionCache(42).pages.get(1)).toBeUndefined();

    clearGallerySessionCache();
    expect(getGallerySessionCache(42).showkey).toBeNull();
  });

  test('background caching requires local storage and explicit opt-in', () => {
    expect(normalizeReaderSettings({})).toMatchObject({ autoCache: false, cacheAhead: 0, cacheSizeMB: 512 });
    expect(normalizeReaderSettings({ autoCache: 'true' }).autoCache).toBe(false);
    expect(normalizeReaderSettings({ autoCache: true, cacheImages: false }).autoCache).toBe(false);
    expect(normalizeReaderSettings({ autoCache: true, cacheAhead: 5, cacheSizeMB: 128 }))
      .toMatchObject({ autoCache: true, cacheAhead: 5, cacheSizeMB: 128 });
    expect(normalizeReaderSettings({ cacheAhead: 5000, cacheSizeMB: -4 }))
      .toMatchObject({ cacheAhead: 2000, cacheSizeMB: 16 });
    expect(normalizeReaderSettings({ cacheAhead: 2.8, cacheSizeMB: 10000 }))
      .toMatchObject({ cacheAhead: 3, cacheSizeMB: 8192 });
  });

  test('cacheImages defaults to true and respects false override', () => {
    expect(DEFAULT_READER_SETTINGS.cacheImages).toBe(true);
    expect(normalizeReaderSettings({ cacheImages: false }).cacheImages).toBe(false);
    expect(normalizeReaderSettings({ cacheImages: 'bad' }).cacheImages).toBe(true);
  });
});

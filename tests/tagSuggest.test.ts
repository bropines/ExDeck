import { afterEach, describe, expect, test } from 'bun:test';
import {
  clearTagSuggestCache,
  fetchTagSuggestions,
  getTagSuggestCacheSize,
  hasCachedTagSuggestions,
  loadTagSuggestSettings,
  parseTagSuggestResponse,
  saveTagSuggestSettings,
} from '../src/modules/tagSuggest/api';
import {
  bookmarkMatcher,
  exportBookmarksJson,
  importBookmarksJson,
  listBookmarks,
  matchesBookmark,
  moveBookmark,
  moveBookmarkTo,
  toggleBookmark,
} from '../src/modules/tagSuggest/bookmarks';
import {
  cycleTagOperator,
  expandNamespaceAlias,
  expandQualifierAlias,
  extractActiveToken,
  formatTagForSearch,
  parseSearchTokens,
  replaceTokenInSearch,
  serializeSearchChip,
  serializeSearchTokens,
  shouldAutocompleteQualifier,
} from '../src/modules/tagSuggest/parser';

describe('namespace alias expansion', () => {
  test('expands all short namespace aliases', () => {
    const cases: Array<[string, string]> = [
      ['a', 'artist'],
      ['c', 'character'],
      ['co', 'cosplayer'],
      ['f', 'female'],
      ['g', 'group'],
      ['l', 'language'],
      ['m', 'male'],
      ['x', 'mixed'],
      ['mix', 'mixed'],
      ['o', 'other'],
      ['p', 'parody'],
      ['r', 'reclass'],
      ['t', 'temp'],
      ['mis', 'temp'],
    ];

    for (const [alias, expected] of cases) {
      expect(expandNamespaceAlias(alias)).toBe(expected);
      expect(expandNamespaceAlias(alias.toUpperCase())).toBe(expected);
    }
  });

  test('passes through full namespaces and rejects unknown prefixes', () => {
    expect(expandNamespaceAlias('female')).toBe('female');
    expect(expandNamespaceAlias('artist')).toBe('artist');
    expect(expandNamespaceAlias('unknown')).toBeNull();
  });
});

describe('qualifier alias expansion & autocomplete gating', () => {
  test('expands all qualifier aliases', () => {
    const cases: Array<[string, string]> = [
      ['tg', 'tag'],
      ['wk', 'weak'],
      ['tt', 'title'],
      ['ti', 'title'],
      ['up', 'uploader'],
      ['upd', 'uploaduid'],
      ['gd', 'gid'],
      ['cm', 'comment'],
      ['fv', 'favnote'],
      ['fav', 'favnote'],
    ];

    for (const [alias, expected] of cases) {
      expect(expandQualifierAlias(alias)).toBe(expected);
      expect(expandQualifierAlias(alias.toUpperCase())).toBe(expected);
    }
    expect(expandQualifierAlias('weak')).toBe('weak');
    expect(expandQualifierAlias('uploader')).toBe('uploader');
    expect(expandQualifierAlias('unknown')).toBeNull();
  });

  test('shouldAutocompleteQualifier allows only empty, tag, and weak', () => {
    expect(shouldAutocompleteQualifier('')).toBe(true);
    expect(shouldAutocompleteQualifier('tag')).toBe(true);
    expect(shouldAutocompleteQualifier('weak')).toBe(true);
    expect(shouldAutocompleteQualifier('title')).toBe(false);
    expect(shouldAutocompleteQualifier('uploader')).toBe(false);
    expect(shouldAutocompleteQualifier('uploaduid')).toBe(false);
    expect(shouldAutocompleteQualifier('gid')).toBe(false);
    expect(shouldAutocompleteQualifier('comment')).toBe(false);
    expect(shouldAutocompleteQualifier('favnote')).toBe(false);
  });
});

describe('extractActiveToken', () => {
  test('expands namespace alias in simple token', () => {
    expect(extractActiveToken('f:mind', 6)).toEqual({
      start: 0,
      end: 6,
      raw: 'f:mind',
      operator: '',
      qualifier: '',
      query: 'female:mind',
      namespace: 'female',
      term: 'mind',
      shouldAutocomplete: true,
    });
  });

  test('handles exclude (-) and OR (~) operators with aliases', () => {
    expect(extractActiveToken('-a:foo', 6)).toEqual({
      start: 0,
      end: 6,
      raw: '-a:foo',
      operator: '-',
      qualifier: '',
      query: 'artist:foo',
      namespace: 'artist',
      term: 'foo',
      shouldAutocomplete: true,
    });

    expect(extractActiveToken('~p:bar', 6)).toEqual({
      start: 0,
      end: 6,
      raw: '~p:bar',
      operator: '~',
      qualifier: '',
      query: 'parody:bar',
      namespace: 'parody',
      term: 'bar',
      shouldAutocomplete: true,
    });
  });

  test('recognizes qualifiers with and without namespaces', () => {
    expect(extractActiveToken('-wk:f:mind', 10)).toEqual({
      start: 0,
      end: 10,
      raw: '-wk:f:mind',
      operator: '-',
      qualifier: 'weak',
      query: 'female:mind',
      namespace: 'female',
      term: 'mind',
      shouldAutocomplete: true,
    });

    expect(extractActiveToken('wk:f:mind', 9)).toEqual({
      start: 0,
      end: 9,
      raw: 'wk:f:mind',
      operator: '',
      qualifier: 'weak',
      query: 'female:mind',
      namespace: 'female',
      term: 'mind',
      shouldAutocomplete: true,
    });

    expect(extractActiveToken('up:bob', 6)).toEqual({
      start: 0,
      end: 6,
      raw: 'up:bob',
      operator: '',
      qualifier: 'uploader',
      query: 'bob',
      namespace: '',
      term: 'bob',
      shouldAutocomplete: false,
    });

    expect(extractActiveToken('tt:hello', 8)).toEqual({
      start: 0,
      end: 8,
      raw: 'tt:hello',
      operator: '',
      qualifier: 'title',
      query: 'hello',
      namespace: '',
      term: 'hello',
      shouldAutocomplete: false,
    });
  });

  test('handles quoted multi-word tags around cursor', () => {
    const input = 'language:english$ f:"big breasts" -m:solo';
    const token = extractActiveToken(input, 25);
    expect(token).toEqual({
      start: 18,
      end: 33,
      raw: 'f:"big breasts"',
      operator: '',
      qualifier: '',
      query: 'female:big breasts',
      namespace: 'female',
      term: 'big breasts',
      shouldAutocomplete: true,
    });
  });

  test('handles unclosed quoted multi-word tag being typed', () => {
    const input = 'english$ -f:"mind br';
    const token = extractActiveToken(input, input.length);
    expect(token).toEqual({
      start: 9,
      end: 20,
      raw: '-f:"mind br',
      operator: '-',
      qualifier: '',
      query: 'female:mind br',
      namespace: 'female',
      term: 'mind br',
      shouldAutocomplete: true,
    });
  });

  test('returns empty token when cursor is in whitespace or empty string', () => {
    expect(extractActiveToken('', 0)).toEqual({
      start: 0,
      end: 0,
      raw: '',
      operator: '',
      qualifier: '',
      query: '',
      namespace: '',
      term: '',
      shouldAutocomplete: true,
    });

    expect(extractActiveToken('female:sole$ ', 13)).toEqual({
      start: 13,
      end: 13,
      raw: '',
      operator: '',
      qualifier: '',
      query: '',
      namespace: '',
      term: '',
      shouldAutocomplete: true,
    });
  });
});

describe('parseSearchTokens, cycleTagOperator & serialization', () => {
  test('parses complex search string into structured chips', () => {
    const input =
      'language:english$ -female:"mind control$" ~wk:f:glasses$ up:bob tt:"hello world"';
    const chips = parseSearchTokens(input);

    expect(chips).toEqual([
      {
        raw: 'language:english$',
        operator: '',
        qualifier: '',
        namespace: 'language',
        term: 'english',
        exact: true,
      },
      {
        raw: '-female:"mind control$"',
        operator: '-',
        qualifier: '',
        namespace: 'female',
        term: 'mind control',
        exact: true,
      },
      {
        raw: '~wk:f:glasses$',
        operator: '~',
        qualifier: 'weak',
        namespace: 'female',
        term: 'glasses',
        exact: true,
      },
      {
        raw: 'up:bob',
        operator: '',
        qualifier: 'uploader',
        namespace: '',
        term: 'bob',
        exact: false,
      },
      {
        raw: 'tt:"hello world"',
        operator: '',
        qualifier: 'title',
        namespace: '',
        term: 'hello world',
        exact: false,
      },
    ]);

    expect(serializeSearchTokens(chips)).toBe(
      'language:english$ -female:"mind control$" ~weak:female:glasses$ uploader:bob title:"hello world"',
    );
  });

  test('cycles operators in order "" -> "-" -> "~" -> ""', () => {
    expect(cycleTagOperator('')).toBe('-');
    expect(cycleTagOperator('-')).toBe('~');
    expect(cycleTagOperator('~')).toBe('');
  });

  test('serializeSearchChip preserves quotes and exact suffix', () => {
    expect(
      serializeSearchChip({
        raw: '',
        operator: '-',
        qualifier: 'weak',
        namespace: 'female',
        term: 'big breasts',
        exact: true,
      }),
    ).toBe('-weak:female:"big breasts$"');
  });
});

describe('formatTagForSearch', () => {
  test('formats single-word tags with namespace, operator, and optional qualifier', () => {
    expect(formatTagForSearch('female', 'glasses')).toBe('female:glasses$');
    expect(formatTagForSearch('artist', 'foo', '-')).toBe('-artist:foo$');
    expect(formatTagForSearch('parody', 'bar', '~')).toBe('~parody:bar$');
    expect(formatTagForSearch('female', 'glasses', '-', 'weak')).toBe(
      '-weak:female:glasses$',
    );
    expect(formatTagForSearch('', 'english')).toBe('english$');
  });

  test('quotes multi-word tags with trailing $ inside quotes', () => {
    expect(formatTagForSearch('female', 'big breasts')).toBe(
      'female:"big breasts$"',
    );
    expect(formatTagForSearch('female', 'mind break', '-')).toBe(
      '-female:"mind break$"',
    );
    expect(formatTagForSearch('female', 'mind break', '-', 'weak')).toBe(
      '-weak:female:"mind break$"',
    );
    expect(formatTagForSearch('', 'full color')).toBe('"full color$"');
  });
});

describe('replaceTokenInSearch', () => {
  test('replaces single token and appends trailing space', () => {
    expect(replaceTokenInSearch('f:mind', 0, 6, 'female:"mind break$"')).toEqual({
      value: 'female:"mind break$" ',
      cursor: 21,
    });
  });

  test('replaces middle token without duplicating existing space', () => {
    const original = 'language:english$ f:gl -m:yaoi$';
    const token = extractActiveToken(original, 22);
    expect(
      replaceTokenInSearch(original, token.start, token.end, 'female:glasses$'),
    ).toEqual({
      value: 'language:english$ female:glasses$ -m:yaoi$',
      cursor: 34,
    });
  });

  test('inserts cleanly at end of search string', () => {
    const original = 'language:english$ ';
    expect(
      replaceTokenInSearch(original, 18, 18, 'female:glasses$'),
    ).toEqual({
      value: 'language:english$ female:glasses$ ',
      cursor: 34,
    });
  });
});

describe('parseTagSuggestResponse', () => {
  test('parses verified tagsuggest schema including master tag aliases', () => {
    const payload = {
      tags: {
        '101': { ns: 'female', tn: 'glasses' },
        '202': {
          ns: 'female',
          tn: 'megane',
          mid: 101,
          mns: 'female',
          mtn: 'glasses',
        },
      },
    };

    expect(parseTagSuggestResponse(payload)).toEqual([
      { id: '101', ns: 'female', tn: 'glasses' },
      {
        id: '202',
        ns: 'female',
        tn: 'megane',
        mid: 101,
        mns: 'female',
        mtn: 'glasses',
      },
    ]);
  });

  test('parses JSON string responses and handles empty/invalid payloads', () => {
    const json = JSON.stringify({
      tags: {
        '5': { ns: 'artist', tn: 'some artist' },
      },
    });
    expect(parseTagSuggestResponse(json)).toEqual([
      { id: '5', ns: 'artist', tn: 'some artist' },
    ]);

    expect(parseTagSuggestResponse({ tags: [] })).toEqual([]);
    expect(parseTagSuggestResponse({})).toEqual([]);
    expect(parseTagSuggestResponse('not json')).toEqual([]);
    expect(parseTagSuggestResponse(null)).toEqual([]);
  });
});

describe('fetchTagSuggestions error handling, caching & settings', () => {
  const originalXhr = (globalThis as Record<string, unknown>).GM_xmlhttpRequest;
  const originalGet = (globalThis as Record<string, unknown>).GM_getValue;
  const originalSet = (globalThis as Record<string, unknown>).GM_setValue;
  const store = new Map<string, unknown>();

  function setupStorage() {
    store.clear();
    (globalThis as Record<string, unknown>).GM_getValue = (
      key: string,
      def: unknown,
    ) => (store.has(key) ? store.get(key) : def);
    (globalThis as Record<string, unknown>).GM_setValue = (
      key: string,
      val: unknown,
    ) => {
      store.set(key, val);
    };
  }

  afterEach(() => {
    clearTagSuggestCache();
    store.clear();
    if (originalXhr === undefined) {
      delete (globalThis as Record<string, unknown>).GM_xmlhttpRequest;
    } else {
      (globalThis as Record<string, unknown>).GM_xmlhttpRequest = originalXhr;
    }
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

  test('loads and saves tag suggest settings with clamping', () => {
    setupStorage();
    expect(loadTagSuggestSettings()).toEqual({
      localTagsEnabled: true, showTagSets: true,
      showChips: true,
      cacheTtlDays: 1,
      galleryTagScale: 100, galleryTagHeight: 208,
      colors: {},
    });

    expect(saveTagSuggestSettings({ showChips: false, cacheTtlDays: 7 })).toEqual({
      localTagsEnabled: true, showTagSets: true,
      showChips: false,
      cacheTtlDays: 7,
      galleryTagScale: 100, galleryTagHeight: 208,
      colors: {},
    });
    expect(loadTagSuggestSettings()).toEqual({
      localTagsEnabled: true, showTagSets: true,
      showChips: false,
      cacheTtlDays: 7,
      galleryTagScale: 100, galleryTagHeight: 208,
      colors: {},
    });
  });

  test('local sets, search shortcut and chips are independent', () => {
    setupStorage();
    saveTagSuggestSettings({showTagSets:false});
    expect(loadTagSuggestSettings().localTagsEnabled).toBe(true);
    saveTagSuggestSettings({localTagsEnabled:false});
    expect(loadTagSuggestSettings()).toMatchObject({showTagSets:false,localTagsEnabled:false,showChips:true});
  });

  test('limits gallery tag scale and panel height independently', () => {
    setupStorage();
    expect(saveTagSuggestSettings({ galleryTagScale: 220, galleryTagHeight: 0 }))
      .toMatchObject({ galleryTagScale: 200, galleryTagHeight: 144 });
    saveTagSuggestSettings({ galleryTagScale: 125 });
    expect(loadTagSuggestSettings()).toMatchObject({ galleryTagScale: 125, galleryTagHeight: 144 });
  });

  test('persists custom color namespaces, folds aliases and rejects unsafe keys and values', () => {
    setupStorage();
    saveTagSuggestSettings({ colors: {
      ' New_2-x: ': '#AaBbCc',
      mis: '#112233',
      'invalid.name': '#000000',
      'injected{}': '#000000',
      constructor: '#000000',
      ['__proto__']: '#000000',
      title: '#000000',
      'op-or': '#000000',
      invalid: '#000000;background:red',
      ['x'.repeat(49)]: '#000000',
    } });
    expect(loadTagSuggestSettings().colors).toEqual({ 'new_2-x': '#aabbcc', temp: '#112233' });
    saveTagSuggestSettings({ colors: { temp: '#112233' } });
    expect(loadTagSuggestSettings().colors).toEqual({ temp: '#112233' });
  });

  test('throws on non-2xx HTTP status and does not cache the error', async () => {
    (globalThis as Record<string, unknown>).GM_xmlhttpRequest = (details: {
      onload?: (res: { status: number; responseText: string }) => void;
    }) => {
      details.onload?.({ status: 503, responseText: 'Service Unavailable' });
    };

    await expect(
      fetchTagSuggestions('female:glasses', { site: 'ehentai' }),
    ).rejects.toThrow(/503/);
    expect(hasCachedTagSuggestions('female:glasses')).toBe(false);
    expect(getTagSuggestCacheSize()).toBe(0);
  });

  test('throws on network error and does not cache the error', async () => {
    (globalThis as Record<string, unknown>).GM_xmlhttpRequest = (details: {
      onerror?: () => void;
    }) => {
      details.onerror?.();
    };

    await expect(
      fetchTagSuggestions('female:mind', { site: 'ehentai' }),
    ).rejects.toThrow(/Network request failed/);
    expect(hasCachedTagSuggestions('female:mind')).toBe(false);
  });

  test('caches successful responses and reports cached state and size', async () => {
    let calls = 0;
    (globalThis as Record<string, unknown>).GM_xmlhttpRequest = (details: {
      onload?: (res: { status: number; responseText: string }) => void;
    }) => {
      calls += 1;
      details.onload?.({
        status: 200,
        responseText: JSON.stringify({
          tags: { '1': { ns: 'female', tn: 'glasses' } },
        }),
      });
    };

    expect(hasCachedTagSuggestions('female:gla')).toBe(false);
    expect(getTagSuggestCacheSize()).toBe(0);
    const first = await fetchTagSuggestions('female:gla', { site: 'ehentai' });
    expect(first).toEqual([{ id: '1', ns: 'female', tn: 'glasses' }]);
    expect(hasCachedTagSuggestions('female:gla')).toBe(true);
    expect(getTagSuggestCacheSize()).toBe(1);

    const second = await fetchTagSuggestions('female:gla', { site: 'ehentai' });
    expect(second).toEqual(first);
    expect(calls).toBe(1);
  });
});

describe('bookmarks reordering & import/export', () => {
  test('matches exact tag and namespace independently for bookmark stars', () => {
    const matches = bookmarkMatcher([
      { ns: ' Artist ', tn: 'Sample Tag', addedAt: 0 },
      { ns: 'new_1', tn: 'a:b', addedAt: 0 },
    ]);
    expect(matches('artist', 'sample tag')).toBe(true);
    expect(matches('artist', 'sample')).toBe(false);
    expect(matches('group', 'sample tag')).toBe(false);
    expect(matches('', 'sample tag')).toBe(false);
    expect(matches('new_1', 'A:b')).toBe(true);
    expect(matches('new_1:a', 'b')).toBe(false);
  });

  const originalGet = (globalThis as Record<string, unknown>).GM_getValue;
  const originalSet = (globalThis as Record<string, unknown>).GM_setValue;
  const store = new Map<string, unknown>();

  function setupStorage() {
    store.clear();
    (globalThis as Record<string, unknown>).GM_getValue = (
      key: string,
      def: unknown,
    ) => (store.has(key) ? store.get(key) : def);
    (globalThis as Record<string, unknown>).GM_setValue = (
      key: string,
      val: unknown,
    ) => {
      store.set(key, val);
    };
  }

  afterEach(() => {
    store.clear();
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

  test('moveBookmark swaps adjacent items and ignores out-of-bounds moves', () => {
    setupStorage();
    toggleBookmark('female', 'a');
    toggleBookmark('female', 'b');
    toggleBookmark('female', 'c');
    // list order is newest-first: [c, b, a]
    expect(listBookmarks().map((b) => b.tn)).toEqual(['c', 'b', 'a']);

    const movedDown = moveBookmark(0, 1);
    expect(movedDown.map((b) => b.tn)).toEqual(['b', 'c', 'a']);

    const movedUp = moveBookmark(2, -1);
    expect(movedUp.map((b) => b.tn)).toEqual(['b', 'a', 'c']);

    // Out-of-bounds is a no-op
    expect(moveBookmark(0, -1).map((b) => b.tn)).toEqual(['b', 'a', 'c']);
    expect(moveBookmark(2, 1).map((b) => b.tn)).toEqual(['b', 'a', 'c']);
  });

  test('search combines words, operator and exact namespace, including unscoped tags', () => {
    setupStorage();
    importBookmarksJson(JSON.stringify([
      { ns: 'artist', tn: 'white rabbit', operator: '-', qualifier: 'weak' },
      'group:white rabbit', 'rabbit', { ns: '', tn: 'artist:white rabbit' },
    ]));
    const items = listBookmarks();
    expect(items.filter(matchesBookmark({ query: ' RABBIT   -WEAK:art ' }))).toEqual([items[0]!]);
    expect(items.filter(matchesBookmark({ query: 'white', namespace: '' }))).toEqual([items[3]!]);
    expect(items.filter(matchesBookmark({ query: 'white', namespace: 'group' }))).toEqual([items[1]!]);
    expect(items.filter(matchesBookmark({ query: ' ' }))).toEqual(items);
  });

  test('reordering a filtered view preserves the positions of hidden bookmarks', () => {
    setupStorage();
    importBookmarksJson(JSON.stringify(['artist:a1','group:a2','artist:a3','artist:b4','artist:a5']));
    const filter = { namespace: 'artist', query: ':a' };
    const moved = moveBookmarkTo(2, 0, filter);
    expect(moved.map(item => item.tn)).toEqual(['a5','a2','a1','b4','a3']);
    expect(moveBookmarkTo(0, 3, filter)).toEqual(moved);
    expect(listBookmarks()).toEqual(moved);
  });

  test('importBookmarksJson accepts objects and ns:tn strings with deduplication', () => {
    setupStorage();
    toggleBookmark('female', 'glasses');

    const added = importBookmarksJson(
      JSON.stringify([
        { ns: 'female', tn: 'glasses' }, // duplicate of existing
        { ns: 'artist', tn: 'foo' },
        'language:english',
        'language:english', // duplicate in payload
        'full color',
        { ns: 'female', tn: '' }, // invalid
        123, // invalid
      ]),
    );

    expect(added).toBe(3);
    expect(listBookmarks().map(({ ns, tn }) => ({ ns, tn }))).toEqual([
      { ns: 'female', tn: 'glasses' },
      { ns: 'artist', tn: 'foo' },
      { ns: 'language', tn: 'english' },
      { ns: '', tn: 'full color' },
    ]);

    const exported = JSON.parse(exportBookmarksJson());
    expect(exported).toEqual([
      { ns: 'female', tn: 'glasses' },
      { ns: 'artist', tn: 'foo' },
      { ns: 'language', tn: 'english' },
      { ns: '', tn: 'full color' },
    ]);

    expect(importBookmarksJson('not valid json')).toBe(0);
    expect(importBookmarksJson('{}')).toBe(0);
  });
});

import { afterEach, describe, expect, test } from 'bun:test';
import {
  clearTagSuggestCache,
  fetchTagSuggestions,
  hasCachedTagSuggestions,
  parseTagSuggestResponse,
} from '../src/modules/tagSuggest/api';
import {
  expandNamespaceAlias,
  extractActiveToken,
  formatTagForSearch,
  replaceTokenInSearch,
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

describe('extractActiveToken', () => {
  test('expands namespace alias in simple token', () => {
    expect(extractActiveToken('f:mind', 6)).toEqual({
      start: 0,
      end: 6,
      raw: 'f:mind',
      operator: '',
      query: 'female:mind',
      namespace: 'female',
      term: 'mind',
    });
  });

  test('handles exclude (-) and OR (~) operators with aliases', () => {
    expect(extractActiveToken('-a:foo', 6)).toEqual({
      start: 0,
      end: 6,
      raw: '-a:foo',
      operator: '-',
      query: 'artist:foo',
      namespace: 'artist',
      term: 'foo',
    });

    expect(extractActiveToken('~p:bar', 6)).toEqual({
      start: 0,
      end: 6,
      raw: '~p:bar',
      operator: '~',
      query: 'parody:bar',
      namespace: 'parody',
      term: 'bar',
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
      query: 'female:big breasts',
      namespace: 'female',
      term: 'big breasts',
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
      query: 'female:mind br',
      namespace: 'female',
      term: 'mind br',
    });
  });

  test('returns empty token when cursor is in whitespace or empty string', () => {
    expect(extractActiveToken('', 0)).toEqual({
      start: 0,
      end: 0,
      raw: '',
      operator: '',
      query: '',
      namespace: '',
      term: '',
    });

    expect(extractActiveToken('female:sole$ ', 13)).toEqual({
      start: 13,
      end: 13,
      raw: '',
      operator: '',
      query: '',
      namespace: '',
      term: '',
    });
  });
});

describe('formatTagForSearch', () => {
  test('formats single-word tags with namespace and operator', () => {
    expect(formatTagForSearch('female', 'glasses')).toBe('female:glasses$');
    expect(formatTagForSearch('artist', 'foo', '-')).toBe('-artist:foo$');
    expect(formatTagForSearch('parody', 'bar', '~')).toBe('~parody:bar$');
    expect(formatTagForSearch('', 'english')).toBe('english$');
  });

  test('quotes multi-word tags with trailing $ inside quotes', () => {
    expect(formatTagForSearch('female', 'big breasts')).toBe(
      'female:"big breasts$"',
    );
    expect(formatTagForSearch('female', 'mind break', '-')).toBe(
      '-female:"mind break$"',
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

describe('fetchTagSuggestions error handling & caching', () => {
  const originalXhr = (globalThis as Record<string, unknown>).GM_xmlhttpRequest;

  afterEach(() => {
    clearTagSuggestCache();
    if (originalXhr === undefined) {
      delete (globalThis as Record<string, unknown>).GM_xmlhttpRequest;
    } else {
      (globalThis as Record<string, unknown>).GM_xmlhttpRequest = originalXhr;
    }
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

  test('caches successful responses and reports cached state', async () => {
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
    const first = await fetchTagSuggestions('female:gla', { site: 'ehentai' });
    expect(first).toEqual([{ id: '1', ns: 'female', tn: 'glasses' }]);
    expect(hasCachedTagSuggestions('female:gla')).toBe(true);

    const second = await fetchTagSuggestions('female:gla', { site: 'ehentai' });
    expect(second).toEqual(first);
    expect(calls).toBe(1);
  });
});

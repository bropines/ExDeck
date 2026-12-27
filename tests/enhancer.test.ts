import { describe, expect, test } from 'bun:test';
import {
  buildCrossDomainUrl,
  computeAlternativeRating,
  extractMagnetFromUrl,
  shouldHideComment,
  splitTextWithUrls,
} from '../src/modules/enhancer/helpers';

describe('extractMagnetFromUrl', () => {
  test('extracts 40-char hex infohash from .torrent URL and lowercases it', () => {
    const hash = '0123456789ABCDEF0123456789abcdef01234567';
    const url = `https://ehtracker.org/get/1234567/${hash}.torrent`;
    expect(extractMagnetFromUrl(url)).toBe(
      `magnet:?xt=urn:btih:${hash.toLowerCase()}`,
    );
  });

  test('extracts hash from query parameter or bare path', () => {
    const hash = 'aabbccddeeff00112233445566778899aabbccdd';
    expect(extractMagnetFromUrl(`https://example.com/dl?hash=${hash}`)).toBe(
      `magnet:?xt=urn:btih:${hash}`,
    );
  });

  test('returns null when hash is missing, too short, or too long', () => {
    expect(extractMagnetFromUrl('')).toBeNull();
    expect(extractMagnetFromUrl('https://example.com/file.torrent')).toBeNull();
    expect(extractMagnetFromUrl('https://example.com/1234567890abcdef.torrent')).toBeNull();
    expect(
      extractMagnetFromUrl(
        'https://example.com/0123456789abcdef0123456789abcdef012345670.torrent',
      ),
    ).toBeNull();
  });
});

describe('computeAlternativeRating', () => {
  test('classifies each quality tier accurately', () => {
    expect(computeAlternativeRating(100, 10)).toEqual({
      ratio: 10,
      tier: 'masterwork',
    });
    expect(computeAlternativeRating(60, 10)).toEqual({
      ratio: 6,
      tier: 'excellent',
    });
    expect(computeAlternativeRating(30, 10)).toEqual({
      ratio: 3,
      tier: 'good',
    });
    expect(computeAlternativeRating(15, 10)).toEqual({
      ratio: 1.5,
      tier: 'average',
    });
    expect(computeAlternativeRating(5, 10)).toEqual({
      ratio: 0.5,
      tier: 'low',
    });
  });

  test('returns null for invalid counts', () => {
    expect(computeAlternativeRating(10, 0)).toBeNull();
    expect(computeAlternativeRating(10, -5)).toBeNull();
    expect(computeAlternativeRating(-1, 10)).toBeNull();
    expect(computeAlternativeRating(Number.NaN, 10)).toBeNull();
    expect(computeAlternativeRating(10, Number.POSITIVE_INFINITY)).toBeNull();
  });
});

describe('shouldHideComment', () => {
  test('matches author case-insensitively with whitespace trimming', () => {
    expect(shouldHideComment(' SpamBot ', 'nice art', 'foo, spambot, bar', '')).toBe(
      true,
    );
    expect(shouldHideComment('alice', 'nice art', 'foo, spambot', '')).toBe(false);
  });

  test('matches keywords as case-insensitive substrings', () => {
    expect(
      shouldHideComment('alice', 'Check out this FREE CRYPTO link', '', 'crypto, scam'),
    ).toBe(true);
    expect(shouldHideComment('alice', 'great scan quality', '', 'crypto, scam')).toBe(
      false,
    );
  });

  test('handles empty CSV lists', () => {
    expect(shouldHideComment('alice', 'hello world', '', '')).toBe(false);
    expect(shouldHideComment('alice', 'hello world', ' , , ', ' , ')).toBe(false);
  });
});

describe('splitTextWithUrls', () => {
  test('splits plain text and http(s) URLs cleanly', () => {
    expect(splitTextWithUrls('See https://example.com/path and http://test.org!')).toEqual([
      { type: 'text', value: 'See ' },
      { type: 'url', value: 'https://example.com/path' },
      { type: 'text', value: ' and ' },
      { type: 'url', value: 'http://test.org' },
      { type: 'text', value: '!' },
    ]);
  });

  test('keeps balanced parentheses inside URLs and strips trailing sentence paren', () => {
    expect(
      splitTextWithUrls('(https://en.wikipedia.org/wiki/Foo_(bar)).'),
    ).toEqual([
      { type: 'text', value: '(' },
      { type: 'url', value: 'https://en.wikipedia.org/wiki/Foo_(bar)' },
      { type: 'text', value: ').' },
    ]);
  });

  test('returns empty array for empty text and single text token when no URLs', () => {
    expect(splitTextWithUrls('')).toEqual([]);
    expect(splitTextWithUrls('just text ftp://nope.example')).toEqual([
      { type: 'text', value: 'just text ftp://nope.example' },
    ]);
  });
});

describe('buildCrossDomainUrl', () => {
  test('switches between exhentai and ehentai preserving path, query, and hash', () => {
    expect(
      buildCrossDomainUrl(
        'https://e-hentai.org/g/12345/abcdef/?p=2#comments',
        'exhentai',
      ),
    ).toBe('https://exhentai.org/g/12345/abcdef/?p=2#comments');

    expect(
      buildCrossDomainUrl(
        'http://exhentai.org/?f_search=female%3Aglasses$',
        'ehentai',
      ),
    ).toBe('https://e-hentai.org/?f_search=female%3Aglasses$');
  });

  test('falls back to target root for malformed URLs', () => {
    expect(buildCrossDomainUrl('not a url', 'exhentai')).toBe(
      'https://exhentai.org/',
    );
    expect(buildCrossDomainUrl('not a url', 'ehentai')).toBe(
      'https://e-hentai.org/',
    );
  });
});

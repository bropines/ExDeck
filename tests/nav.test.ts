import { describe, expect, test } from 'bun:test';
import {
  NAV_DETAIL_TTL_MS,
  NAV_LIST_TTL_MS,
  NavLruCache,
  isSoftNavEligible,
  normalizeNavUrl,
  type NavCacheEntry,
} from '../src/core/nav';

const EX_LOC = {
  origin: 'https://exhentai.org',
  hostname: 'exhentai.org',
  pathname: '/',
  search: '',
};

function makeEntry(
  url: string,
  page: NavCacheEntry['page'] = 'galleryList',
  cachedAt = 1000,
): NavCacheEntry {
  return {
    url,
    title: url,
    bodyHtml: `<div>${url}</div>`,
    page,
    scrollY: 0,
    cachedAt,
    scripts: [],
    inlineScripts: [],
  };
}

describe('normalizeNavUrl & isSoftNavEligible', () => {
  test('credentials in same-host links never enter the navigation cache', () => {
    expect(isSoftNavEligible('https://example@exhentai.org/', EX_LOC)).toBe(false);
  });
  test('strips hash and preserves origin, path, and query', () => {
    expect(normalizeNavUrl('/g/123/abcdef/#comments', 'https://exhentai.org/')).toBe(
      'https://exhentai.org/g/123/abcdef/',
    );
  });

  test('accepts core browsing routes', () => {
    expect(isSoftNavEligible('https://exhentai.org/', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/watched', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/popular', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/favorites.php?favcat=2', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/g/12345/abcdef1234/', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/torrents.php?search=test', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/uconfig.php', EX_LOC)).toBe(true);
    expect(isSoftNavEligible('https://exhentai.org/mytags', EX_LOC)).toBe(true);
  });

  test('rejects reader, mpv, popups, inline_set, and cross-origin URLs', () => {
    expect(isSoftNavEligible('https://exhentai.org/s/abcdef1234/12345-1', EX_LOC)).toBe(false);
    expect(isSoftNavEligible('https://exhentai.org/mpv/12345/abcdef1234/', EX_LOC)).toBe(false);
    expect(isSoftNavEligible('https://exhentai.org/gallerypopups.php?gid=1&t=a&act=addfav', EX_LOC)).toBe(false);
    expect(isSoftNavEligible('https://exhentai.org/?inline_set=dm_t', EX_LOC)).toBe(false);
    expect(isSoftNavEligible('https://e-hentai.org/', EX_LOC)).toBe(false);
    expect(isSoftNavEligible('https://evil.example/', EX_LOC)).toBe(false);
  });
});

describe('NavLruCache', () => {
  test('evicts least recently used entry at capacity', () => {
    const cache = new NavLruCache(2);
    cache.put(makeEntry('https://exhentai.org/a', 'galleryList', 1000));
    cache.put(makeEntry('https://exhentai.org/b', 'galleryList', 1000));
    // Touch /a so /b becomes LRU
    expect(cache.get('https://exhentai.org/a', 1000)).not.toBeNull();
    cache.put(makeEntry('https://exhentai.org/c', 'galleryList', 1000));

    expect(cache.size).toBe(2);
    expect(cache.get('https://exhentai.org/b', 1000)).toBeNull();
    expect(cache.get('https://exhentai.org/a', 1000)).not.toBeNull();
    expect(cache.get('https://exhentai.org/c', 1000)).not.toBeNull();
  });

  test('enforces separate TTL for lists and gallery details', () => {
    const cache = new NavLruCache(4);
    cache.put(makeEntry('https://exhentai.org/', 'galleryList', 1000));
    cache.put(makeEntry('https://exhentai.org/g/1/abc/', 'galleryDetail', 1000));

    const afterListTtl = 1000 + NAV_LIST_TTL_MS + 1;
    expect(cache.get('https://exhentai.org/', afterListTtl)).toBeNull();
    expect(cache.get('https://exhentai.org/g/1/abc/', afterListTtl)).not.toBeNull();

    const afterDetailTtl = 1000 + NAV_DETAIL_TTL_MS + 1;
    expect(cache.get('https://exhentai.org/g/1/abc/', afterDetailTtl)).toBeNull();
  });

  test('supports scroll saving, delete, and clear', () => {
    const cache = new NavLruCache(4);
    cache.put(makeEntry('https://exhentai.org/', 'galleryList', 1000));
    cache.updateScroll('https://exhentai.org/', 420);
    expect(cache.get('https://exhentai.org/', 1000)?.scrollY).toBe(420);
    expect(cache.delete('https://exhentai.org/')).toBe(true);
    expect(cache.size).toBe(0);
    cache.put(makeEntry('https://exhentai.org/a', 'galleryList', 1000));
    cache.clear();
    expect(cache.size).toBe(0);
  });
});

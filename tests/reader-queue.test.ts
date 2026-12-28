import { afterEach, beforeEach, expect, test } from 'bun:test';
import { RateLimitError, isRateLimited } from '../src/core/queue';
import {
  activePageUrl,
  cachePageImage,
  clearReaderImageCache,
  getGallerySessionCache,
  rememberGalleryPageMeta,
} from '../src/modules/reader/cache';
import { createGalleryResolver } from '../src/modules/reader/resolver';
import type { GMXhrDetails, GMXhrResponse } from '../src/types/gm';

const globals = globalThis as Record<string, unknown>;
const original = new Map<string, unknown>();
const url = 'https://test.hath.network:1234/page.jpg';
const store = new Map<string, unknown>();
const requests: GMXhrDetails[] = [];
let response: Blob;

beforeEach(() => {
  for (const key of ['GM_getValue', 'GM_setValue', 'GM_xmlhttpRequest']) {
    original.set(key, globals[key]);
  }
  store.clear();
  requests.length = 0;
  response = new Blob(['image bytes'], { type: 'image/jpeg' });
  globals.GM_getValue = (key: string, fallback: unknown) => store.get(key) ?? fallback;
  globals.GM_setValue = (key: string, value: unknown) => store.set(key, value);
  globals.GM_xmlhttpRequest = (opts: GMXhrDetails) => {
    requests.push(opts);
    opts.onload?.({
      status: 200,
      response,
      finalUrl: opts.url,
      get responseText(): string { throw new Error('Not available on binary requests'); },
    } as GMXhrResponse);
  };
});

afterEach(async () => {
  await clearReaderImageCache();
  for (const [key, value] of original) {
    if (value === undefined) delete globals[key];
    else globals[key] = value;
  }
});

test('reader shares a queued image between navigation and prefetch without IndexedDB', async () => {
  rememberGalleryPageMeta(9, 1, { resolvedSrc: url });
  const resolver = createGalleryResolver({
    gid: 9, totalPages: 1, nextThumbPageUrl: null, cacheImages: false,
    pages: [{ gid: 9, page: 1, imgkey: 'abc', pageUrl: 'https://exhentai.org/s/abc/9-1' }],
  });
  resolver.prefetchNext(-1, true);
  const page = await resolver.resolvePage(0);
  expect(page.resolvedSrc).toStartWith('blob:');
  expect(page.resolvedSrc).toBe(activePageUrl('9:1:abc')!);
  expect(requests).toHaveLength(1);
  expect(requests[0]?.responseType).toBe('blob');
  expect(store.has('core.queue.reqWindow')).toBe(true);
  await clearReaderImageCache();
  expect(activePageUrl('9:1:abc')).toBeNull();
});

test('a short ban notice in a blob opens the circuit and blocks the next image', async () => {
  response = new Blob(['Your IP address has been temporarily banned'], { type: 'text/html' });
  await expect(cachePageImage('limit', url, true)).rejects.toBeInstanceOf(RateLimitError);
  expect(isRateLimited()).toBe(true);
  await expect(cachePageImage('next', url, true)).rejects.toBeInstanceOf(RateLimitError);
  expect(requests).toHaveLength(1);
  expect(activePageUrl('limit')).toBeNull();
});

test('unexpected image hosts and redirect placeholders do not dispatch downloads', async () => {
  await expect(cachePageImage('bad', 'https://ehgt.org.invalid/a.jpg', false)).rejects.toThrow();
  await expect(cachePageImage('limit', 'https://ehgt.org/g/509.gif', false)).rejects.toBeInstanceOf(RateLimitError);
  expect(requests).toHaveLength(0);
});

test('browsing a gallery does not extend stale per-page URLs', () => {
  rememberGalleryPageMeta(42, 1, { resolvedSrc: url });
  getGallerySessionCache(42).pages.get(1)!.cachedAt -= 16 * 60_000;
  rememberGalleryPageMeta(42, 2, { resolvedSrc: url });
  expect([...getGallerySessionCache(42).pages.keys()]).toEqual([2]);
});

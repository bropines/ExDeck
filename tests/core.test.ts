import { afterEach, describe, expect, test } from 'bun:test';
import {
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  parseBulkCookieInput,
  parseSetCookieHeaders,
} from '../src/modules/auth/cookies';
import {
  RateLimitError,
  getCooldownRemainingMs,
  getRateLimitProfile,
  isRateLimitResponse,
  isRateLimited,
  queuedRequest,
  resetRateLimitCooldown,
  setRateLimitProfile,
  triggerRateLimitCooldown,
} from '../src/core/queue';
import {
  detectPage,
  detectSite,
  isAllowedOriginUrl,
  isPopupPage,
} from '../src/core/router';
import { isNewerVersion } from '../src/core/updater';
import { sortModuleIds } from '../src/core/registry';
import type { EhxModule } from '../src/core/types';

describe('parseBulkCookieInput', () => {
  test('parses standard Cookie header', () => {
    const res = parseBulkCookieInput(
      'ipb_member_id=123; ipb_pass_hash=abcdef0123456789; igneous=xyz999',
    );
    expect(res).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });

  test('parses malformed strings without semicolons', () => {
    const res = parseBulkCookieInput(
      'Cookie: ipb_member_id=123 ipb_pass_hash: abcdef0123456789, igneous="xyz999"',
    );
    expect(res).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });

  test('parses Netscape cookies.txt with #HttpOnly_', () => {
    const raw = [
      '# Netscape HTTP Cookie File',
      '#HttpOnly_.exhentai.org\tTRUE\t/\tTRUE\t1800000000\tigneous\txyz999',
      '.exhentai.org\tTRUE\t/\tTRUE\t1800000000\tipb_member_id\t123',
      '.exhentai.org\tTRUE\t/\tTRUE\t1800000000\tipb_pass_hash\tabcdef0123456789',
    ].join('\n');
    expect(parseBulkCookieInput(raw)).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });

  test('parses Cookie-Editor JSON array', () => {
    const raw = JSON.stringify([
      { name: 'ipb_member_id', value: '123' },
      { name: 'ipb_pass_hash', value: 'abcdef0123456789' },
      { name: 'igneous', value: 'xyz999' },
    ]);
    expect(parseBulkCookieInput(raw)).toEqual({
      ipb_member_id: '123',
      ipb_pass_hash: 'abcdef0123456789',
      igneous: 'xyz999',
    });
  });
});

describe('validators and set-cookie parsing', () => {
  test('validates cookie fields', () => {
    expect(isValidMemberId('12345')).toBe(true);
    expect(isValidMemberId('0abc')).toBe(false);
    expect(isValidPassHash('abcdef0123456789')).toBe(true);
    expect(isValidPassHash('short')).toBe(false);
    expect(isValidIgneous('abc123')).toBe(true);
    expect(isValidIgneous('mystery')).toBe(false);
    expect(isValidIgneous('deleted')).toBe(false);
  });

  test('does not overwrite captured cookie with deleted', () => {
    const headers = [
      'set-cookie: igneous=valid123; path=/',
      'set-cookie: igneous=deleted; path=/',
    ].join('\r\n');
    expect(parseSetCookieHeaders(headers).igneous).toBe('valid123');
  });
});

describe('router, updater, and registry', () => {
  test('detects site and page types', () => {
    expect(detectSite('exhentai.org')).toBe('exhentai');
    expect(detectSite('forums.e-hentai.org')).toBe('forums');
    expect(
      detectPage({
        hostname: 'exhentai.org',
        pathname: '/g/12345/abcdef1234/',
        search: '',
      }),
    ).toBe('galleryDetail');
    expect(isAllowedOriginUrl('https://exhentai.org/')).toBe(true);
    expect(isAllowedOriginUrl('https://evil.example/')).toBe(false);
    expect(isPopupPage({ pathname: '/gallerypopups.php' })).toBe(true);
    expect(isPopupPage({ pathname: '/gallerytorrents.php' })).toBe(true);
    expect(isPopupPage({ pathname: '/archiver.php' })).toBe(true);
    expect(isPopupPage({ pathname: '/torrents.php' })).toBe(false);
    expect(isPopupPage({ pathname: '/g/12345/abcdef1234/' })).toBe(false);
    expect(
      detectPage({ hostname: 'e-hentai.org', pathname: '/home.php', search: '' }),
    ).toBe('ehPage');
    expect(
      detectPage({ hostname: 'e-hentai.org', pathname: '/bounty.php', search: '' }),
    ).toBe('ehPage');
    expect(
      detectPage({ hostname: 'e-hentai.org', pathname: '/news.php', search: '' }),
    ).toBe('ehPage');
    expect(
      detectPage({ hostname: 'e-hentai.org', pathname: '/exchange.php', search: '?t=gp' }),
    ).toBe('ehPage');
    expect(
      detectPage({ hostname: 'e-hentai.org', pathname: '/logs.php', search: '?t=credits' }),
    ).toBe('ehPage');
  });

  test('compares semver versions', () => {
    expect(isNewerVersion('v0.5.0', '0.4.5')).toBe(true);
    expect(isNewerVersion('0.5.0', '0.5.0')).toBe(false);
    expect(isNewerVersion('0.4.9', '0.5.0')).toBe(false);
  });

  test('sorts modules topologically by dependencies', () => {
    const mk = (id: string, after?: string[]): EhxModule => ({
      id,
      name: () => id,
      pages: 'any',
      defaultEnabled: true,
      after,
    });
    expect(sortModuleIds([mk('b', ['a']), mk('c', ['b']), mk('a')])).toEqual([
      'a',
      'b',
      'c',
    ]);
  });
});

describe('anti-ban request queue & circuit breaker', () => {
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

  test('detects rate limit responses by status and body text', () => {
    expect(isRateLimitResponse(429, '')).toBe(true);
    expect(isRateLimitResponse(503, '')).toBe(true);
    expect(isRateLimitResponse(509, '')).toBe(true);
    expect(isRateLimitResponse(200, 'Your IP address has been temporarily banned')).toBe(true);
    expect(isRateLimitResponse(200, 'excessive pageloads detected')).toBe(true);
    expect(isRateLimitResponse(200, 'You are opening pages too fast')).toBe(true);
    expect(isRateLimitResponse(200, 'https://ehgt.org/g/509.gif')).toBe(true);
    expect(isRateLimitResponse(200, 'Image Viewing Limit reached')).toBe(true);
    expect(isRateLimitResponse(200, '<html><body>normal gallery page</body></html>')).toBe(false);
  });

  test('persists and reads rate limit profile', () => {
    setupStorage();
    expect(getRateLimitProfile()).toBe('balanced');
    setRateLimitProfile('safe');
    expect(getRateLimitProfile()).toBe('safe');
    setRateLimitProfile('fast');
    expect(getRateLimitProfile()).toBe('fast');
  });

  test('triggers cooldown, fails fast in queuedRequest, and resets cleanly', async () => {
    setupStorage();
    expect(isRateLimited()).toBe(false);
    expect(getCooldownRemainingMs()).toBe(0);

    const backoff = triggerRateLimitCooldown(30_000);
    expect(backoff).toBe(30_000);
    expect(isRateLimited()).toBe(true);
    expect(getCooldownRemainingMs()).toBeGreaterThan(0);

    let caught: unknown = null;
    try {
      await queuedRequest({ url: 'https://exhentai.org/?next=1' });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(RateLimitError);
    expect((caught as RateLimitError).retryAfterMs).toBeGreaterThan(0);

    resetRateLimitCooldown();
    expect(isRateLimited()).toBe(false);
    expect(getCooldownRemainingMs()).toBe(0);
  });
});

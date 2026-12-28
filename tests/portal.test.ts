import { describe, expect, test } from 'bun:test';
import { isPortalUrl } from '../src/modules/shadcnSite/portal';

describe('E-Hentai embedded navigation', () => {
  test('limits uploads and bounty actions to supported pages', () => {
    expect(isPortalUrl(new URL('https://upld.e-hentai.org/bounty_post.php'))).toBe(true);
    expect(isPortalUrl(new URL('https://upld.e-hentai.org/bounty_post.php?submit=1'))).toBe(false);
    expect(isPortalUrl(new URL('https://e-hentai.org/bounty.php?act=tope'))).toBe(true);
    expect(isPortalUrl(new URL('https://e-hentai.org/bounty.php?act=delete'))).toBe(false);
    expect(isPortalUrl(new URL('https://e-hentai.org/home.php?act=tope'))).toBe(false);
  });
  test('supports Home sections and read-only list routes', () => {
    for (const path of ['home.php', 'stats.php', 'exchange.php?t=gp', 'logs.php?t=credits',
      'hathperks.php', 'bitcoin.php', 'hentaiathome.php', 'news.php', 'toplist.php?tl=11', 'bounty.php']) {
      expect(isPortalUrl(new URL('https://e-hentai.org/' + path))).toBe(true);
    }
  });
  test('leaves other origins, logins, and actions outside the embedded view', () => {
    for (const url of ['https://e-hentai.org.evil.invalid/home.php', 'http://e-hentai.org/home.php',
      'https://x@e-hentai.org/home.php', 'https://e-hentai.org/home.php/extra',
      'https://e-hentai.org/bounce_login.php', 'https://e-hentai.org/exchange.php?t=hath&action=buy',
      'https://e-hentai.org:444/news.php', 'javascript:void(0)']) {
      expect(isPortalUrl(new URL(url))).toBe(false);
    }
  });
});

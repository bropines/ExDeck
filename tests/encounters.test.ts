import { expect, test } from 'bun:test';
import { battleUrl } from '../src/modules/shadcnSite/encounters';

test('preserves the HTTPS encounter link including its query', () => {
  expect(battleUrl('//hentaiverse.org/?a=1&b=2')).toBe('https://hentaiverse.org/?a=1&b=2');
});

test('discards non-battle origins and active content', () => {
  for (const raw of ['javascript:alert(1)', 'https://hentaiverse.org.example/', 'http://hentaiverse.org/',
    'https://user@hentaiverse.org/', 'https://hentaiverse.org@other.org', '/news.php', '']) {
    expect(battleUrl(raw)).toBe('');
  }
});

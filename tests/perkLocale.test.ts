import { expect, test } from 'bun:test';
import { perks, perkText } from '../src/modules/siteLocale/perks';

test('perk tiers and coin families have dedicated labels', () => {
  for (const [family, levels] of Object.entries({
    'More Favorite Notes': 2, 'Paging Enlargement': 2, 'Limit Breaker': 5,
    'Innate Arcana': 5, Crystarium: 5, Tokenizer: 3, Hoarder: 5, 'Dæmon Duality': 9,
  })) {
    for (const level of ['I','II','III','IV','V','VI','VII','VIII','IX'].slice(0,levels)) {
      expect(perks[family + ' ' + level]).toBe(perks[family] + ' ' + level);
    }
  }
  for (const coin of ['Bitcoin (BTC)', 'Bitcoin Cash (BCH)']) {
    expect(perks['Recent ' + coin + ' Donations']).toContain(coin);
    expect(perks['Your ' + coin + ' Donation Wallet Address']).toContain(coin);
  }
});

test('dynamic labels preserve the original numbers, whitespace and currency', () => {
  expect(perkText(' 3.14 Gbit/s ')).toBe(' 3.14 Гбит/с ');
  expect(perkText('40 GB / week')).toBe('40 ГБ в неделю');
  expect(perkText('Free with a $50 donation.')).toBe('Бесплатно при пожертвовании $50.');
  expect(perkText('2 Year @ $6/month $144')).toBe('24 мес. по $6 · $144');
  for (const text of ['Source Nexus', '1000 Hath', '123.5 BTC', 'post 25 bytes', 'Hentai@Home 1.6.6']) {
    expect(perkText(text)).toBeUndefined();
  }
});

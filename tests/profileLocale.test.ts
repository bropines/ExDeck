import { expect, test } from 'bun:test';
import { profile, profileText } from '../src/modules/siteLocale/profile';
import { parseOrder } from '../src/modules/shadcnSite/market';

test('profile includes split sentence fragments and keeps allowance amounts', () => {
  expect(profile['Your galleries have had a total of']).toContain('галерей');
  expect(profileText('Alternatively, you can unlock a high-resolution quota for 24 hours by spending')).toEndWith('24 ч за');
  expect(profileText('Available: 1,525 Credits')).toBe('Доступно: 1,525 кр.');
  expect(profileText(': 2,055 Credits')).toBe(': 2,055 кр.');
  expect(profileText('Available: 4 Hath')).toBe('Доступно: 4 Hath');
  expect(profileText('Available: 4 kGP')).toBe('Доступно: 4 kGP');
  expect(profileText('available: 12,300 credits')).toBe('Доступно: 12,300 кр.');
  expect(parseOrder(['2 Hath','@',profileText('2,055 Credits')!])).toEqual({ unit:'Hath', quantity:2, price:2055 });
});

test('statistics handle changing chart labels and accessible values', () => {
  expect(profileText('12th')).toBe('12');
  expect(profileText('Dec')).toBe('дек.');
  expect(profileText('Пик 1 100 · Jul')).toBe('Пик 1 100 · июль');
  expect(profileText('Peak 12 · 3rd')).toBe('Пик 12 · 3');
  expect(profileText('Peak 0')).toBe('Пик 0');
  expect(profileText('Average 1,120.4')).toBe('В среднем 1,120.4');
  expect(profileText('Hits per visit · 5.3')).toBe('Обращений за визит · 5.3');
  expect(profileText('Hits 10.3K')).toBe('Обращения 10.3K');
  expect(profileText('1st, Visits 2,400, Hits 50,040')).toBe('1, Визиты 2,400, Обращения 50,040');
  expect(profileText('Daily StatsОбращений за визит · 5,3')).toBe('По дням, обращений за визит — 5,3');
});

test('credit log translates specific events without mutating arbitrary details', () => {
  expect(profileText('Sold 3x equipment')).toBe('Продано снаряжения — 3 шт.');
  expect(profileText('Purchased 4 "Happy Pills"')).toBe('Куплено «Happy Pills» — 4 шт.');
  for (const text of ['Other', 'Sold my equipment', '1234', 'Dec text', 'Joe 30th', 'Visit me', 'https://site.test'])
    expect(profileText(text)).toBeUndefined();
});

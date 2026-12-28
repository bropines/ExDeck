import { translateLabel } from '../src/modules/siteLocale/labels';
import { expect, test } from 'bun:test';
import { orders, orderText } from '../src/modules/siteLocale/orders';
import { parseReward } from '../src/modules/shadcnSite/bountySort';

test('bounty participation and compact contributions', () => {
  expect(translateLabel('Bounty Posted By:')).toBe('Заказчик:');
  expect(translateLabel('25M Credits')).toBe('25 млн кр.');
  expect(translateLabel('Your rank (Rank C) is insufficient to accept this bounty.')).toContain('ранга C');
  expect(translateLabel('This bounty has not been accepted or claimed by anyone.')).toContain('Пока никто');
});

test('native bounty editor covers headings, instructions, delivery methods and submit caption', () => {
  expect(translateLabel('Detailed Bounty Description:')).toBe('Подробное описание заказа:');
  expect(translateLabel('Remember to be specific. Bounties like "Requesting ')).toContain('Чётко опишите');
  expect(translateLabel('Super Dwarf Princess')).toBe('Super Dwarf Princess');
  expect(translateLabel('Archive download at a file locker service')).toBe('Архив на файлообменнике');
  expect(translateLabel('Post Bounty')).toBe('Разместить заказ');
});

test('all seven ranking columns cover actual site periods, with and without a chevron', () => {
  for (const section of ['Galleries','Uploader','Tagging','EHTracker','Hentai@Home','Cleanup','Rating & Reviewing']) {
    for (const period of ['All-Time','Past Year','Past Month','Yesterday']) {
      const key = section + ' ' + period;
      expect(orders[key]).toContain(' · за ');
      expect(orders['> ' + key]).toBe(orders[key]);
    }
  }
});

test('bounty sorting reads a translated award on remount and leaves unrelated text alone', () => {
  const amount = ' 850,000 Credits + 1,200 Hath ';
  const localized = orderText(amount);
  expect(localized).toBe(' 850,000 кр. + 1,200 Hath ');
  expect(parseReward(localized!)).toEqual(parseReward(amount));
  expect(orderText('About 20 Credits')).toBeUndefined();
  expect(orderText('1 Credit')).toBe('1 кр.');
});

test('most wanted cards and news metadata', () => {
  expect(translateLabel('Posted Date:')).toBe('Дата публикации:');
  expect(translateLabel('Min Hunter Rank:')).toBe('Мин. ранг:');
  expect(translateLabel('Rank C')).toBe('Ранг C');
  expect(translateLabel('Current Reward:')).toBe('Награда:');
  expect(translateLabel('Show 2972 comments')).toBe('Комментарии · 2972');
  expect(translateLabel('Posted Monday, 21st of December 2026, 07:50 UTC')).toBe('Опубликовано 21 декабря 2026, 07:50 UTC');
});

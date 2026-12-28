import { expect, test } from 'bun:test';
import { translateLabel } from '../src/modules/siteLocale/labels';

test('comment timestamps preserve clock, timezone and author boundary', () => {
  expect(translateLabel(' Posted on 28 December 2026, 05:12 by: ')).toBe(' Опубликовано 28 декабря 2026, 05:12 · Автор: ');
  expect(translateLabel('Last edited on 1 January 2026, 23:59 UTC')).toBe('Изменено 1 января 2026, 23:59 UTC');
  expect(translateLabel('Score: +13')).toBe('Оценка: +13');
  expect(translateLabel('Posted on 28 December 2026, 05:12 by: Example')).toContain('Posted on');
});

test('search and gallery counters only translate complete interface strings', () => {
  expect(translateLabel('Showing 1-50 of 1,064,034')).toBe('Показано 1–50 из 1,064,034');
  expect(translateLabel('Filtered 1 gallery from this page.')).toBe('Скрыто на странице 1');
  expect(translateLabel('Showing 3 of 10 comments')).toBe('Показано комментариев 3 из 10');
  expect(translateLabel('Favs / Ratings = 4 / 2 (2.00)')).toBe('В избранном / оценок = 4 / 2 (2.00)');
  for (const text of ['Manga', 'Western', 'Misc', 'Cosplay', 'Artist CG', 'Non-H', 'Game CG', 'Image Set', 'Doujinshi', 'Asian Porn']) {
    expect(translateLabel(text)).toBe(text);
  }
});

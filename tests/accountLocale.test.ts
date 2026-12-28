import { expect, test } from 'bun:test';
import { translateLabel } from '../src/modules/siteLocale/labels';
import { account } from '../src/modules/siteLocale/account';

test('account labels cover both native forms and the embedded portal', () => {
  for (const [source, expected] of [
    ['Europe', 'Европа'], ['Yes', 'Да'], ['Confirm', 'Подтвердить'],
    ['Favorited Time', 'Дата добавления в избранное'],
    ['Bid Price per Hath:', 'Цена покупки за Hath:'],
    ['No Text', 'Без текста'], ['Japanese', 'Японский'],
    ['Upload queue', 'Очередь загрузки'], ['Post a New Bounty', 'Создать заказ'],
    ['Bounty Hunter Past Month', 'Исполнители · за месяц'],
  ] as const) {
    expect(translateLabel(source)).toBe(expected);
  }
});

test('account translation preserves currencies, file names and other free text', () => {
  for (const text of ['Hath', 'kGP', 'English.zip', 'Japanese Volume 1', '123.45 BTC']) {
    expect(translateLabel(text)).toBe(text);
  }
  for (const [source, target] of Object.entries(account)) {
    expect(translateLabel(source)).toBe(target);
  }
});

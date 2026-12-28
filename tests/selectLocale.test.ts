import { expect, test } from 'bun:test';
import { translateLabel } from '../src/modules/siteLocale/labels';

test('language picker headings, search and empty state follow the site language', () => {
  expect(translateLabel('COMMON')).toBe('Основные');
  expect(translateLabel('Common Languages')).toBe('Основные языки');
  expect(translateLabel('Search languages')).toBe('Поиск языка');
  expect(translateLabel('No languages found')).toBe('Язык не найден');
});

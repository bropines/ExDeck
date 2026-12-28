import { test, expect } from 'bun:test';
import { translateLabel } from '../src/modules/siteLocale/labels';
import { catalog } from '../src/modules/siteLocale/catalog';

test('settings help and tag actions are localized independently of the tag value', () => {
  for (const prefix of ['Each letter represents', 'Recently uploaded galleries', 'You can soft filter', 'with a negative weight', 'The cover size', 'Allows you to override']) {
    const source = Object.keys(catalog).find(s => s.startsWith(prefix));
    expect(source).toBeDefined();
    expect(translateLabel(source!)).toMatch(/[а-я]/i);
  }
  expect(translateLabel('Confirm Delete')).toBe('Подтвердить удаление');
  expect(translateLabel('Apply')).toBe('Применить');
  expect(translateLabel('50 results')).toBe('50 на странице');
  expect(translateLabel('(capped to 25)')).toBe('(лимит 25)');
});

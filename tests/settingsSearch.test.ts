import { expect, test } from 'bun:test';
import { settingsMatcher } from '../src/i18n/settingsSearch';

test('settings search matches translated captions in either direction', () => {
  expect(settingsMatcher('  APPEARANCE ')('Оформление')).toBe(true);
  expect(settingsMatcher('обводки  толщина')('Outline thickness')).toBe(true);
  expect(settingsMatcher('outline цвет')('Цвет обводки (hex)')).toBe(true);
  expect(settingsMatcher('outline цвет')('Толщина обводки')).toBe(false);
});

test('settings search handles literal symbols, empty strings and custom captions', () => {
  expect(settingsMatcher('  ')('Appearance')).toBe(false);
  expect(settingsMatcher('[')('Appearance')).toBe(false);
  expect(settingsMatcher('еж [')('Ёж [1]')).toBe(true);
});

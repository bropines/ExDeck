import { expect, test } from 'bun:test';
import { EN, type UiKey } from '../src/i18n/en';
import { RU } from '../src/i18n/ru';
import { t } from '../src/i18n';
import { settingsMatcher } from '../src/i18n/settingsSearch';

test('extension dictionaries contain the same nonempty keys in both languages', () => {
  const keys = Object.keys(EN) as UiKey[];
  expect(Object.keys(RU).sort()).toEqual([...keys].sort());
  expect(keys.filter(key => !EN[key].trim() || !RU[key].trim())).toEqual([]);
});

test('reader, kit and popup controls follow the selected language', () => {
  for (const key of ['kit.sections', 'reader.zoomIn', 'torrent.download', 'ts.removeToken', 'tracker.maxPages'] as const) {
    expect(t(key, 'ru')).toMatch(/[а-яё]/i);
    expect(t(key, 'en')).not.toMatch(/[а-яё]/i);
  }
  expect(settingsMatcher('expired')(t('ts.purgeExpired', 'ru'))).toBe(true);
  expect(settingsMatcher('ключ API')(t('tx.apiKey', 'en'))).toBe(true);
});

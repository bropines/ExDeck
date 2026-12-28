import { expect, test } from 'bun:test';
import { translateLabel } from '../src/modules/siteLocale/labels';

test('interface labels keep surrounding whitespace and counters', () => {
  expect(translateLabel(' Front Page ')).toBe(' Главная ');
  expect(translateLabel('Torrents (14)')).toBe('Торренты (14)');
  expect(translateLabel('Showing 1 - 20 of 567 images')).toBe('Изображения 1–20 из 567');
  expect(translateLabel('Found about 1,000 results. Filtered 4 galleries from this page.')).toContain('1,000');
  expect(translateLabel('Japanese Title (if available)')).toContain('Японское');
});
test('unknown content is never translated by substring', () => {
  for (const text of ['An artist called Search', 'language:english', 'foo', 'constructor', '']) {
    expect(translateLabel(text)).toBe(text);
  }
});

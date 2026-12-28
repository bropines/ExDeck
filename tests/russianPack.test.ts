import { test, expect } from 'bun:test';
import { parseRussianPack } from '../src/i18n/russian';
import { bundledRu } from '../src/i18n/bundledRu';

test('release dictionary covers the UI and only accepts plain strings', () => {
  expect(parseRussianPack(JSON.stringify(bundledRu))).toEqual(bundledRu);
  expect(() => parseRussianPack('{"ui":{},"site":{}}')).toThrow();
  expect(() => parseRussianPack(JSON.stringify({ ...bundledRu, site:{ bad:[] } }))).toThrow();
});

import { expect, test } from 'bun:test';
import { getCurrentPageIndex, isMpvPlaceholder } from '../src/modules/enhancer/mpv';

function slot(top: number, bottom: number): HTMLElement {
  return { getBoundingClientRect: () => ({ top, bottom }) } as HTMLElement;
}

test('MPV chooses the nearest visible edge in page gaps and skips collapsed slots', () => {
  expect(getCurrentPageIndex([slot(-500, 349), slot(355, 900)], 1000)).toBe(0);
  expect(getCurrentPageIndex([slot(-500, 333), slot(355, 900)], 1000)).toBe(1);
  expect(getCurrentPageIndex([slot(350, 350), slot(100, 800)], 1000)).toBe(1);
  expect(getCurrentPageIndex([], 1000)).toBe(0);
});

test('MPV does not overwrite legitimate images with loading in their name', () => {
  expect(isMpvPlaceholder('https://ehgt.org/g/loading.gif?x')).toBe(true);
  expect(isMpvPlaceholder('https://ehgt.org/g/blank.gif')).toBe(true);
  expect(isMpvPlaceholder('data:image/gif;base64,abc')).toBe(true);
  expect(isMpvPlaceholder('https://ehgt.org/g/loading-bay.jpg')).toBe(false);
  expect(isMpvPlaceholder('blob:https://exhentai.org/test')).toBe(false);
});

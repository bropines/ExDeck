import { expect, test } from 'bun:test';
import { currentPageIndex } from '../src/modules/autopager/dock';

test('page rail tracks boundaries and scrolling back without measuring each page', () => {
  let measurements = 0;
  const pages = Array.from({ length:501 }, (_, i) => ({
    href: String(i),
    wrapper: { getBoundingClientRect() { measurements++; return { top:i * 1000 }; } } as HTMLElement,
  }));
  expect(currentPageIndex(pages, -10)).toBe(0);
  expect(currentPageIndex(pages, 999)).toBe(0);
  expect(currentPageIndex(pages, 1000)).toBe(1);
  expect(currentPageIndex(pages, 501000)).toBe(500);
  expect(currentPageIndex(pages, 115400)).toBe(115);
  expect(measurements).toBeLessThanOrEqual(45);
});

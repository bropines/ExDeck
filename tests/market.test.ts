import { expect, test } from 'bun:test';
import { marketStats, parseOrder } from '../src/modules/shadcnSite/market';

test('exchange reads both currencies without truncating thousands separators', () => {
  expect(parseOrder(['42 Hath', '@', '2,053 Credits'])).toEqual({ unit: 'Hath', quantity: 42, price: 2053 });
  expect(parseOrder(['107,719\u00a0kGP', '@', '200 Credits'])).toEqual({ unit: 'kGP', quantity: 107719, price: 200 });
  expect(parseOrder(['1 GP', '@', '200 Credits'])).toBeNull();
  expect(parseOrder(['1 Hath', '@', '1,00 Credits'])).toBeNull();
  expect(parseOrder(['1 Hath', '@', '0 Credits'])).toBeNull();
  expect(parseOrder(['1 Hath', '@', '200 Credits', 'extra'])).toBeNull();
});

test('best quotes use both extremes, include tied orders and compare to the unweighted median', () => {
  const orders = [120, 100, 120, 110].map((price, i) => ({ unit: 'Hath' as const, price, quantity: i + 1 }));
  expect(marketStats(orders, 'bid')).toEqual({
    unit: 'Hath', best: 120, median: 115, volume: 10, bestVolume: 4, difference: 5 / 115,
  });
  expect(marketStats(orders, 'ask')).toEqual({
    unit: 'Hath', best: 100, median: 115, volume: 10, bestVolume: 2, difference: -15 / 115,
  });
  expect(marketStats(orders.slice(0, 3), 'ask')?.median).toBe(120);
  expect(marketStats([], 'bid')).toBeNull();
  expect(marketStats([...orders, { unit: 'kGP', quantity: 100, price: 5 }], 'ask')).toBeNull();
});

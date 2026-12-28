import { expect, test } from 'bun:test';
import { pickCards } from '../src/modules/tracker/cardSelection';

test('single picks toggle independently, Shift adds visible rows in either direction', () => {
  const keys = new Set(['other']);
  const order = ['a', 'c', 'd', 'e'];
  const anchor = pickCards(keys, 'd', null);
  expect(pickCards(keys, 'a', anchor, order)).toBe('d');
  expect([...keys].sort()).toEqual(['a','c','d','other']);
  pickCards(keys, 'e', anchor, order);
  pickCards(keys, 'c', anchor);
  expect([...keys].sort()).toEqual(['a','d','e','other']);
});

test('missing anchor after a page change starts a fresh range', () => {
  const keys = new Set<string>();
  expect(pickCards(keys,'c','gone',['a','b','c'])).toBe('c');
  expect([...keys]).toEqual(['c']);
});

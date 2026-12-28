import { expect, test } from 'bun:test';
import { autoCacheQueue, type CacheProgress } from '../src/modules/reader/autoCacheQueue';

const wait = () => new Promise(resolve => setTimeout(resolve, 0));
function setup(depth = 0, cached: number[] = [], total = 6) {
  const calls: number[] = [];
  const saved = new Set(cached);
  const control = {
    blocked: undefined as 'safe' | 'limit' | undefined,
    fail: new Set<number>(),
    before: async (_n: number, _signal: AbortSignal) => {},
    state: undefined as CacheProgress | undefined,
  };
  const queue = autoCacheQueue({
    total,
    cachedPages: async () => [...saved],
    async get(n, original, signal) {
      expect(original).toBe(false);
      calls.push(n);
      await control.before(n, signal);
      signal.throwIfAborted();
      if (control.fail.has(n)) throw new Error('test failure');
      saved.add(n);
      return new Blob(['image']);
    },
  }, depth, s => control.state = s, () => control.blocked);
  return { calls, control, saved, queue };
}

test('full cache starts at the current page, wraps, and recovers persisted pages', async () => {
  const { queue, calls, control } = setup(0, [1, 4]);
  queue.go(3);
  await wait();
  expect(calls).toEqual([3,5,6,2]);
  expect(control.state?.ready.size).toBe(6);
  expect(control.state?.loading).toBe(0);
});

test('moving window does not wrap and prioritizes jumps over stale work', async () => {
  const { queue, calls, control } = setup(2);
  control.before = async n => { if (n === 1) queue.go(5); };
  queue.go(1);
  await wait();
  expect(calls).toEqual([1,5,6]);
  queue.go(2);
  await wait();
  expect(calls).toEqual([1,5,6,2,3,4]);
});

test('abort on pause or close never marks a page failed or continues in the background', async () => {
  const { queue, calls, control } = setup();
  control.before = async () => queue.pause();
  queue.go(2);
  await wait();
  expect(calls).toEqual([2]);
  expect(control.state?.failed.size).toBe(0);
  expect(control.state?.paused).toBe('manual');
  control.before = async n => { if (n === 3) queue.destroy(); };
  queue.resume();
  await wait();
  queue.go(5);
  await wait();
  expect(calls).toEqual([2,2,3]);
});

test('Safe requires manual start and server limits always stop loading', async () => {
  const { queue, calls, control } = setup();
  control.blocked = 'safe';
  control.before = async n => { if (n === 2) control.blocked = 'limit'; };
  queue.go(1);
  await wait();
  expect(calls).toEqual([]);
  expect(control.state?.paused).toBe('safe');
  queue.resume();
  await wait();
  expect(control.state?.paused).toBe('limit');
  queue.resume();
  await wait();
  expect(calls).toEqual([1,2]);
});

test('retry only fetches missing pages and repeated errors suspend the queue', async () => {
  const { queue, calls, control } = setup();
  control.fail.add(2);
  queue.go(1);
  await wait();
  expect(control.state?.failed.has(2)).toBe(true);
  control.fail.clear();
  queue.retry();
  await wait();
  expect(calls).toEqual([1,2,3,4,5,6,2]);
  const second = setup();
  second.control.fail = new Set([1,2,3,4]);
  second.queue.go(1);
  await wait();
  expect(second.calls).toEqual([1,2,3]);
  expect(second.control.state?.paused).toBe('errors');
});

test('evicting a needed page stops caching instead of looping forever', async () => {
  const { queue, calls, control, saved } = setup(0, [1]);
  control.before = async () => { saved.delete(1); };
  queue.go(1);
  await wait();
  expect(calls).toEqual([2]);
  expect(control.state?.paused).toBe('storage');
  expect(control.state?.ready.has(1)).toBe(false);
});

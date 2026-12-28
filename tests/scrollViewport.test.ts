import { describe, expect, test } from 'bun:test';
import { createScrollViewport, nextScrollPage } from '../src/modules/reader/scrollViewport';
import type { ReaderViewMode } from '../src/modules/reader/settings';

describe('reader scroll viewport', () => {
  test('prioritizes the current page, then forward pages, then nearby earlier ones', () => {
    const seen = new Set<number>();
    const next = () => nextScrollPage({
      current: 5, count: 10, visible: new Set([1, 2, 4, 8, 9]),
      safe: false, available: i => !seen.has(i),
    });
    for (const i of [5, 6, 7, 8, 4, 2]) {
      expect(next()).toBe(i);
      seen.add(i);
    }
    expect(next()).toBeUndefined();
  });

  test('safe mode avoids speculative requests and respects gallery bounds', () => {
    const opts = {
      current: 0, count: 3, visible: new Set([-1, 2, 3]),
      safe: true, available: (i: number) => i !== 0,
    };
    expect(nextScrollPage(opts)).toBe(2);
    opts.visible.delete(2);
    expect(nextScrollPage(opts)).toBeUndefined();
    expect(nextScrollPage({ ...opts, current: 2, safe: false, available: i => i !== 2 })).toBeUndefined();
  });

  test('separates preload from progress, tracks the center across axes and disconnects', () => {
    const saved = Object.getOwnPropertyDescriptor(globalThis, 'IntersectionObserver');
    const observers: MockObserver[] = [];
    class MockObserver {
      watched: Element[] = [];
      constructor(private readonly callback: IntersectionObserverCallback) { observers.push(this); }
      observe(slot: Element) { this.watched.push(slot); }
      disconnect() { this.watched.length = 0; }
      emit(indices: number[], isIntersecting = true) {
        this.callback(indices.map(i => ({
          target: this.watched[i], isIntersecting,
        }) as IntersectionObserverEntry), this as unknown as IntersectionObserver);
      }
    }
    Object.defineProperty(globalThis, 'IntersectionObserver', { configurable: true, value: MockObserver });
    try {
      function slot(idx: number, top: number, left: number, height: number, width: number) {
        return {
          dataset: { ehxIdx: String(idx) },
          getBoundingClientRect: () => ({ top, left, height, width, bottom: top + height, right: left + width }),
        } as unknown as HTMLElement;
      }
      const slots = [slot(0, -900, -20, 980, 30), slot(1, 80, 10, 200, 160)];
      const entered: number[] = [];
      const progress: number[] = [];
      let visibleCalls = 0;
      let mode: ReaderViewMode = 'scroll-v';
      const viewport = createScrollViewport({
        root: slot(-1, 0, 0, 100, 100), slots, mode: () => mode,
        onEnter: i => entered.push(i),
        onCurrent: i => progress.push(i),
        onVisible: () => visibleCalls++,
      });
      viewport.observe(slots[0]!);
      expect(observers[0]!.watched).toHaveLength(0);
      viewport.start();
      viewport.start();
      slots.push(slot(2, 280, 170, 100, 100));
      viewport.observe(slots[2]!);
      expect(observers.map(o => o.watched.length)).toEqual([3, 3]);
      observers[0]!.emit([2]);
      expect(entered).toEqual([2]);
      expect(visibleCalls).toBe(1);
      expect(viewport.contains(2)).toBe(false);
      expect(progress).toEqual([]);
      observers[1]!.emit([1, 0]);
      expect(progress).toEqual([0]);
      expect(viewport.centerAnchor()).toEqual({ idx: 0, fraction: 950 / 980 });
      mode = 'scroll-h';
      observers[1]!.emit([1, 0]);
      expect(progress).toEqual([0, 1]);
      expect(viewport.centerAnchor()).toEqual({ idx: 1, fraction: 0.25 });
      observers[0]!.emit([2], false);
      expect(viewport.visible.size).toBe(0);
      viewport.clearCurrent();
      mode = 'single';
      observers[1]!.emit([1]);
      expect(viewport.centerAnchor()).toBeUndefined();
      viewport.disconnect();
      expect(observers.map(o => o.watched.length)).toEqual([0, 0]);
    } finally {
      if (saved) Object.defineProperty(globalThis, 'IntersectionObserver', saved);
      else Reflect.deleteProperty(globalThis, 'IntersectionObserver');
    }
  });
});

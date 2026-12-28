import { describe, expect, test } from 'bun:test';
import {
  bindingAllowed,
  createAutoScroll,
  DEFAULT_SHORTCUTS,
  isLongPage,
  normalizeShortcuts,
  scrollDistance,
} from '../src/modules/reader/readingControls';
import { normalizeReaderSettings } from '../src/modules/reader/settings';

describe('reader controls', () => {
  test('keeps existing page and translation keys and disallows reserved shortcuts', () => {
    expect(normalizeShortcuts(null)).toMatchObject({
      left:'ArrowLeft', right:'ArrowRight', next:'Space', translate:'KeyT',
    });
    for (const code of ['KeyF', 'KeyR', 'KeyP', 'Tab', 'Escape', 'Backquote', 'Digit0', 'Enter']) {
      expect(bindingAllowed(code)).toBe(false);
    }
    expect(normalizeShortcuts({ left:'ArrowRight' })).toEqual(DEFAULT_SHORTCUTS);
    expect(normalizeShortcuts({ next:'', right:'KeyJ', left:'KeyK', vertical:'Space' }))
      .toMatchObject({ next:'', right:'KeyJ', left:'KeyK', vertical:'Space' });
  });

  test('validates saved settings and keeps long-page detection opt-in', () => {
    expect(normalizeReaderSettings({ scrollSpeed:-1 })).toMatchObject({ scrollSpeed:10, autoLongPages:false });
    expect(normalizeReaderSettings({ scrollSpeed:1e6, autoLongPages:true, shortcuts:{ autoScroll:'KeyM' } }))
      .toMatchObject({ scrollSpeed:300, autoLongPages:true, shortcuts:{ autoScroll:'KeyM' } });
    expect(isLongPage(0, 0)).toBe(false);
    expect(isLongPage(800, 1200)).toBe(false);
    expect(isLongPage(800, 2400)).toBe(true);
    expect(scrollDistance(100, 25)).toBe(2.5);
    expect(scrollDistance(100, 60000)).toBe(6.4);
  });

  test('stops at the edge, never skips unloaded pages and cancels when hidden', () => {
    const saved = new Map<string, PropertyDescriptor | undefined>();
    const replace = (key: string, value: unknown) => {
      saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
      Object.defineProperty(globalThis, key, { configurable:true, value });
    };
    const doc = { hidden:false };
    const vp = { scrollHeight:205, clientHeight:200, scrollTop:0, scrollLeft:0, scrollWidth:400,
      clientWidth:200, dir:'rtl', isConnected:true };
    let update: FrameRequestCallback = () => { throw Error('missing tick'); };
    let queued = 0;
    let ready = false;
    let horizontal = false;
    const states: boolean[] = [];
    try {
      replace('document', doc);
      replace('requestAnimationFrame', (tick: FrameRequestCallback) => { update = tick; return ++queued; });
      replace('cancelAnimationFrame', () => undefined);
      const auto = createAutoScroll({
        viewport:vp as HTMLElement, horizontal:() => horizontal, ready:() => ready,
        canRun:() => true, speed:() => 100, onChange:on => states.push(on),
      });
      auto.start();
      auto.start();
      expect(queued).toBe(1);
      const now = performance.now() + 1;
      update(now);
      expect(vp.scrollTop).toBe(0);
      ready = true;
      update(now + 50);
      expect(vp.scrollTop).toBe(5);
      update(now + 60);
      expect(auto.running()).toBe(false);
      horizontal = true;
      auto.start();
      update(performance.now() + 60);
      expect(vp.scrollLeft).toBe(-6);
      doc.hidden = true;
      update(now + 200);
      expect(auto.running()).toBe(false);
      expect(states).toEqual([true, false, true, false]);
    } finally {
      for (const [key, descriptor] of saved) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      }
    }
  });
});

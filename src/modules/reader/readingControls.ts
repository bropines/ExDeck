// Physical key codes keep bindings working when switching keyboard layouts.
export const DEFAULT_SHORTCUTS = {
  left: 'ArrowLeft', right: 'ArrowRight', next: 'Space', translate: 'KeyT',
  autoScroll: 'KeyA', vertical: 'KeyV', horizontal: 'KeyH', double: 'KeyD',
};
export type ReaderShortcuts = typeof DEFAULT_SHORTCUTS;
export type ReaderAction = keyof ReaderShortcuts;
export const actions = Object.keys(DEFAULT_SHORTCUTS) as ReaderAction[];

export function bindingAllowed(code: string): boolean {
  // Keep the lightbox's rotation, fullscreen, slideshow, zoom and dismissal keys.
  return /^(Key[A-Z]|Digit[2-9]|Space|Arrow(Left|Right|Up|Down)|Page(Up|Down))$/.test(code)
    && !['KeyF', 'KeyR', 'KeyP'].includes(code);
}

export function normalizeShortcuts(raw: unknown): ReaderShortcuts {
  const keys = { ...DEFAULT_SHORTCUTS };
  if (!raw || typeof raw !== 'object') return keys;
  for (const action of actions) {
    const code = (raw as Record<string, unknown>)[action];
    if (typeof code === 'string' && (code === '' || bindingAllowed(code))) keys[action] = code;
  }
  const used = Object.values(keys).filter(Boolean);
  return new Set(used).size === used.length ? keys : { ...DEFAULT_SHORTCUTS };
}

export function keyName(code: string): string {
  return code.replace(/^Key|^Digit/, '') || '—';
}

export function isLongPage(width: number, height: number): boolean {
  return width > 0 && height >= width * 3;
}

/** Integrate in CSS pixels. Never skip ahead after a slow frame or a suspended tab. */
export function scrollDistance(speed: number, elapsedMs: number): number {
  return speed * Math.max(0, Math.min(64, elapsedMs)) / 1000;
}

export function createAutoScroll(options: {
  viewport: HTMLElement;
  speed: () => number;
  horizontal: () => boolean;
  canRun: () => boolean;
  ready: () => boolean;
  onChange: (running: boolean) => void;
}) {
  const vp = options.viewport;
  let frame: number | null = null;
  let lastTime = 0;
  let remainder = 0;
  function stop() {
    if (frame === null) return;
    cancelAnimationFrame(frame);
    frame = null;
    options.onChange(false);
  }
  function tick(now: number) {
    if (frame === null) return;
    if (!options.canRun() || document.hidden || !vp.isConnected) return stop();
    const elapsed = now - lastTime;
    lastTime = now;
    if (options.ready()) {
      const horizontal = options.horizontal();
      const limit = horizontal ? vp.scrollWidth - vp.clientWidth : vp.scrollHeight - vp.clientHeight;
      const at = horizontal ? Math.abs(vp.scrollLeft) : vp.scrollTop;
      if (limit - at < 1) return stop();
      remainder += scrollDistance(options.speed(), elapsed);
      if (remainder >= 1) {
        const step = Math.floor(remainder);
        remainder -= step;
        if (horizontal) vp.scrollLeft = (vp.dir === 'rtl' ? -1 : 1) * (at + step);
        else vp.scrollTop = at + step;
      }
    }
    frame = requestAnimationFrame(tick);
  }
  return {
    stop,
    running: () => frame !== null,
    start() {
      if (frame !== null || !options.canRun() || document.hidden) return;
      lastTime = performance.now();
      remainder = 0;
      frame = requestAnimationFrame(tick);
      options.onChange(true);
    },
  };
}

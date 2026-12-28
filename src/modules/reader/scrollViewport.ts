import type { ReaderViewMode } from './settings';

export function isScrollMode(mode: ReaderViewMode): boolean {
  return mode === 'scroll-v' || mode === 'scroll-h';
}

interface PageWindow {
  current: number;
  count: number;
  visible: ReadonlySet<number>;
  safe: boolean;
  available: (index: number) => boolean;
}

/** Always favor forward pages. Safe mode only requests the current page and observed slots. */
export function nextScrollPage({ current, count, visible, safe, available }: PageWindow) {
  for (const delta of [0, 1, 2, 3, -1, -2, -3]) {
    const index = current + delta;
    if (index < 0 || index >= count) continue;
    const ahead = !safe && delta > 0 && delta <= 2;
    if ((delta === 0 || ahead || visible.has(index)) && available(index)) return index;
  }
  return undefined;
}

interface ViewportOptions {
  root: HTMLElement;
  slots: readonly HTMLElement[];
  mode: () => ReaderViewMode;
  onEnter: (index: number) => void;
  onCurrent: (index: number) => void;
  onVisible: () => void;
}

/** The preload margin must not influence the reading position or the rotation anchor. */
export function createScrollViewport({ root, slots, mode, onEnter, onCurrent, onVisible }: ViewportOptions) {
  const visible = new Set<number>();
  const inViewport = new Set<number>();
  let observing = false;

  function update(set: Set<number>, entries: IntersectionObserverEntry[]) {
    for (const entry of entries) {
      const idx = Number.parseInt((entry.target as HTMLElement).dataset.ehxIdx || '-1', 10);
      if (!(idx >= 0)) continue;
      if (entry.isIntersecting) {
        set.add(idx);
        if (set === visible) onEnter(idx);
      } else set.delete(idx);
    }
  }

  const nearby = new IntersectionObserver((entries) => {
    update(visible, entries);
    if (isScrollMode(mode()) && visible.size) onVisible();
  }, { root, rootMargin: '250px 250px', threshold: 0.01 });

  const current = new IntersectionObserver((entries) => {
    if (!isScrollMode(mode())) return;
    update(inViewport, entries);
    // Measure visible pixels, since a tall strip may never reach 35% intersection.
    const horizontal = mode() === 'scroll-h';
    const bounds = root.getBoundingClientRect();
    let index: number | undefined;
    let best = 0;
    for (const candidate of inViewport) {
      const rect = slots[candidate]?.getBoundingClientRect();
      if (!rect) continue;
      const extent = horizontal
        ? Math.min(bounds.right, rect.right) - Math.max(bounds.left, rect.left)
        : Math.min(bounds.bottom, rect.bottom) - Math.max(bounds.top, rect.top);
      if (extent > best) {
        best = extent;
        index = candidate;
      }
    }
    if (index !== undefined) onCurrent(index);
  }, { root, threshold: [0, 0.35, 0.5, 0.65] });

  function observe(slot: HTMLElement) {
    if (!observing) return;
    nearby.observe(slot);
    current.observe(slot);
  }

  function centerAnchor() {
    const bounds = root.getBoundingClientRect();
    const horizontal = mode() === 'scroll-h';
    const center = horizontal ? bounds.left + bounds.width / 2 : bounds.top + bounds.height / 2;
    for (const idx of inViewport) {
      const rect = slots[idx]?.getBoundingClientRect();
      if (!rect) continue;
      const extent = horizontal ? rect.width : rect.height;
      const fraction = (center - (horizontal ? rect.left : rect.top)) / extent;
      if (fraction >= 0 && fraction <= 1) return { idx, fraction };
    }
    return undefined;
  }

  return {
    visible: visible as ReadonlySet<number>,
    contains: (idx: number) => inViewport.has(idx),
    clearCurrent: () => inViewport.clear(),
    centerAnchor,
    observe,
    start() {
      if (observing) return;
      observing = true;
      slots.forEach(observe);
    },
    disconnect() {
      observing = false;
      nearby.disconnect();
      current.disconnect();
    },
  };
}

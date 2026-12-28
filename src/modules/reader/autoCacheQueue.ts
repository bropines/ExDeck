import type { GallerySource } from './gallerySource';

type Pause = 'manual' | 'safe' | 'limit' | 'storage' | 'errors';
export interface CacheProgress {
  current: number;
  loading: number;
  ready: Set<number>;
  failed: Set<number>;
  paused?: Pause;
}

// Keep exactly one speculative request in the shared queue. Reading can change
// the next page at any time without cancelling an image the viewer also needs.
export function autoCacheQueue(
  source: Pick<GallerySource, 'total' | 'get' | 'cachedPages'>,
  depth: number,
  paint: (progress: CacheProgress) => void,
  blocked: () => 'safe' | 'limit' | undefined,
) {
  const { total } = source;
  const state: CacheProgress = { current: 0, loading: 0, ready: new Set(), failed: new Set() };
  let disposed = false;
  let manualStart = false;
  let running = false;
  let job: AbortController | undefined;
  const inWindow = (n: number) => !depth || (n >= state.current && n <= state.current + depth);
  const next = () => {
    const count = depth ? Math.min(total - state.current + 1, depth + 1) : total;
    for (let i = 0; i < count; i++) {
      const n = (state.current - 1 + i) % total + 1;
      if (!state.ready.has(n) && !state.failed.has(n)) return n;
    }
    return 0;
  };

  async function reconcile(loaded?: number) {
    const pages = await source.cachedPages();
    if (disposed) return;
    const ready = new Set(pages.filter(n => n >= 1 && n <= total));
    for (const n of ready) state.failed.delete(n);
    // Stop before eviction causes a never-ending cycle of downloading old
    // pages again. A moving lookahead may freely evict pages behind the reader.
    if (!state.paused && loaded && (!ready.has(loaded) ||
      [...state.ready].some(n => inWindow(n) && !ready.has(n)))) state.paused = 'storage';
    state.ready = ready;
  }

  async function run() {
    if (running || disposed || !state.current) return;
    running = true;
    try {
      await reconcile();
      let consecutive = 0;
      while (!disposed && !state.paused) {
        const n = next();
        if (!n) break;
        const reason = blocked();
        if (reason === 'limit' || (reason === 'safe' && !manualStart)) {
          state.paused = reason;
          break;
        }
        const controller = job = new AbortController();
        state.loading = n;
        paint(state);
        let loaded = false;
        try {
          await source.get(n, false, controller.signal);
          loaded = true;
          consecutive = 0;
        } catch (e) {
          if (!controller.signal.aborted) {
            if (blocked() === 'limit' || (e instanceof Error && (e.name === 'RateLimitError' || e.message === 'rate'))) {
              state.paused = 'limit';
            } else {
              state.failed.add(n);
              if (++consecutive >= 3) state.paused = 'errors';
            }
          }
        } finally {
          job = undefined;
          state.loading = 0;
        }
        if (!disposed) await reconcile(loaded ? n : undefined);
      }
    } catch {
      state.paused = 'storage';
    } finally {
      running = false;
      if (!disposed) paint(state);
    }
  }

  function resume() {
    manualStart = true;
    state.paused = undefined;
    void run();
  }
  return {
    go(page: number) {
      if (disposed || !Number.isInteger(page) || page < 1 || page > total) return;
      state.current = page;
      paint(state);
      void run();
    },
    pause() {
      if (disposed) return;
      state.paused = 'manual';
      job?.abort();
      state.loading = 0;
      paint(state);
    },
    resume,
    retry() {
      state.failed.clear();
      resume();
    },
    destroy() {
      disposed = true;
      job?.abort();
    },
  };
}

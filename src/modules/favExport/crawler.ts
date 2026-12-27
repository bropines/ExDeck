import { getStoredFavCategories } from '@/core/api';
import {
  RateLimitError,
  getCooldownRemainingMs,
  isRateLimited,
  parseHtmlDoc,
  queuedRequest,
} from '@/core/queue';
import {
  buildFavcatMap,
  findNextFavoritesUrl,
  parseFavoritesPage,
  type ExportedFavorite,
} from './formatters';

const MAX_RETRIES = 10;
const BASE_RETRY_DELAY_MS = 1500;
const MAX_RETRY_DELAY_MS = 15000;

export interface CrawlProgress {
  phase: 'running' | 'retrying' | 'done' | 'stopped' | 'error';
  page: number;
  itemsCount: number;
  addedOnPage: number;
  currentUrl: string;
  message: string;
}

export interface CrawlOptions {
  startUrl: string;
  delayMs: number;
  hideTable?: boolean;
  signal: AbortSignal;
  onProgress: (p: CrawlProgress) => void;
  onItems?: (items: readonly ExportedFavorite[]) => void;
}

interface AudioKeepAlive {
  stop: () => void;
}

function startSilentAudioKeepAlive(): AudioKeepAlive | null {
  try {
    const win = window as unknown as {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const AudioCtx = win.AudioContext ?? win.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    return {
      stop: () => {
        try {
          osc.stop();
        } catch {
          // Ignore
        }
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {
          // Ignore
        }
        void ctx.close().catch(() => {});
      },
    };
  } catch {
    return null;
  }
}

function sleepAbortable(ms: number, signal: AbortSignal): Promise<void> {
  if (ms <= 0 || signal.aborted) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', onAbort);
      resolve();
    };
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

function appendUnique(
  target: ExportedFavorite[],
  seen: Set<number>,
  incoming: readonly ExportedFavorite[],
): number {
  let added = 0;
  for (const item of incoming) {
    if (seen.has(item.gid)) continue;
    seen.add(item.gid);
    target.push(item);
    added += 1;
  }
  return added;
}

async function fetchWithRetry(
  url: string,
  page: number,
  itemsCount: number,
  signal: AbortSignal,
  onProgress: (p: CrawlProgress) => void,
): Promise<{ text: string; finalUrl: string }> {
  let lastError: Error = new Error('Request failed');

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    if (signal.aborted) {
      throw new Error('Aborted');
    }
    if (isRateLimited()) {
      throw new RateLimitError(getCooldownRemainingMs());
    }
    try {
      const res = await queuedRequest({
        method: 'GET',
        url,
        priority: 3,
        timeout: 25000,
      });
      if (res.status >= 200 && res.status < 300) {
        return { text: res.text, finalUrl: res.finalUrl || url };
      }
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      if (err instanceof RateLimitError) {
        throw err;
      }
      lastError = err instanceof Error ? err : new Error('Request failed');
    }

    if (signal.aborted) {
      throw new Error('Aborted');
    }

    if (attempt < MAX_RETRIES) {
      const waitMs = Math.min(MAX_RETRY_DELAY_MS, BASE_RETRY_DELAY_MS * attempt);
      onProgress({
        phase: 'retrying',
        page,
        itemsCount,
        addedOnPage: 0,
        currentUrl: url,
        message: `Retry ${attempt}/${MAX_RETRIES} after ${lastError.message} (waiting ${Math.round(waitMs / 1000)}s)`,
      });
      await sleepAbortable(waitMs, signal);
    }
  }

  throw lastError;
}

/**
 * Crawls favorites starting from the current document and following next-page links.
 */
export async function crawlFavorites(
  opts: CrawlOptions,
): Promise<ExportedFavorite[]> {
  const { startUrl, delayMs, hideTable, signal, onProgress, onItems } = opts;
  const results: ExportedFavorite[] = [];
  const seen = new Set<number>();
  const visitedUrls = new Set<string>([startUrl]);

  let origin = location.origin;
  try {
    origin = new URL(startUrl).origin;
  } catch {
    // Fall back to location.origin
  }

  let tableEl: HTMLElement | null = null;
  let prevDisplay = '';
  if (hideTable) {
    tableEl = document.querySelector<HTMLElement>('table.itg, div.itg.gld');
    if (tableEl) {
      prevDisplay = tableEl.style.display;
      tableEl.style.display = 'none';
    }
  }

  const audioKeepAlive = startSilentAudioKeepAlive();

  try {
    let favcatMap = buildFavcatMap(document, getStoredFavCategories());
    let page = 1;

    const firstItems = parseFavoritesPage(document, favcatMap, origin);
    const firstAdded = appendUnique(results, seen, firstItems);
    onItems?.(results);
    onProgress({
      phase: 'running',
      page,
      itemsCount: results.length,
      addedOnPage: firstAdded,
      currentUrl: startUrl,
      message: `Page ${page}: parsed ${firstAdded} items (total ${results.length})`,
    });

    if (signal.aborted) {
      onProgress({
        phase: 'stopped',
        page,
        itemsCount: results.length,
        addedOnPage: 0,
        currentUrl: startUrl,
        message: `Stopped at page ${page} (${results.length} items)`,
      });
      return results;
    }

    let nextUrl = findNextFavoritesUrl(document, startUrl);

    while (nextUrl && !signal.aborted) {
      if (visitedUrls.has(nextUrl)) {
        break;
      }
      visitedUrls.add(nextUrl);

      await sleepAbortable(
        delayMs + Math.floor(Math.random() * 400),
        signal,
      );
      if (signal.aborted) break;

      const nextPage = page + 1;
      let res: { text: string; finalUrl: string };
      try {
        res = await fetchWithRetry(
          nextUrl,
          nextPage,
          results.length,
          signal,
          onProgress,
        );
      } catch (err) {
        if (signal.aborted) break;
        const msg = err instanceof Error ? err.message : 'Request failed';
        onProgress({
          phase: 'error',
          page: nextPage,
          itemsCount: results.length,
          addedOnPage: 0,
          currentUrl: nextUrl,
          message: `Failed on page ${nextPage}: ${msg}`,
        });
        return results;
      }

      if (signal.aborted) break;

      const doc = parseHtmlDoc(res.text);
      if (favcatMap.size === 0) {
        favcatMap = buildFavcatMap(doc, getStoredFavCategories());
      }
      const parsed = parseFavoritesPage(doc, favcatMap, origin);
      const added = appendUnique(results, seen, parsed);
      page = nextPage;
      onItems?.(results);
      onProgress({
        phase: 'running',
        page,
        itemsCount: results.length,
        addedOnPage: added,
        currentUrl: res.finalUrl,
        message: `Page ${page}: parsed ${added} items (total ${results.length})`,
      });

      if (parsed.length === 0) break;
      nextUrl = findNextFavoritesUrl(doc, res.finalUrl);
    }

    if (signal.aborted) {
      onProgress({
        phase: 'stopped',
        page,
        itemsCount: results.length,
        addedOnPage: 0,
        currentUrl: nextUrl ?? startUrl,
        message: `Stopped at page ${page} (${results.length} items)`,
      });
    } else {
      onProgress({
        phase: 'done',
        page,
        itemsCount: results.length,
        addedOnPage: 0,
        currentUrl: startUrl,
        message: `Completed ${page} pages (${results.length} items)`,
      });
    }

    return results;
  } finally {
    audioKeepAlive?.stop();
    if (tableEl) {
      tableEl.style.display = prevDisplay;
    }
  }
}

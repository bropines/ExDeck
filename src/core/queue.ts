import { gmRequest } from './gm';
import { logWarn } from './logger';
import { readStored, writeStored } from './storage';
import { t } from '@/i18n';
import { toast } from '@/ui/kit';

export type RateLimitProfile = 'safe' | 'balanced' | 'fast';
export type RequestKind = 'page' | 'api';

export interface RateLimitProfileConfig {
  pageIntervalMs: number;
  apiIntervalMs: number;
  jitterMaxMs: number;
  maxPerMinute: number;
  maxConcurrent: number;
}

export const RATE_LIMIT_PROFILES: Record<
  RateLimitProfile,
  RateLimitProfileConfig
> = {
  safe: {
    pageIntervalMs: 2000,
    apiIntervalMs: 600,
    jitterMaxMs: 500,
    maxPerMinute: 18,
    maxConcurrent: 1,
  },
  balanced: {
    pageIntervalMs: 1200,
    apiIntervalMs: 450,
    jitterMaxMs: 350,
    maxPerMinute: 28,
    maxConcurrent: 1,
  },
  fast: {
    pageIntervalMs: 750,
    apiIntervalMs: 300,
    jitterMaxMs: 200,
    maxPerMinute: 40,
    maxConcurrent: 1,
  },
};

const PROFILE_KEY = 'core.queue.profile';
const LAST_REQ_TS_KEY = 'core.queue.lastReqTs';
const REQ_WINDOW_KEY = 'core.queue.reqWindow';
const COOLDOWN_UNTIL_KEY = 'core.queue.cooldownUntil';
const STRIKE_STATE_KEY = 'core.queue.strikeState';

const WINDOW_MS = 60_000;
const STRIKE_RESET_MS = 15 * 60_000;
const BASE_BACKOFF_MS = 60_000;
const MAX_BACKOFF_MS = 300_000;
const BAN_TOAST_INTERVAL_MS = 15_000;

export class RateLimitError extends Error {
  readonly retryAfterMs: number;

  constructor(retryAfterMs: number, message?: string) {
    const secs = Math.max(1, Math.ceil(retryAfterMs / 1000));
    super(message ?? `Rate limited by server (retry after ${secs}s)`);
    this.name = 'RateLimitError';
    this.retryAfterMs = Math.max(0, retryAfterMs);
  }
}

export interface QueuedRequestOptions {
  signal?: AbortSignal;
  redirect?: 'error' | 'follow' | 'manual';
  method?: 'GET' | 'POST';
  url: string;
  headers?: Record<string, string>;
  data?: string | FormData;
  withCredentials?: boolean;
  anonymous?: boolean;
  timeout?: number;
  priority?: number;
  kind?: RequestKind;
  responseType?: 'blob';
}

export interface QueuedResponse {
  status: number;
  text: string;
  finalUrl: string;
  blob?: Blob;
}

interface QueueEntry {
  opts: QueuedRequestOptions;
  priority: number;
  seq: number;
  jitterMs: number;
  resolve: (value: QueuedResponse) => void;
  reject: (err: Error) => void;
}

interface StrikeState {
  count: number;
  lastAt: number;
}

const RATE_LIMIT_RE =
  /Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive pageloads|excessive request rate|opening pages too fast|temporarily banned|509\.gif|Image Viewing Limit|slow down/i;

const queue: QueueEntry[] = [];
const rateLimitListeners = new Set<() => void>();
let activeCount = 0;
let seqCounter = 0;
let lastStartMs = 0;
let overrideIntervalMs: number | null = null;
let overrideMaxConcurrent: number | null = null;
let pumpTimer: ReturnType<typeof setTimeout> | null = null;
let lastBanToastMs = 0;

function isValidProfile(value: unknown): value is RateLimitProfile {
  return value === 'safe' || value === 'balanced' || value === 'fast';
}

export function getRateLimitProfile(): RateLimitProfile {
  const stored = readStored<string>(PROFILE_KEY, 'balanced');
  return isValidProfile(stored) ? stored : 'balanced';
}

export function setRateLimitProfile(profile: RateLimitProfile): void {
  if (!isValidProfile(profile)) return;
  writeStored(PROFILE_KEY, profile);
  notifyRateLimitListeners();
  pump();
}

function getActiveConfig(): RateLimitProfileConfig {
  const base = RATE_LIMIT_PROFILES[getRateLimitProfile()];
  if (overrideIntervalMs === null && overrideMaxConcurrent === null) {
    return base;
  }
  return {
    pageIntervalMs: overrideIntervalMs ?? base.pageIntervalMs,
    apiIntervalMs: overrideIntervalMs ?? base.apiIntervalMs,
    jitterMaxMs: base.jitterMaxMs,
    maxPerMinute: base.maxPerMinute,
    maxConcurrent: overrideMaxConcurrent ?? base.maxConcurrent,
  };
}

export function configureRequestQueue(opts: {
  intervalMs?: number;
  maxConcurrent?: number;
}): void {
  if (typeof opts.intervalMs === 'number' && Number.isFinite(opts.intervalMs)) {
    overrideIntervalMs = Math.max(100, Math.min(10000, opts.intervalMs));
  }
  if (
    typeof opts.maxConcurrent === 'number' &&
    Number.isFinite(opts.maxConcurrent)
  ) {
    overrideMaxConcurrent = Math.max(1, Math.min(5, Math.round(opts.maxConcurrent)));
  }
}

export function isRateLimitText(text: string): boolean {
  return text.length < 6000 && RATE_LIMIT_RE.test(text);
}

export function isRateLimitResponse(status: number, text: string): boolean {
  return (
    status === 429 ||
    status === 503 ||
    status === 509 ||
    isRateLimitText(text)
  );
}

function readReqWindow(now: number): number[] {
  const raw = readStored<unknown>(REQ_WINDOW_KEY, []);
  if (!Array.isArray(raw)) return [];
  const cutoff = now - WINDOW_MS;
  return raw
    .filter((v): v is number => typeof v === 'number' && Number.isFinite(v) && v > cutoff)
    .sort((a, b) => a - b);
}

function recordRequestDispatch(now: number): void {
  lastStartMs = now;
  writeStored(LAST_REQ_TS_KEY, now);
  const win = readReqWindow(now);
  win.push(now);
  writeStored(REQ_WINDOW_KEY, win);
}

function readCooldownUntil(): number {
  const raw = readStored<number>(COOLDOWN_UNTIL_KEY, 0);
  return typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
}

export function getCooldownRemainingMs(): number {
  const remaining = readCooldownUntil() - Date.now();
  return remaining > 0 ? remaining : 0;
}

export function isRateLimited(): boolean {
  return getCooldownRemainingMs() > 0;
}

function notifyRateLimitListeners(): void {
  for (const cb of rateLimitListeners) {
    try {
      cb();
    } catch {
      // Ignore listener errors
    }
  }
}

export function onRateLimitChange(cb: () => void): () => void {
  rateLimitListeners.add(cb);
  return () => {
    rateLimitListeners.delete(cb);
  };
}

function clearPumpTimer(): void {
  if (pumpTimer !== null) {
    clearTimeout(pumpTimer);
    pumpTimer = null;
  }
}

function drainQueueWithError(err: Error): void {
  clearPumpTimer();
  while (queue.length > 0) {
    const entry = queue.shift();
    entry?.reject(err);
  }
}

function notifyRateLimitToast(retryAfterMs: number): void {
  const now = Date.now();
  if (now - lastBanToastMs < BAN_TOAST_INTERVAL_MS) return;
  lastBanToastMs = now;
  const secs = Math.max(1, Math.ceil(retryAfterMs / 1000));
  logWarn('queue', `Rate limit detected — pausing requests for ${secs}s`);
  try {
    toast({
      title: `${t('antiban.toast')} (${secs}s)`,
      variant: 'destructive',
      duration: 6000,
    });
  } catch {
    // Ignore if kit not mounted
  }
}

export function triggerRateLimitCooldown(customMs?: number): number {
  const now = Date.now();
  let backoffMs: number;
  if (typeof customMs === 'number' && Number.isFinite(customMs) && customMs > 0) {
    backoffMs = Math.round(customMs);
  } else {
    const raw = readStored<Partial<StrikeState>>(STRIKE_STATE_KEY, {});
    const prevCount =
      typeof raw?.count === 'number' && Number.isFinite(raw.count)
        ? raw.count
        : 0;
    const prevAt =
      typeof raw?.lastAt === 'number' && Number.isFinite(raw.lastAt)
        ? raw.lastAt
        : 0;
    const count = now - prevAt > STRIKE_RESET_MS ? 1 : prevCount + 1;
    writeStored(STRIKE_STATE_KEY, { count, lastAt: now });
    backoffMs = Math.min(MAX_BACKOFF_MS, BASE_BACKOFF_MS * 2 ** (count - 1));
  }

  writeStored(COOLDOWN_UNTIL_KEY, now + backoffMs);
  const err = new RateLimitError(backoffMs);
  drainQueueWithError(err);
  notifyRateLimitListeners();
  notifyRateLimitToast(backoffMs);
  return backoffMs;
}

export function resetRateLimitCooldown(): void {
  writeStored(COOLDOWN_UNTIL_KEY, 0);
  writeStored(STRIKE_STATE_KEY, { count: 0, lastAt: 0 });
  notifyRateLimitListeners();
  pump();
}

function schedulePump(delayMs: number): void {
  clearPumpTimer();
  pumpTimer = setTimeout(() => {
    pumpTimer = null;
    pump();
  }, Math.max(10, delayMs));
}

function pump(): void {
  for (let i = queue.length - 1; i >= 0; i--) {
    const entry = queue[i]!;
    if (!entry.opts.signal?.aborted) continue;
    queue.splice(i, 1);
    entry.reject(new DOMException('Request cancelled', 'AbortError'));
  }
  if (queue.length === 0) return;

  const cooldownMs = getCooldownRemainingMs();
  if (cooldownMs > 0) {
    drainQueueWithError(new RateLimitError(cooldownMs));
    return;
  }

  const cfg = getActiveConfig();
  if (activeCount >= cfg.maxConcurrent) return;

  const now = Date.now();
  const win = readReqWindow(now);
  if (win.length >= cfg.maxPerMinute && win[0] !== undefined) {
    const windowWait = win[0] + WINDOW_MS - now + 150;
    if (windowWait > 0) {
      schedulePump(windowWait);
      return;
    }
  }

  queue.sort((a, b) => b.priority - a.priority || a.seq - b.seq);
  const next = queue[0];
  if (!next) return;

  const storedLast = readStored<number>(LAST_REQ_TS_KEY, 0);
  const refLast = Math.max(
    lastStartMs,
    typeof storedLast === 'number' && Number.isFinite(storedLast) ? storedLast : 0,
  );
  const minInterval =
    next.opts.kind === 'api' ? cfg.apiIntervalMs : cfg.pageIntervalMs;
  const wait = Math.max(0, minInterval + next.jitterMs - (now - refLast));
  if (wait > 0) {
    schedulePump(wait);
    return;
  }

  queue.shift();
  activeCount += 1;
  recordRequestDispatch(now);

  gmRequest({
    method: next.opts.method ?? 'GET',
    url: next.opts.url,
    headers: next.opts.headers,
    data: next.opts.data,
    withCredentials: next.opts.anonymous ? false : next.opts.withCredentials ?? true,
    ...(next.opts.anonymous ? { anonymous: true } : {}),
    ...(next.opts.redirect ? { redirect: next.opts.redirect } : {}),
    ...(next.opts.responseType ? { responseType: next.opts.responseType } : {}),
    timeout: next.opts.timeout ?? 15000,
  })
    .then(async (res) => {
      // Binary responses can throw on responseText. Decode short ban notices only.
      const binary = next.opts.responseType === 'blob';
      const blob = binary && res.response instanceof Blob ? res.response : undefined;
      const text = binary
        ? blob && blob.size <= 24_000 ? await blob.text().catch(() => '') : ''
        : res.responseText || '';
      const finalUrl = res.finalUrl || next.opts.url;
      if (isRateLimitResponse(res.status, text) || (binary && /\/509\.gif(?:[?#]|$)/i.test(finalUrl))) {
        const backoffMs = triggerRateLimitCooldown();
        const secs = Math.max(1, Math.ceil(backoffMs / 1000));
        const detail =
          res.status >= 400
            ? `Rate limited by server (HTTP ${res.status}, retry after ${secs}s)`
            : undefined;
        next.reject(new RateLimitError(backoffMs, detail));
        return;
      }
      next.resolve({
        status: res.status,
        text,
        finalUrl,
        ...(blob ? { blob } : {}),
      });
    })
    .catch((err) => {
      next.reject(err instanceof Error ? err : new Error('Request failed'));
    })
    .finally(() => {
      activeCount -= 1;
      pump();
    });
}

export function queuedRequest(
  opts: QueuedRequestOptions,
): Promise<QueuedResponse> {
  const cooldownMs = getCooldownRemainingMs();
  if (cooldownMs > 0) {
    return Promise.reject(new RateLimitError(cooldownMs));
  }
  const cfg = getActiveConfig();
  const jitterMs =
    cfg.jitterMaxMs > 0 ? Math.floor(Math.random() * cfg.jitterMaxMs) : 0;
  return new Promise((resolve, reject) => {
    queue.push({
      opts,
      priority: opts.priority ?? 5,
      seq: ++seqCounter,
      jitterMs,
      resolve,
      reject,
    });
    pump();
  });
}

export function parseHtmlDoc(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

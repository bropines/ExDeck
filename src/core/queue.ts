import { gmRequest } from './gm';
import { logWarn } from './logger';
import { toast } from '@/ui/kit';

export interface QueuedRequestOptions {
  method?: 'GET' | 'POST';
  url: string;
  headers?: Record<string, string>;
  data?: string;
  withCredentials?: boolean;
  timeout?: number;
  priority?: number;
}

interface QueueEntry {
  opts: QueuedRequestOptions;
  priority: number;
  seq: number;
  resolve: (value: { status: number; text: string; finalUrl: string }) => void;
  reject: (err: Error) => void;
}

const RATE_LIMIT_RE =
  /Your IP address has been temporarily banned|This IP address has been temporarily banned|excessive request rate/i;

const queue: QueueEntry[] = [];
let activeCount = 0;
let seqCounter = 0;
let lastStartMs = 0;
let minIntervalMs = 500;
let maxConcurrent = 2;
let lastBanToastMs = 0;

export function configureRequestQueue(opts: {
  intervalMs?: number;
  maxConcurrent?: number;
}): void {
  if (typeof opts.intervalMs === 'number' && Number.isFinite(opts.intervalMs)) {
    minIntervalMs = Math.max(100, Math.min(5000, opts.intervalMs));
  }
  if (
    typeof opts.maxConcurrent === 'number' &&
    Number.isFinite(opts.maxConcurrent)
  ) {
    maxConcurrent = Math.max(1, Math.min(5, Math.round(opts.maxConcurrent)));
  }
}

export function isRateLimitText(text: string): boolean {
  return text.length < 4000 && RATE_LIMIT_RE.test(text);
}

function notifyRateLimit(): void {
  const now = Date.now();
  if (now - lastBanToastMs < 15000) return;
  lastBanToastMs = now;
  logWarn('queue', 'Rate limit or temporary IP ban response detected');
  try {
    toast({
      title: 'ExHentai rate limit detected — slowing requests',
      variant: 'destructive',
      duration: 6000,
    });
  } catch {
    // Ignore if kit not mounted
  }
}

function pump(): void {
  if (activeCount >= maxConcurrent || queue.length === 0) return;

  const now = Date.now();
  const wait = Math.max(0, minIntervalMs - (now - lastStartMs));
  if (wait > 0) {
    window.setTimeout(pump, wait);
    return;
  }

  queue.sort((a, b) => b.priority - a.priority || a.seq - b.seq);
  const next = queue.shift();
  if (!next) return;

  activeCount += 1;
  lastStartMs = Date.now();

  gmRequest({
    method: next.opts.method ?? 'GET',
    url: next.opts.url,
    headers: next.opts.headers,
    data: next.opts.data,
    withCredentials: next.opts.withCredentials ?? true,
    timeout: next.opts.timeout ?? 15000,
  })
    .then((res) => {
      const text = res.responseText || '';
      if (isRateLimitText(text)) {
        notifyRateLimit();
        next.reject(new Error('Rate limited by server'));
        return;
      }
      next.resolve({
        status: res.status,
        text,
        finalUrl: res.finalUrl || next.opts.url,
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
): Promise<{ status: number; text: string; finalUrl: string }> {
  return new Promise((resolve, reject) => {
    queue.push({
      opts,
      priority: opts.priority ?? 5,
      seq: ++seqCounter,
      resolve,
      reject,
    });
    pump();
  });
}

export function parseHtmlDoc(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

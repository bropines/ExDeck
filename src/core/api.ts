import { queuedRequest } from './queue';
import { detectSite } from './router';
import { readStored, writeStored } from './storage';

export interface GDataItem {
  gid: number;
  token: string;
  archiver_key: string;
  title: string;
  title_jpn: string;
  category: string;
  thumb: string;
  uploader: string;
  posted: string;
  filecount: string;
  filesize: number;
  expunged: boolean;
  rating: string;
  torrentcount: string;
  tags: string[];
}

export interface ShowPageResponse {
  i3?: string;
  i6?: string;
  i7?: string;
  error?: string;
}

const GDATA_CACHE = new Map<string, GDataItem>();
const GDATA_IN_FLIGHT = new Map<string, Promise<GDataItem | null>>();
const FAVCAT_STORAGE_KEY = 'core.favcats.v1';

export const FAVCAT_COLORS: readonly string[] = [
  '#71717a',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#84cc16',
  '#06b6d4',
  '#3b82f6',
  '#a855f7',
  '#ec4899',
];

export function getApiEndpoint(): string {
  return detectSite() === 'exhentai'
    ? 'https://exhentai.org/api.php'
    : 'https://api.e-hentai.org/api.php';
}

export function extractGidToken(
  url: string,
): { gid: number; token: string; key: string } | null {
  const m = url.match(/\/(?:g|mpv)\/(\d+)\/([a-f0-9]+)/i);
  if (!m || !m[1] || !m[2]) return null;
  const gid = Number.parseInt(m[1], 10);
  if (!Number.isFinite(gid) || gid <= 0) return null;
  const token = m[2].toLowerCase();
  return { gid, token, key: `${gid}.${token}` };
}

/**
 * Parses E-Hentai's `.ir` star sprite background-position into a 0..5 rating.
 */
export function parseRatingSprite(bgPosition: string): number | null {
  const m = bgPosition.match(/(-?\d+)px\s+(-?\d+)px/);
  if (!m || !m[1] || !m[2]) return null;
  const x = Number.parseInt(m[1], 10);
  const y = Number.parseInt(m[2], 10);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const half = Math.abs(y) >= 15 ? 0.5 : 0;
  const stars = 5 - Math.abs(x) / 16 - half;
  return Math.max(0, Math.min(5, Math.round(stars * 2) / 2));
}

export function getCachedGData(gid: number, token: string): GDataItem | null {
  return GDATA_CACHE.get(`${gid}.${token.toLowerCase()}`) ?? null;
}

/**
 * Fetches gallery metadata via `/api.php` `gdata` in batches of 25 with caching.
 */
export async function fetchGDataBatch(
  entries: ReadonlyArray<{ gid: number; token: string }>,
): Promise<Map<string, GDataItem>> {
  const result = new Map<string, GDataItem>();
  const pendingWaiters: Array<{ key: string; promise: Promise<GDataItem | null> }> = [];
  const missing: Array<[number, string]> = [];

  for (const item of entries) {
    const key = `${item.gid}.${item.token.toLowerCase()}`;
    const cached = GDATA_CACHE.get(key);
    if (cached) {
      result.set(key, cached);
      continue;
    }
    const inFlight = GDATA_IN_FLIGHT.get(key);
    if (inFlight) {
      pendingWaiters.push({ key, promise: inFlight });
      continue;
    }
    if (!missing.some(([g]) => g === item.gid)) {
      missing.push([item.gid, item.token]);
    }
  }

  const endpoint = getApiEndpoint();
  for (let i = 0; i < missing.length; i += 25) {
    const chunk = missing.slice(i, i + 25);
    const chunkPromise = queuedRequest({
      method: 'POST',
      url: endpoint,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify({
        method: 'gdata',
        gidlist: chunk,
        namespace: 1,
      }),
      priority: 4,
      kind: 'api',
    })
      .then((res) => {
        const map = new Map<string, GDataItem>();
        if (res.status < 200 || res.status >= 300) return map;
        try {
          const parsed = JSON.parse(res.text) as {
            gmetadata?: Array<GDataItem & { error?: string }>;
          };
          for (const meta of parsed.gmetadata ?? []) {
            if (!meta || meta.error || typeof meta.gid !== 'number') continue;
            const key = `${meta.gid}.${(meta.token || '').toLowerCase()}`;
            GDATA_CACHE.set(key, meta);
            map.set(key, meta);
          }
        } catch {
          // Ignore malformed chunk
        }
        return map;
      })
      .finally(() => {
        for (const [gid, token] of chunk) {
          GDATA_IN_FLIGHT.delete(`${gid}.${token.toLowerCase()}`);
        }
      });

    for (const [gid, token] of chunk) {
      const key = `${gid}.${token.toLowerCase()}`;
      const p = chunkPromise.then((map) => map.get(key) ?? null);
      GDATA_IN_FLIGHT.set(key, p);
      pendingWaiters.push({ key, promise: p });
    }
  }

  if (pendingWaiters.length > 0) {
    const settled = await Promise.allSettled(
      pendingWaiters.map((w) => w.promise),
    );
    for (let i = 0; i < settled.length; i += 1) {
      const outcome = settled[i];
      const waiter = pendingWaiters[i];
      if (outcome?.status === 'fulfilled' && outcome.value && waiter) {
        result.set(waiter.key, outcome.value);
      }
    }
  }

  return result;
}

export async function fetchShowPage(params: {
  gid: number;
  page: number;
  imgkey: string;
  showkey: string;
}): Promise<ShowPageResponse> {
  const res = await queuedRequest({
    method: 'POST',
    url: getApiEndpoint(),
    headers: { 'Content-Type': 'application/json' },
    data: JSON.stringify({
      method: 'showpage',
      gid: params.gid,
      page: params.page,
      imgkey: params.imgkey,
      showkey: params.showkey,
    }),
    priority: 8,
    kind: 'api',
  });
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`showpage HTTP ${res.status}`);
  }
  return JSON.parse(res.text) as ShowPageResponse;
}

export async function postFavorite(params: {
  gid: number;
  token: string;
  favcat: number | 'favdel';
  favnote?: string;
  editing?: boolean;
}): Promise<{ ok: boolean; html: string }> {
  const origin = location.origin;
  const url = `${origin}/gallerypopups.php?gid=${params.gid}&t=${encodeURIComponent(params.token)}&act=addfav`;
  const form = new URLSearchParams({
    favcat: String(params.favcat),
    favnote: params.favnote ?? '',
    apply: params.editing || params.favcat === 'favdel' ? 'Apply Changes' : 'Add to Favorites',
    update: '1',
  });
  const res = await queuedRequest({
    method: 'POST',
    url,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: form.toString(),
    priority: 12,
  });
  return { ok: res.status >= 200 && res.status < 400, html: res.text };
}

export function getStoredFavCategories(): string[] {
  const fallback = Array.from({ length: 10 }, (_, i) => `Favorites ${i}`);
  const stored = readStored<string[]>(FAVCAT_STORAGE_KEY, fallback);
  if (!Array.isArray(stored) || stored.length !== 10) return fallback;
  return stored.map((v, i) =>
    typeof v === 'string' && v.trim() ? v.trim() : `Favorites ${i}`,
  );
}

export function saveStoredFavCategories(names: string[]): void {
  if (names.length !== 10) return;
  writeStored(FAVCAT_STORAGE_KEY, names);
}

/**
 * Scrapes favorite category names when visiting favorites.php or uconfig.php.
 */
export function scrapeFavCategoriesFromDocument(
  doc: Document = document,
): string[] | null {
  const fpNodes = Array.from(doc.querySelectorAll('.ido > .nosel > .fp'));
  if (fpNodes.length >= 10) {
    const names = fpNodes.slice(0, 10).map((node, i) => {
      const divs = node.querySelectorAll('div');
      const last = divs[divs.length - 1]?.textContent?.trim();
      return last || `Favorites ${i}`;
    });
    saveStoredFavCategories(names);
    return names;
  }

  const uconfigInputs = Array.from({ length: 10 }, (_, i) =>
    doc.querySelector<HTMLInputElement>(`input[name="favorite_${i}"]`),
  );
  if (uconfigInputs.every(Boolean)) {
    const names = uconfigInputs.map(
      (inp, i) => inp?.value.trim() || `Favorites ${i}`,
    );
    saveStoredFavCategories(names);
    return names;
  }

  return null;
}

import { gmRequest } from './gm';
import { readStored, writeStored } from './storage';

export const UPDATE_CACHE_KEY = 'core.updateCache.v1';
const UPDATE_CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;
const LATEST_RELEASE_API =
  'https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest';
const LATEST_SCRIPT_URL =
  'https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exdeck.user.js';

export interface UpdateInfo {
  currentVersion: string;
  latestVersion: string;
  hasUpdate: boolean;
  downloadUrl: string;
  releaseUrl: string;
}

interface UpdateCache {
  checkedAt: number;
  latestVersion: string;
  downloadUrl: string;
  releaseUrl: string;
}

function normalizeVersion(raw: string): number[] {
  return raw
    .trim()
    .replace(/^v/i, '')
    .split('.')
    .map((part) => Number.parseInt(part, 10) || 0);
}

export function isNewerVersion(latest: string, current: string): boolean {
  const a = normalizeVersion(latest);
  const b = normalizeVersion(current);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i += 1) {
    const av = a[i] ?? 0;
    const bv = b[i] ?? 0;
    if (av !== bv) return av > bv;
  }
  return false;
}

function toInfo(cache: UpdateCache, currentVersion: string): UpdateInfo {
  return {
    currentVersion,
    latestVersion: cache.latestVersion,
    hasUpdate: isNewerVersion(cache.latestVersion, currentVersion),
    downloadUrl: cache.downloadUrl || LATEST_SCRIPT_URL,
    releaseUrl: cache.releaseUrl || LATEST_SCRIPT_URL,
  };
}

export function getCachedUpdateInfo(
  currentVersion = __EHX_VERSION__,
): UpdateInfo | null {
  const cache = readStored<UpdateCache | null>(UPDATE_CACHE_KEY, null);
  if (!cache || typeof cache.checkedAt !== 'number') return null;
  return toInfo(cache, currentVersion);
}

export async function checkForUpdates(
  force = false,
  currentVersion = __EHX_VERSION__,
): Promise<UpdateInfo | null> {
  const cache = readStored<UpdateCache | null>(UPDATE_CACHE_KEY, null);
  if (
    !force &&
    cache &&
    typeof cache.checkedAt === 'number' &&
    Date.now() - cache.checkedAt < UPDATE_CHECK_INTERVAL_MS
  ) {
    return toInfo(cache, currentVersion);
  }

  try {
    const res = await gmRequest({
      method: 'GET',
      url: LATEST_RELEASE_API,
      headers: { Accept: 'application/vnd.github+json' },
      withCredentials: false,
      timeout: 10000,
    });
    if (res.status !== 200) return null;

    const data = JSON.parse(res.responseText) as {
      tag_name?: string;
      html_url?: string;
      assets?: Array<{ name?: string; browser_download_url?: string }>;
    };
    const latestVersion = (data.tag_name ?? '').replace(/^v/i, '').trim();
    if (!latestVersion) return null;

    const scriptAsset =
      data.assets?.find((a) => a.name === 'exdeck.user.js') ??
      data.assets?.find((a) => a.name === 'exhentai-auth.user.js');
    const nextCache: UpdateCache = {
      checkedAt: Date.now(),
      latestVersion,
      downloadUrl: scriptAsset?.browser_download_url || LATEST_SCRIPT_URL,
      releaseUrl: data.html_url || LATEST_SCRIPT_URL,
    };
    writeStored(UPDATE_CACHE_KEY, nextCache);
    return toInfo(nextCache, currentVersion);
  } catch {
    return null;
  }
}

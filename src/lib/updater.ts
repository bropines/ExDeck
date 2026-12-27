export const UPDATE_CACHE_KEY = 'eh_auth_guard_update_cache_v1';
const UPDATE_CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;
const LATEST_RELEASE_API =
  'https://api.github.com/repos/bropines/exhentai-auth-userscript/releases/latest';
const LATEST_SCRIPT_URL =
  'https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js';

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

function readCache(): UpdateCache | null {
  try {
    const raw = GM_getValue<UpdateCache | null>(UPDATE_CACHE_KEY, null);
    if (!raw || typeof raw !== 'object' || typeof raw.checkedAt !== 'number') {
      return null;
    }
    return raw;
  } catch {
    return null;
  }
}

export function getCachedUpdateInfo(): UpdateInfo | null {
  const cache = readCache();
  if (!cache) return null;
  return {
    currentVersion: __APP_VERSION__,
    latestVersion: cache.latestVersion,
    hasUpdate: isNewerVersion(cache.latestVersion, __APP_VERSION__),
    downloadUrl: cache.downloadUrl || LATEST_SCRIPT_URL,
    releaseUrl: cache.releaseUrl,
  };
}

export function checkForUpdates(force = false): Promise<UpdateInfo | null> {
  const cache = readCache();
  if (!force && cache && Date.now() - cache.checkedAt < UPDATE_CHECK_INTERVAL_MS) {
    return Promise.resolve({
      currentVersion: __APP_VERSION__,
      latestVersion: cache.latestVersion,
      hasUpdate: isNewerVersion(cache.latestVersion, __APP_VERSION__),
      downloadUrl: cache.downloadUrl || LATEST_SCRIPT_URL,
      releaseUrl: cache.releaseUrl,
    });
  }

  return new Promise((resolve) => {
    if (typeof GM_xmlhttpRequest !== 'function') {
      resolve(null);
      return;
    }

    GM_xmlhttpRequest({
      method: 'GET',
      url: LATEST_RELEASE_API,
      headers: {
        Accept: 'application/vnd.github+json',
      },
      timeout: 10000,
      onload: (res) => {
        if (res.status !== 200) {
          resolve(null);
          return;
        }
        try {
          const data = JSON.parse(res.responseText) as {
            tag_name?: string;
            html_url?: string;
            assets?: Array<{ name?: string; browser_download_url?: string }>;
          };
          const latestVersion = (data.tag_name || '').replace(/^v/i, '').trim();
          if (!latestVersion) {
            resolve(null);
            return;
          }
          const scriptAsset = data.assets?.find(
            (a) => a.name === 'exhentai-auth.user.js',
          );
          const downloadUrl =
            scriptAsset?.browser_download_url || LATEST_SCRIPT_URL;
          const releaseUrl = data.html_url || LATEST_SCRIPT_URL;

          GM_setValue<UpdateCache>(UPDATE_CACHE_KEY, {
            checkedAt: Date.now(),
            latestVersion,
            downloadUrl,
            releaseUrl,
          });

          resolve({
            currentVersion: __APP_VERSION__,
            latestVersion,
            hasUpdate: isNewerVersion(latestVersion, __APP_VERSION__),
            downloadUrl,
            releaseUrl,
          });
        } catch {
          resolve(null);
        }
      },
      onerror: () => resolve(null),
      ontimeout: () => resolve(null),
    });
  });
}

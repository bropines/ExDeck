import type { GMCookie, GMCookieSetDetails, GMXhrDetails, GMXhrResponse } from '@/types/gm';

export function hasGMCookie(): boolean {
  return (
    typeof GM_cookie !== 'undefined' &&
    typeof GM_cookie.list === 'function' &&
    typeof GM_cookie.set === 'function'
  );
}

export function gmGetValue<T>(key: string, fallback: T): T {
  try {
    if (typeof GM_getValue !== 'function') return fallback;
    return GM_getValue<T>(key, fallback);
  } catch {
    return fallback;
  }
}

export function gmSetValue<T>(key: string, value: T): void {
  try {
    if (typeof GM_setValue === 'function') {
      GM_setValue<T>(key, value);
    }
  } catch {
    // Ignore storage failures in restricted sandboxes
  }
}

export function gmCopy(text: string): boolean {
  try {
    if (typeof GM_setClipboard === 'function') {
      GM_setClipboard(text);
      return true;
    }
  } catch {
    // Fall through
  }
  return false;
}

export function gmCookieList(details: {
  url?: string;
  domain?: string;
  name?: string;
}): Promise<GMCookie[] | null> {
  return new Promise((resolve) => {
    if (!hasGMCookie() || !GM_cookie) {
      resolve(null);
      return;
    }
    try {
      GM_cookie.list(details, (cookies, err) => {
        if (err || !Array.isArray(cookies)) {
          resolve(null);
          return;
        }
        resolve(cookies);
      });
    } catch {
      resolve(null);
    }
  });
}

export function gmCookieSet(details: GMCookieSetDetails): Promise<boolean> {
  return new Promise((resolve) => {
    if (!hasGMCookie() || !GM_cookie) {
      resolve(false);
      return;
    }
    try {
      GM_cookie.set(details, (err) => resolve(!err));
    } catch {
      resolve(false);
    }
  });
}

export function gmRequest(
  details: Omit<GMXhrDetails, 'onload' | 'onerror' | 'ontimeout'>,
): Promise<GMXhrResponse> {
  return new Promise((resolve, reject) => {
    if (typeof GM_xmlhttpRequest !== 'function') {
      reject(new Error('GM_xmlhttpRequest unavailable'));
      return;
    }
    GM_xmlhttpRequest({
      withCredentials: true,
      timeout: 15000,
      ...details,
      onload: (res) => resolve(res),
      onerror: () => reject(new Error('Network request failed')),
      ontimeout: () => reject(new Error('Request timed out')),
    });
  });
}

export function gmRegisterMenu(label: string, onClick: () => void): number | string | null {
  try {
    if (typeof GM_registerMenuCommand === 'function') {
      return GM_registerMenuCommand(label, onClick);
    }
  } catch {
    // Ignore
  }
  return null;
}

export function gmUnregisterMenu(id: number | string | null): void {
  if (id === null) return;
  try {
    if (typeof GM_unregisterMenuCommand === 'function') {
      GM_unregisterMenuCommand(id);
    }
  } catch {
    // Older script managers do not support unregistering
  }
}

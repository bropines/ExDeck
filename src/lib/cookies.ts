import type { LangCode } from './i18n';

export const STORAGE_KEY = 'eh_auth_guard_state_v1';
export const RETURN_URL_KEY = 'eh_auth_guard_return_url';
export const RELOAD_FLAG_KEY = 'eh_auth_guard_reloaded_once';
export const DISMISS_FLAG_KEY = 'eh_auth_guard_dismissed';

export const MANAGED_COOKIE_NAMES = [
  'ipb_member_id',
  'ipb_pass_hash',
  'igneous',
  'nw',
  'datatags',
] as const;

export type ManagedCookieName = (typeof MANAGED_COOKIE_NAMES)[number];

export interface AuthState {
  ipb_member_id: string;
  ipb_pass_hash: string;
  igneous: string;
  nw: string;
  datatags: string;
  autoReload: boolean;
  autoSyncEH: boolean;
  syncFromExHentai: boolean;
  autoOpenOnFail: boolean;
  lang: LangCode;
  lastUpdatedAt: number | null;
}

export type FailureReasonCode =
  | 'missing_credentials'
  | 'missing_igneous'
  | 'igneous_mystery'
  | 'sad_panda'
  | 'unauthenticated_page'
  | 'manual';

export interface DiagnosticSnapshot {
  reason: FailureReasonCode;
  summary: string;
  detail: string;
  host: string;
  gmCookieAvailable: boolean;
  currentCookies: Record<string, string>;
  restoredKeys: string[];
  syncedKeys: string[];
}

export type LoginResult =
  | { ok: true; state: AuthState; igneousFound: boolean }
  | { ok: false; needsBrowserLogin: boolean; message: string };

const DEFAULT_STATE: AuthState = {
  ipb_member_id: '',
  ipb_pass_hash: '',
  igneous: '',
  nw: '1',
  datatags: '1',
  autoReload: true,
  autoSyncEH: true,
  syncFromExHentai: true,
  autoOpenOnFail: true,
  lang: 'auto',
  lastUpdatedAt: null,
};

const BAD_IGNEOUS_VALUES = new Set([
  '',
  'mystery',
  'deleted',
  'null',
  'undefined',
]);

const MEMBER_ID_RE = /^\d{1,20}$/;
const PASS_HASH_RE = /^[a-f0-9]{16,128}$/i;

export function loadState(): AuthState {
  try {
    const raw = GM_getValue<Partial<AuthState>>(STORAGE_KEY, {});
    return { ...DEFAULT_STATE, ...(raw && typeof raw === 'object' ? raw : {}) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(patch: Partial<AuthState>): AuthState {
  const next: AuthState = {
    ...loadState(),
    ...patch,
    lastUpdatedAt: Date.now(),
  };
  GM_setValue(STORAGE_KEY, next);
  return next;
}

export function setPendingReturnUrl(url: string | null): void {
  GM_setValue(RETURN_URL_KEY, url || '');
}

export function getPendingReturnUrl(): string {
  try {
    return GM_getValue<string>(RETURN_URL_KEY, '') || '';
  } catch {
    return '';
  }
}

export function isValidIgneous(value: string | undefined | null): boolean {
  if (typeof value !== 'string') return false;
  return !BAD_IGNEOUS_VALUES.has(value.trim().toLowerCase());
}

export function isValidMemberId(value: string): boolean {
  return MEMBER_ID_RE.test(value.trim());
}

export function isValidPassHash(value: string): boolean {
  return PASS_HASH_RE.test(value.trim());
}

export function hasGMCookie(): boolean {
  return (
    typeof GM_cookie !== 'undefined' &&
    typeof GM_cookie.set === 'function' &&
    typeof GM_cookie.list === 'function'
  );
}

export function getCookieDomain(hostname = location.hostname): string {
  if (hostname.endsWith('exhentai.org')) return '.exhentai.org';
  if (hostname.endsWith('e-hentai.org')) return '.e-hentai.org';
  return hostname;
}

export function parseDocumentCookies(): Record<string, string> {
  const out: Record<string, string> = {};
  if (!document.cookie) return out;
  for (const part of document.cookie.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = val;
  }
  return out;
}

function listGMCookies(): Promise<Record<string, string> | null> {
  return new Promise((resolve) => {
    if (!hasGMCookie() || !GM_cookie) {
      resolve(null);
      return;
    }
    try {
      GM_cookie.list({ url: `${location.origin}/` }, (cookies, err) => {
        if (err || !Array.isArray(cookies)) {
          resolve(null);
          return;
        }
        const map: Record<string, string> = {};
        for (const c of cookies) {
          if (c && c.name) map[c.name] = c.value;
        }
        resolve(map);
      });
    } catch {
      resolve(null);
    }
  });
}

export async function readCurrentCookies(): Promise<Record<string, string>> {
  const gmMap = await listGMCookies();
  const docMap = parseDocumentCookies();
  return { ...docMap, ...(gmMap || {}) };
}

export function setCookieValue(
  name: string,
  value: string,
  domain = getCookieDomain(),
): Promise<boolean> {
  return new Promise((resolve) => {
    if (hasGMCookie() && GM_cookie) {
      try {
        GM_cookie.set(
          {
            url: `https://${location.hostname}/`,
            domain,
            name,
            value,
            path: '/',
            secure: true,
            sameSite: 'lax',
            expirationDate: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365,
          },
          (err) => resolve(!err),
        );
        return;
      } catch {
        // Fallback to document.cookie below
      }
    }

    const expires = new Date(
      Date.now() + 365 * 24 * 60 * 60 * 1000,
    ).toUTCString();
    document.cookie = `${name}=${value}; domain=${domain}; path=/; expires=${expires}; Secure; SameSite=Lax`;
    resolve(true);
  });
}

export async function applySavedCookies(
  state: AuthState = loadState(),
  targetDomain = getCookieDomain(),
): Promise<string[]> {
  const applied: string[] = [];
  const entries: Array<[string, string]> = [
    ['ipb_member_id', state.ipb_member_id],
    ['ipb_pass_hash', state.ipb_pass_hash],
    ['igneous', isValidIgneous(state.igneous) ? state.igneous : ''],
    ['nw', state.nw],
    ['datatags', state.datatags],
  ];

  await Promise.all(
    entries.map(async ([name, value]) => {
      if (!value) return;
      await setCookieValue(name, value, targetDomain);
      applied.push(name);
    }),
  );

  return applied;
}

function parseSetCookieHeaders(rawHeaders: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!rawHeaders) return out;
  for (const line of rawHeaders.split(/\r?\n/)) {
    const match = line.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);
    if (match) {
      out[match[1].trim()] = match[2].trim();
    }
  }
  return out;
}

function gmRequest(details: {
  method: 'GET' | 'POST';
  url: string;
  headers?: Record<string, string>;
  data?: string;
}): Promise<{ status: number; responseText: string; responseHeaders: string }> {
  return new Promise((resolve, reject) => {
    if (typeof GM_xmlhttpRequest !== 'function') {
      reject(new Error('GM_xmlhttpRequest unavailable'));
      return;
    }
    GM_xmlhttpRequest({
      ...details,
      withCredentials: true,
      timeout: 15000,
      onload: (res) =>
        resolve({
          status: res.status,
          responseText: res.responseText || '',
          responseHeaders: res.responseHeaders || '',
        }),
      onerror: () => reject(new Error('Network request failed')),
      ontimeout: () => reject(new Error('Request timed out')),
    });
  });
}

/**
 * Fetches a fresh igneous token from exhentai.org/uconfig.php using saved credentials.
 */
export async function fetchIgneous(
  memberId: string,
  passHash: string,
): Promise<string | null> {
  try {
    const res = await gmRequest({
      method: 'GET',
      url: 'https://exhentai.org/uconfig.php',
      headers: {
        Cookie: `ipb_member_id=${memberId}; ipb_pass_hash=${passHash}; nw=1`,
      },
    });
    const setCookies = parseSetCookieHeaders(res.responseHeaders);
    const candidate = setCookies.igneous;
    return isValidIgneous(candidate) ? candidate : null;
  } catch {
    return null;
  }
}

/**
 * Automates login against forums.e-hentai.org via GM_xmlhttpRequest.
 * Falls back cleanly if Cloudflare or a captcha challenge blocks the POST.
 */
export async function loginViaForum(
  username: string,
  password: string,
): Promise<LoginResult> {
  const user = username.trim();
  if (!user || !password) {
    return {
      ok: false,
      needsBrowserLogin: false,
      message: 'Введите логин и пароль',
    };
  }

  try {
    const form = new URLSearchParams({
      CookieDate: '1',
      b: 'd',
      bt: '1-1',
      UserName: user,
      PassWord: password,
      ipb_login_submit: 'Login!',
    });

    const res = await gmRequest({
      method: 'POST',
      url: 'https://forums.e-hentai.org/index.php?act=Login&CODE=01',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Origin: 'https://forums.e-hentai.org',
        Referer: 'https://forums.e-hentai.org/index.php?act=Login',
      },
      data: form.toString(),
    });

    // Cloudflare challenge or 403 block
    if (
      res.status === 403 ||
      res.status === 503 ||
      res.responseText.includes('cf-turnstile') ||
      res.responseText.includes('Just a moment...')
    ) {
      return {
        ok: false,
        needsBrowserLogin: true,
        message: 'Нужна проверка на форуме',
      };
    }

    const cookies = parseSetCookieHeaders(res.responseHeaders);
    const memberId = cookies.ipb_member_id || '';
    const passHash = cookies.ipb_pass_hash || '';

    if (!memberId || !passHash) {
      const hasError =
        res.responseText.includes('errorwrap') ||
        res.responseText.includes('Sorry, we could not find');
      return {
        ok: false,
        needsBrowserLogin: !hasError,
        message: hasError
          ? 'Неверный логин или пароль'
          : 'Войдите через форум',
      };
    }

    const igneous = await fetchIgneous(memberId, passHash);
    const patch: Partial<AuthState> = {
      ipb_member_id: memberId,
      ipb_pass_hash: passHash,
      nw: '1',
      datatags: '1',
    };
    if (igneous) patch.igneous = igneous;

    const next = saveState(patch);
    await applySavedCookies(next);

    return {
      ok: true,
      state: next,
      igneousFound: Boolean(igneous || isValidIgneous(next.igneous)),
    };
  } catch {
    return {
      ok: false,
      needsBrowserLogin: true,
      message: 'Ошибка сети',
    };
  }
}

export async function guardAndSync(): Promise<{
  state: AuthState;
  currentCookies: Record<string, string>;
  restoredKeys: string[];
  syncedKeys: string[];
}> {
  let state = loadState();
  const currentCookies = await readCurrentCookies();
  const host = location.hostname;
  const restoredKeys: string[] = [];
  const syncedKeys: string[] = [];

  if (
    state.autoSyncEH &&
    (host === 'e-hentai.org' || host === 'forums.e-hentai.org')
  ) {
    const patch: Partial<AuthState> = {};
    if (
      currentCookies.ipb_member_id &&
      currentCookies.ipb_member_id !== state.ipb_member_id
    ) {
      patch.ipb_member_id = currentCookies.ipb_member_id;
      syncedKeys.push('ipb_member_id');
    }
    if (
      currentCookies.ipb_pass_hash &&
      currentCookies.ipb_pass_hash !== state.ipb_pass_hash
    ) {
      patch.ipb_pass_hash = currentCookies.ipb_pass_hash;
      syncedKeys.push('ipb_pass_hash');
    }
    if (syncedKeys.length > 0) {
      state = saveState(patch);
    }
  }

  if (host === 'exhentai.org') {
    if (state.syncFromExHentai) {
      const exPatch: Partial<AuthState> = {};
      if (
        currentCookies.ipb_member_id &&
        isValidMemberId(currentCookies.ipb_member_id) &&
        currentCookies.ipb_member_id !== state.ipb_member_id
      ) {
        exPatch.ipb_member_id = currentCookies.ipb_member_id;
        syncedKeys.push('ipb_member_id');
      }
      if (
        currentCookies.ipb_pass_hash &&
        isValidPassHash(currentCookies.ipb_pass_hash) &&
        currentCookies.ipb_pass_hash !== state.ipb_pass_hash
      ) {
        exPatch.ipb_pass_hash = currentCookies.ipb_pass_hash;
        syncedKeys.push('ipb_pass_hash');
      }
      if (Object.keys(exPatch).length > 0) {
        state = saveState(exPatch);
      }
    }

    const curIgn = currentCookies.igneous;
    if (isValidIgneous(curIgn)) {
      if (curIgn !== state.igneous) {
        state = saveState({ igneous: curIgn });
        syncedKeys.push('igneous');
      }
    } else if (isValidIgneous(state.igneous)) {
      await setCookieValue('igneous', state.igneous, '.exhentai.org');
      restoredKeys.push('igneous');
    }

    for (const key of ['ipb_member_id', 'ipb_pass_hash', 'nw', 'datatags'] as const) {
      if (state[key] && currentCookies[key] !== state[key]) {
        await setCookieValue(key, state[key], '.exhentai.org');
        restoredKeys.push(key);
      }
    }
  }

  return { state, currentCookies, restoredKeys, syncedKeys };
}

export function looksLikeSadPanda(): boolean {
  if (location.hostname !== 'exhentai.org') return false;
  if (!document.body) return false;

  const text = (document.body.innerText || '').trim();
  const imgs = Array.from(document.querySelectorAll('img')).map(
    (img) => img.src || '',
  );
  if (imgs.some((src) => src.includes('kokomade') || src.includes('sadpanda'))) {
    return true;
  }
  return text.length === 0 && imgs.length <= 1;
}

export function looksUnauthenticatedPage(): boolean {
  const html = document.body?.innerHTML || '';
  if (location.hostname === 'forums.e-hentai.org') {
    return html.includes('Welcome Guest');
  }
  if (location.pathname.includes('bounce_login.php')) {
    return true;
  }
  return false;
}

export function detectFailureReason(
  state: AuthState,
  currentCookies: Record<string, string>,
): DiagnosticSnapshot | null {
  const host = location.hostname;
  const gmCookieAvailable = hasGMCookie();

  if (host === 'exhentai.org') {
    const curIgn = currentCookies.igneous || '';
    const hasCreds =
      Boolean(currentCookies.ipb_member_id || state.ipb_member_id) &&
      Boolean(currentCookies.ipb_pass_hash || state.ipb_pass_hash);

    if (looksLikeSadPanda()) {
      return {
        reason: 'sad_panda',
        summary: 'Сессия истекла',
        detail: '',
        host,
        gmCookieAvailable,
        currentCookies,
        restoredKeys: [],
        syncedKeys: [],
      };
    }

    if (!hasCreds) {
      return {
        reason: 'missing_credentials',
        summary: 'Нужен вход',
        detail: '',
        host,
        gmCookieAvailable,
        currentCookies,
        restoredKeys: [],
        syncedKeys: [],
      };
    }

    if (curIgn.toLowerCase() === 'mystery' || curIgn.toLowerCase() === 'deleted') {
      if (!isValidIgneous(state.igneous)) {
        return {
          reason: 'igneous_mystery',
          summary: 'Токен отклонён',
          detail: '',
          host,
          gmCookieAvailable,
          currentCookies,
          restoredKeys: [],
          syncedKeys: [],
        };
      }
    } else if (!curIgn && !isValidIgneous(state.igneous)) {
      return {
        reason: 'missing_igneous',
        summary: 'Нет токена',
        detail: '',
        host,
        gmCookieAvailable,
        currentCookies,
        restoredKeys: [],
        syncedKeys: [],
      };
    }
  }

  if (looksUnauthenticatedPage()) {
    return {
      reason: 'unauthenticated_page',
      summary: 'Нужен вход',
      detail: '',
      host,
      gmCookieAvailable,
      currentCookies,
      restoredKeys: [],
      syncedKeys: [],
    };
  }

  return null;
}

export function parseBulkCookieInput(
  raw: string,
): Partial<Record<ManagedCookieName, string>> {
  const trimmed = raw.trim();
  if (!trimmed) return {};

  const out: Partial<Record<ManagedCookieName, string>> = {};
  const allowed = new Set<string>(MANAGED_COOKIE_NAMES);

  // 1. JSON (Cookie-Editor array, { cookies: [...] }, or plain key/value object)
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      const list = Array.isArray(parsed)
        ? parsed
        : parsed &&
            typeof parsed === 'object' &&
            'cookies' in parsed &&
            Array.isArray((parsed as { cookies?: unknown }).cookies)
          ? (parsed as { cookies: unknown[] }).cookies
          : null;

      if (list) {
        for (const item of list) {
          if (
            item &&
            typeof item === 'object' &&
            'name' in item &&
            'value' in item &&
            typeof item.name === 'string' &&
            typeof item.value === 'string' &&
            allowed.has(item.name) &&
            item.value.trim()
          ) {
            out[item.name as ManagedCookieName] = item.value.trim();
          }
        }
        if (Object.keys(out).length > 0) return out;
      } else if (parsed && typeof parsed === 'object') {
        const record = parsed as Record<string, unknown>;
        for (const key of MANAGED_COOKIE_NAMES) {
          const val = record[key];
          if (typeof val === 'string' && val.trim()) {
            out[key] = val.trim();
          }
        }
        if (Object.keys(out).length > 0) return out;
      }
    } catch {
      // Fall through to Netscape / header / tolerant regex parsing
    }
  }

  // 2. Netscape cookies.txt (7 tab-separated columns, with optional #HttpOnly_ prefix)
  for (const rawLine of trimmed.split(/\r?\n/)) {
    let line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('#HttpOnly_')) {
      line = line.slice('#HttpOnly_'.length);
    } else if (line.startsWith('#')) {
      continue;
    }
    const cols = line.split('\t');
    if (cols.length >= 7) {
      const name = cols[5].trim();
      const val = cols[6].trim();
      if (allowed.has(name) && val) {
        out[name as ManagedCookieName] = val;
      }
    }
  }
  if (Object.keys(out).length > 0) return out;

  // 3. Tolerant scan: handles Cookie header, missing semicolons, spaces, newlines, commas, or ":"
  const cleaned = trimmed.replace(/^\s*cookie\s*:\s*/i, '');
  const pairRe =
    /(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'\}]+)["']?/gi;
  let match: RegExpExecArray | null;
  while ((match = pairRe.exec(cleaned)) !== null) {
    const key = match[1].toLowerCase() as ManagedCookieName;
    const val = match[2].trim();
    if (allowed.has(key) && val) {
      out[key] = val;
    }
  }

  return out;
}

export function buildCookieEditorJson(state: AuthState = loadState()): string {
  const expirationDate = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365;
  const items = [];
  for (const name of MANAGED_COOKIE_NAMES) {
    const value = state[name];
    if (!value) continue;
    if (name === 'igneous' && !isValidIgneous(value)) continue;
    items.push({
      domain: '.exhentai.org',
      expirationDate,
      hostOnly: false,
      httpOnly: false,
      name,
      path: '/',
      sameSite: 'lax',
      secure: true,
      session: false,
      value,
    });
  }
  return JSON.stringify(items, null, 2);
}

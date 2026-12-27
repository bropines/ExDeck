export const STORAGE_KEY = 'eh_auth_guard_state_v1';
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
  autoOpenOnFail: boolean;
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

const DEFAULT_STATE: AuthState = {
  ipb_member_id: '',
  ipb_pass_hash: '',
  igneous: '',
  nw: '1',
  datatags: '1',
  autoReload: true,
  autoSyncEH: true,
  autoOpenOnFail: true,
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

  // Pull valid credentials from e-hentai.org / forums.e-hentai.org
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

  // On exhentai.org: protect valid igneous from being overwritten with mystery/deleted
  if (host === 'exhentai.org') {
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
        summary: 'ExHentai returned an empty or blocked page',
        detail:
          'The server did not accept the current session cookies (Sad Panda / kokomade response). Provide valid credentials or update igneous.',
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
        summary: 'Missing session credentials',
        detail:
          'Neither ipb_member_id nor ipb_pass_hash is present in browser cookies or local userscript storage.',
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
          summary: `Server returned igneous=${curIgn}`,
          detail:
            'No valid fallback igneous is saved locally. Paste a working igneous cookie or obtain one from a permitted IP region.',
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
        summary: 'Missing igneous cookie',
        detail:
          'ExHentai requires a valid igneous cookie in addition to ipb_member_id and ipb_pass_hash.',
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
      summary: 'Session is not authenticated',
      detail:
        'The page indicates a guest or bounced login state. Sign in on forums.e-hentai.org or paste saved cookies below.',
      host,
      gmCookieAvailable,
      currentCookies,
      restoredKeys: [],
      syncedKeys: [],
    };
  }

  return null;
}

export function parseBulkCookieInput(raw: string): Partial<Record<ManagedCookieName, string>> {
  const trimmed = raw.trim();
  if (!trimmed) return {};

  // Cookie-Editor JSON array or plain object
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      const out: Partial<Record<ManagedCookieName, string>> = {};
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (
            item &&
            typeof item === 'object' &&
            'name' in item &&
            'value' in item &&
            typeof item.name === 'string' &&
            typeof item.value === 'string' &&
            (MANAGED_COOKIE_NAMES as readonly string[]).includes(item.name)
          ) {
            out[item.name as ManagedCookieName] = item.value.trim();
          }
        }
        return out;
      }
      if (parsed && typeof parsed === 'object') {
        const record = parsed as Record<string, unknown>;
        for (const key of MANAGED_COOKIE_NAMES) {
          const val = record[key];
          if (typeof val === 'string' && val.trim()) {
            out[key] = val.trim();
          }
        }
        return out;
      }
    } catch {
      // Fall through to raw Cookie header parsing
    }
  }

  const out: Partial<Record<ManagedCookieName, string>> = {};
  for (const part of trimmed.split(/[;\n]+/)) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (val && (MANAGED_COOKIE_NAMES as readonly string[]).includes(key)) {
      out[key as ManagedCookieName] = val;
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

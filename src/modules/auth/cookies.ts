import { gmCookieList, gmCookieSet } from '@/core/gm';
import { readModuleSlice, writeModuleSlice } from '@/core/storage';

export const AUTH_MODULE_ID = 'auth';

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
  lastUpdatedAt: number | null;
}

export const DEFAULT_AUTH_STATE: AuthState = {
  ipb_member_id: '',
  ipb_pass_hash: '',
  igneous: '',
  nw: '1',
  datatags: '1',
  autoReload: true,
  autoSyncEH: true,
  syncFromExHentai: true,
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

export function loadAuthState(): AuthState {
  return readModuleSlice<AuthState & Record<string, unknown>>(
    AUTH_MODULE_ID,
    DEFAULT_AUTH_STATE as AuthState & Record<string, unknown>,
  );
}

export function saveAuthState(patch: Partial<AuthState>): AuthState {
  return writeModuleSlice<AuthState & Record<string, unknown>>(
    AUTH_MODULE_ID,
    DEFAULT_AUTH_STATE as AuthState & Record<string, unknown>,
    { ...patch, lastUpdatedAt: Date.now() },
  );
}

export function isValidIgneous(value: string | undefined | null): boolean {
  if (typeof value !== 'string') return false;
  return !BAD_IGNEOUS_VALUES.has(value.trim().toLowerCase());
}

export function isValidMemberId(value: string | undefined | null): boolean {
  return typeof value === 'string' && MEMBER_ID_RE.test(value.trim());
}

export function isValidPassHash(value: string | undefined | null): boolean {
  return typeof value === 'string' && PASS_HASH_RE.test(value.trim());
}

export function isAuthCookieKey(key: string): boolean {
  return (
    key === 'ipb_member_id' || key === 'ipb_pass_hash' || key === 'igneous'
  );
}

export function parseDocumentCookies(raw = document.cookie): Record<string, string> {
  const out: Record<string, string> = {};
  if (!raw) return out;
  for (const part of raw.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(rawVal);
    } catch {
      out[key] = rawVal;
    }
  }
  return out;
}

export function parseSetCookieHeaders(rawHeaders: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!rawHeaders) return out;
  for (const line of rawHeaders.split(/\r?\n/)) {
    const match = line.match(/^set-cookie:\s*([^=;\s]+)=([^;]*)/i);
    if (!match) continue;
    const name = match[1]?.trim() ?? '';
    const value = match[2]?.trim() ?? '';
    if (!name || !value) continue;
    // Never overwrite a valid captured cookie with a deletion marker
    if (value.toLowerCase() === 'deleted' && out[name]) continue;
    out[name] = value;
  }
  return out;
}

export async function readCurrentCookies(
  url = `${location.origin}/`,
): Promise<Record<string, string>> {
  const gmCookies = await gmCookieList({ url });
  const gmMap: Record<string, string> = {};
  if (gmCookies) {
    for (const c of gmCookies) {
      if (c?.name) gmMap[c.name] = c.value;
    }
  }
  return { ...parseDocumentCookies(), ...gmMap };
}

export async function setCookieForDomain(
  name: string,
  value: string,
  domain: '.exhentai.org' | '.e-hentai.org',
): Promise<boolean> {
  const url = domain === '.exhentai.org' ? 'https://exhentai.org/' : 'https://e-hentai.org/';
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 365;

  const ok = await gmCookieSet({
    url,
    domain,
    name,
    value,
    path: '/',
    secure: true,
    sameSite: 'lax',
    expirationDate: exp,
  });
  if (ok) return true;

  // document.cookie can only write for the current domain family
  const curHost = location.hostname;
  const targetHost = domain.slice(1);
  if (curHost === targetHost || curHost.endsWith(`.${targetHost}`)) {
    const expires = new Date(exp * 1000).toUTCString();
    const encoded = encodeURIComponent(value);
    document.cookie = `${name}=${encoded}; domain=${domain}; path=/; expires=${expires}; Secure; SameSite=Lax`;
    return parseDocumentCookies()[name] === value;
  }
  return false;
}

/**
 * Always writes auth cookies explicitly to .exhentai.org (and member/pass to .e-hentai.org).
 * Fixes the bug where signing in from forums.e-hentai.org wrote igneous to .e-hentai.org.
 */
export async function applyAuthCookies(state: AuthState): Promise<string[]> {
  const tasks: Array<Promise<{ key: string; ok: boolean }>> = [];

  const exEntries: Array<[string, string]> = [
    ['ipb_member_id', isValidMemberId(state.ipb_member_id) ? state.ipb_member_id : ''],
    ['ipb_pass_hash', isValidPassHash(state.ipb_pass_hash) ? state.ipb_pass_hash : ''],
    ['igneous', isValidIgneous(state.igneous) ? state.igneous : ''],
    ['nw', state.nw],
    ['datatags', state.datatags],
  ];

  for (const [name, value] of exEntries) {
    if (!value) continue;
    tasks.push(
      setCookieForDomain(name, value, '.exhentai.org').then((ok) => ({
        key: name,
        ok,
      })),
    );
    if (name === 'ipb_member_id' || name === 'ipb_pass_hash') {
      tasks.push(
        setCookieForDomain(name, value, '.e-hentai.org').then((ok) => ({
          key: `eh:${name}`,
          ok,
        })),
      );
    }
  }

  const results = await Promise.all(tasks);
  return results.filter((r) => r.ok).map((r) => r.key);
}

/**
 * Parses JSON (Cookie-Editor array / object / { cookies: [...] }), Netscape cookies.txt,
 * HTTP Cookie header, or malformed space/comma/colon-delimited cookie strings.
 */
export function parseBulkCookieInput(
  raw: string,
): Partial<Record<ManagedCookieName, string>> {
  const trimmed = raw.trim();
  if (!trimmed) return {};

  const out: Partial<Record<ManagedCookieName, string>> = {};
  const allowed = new Set<string>(MANAGED_COOKIE_NAMES);

  // 1. JSON formats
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
      // Fall through to Netscape / header / tolerant regex
    }
  }

  // 2. Netscape cookies.txt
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
      const name = cols[5]?.trim() ?? '';
      const val = cols[6]?.trim() ?? '';
      if (allowed.has(name) && val) {
        out[name as ManagedCookieName] = val;
      }
    }
  }
  if (Object.keys(out).length > 0) return out;

  // 3. Tolerant scan (missing semicolons, spaces, newlines, commas, ":" instead of "=")
  const cleaned = trimmed.replace(/^\s*cookie\s*:\s*/i, '');
  const pairRe =
    /(?:^|[\s;,:"'])(ipb_member_id|ipb_pass_hash|igneous|nw|datatags)\s*[:=]\s*["']?([^\s;,"'}]+)["']?/gi;
  let match: RegExpExecArray | null;
  while ((match = pairRe.exec(cleaned)) !== null) {
    const key = match[1]?.toLowerCase() as ManagedCookieName | undefined;
    const val = match[2]?.trim() ?? '';
    if (key && allowed.has(key) && val) {
      out[key] = val;
    }
  }

  return out;
}

export function buildCookieEditorJson(state: AuthState = loadAuthState()): string {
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

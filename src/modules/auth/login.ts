import { gmCookieList, gmRequest } from '@/core/gm';
import { readStored, writeStored } from '@/core/storage';
import { isAllowedOriginUrl } from '@/core/router';
import type { UiKey } from '@/i18n';
import {
  applyAuthCookies,
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  parseSetCookieHeaders,
  saveAuthState,
  type AuthState,
} from './cookies';

const RETURN_URL_KEY = 'mod.auth.returnUrl';

export type LoginResult =
  | { ok: true; state: AuthState; igneousFound: boolean }
  | { ok: false; needsBrowserLogin: boolean; messageKey: UiKey };

export function setPendingReturnUrl(url: string | null): void {
  if (!url || !isAllowedOriginUrl(url)) {
    writeStored(RETURN_URL_KEY, '');
    return;
  }
  writeStored(RETURN_URL_KEY, url);
}

export function getPendingReturnUrl(): string {
  const raw = readStored<string>(RETURN_URL_KEY, '');
  return raw && isAllowedOriginUrl(raw) ? raw : '';
}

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
    if (isValidIgneous(candidate)) return candidate ?? null;

    // Fallback: inspect GM_cookie jar in case redirect stripped Set-Cookie
    const gmCookies = await gmCookieList({
      url: 'https://exhentai.org/',
      name: 'igneous',
    });
    const fromJar = gmCookies?.find((c) => c.name === 'igneous')?.value;
    return isValidIgneous(fromJar) ? fromJar ?? null : null;
  } catch {
    return null;
  }
}

export async function loginViaForum(
  username: string,
  password: string,
): Promise<LoginResult> {
  const user = username.trim();
  if (!user || !password) {
    return {
      ok: false,
      needsBrowserLogin: false,
      messageKey: 'auth.msg.enterCreds',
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

    if (
      res.status === 403 ||
      res.status === 503 ||
      res.responseText.includes('cf-turnstile') ||
      res.responseText.includes('Just a moment...')
    ) {
      return {
        ok: false,
        needsBrowserLogin: true,
        messageKey: 'auth.msg.verifyOnForum',
      };
    }

    const fromHeaders = parseSetCookieHeaders(res.responseHeaders);
    let memberId = fromHeaders.ipb_member_id ?? '';
    let passHash = fromHeaders.ipb_pass_hash ?? '';

    // Fallback to GM_cookie.list if redirects hid Set-Cookie headers
    if (!isValidMemberId(memberId) || !isValidPassHash(passHash)) {
      const jar = await gmCookieList({ url: 'https://forums.e-hentai.org/' });
      if (jar) {
        const jarId = jar.find((c) => c.name === 'ipb_member_id')?.value ?? '';
        const jarHash = jar.find((c) => c.name === 'ipb_pass_hash')?.value ?? '';
        if (isValidMemberId(jarId)) memberId = jarId;
        if (isValidPassHash(jarHash)) passHash = jarHash;
      }
    }

    if (!isValidMemberId(memberId) || !isValidPassHash(passHash)) {
      const hasError =
        res.responseText.includes('errorwrap') ||
        res.responseText.includes('Sorry, we could not find');
      return {
        ok: false,
        needsBrowserLogin: !hasError,
        messageKey: hasError ? 'auth.msg.badCreds' : 'auth.msg.verifyOnForum',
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

    const next = saveAuthState(patch);
    await applyAuthCookies(next);

    return {
      ok: true,
      state: next,
      igneousFound: Boolean(igneous || isValidIgneous(next.igneous)),
    };
  } catch {
    return {
      ok: false,
      needsBrowserLogin: true,
      messageKey: 'auth.msg.networkError',
    };
  }
}

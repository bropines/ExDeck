# ExHentai Auth Guard

[![CI](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml/badge.svg)](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/bropines/exhentai-auth-userscript?label=release)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)
[![Size](https://img.shields.io/github/size/bropines/exhentai-auth-userscript/src/lib/cookies.ts?label=core)](https://github.com/bropines/exhentai-auth-userscript/tree/main/src)

Minimal Tampermonkey userscript for ExHentai / E-Hentai authentication, session persistence, and `igneous=mystery` protection.

## Install

[![Install with Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js)
[![Download Release](https://img.shields.io/badge/Releases-Latest-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click **Install** above.
3. Optional: enable **Allow in Incognito** in Tampermonkey extension settings to sync saved credentials between normal and incognito windows.

If the intermediate Tampermonkey install page does not redirect automatically, open the Tampermonkey Dashboard, create a new script, and paste the contents of `exhentai-auth.user.js` from the latest release.

## Features

- **Compact corner status indicator** (`12px` dot, bottom-right)
  - Green dot: session active.
  - Orange dot: sign-in required or cookie error detected.
  - Click to toggle the `248px` login popover (rendered inside an isolated Shadow DOM with explicit `px` sizing).
- **Automated sign-in**
  - Direct forum login via `GM_xmlhttpRequest` (`forums.e-hentai.org/index.php?act=Login&CODE=01`) followed by automatic `igneous` fetch from `exhentai.org/uconfig.php`.
  - Graceful fallback to browser login page when Cloudflare or a captcha challenge blocks direct POST, with automatic return back to ExHentai after login.
- **JHenTai-style cookie guard**
  - Rejects `igneous=mystery` / `igneous=deleted` overwrites and keeps the last valid token in `GM_setValue`.
  - Uses `GM_cookie` when available and falls back to `document.cookie`.
  - Applies a dark backdrop fallback on `exhentai.org` when signed out or blocked (no white flash).
- **Cross-domain & incognito sync**
  - Optional sync from `e-hentai.org`, `forums.e-hentai.org`, and `exhentai.org` (each toggleable inside **Расширенные настройки**).
- **Clean UI & progressive disclosure**
  - Primary view shows only login/password and submit.
  - Raw cookie fields (`ipb_member_id`, `ipb_pass_hash`, `igneous`), Cookie-Editor JSON import/export, and toggles stay collapsed under **Расширенные настройки**.

## Tampermonkey Menu Commands

| Command | Action |
| --- | --- |
| `Вход и настройки` | Opens the login / settings popover |
| `Восстановить сессию` | Re-applies stored cookies and reloads |
| `Копировать JSON` | Copies session cookies in Cookie-Editor JSON format |
| `Открыть E-Hentai` / `Открыть ExHentai` | Switches host while keeping the current path |

## Development

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run typecheck
bun run build
```

The single-file userscript is emitted to `dist/exhentai-auth.user.js` with the `// ==UserScript==` header injected at build time.

### Project Structure

```text
src/
  components/AuthDialog.tsx   Compact popover login UI and status dot
  lib/cookies.ts              Forum login, igneous fetch, cookie guard & sync
  styles/globals.css          Semantic @apply styles with explicit px sizing
  types/gm.d.ts               Tampermonkey GM_* type declarations
  main.tsx                    Shadow DOM mount, menu commands, auto-return flow
vite.config.ts                IIFE bundle + userscript banner plugin
.github/workflows/build.yml   CI typecheck, build, artifact & tag releases
```

## CI & Releases

- Every push and pull request runs `bun run typecheck` and `bun run build` and uploads `exhentai-auth.user.js` as a workflow artifact.
- Pushing a `v*` tag automatically creates a GitHub Release with `exhentai-auth.user.js` attached.

## Limitations

Userscripts run inside the browser sandbox and cannot spoof `CF-Connecting-IP` or intercept `Set-Cookie` HTTP response headers before the browser stores them. A future full browser extension (MV3 / Firefox) can handle `Set-Cookie` filtering via `declarativeNetRequest` / `webRequest` and optionally pair with a local helper for direct origin requests.

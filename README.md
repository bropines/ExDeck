# ExHentai Auth Guard (Userscript)

Tampermonkey userscript built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui-style components inside an isolated Shadow DOM.

## Features

- Persistent storage of `ipb_member_id`, `ipb_pass_hash`, `igneous`, `nw`, and `datatags` in Tampermonkey (`GM_setValue`).
- Ignores `igneous=mystery` and `igneous=deleted` overwrites and restores the last valid token (same core idea used in JHenTai).
- Uses `GM_cookie` when enabled in Tampermonkey and automatically falls back to `document.cookie`.
- Syncs `ipb_member_id` and `ipb_pass_hash` when visiting `e-hentai.org` or `forums.e-hentai.org`.
- Automatically opens a recovery login dialog when missing credentials, `igneous=mystery`, Sad Panda, or guest forum pages are detected.
- Bulk import supports both raw `Cookie` header strings and Cookie-Editor JSON exports.
- One-click Cookie-Editor JSON copy, cookie restore, and `e-hentai.org` / `exhentai.org` route switching via Tampermonkey menu commands.

## Design Principles

The dialog layout follows Material Design 3 dark surface hierarchy and Google People + AI Guidebook (PAIR) principles:

- Clear mental model with familiar form controls and zero decorative noise.
- Transparent cookie state (`page`, `backed up`, `rejected`, `missing`) explaining why the dialog opened.
- User autonomy: never silently overwrites valid tokens, keeps automation toggles explicit, and allows dismissing or exporting at any time.
- Inline validation and clear recovery actions instead of opaque error states.

## Install

Download `exhentai-auth.user.js` from the latest [GitHub Release](https://github.com/bropines/exhentai-auth-userscript/releases/latest) and open it with Tampermonkey, or build it locally from source.

## Development

```bash
bun install
bun run build
```

The compiled userscript is emitted to `dist/exhentai-auth.user.js`. Load it in Tampermonkey to install.

## CI / Releases

- Every push and pull request runs typecheck and Vite build via `.github/workflows/build.yml` and uploads `exhentai-auth.user.js` as a build artifact.
- Pushing a `v*` tag automatically publishes a GitHub Release with `exhentai-auth.user.js` attached.

## Roadmap for Full Extension

Tampermonkey cannot spoof `CF-Connecting-IP` or intercept `Set-Cookie` HTTP response headers before the browser stores them. A future browser extension (MV3 / Firefox) can move cookie protection to `declarativeNetRequest` / `webRequest` and optionally pair with a local helper for direct origin checks against `s.exhentai.org`.

# ExHentai Auth Guard

[![CI](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml/badge.svg)](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/bropines/exhentai-auth-userscript?label=release)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)
[![UI Kit](https://img.shields.io/badge/ui--kit-pinus--ui--kit%20v0.10.0-18181b)](https://github.com/bropines/pinus-ui-kit)

Modular Tampermonkey userscript for ExHentai / E-Hentai built on [pinus-ui-kit](https://github.com/bropines/pinus-ui-kit) (zero runtime framework dependencies, CSSOM-only, `px`-only sizing, isolated Shadow DOM).

## Install

[![Install with Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://github.com/bropines/exhentai-auth-userscript/releases/latest/download/exhentai-auth.user.js)
[![Download Release](https://img.shields.io/badge/Releases-Latest-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click **Install** above.
3. Optional: enable **Allow in Incognito** in Tampermonkey extension settings to sync saved credentials and tag bookmarks between normal and incognito windows.

## Modules

Every feature is registered as an `EhxModule` in `src/modules/index.ts` and can be toggled live from the **Settings & Modules** dialog without reloading:

- **`auth` (Core — Auth & Cookie Guard)**
  - `12px` status dot in the bottom-right corner (green when signed in, orange when sign-in is needed).
  - Automated forum login via `GM_xmlhttpRequest` + `igneous` fetch from `exhentai.org/uconfig.php`, with browser-login fallback and automatic return URL.
  - JHenTai-style cookie guard: rejects `igneous=mystery` / `deleted`, persists valid tokens in `GM_setValue`, syncs across `e-hentai.org`, `forums.e-hentai.org`, and `exhentai.org` (each toggleable).
  - Tolerant cookie import: Cookie-Editor JSON, Netscape `cookies.txt` (`#HttpOnly_`), HTTP `Cookie` header, and malformed strings without semicolons.
  - Dark backdrop fallback on `exhentai.org` when signed out.
- **`ui.shadcn` (ExHentai shadcn/ui Overhaul)**
  - Scoped to `html[data-ehx-ui~="shadcn"]` with zero `!important` rules — disabling immediately restores the original site.
  - 11 theme presets (`zinc`, `dark`, `midnight`, `dim`, `nord`, `dusk`, `forest`, `rose`, `coffee`, `sepia`, `paper`), 8 accent colors, and 4 corner radius presets (`sharp`, `small`, `default`, `round`).
  - Syncs the Shadow DOM overlay theme (`#ehx-root`) with the selected site theme.
  - Restyles top nav, search box, category filters, pagination, gallery tables/cards, gallery detail, reader, and `uconfig.php`.
- **`search.tagSuggest` (Tag Autocomplete & Bookmarks)**
  - Clean-room autocomplete anchored to `input[name="f_search"]` on list/favorites/tag pages.
  - Uses `POST /api.php` (`tagsuggest`) with 300ms debounce and 24h TTL LRU cache.
  - Short namespace expansion (`a:`, `c:`, `co:`, `f:`, `g:`, `l:`, `m:`, `x:`/`mix:`, `o:`, `p:`, `r:`, `t:`), operators (`-`, `~`), master-tag alias hints, keyboard navigation, and up to 50 GM-synced tag bookmarks.

## Settings & i18n

- Open via the **Settings** button inside the corner popover or the `Settings & Modules` Tampermonkey menu command.
- Supports **Auto / RU / EN** with live switching (updates dialogs and Tampermonkey menu commands immediately).
- Built-in `@updateURL` / `@downloadURL` + 24h cached GitHub Releases update check.

## Development

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run typecheck
bun test
bun run build
```

Output: `dist/exhentai-auth.user.js`.

```text
src/
  index.ts                   Entry point (@run-at document-start)
  core/                      Module registry (Kahn sort), router, GM wrappers, JSON-safe storage, updater
  i18n/                      Auto / RU / EN dictionaries
  ui/
    kit.ts                   Single facade over pinus-ui-kit (prefix: ehx)
    settings.ts              Unified Settings & Modules Hub (Appearance + Modules tabs)
  modules/
    index.ts                 BUILTIN_MODULES registry
    auth/                    Login, cookie guard, detection, dock panel
    shadcnSite/              scopeCss, palette presets, ExHentai shadcn stylesheet
    tagSuggest/              Namespace parser, tagsuggest API + TTL cache, bookmarks, dropdown
tests/
  core.test.ts               Cookie import, validators, router, updater, registry tests
  tagSuggest.test.ts         Namespace expansion, token extraction, tagsuggest parser tests
```

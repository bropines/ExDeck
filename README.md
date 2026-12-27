# ExHentai Suite

[![CI](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml/badge.svg)](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/bropines/exhentai-auth-userscript?label=release)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)
[![UI Kit](https://img.shields.io/badge/ui--kit-pinus--ui--kit%20v0.10.0-18181b)](https://github.com/bropines/pinus-ui-kit)

Modular Tampermonkey userscript for ExHentai / E-Hentai built on [pinus-ui-kit](https://github.com/bropines/pinus-ui-kit) (zero runtime framework dependencies, CSSOM-only, `px`-only sizing, isolated Shadow DOM).

## Install

[![Install with Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exhentai-auth.user.js)
[![Download Release](https://img.shields.io/badge/Releases-Latest-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click **Install** above (`raw.githubusercontent.com` serves `exhentai-auth.user.js` directly without `Content-Disposition: attachment` so Tampermonkey intercepts it in one click).
3. Optional: enable **Allow in Incognito** in Tampermonkey extension settings to sync saved credentials, visited history, filters, and tag bookmarks between normal and incognito windows.

### Optional: No-flash preload UserStyle (Stylus / AdGuard)

To eliminate the brief unstyled flash before Tampermonkey injects on slow connections, install the companion UserStyle:

- **Direct install:** [`ehx-preload.user.css`](https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/extras/ehx-preload.user.css)

It holds a dark `#09090b` backdrop with a subtle `2px` top loading bar until the userscript sets `data-ehx-ready` on `<html>`, with a `1.2s` CSS failsafe so pages always reveal even if the userscript is disabled.

## Modules

Every feature is registered as an `EhxModule` in `src/modules/index.ts` and can be toggled live from the **Settings & Modules** dialog without reloading:

- **`auth` (Core — Auth & Session)**
  - `28x28px` hit target with `12px` status dot in any configurable corner (green when signed in, orange when sign-in is needed).
  - Calm **Quick Hub** popover when signed in; immediate login form when signed out.
  - Automated forum login via `GM_xmlhttpRequest` + `igneous` fetch from `exhentai.org/uconfig.php`, with browser-login fallback and validated return URL.
  - JHenTai-style cookie guard: rejects `igneous=mystery` / `deleted`, persists valid tokens in `GM_setValue`, syncs across `e-hentai.org`, `forums.e-hentai.org`, and `exhentai.org`.
  - Tolerant cookie import: Cookie-Editor JSON, Netscape `cookies.txt` (`#HttpOnly_`), HTTP `Cookie` header, and malformed strings without semicolons.
  - Dark backdrop fallback on `exhentai.org` when signed out.
- **`ui.shadcn` (Shadcn UI Theme)**
  - Scoped to `html[data-ehx-ui~="shadcn"]` with zero `!important` rules — disabling immediately restores the original site.
  - 12 theme presets (`zinc`, `slate`, `dark`, `midnight`, `dim`, `nord`, `dusk`, `forest`, `rose`, `coffee`, `sepia`, `paper`), 8 accent colors, and 4 corner radius presets (`2px`, `5px`, `8px`, `12px`).
  - Syncs the Shadow DOM overlay theme (`#ehx-root`) with the selected site theme.
  - Covers top nav, search box, category filters, pagination, all 5 gallery list modes, gallery detail, reader, MPV, `mytags`, `torrents.php`, `favorites.php`, and `uconfig.php`.
- **`search.tagSuggest` (Tag Autocomplete & Bookmarks)**
  - Clean-room autocomplete and interactive **Tag Chips Bar** (`pinus-ui-kit` `chip()`) anchored to `input[name="f_search"]` on list and favorites pages.
  - Uses `POST /api.php` (`tagsuggest`) with 300ms debounce, configurable TTL LRU cache (1d / 7d / 30d), and cache clearing.
  - Short namespace aliases (`a:`, `c:`, `co:`, `f:`, `g:`, `l:`, `m:`, `x:`/`mix:`, `o:`, `p:`, `r:`, `t:`), qualifiers (`tg:`, `wk:`, `tt:`, `up:`, `upd:`, `gd:`, `cm:`, `fv:`), operators (`-`, `~`), master-tag alias hints, `Alt+B` bookmarking, and up to 50 GM-synced tag bookmarks.
- **`gallery.tracker` (Tracker & Filters)**
  - Clean-room port of `EhxVisited` + `E-Hentai - UX Tweaks`: GM-synced `visited`, `hidden`, and `downloaded` stores across incognito.
  - Control bar above `.itg` with counts, quick toggles, paginated History modal (`gdata` live metadata), and throttled batch opening.
  - Regex filters for title, uploader, and tags, minimum pages/rating limits, soft-hide dimming, and hover tag preview popup on non-Extended views.
- **`gallery.autopager` (Autopager & Perks)**
  - Clean-room port of `Super_preloaderPlus_one_New` + `Unlock Hath Perks`: infinite scroll with background prefetch, page separator bars, pause/resume, optional live URL updates, and lazy gallery thumbnails with a floating **Comments / Resume** pill.
  - Built-in **Full Width** layout toggle and **Ads-Be-Gone** (`juicyads` iframe hiding).
- **`gallery.enhancer` (Page Enhancer)**
  - Clean-room port of `Exhentai Enhancer` + `LOLICON` + `Mayriad's EH Master Script`: quick 10-category favorites picker with inline note, in-page archive/torrent/favorites dialogs, `Copy Magnet`, single-torrent direct download, thumbnail hover preview with zoom/drag, comment URL linkification & user/keyword hiding, alternative fav/rating ratio badge, MPV fit/keyboard enhancements, Japanese tab title, extra `#nb` links, jump top/bottom buttons, keyboard navigation (`J`/`K`, arrows), `Alt+click` gallery tag search, and daily Dawn reward check.
- **`favorites.export` (Favorites Export)**
  - Clean-room port of `Sadpanda Save/Export All Favorites`: crawls all pages across all 5 display modes with retry queue, silent AudioContext anti-throttle, live progress/log modal, and TXT/JSON/CSV export.

## Settings & i18n

- 4-tab Settings Hub (**Appearance**, **Modules**, **Filters & Tracker**, **Tools**) with in-place updates, live preview strip, and 4-corner dock positioning.
- Supports **Auto / RU / EN** with live switching (updates dialogs, dropdowns, and Tampermonkey menu commands immediately).
- Built-in `@updateURL` / `@downloadURL` + 24h cached GitHub Releases update check.

## Development

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run typecheck
bun test
bun run build
```

Output: `dist/exhentai-auth.user.js` (committed copy at repo root: `exhentai-auth.user.js`).

```text
src/
  index.ts                   Entry point (@run-at document-start)
  core/                      Module registry (Kahn sort), router, priority queue, API layer, GM wrappers, storage, updater
  i18n/                      Auto / RU / EN dictionaries
  ui/                        pinus-ui-kit facade, surface coordinator, 4-tab Settings Hub
  modules/
    index.ts                 BUILTIN_MODULES registry
    auth/                    Login, cookie guard, detection, 4-corner dock Quick Hub
    shadcnSite/              scopeCss, 12-preset palette, ExHentai shadcn stylesheet
    tagSuggest/              Parser, qualifiers, tagsuggest API + TTL cache, bookmarks, chip bar
    tracker/                 Visited/hidden/downloaded stores, regex filters, history modal, tag preview
    autopager/               Infinite list scroll, prefetch, gallery thumbs with comment pause, perks
    enhancer/                Quick fav, in-page popups, magnet copy, hover preview, comments, MPV, nav
    favExport/               Favorites parser, throttled crawler, export modal (TXT/JSON/CSV)
tests/                       bun:test suites for core, tagSuggest, tracker, autopager, enhancer, favExport
```

# ExDeck

[![CI](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml/badge.svg)](https://github.com/bropines/exhentai-auth-userscript/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/bropines/exhentai-auth-userscript?label=release)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)
[![UI Kit](https://img.shields.io/badge/ui--kit-pinus--ui--kit%20v0.11.0-18181b)](https://github.com/bropines/pinus-ui-kit)

Modular Tampermonkey userscript suite & UI overhaul for ExHentai / E-Hentai built on [pinus-ui-kit](https://github.com/bropines/pinus-ui-kit) (zero runtime framework dependencies, CSSOM-only, `px`-only sizing, isolated Shadow DOM, 100% reversible).

## Install

[![Install with Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/exdeck.user.js)
[![Install Stylus Preload](https://img.shields.io/badge/Install-Stylus%20Preload-00B4AB?style=for-the-badge&logo=stylus&logoColor=white)](https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/extras/ehx-preload.user.css)
[![Download Release](https://img.shields.io/badge/Releases-Latest-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bropines/exhentai-auth-userscript/releases/latest)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click **Install** above (`raw.githubusercontent.com` serves `exdeck.user.js` directly for one-click installation).
3. Optional: install the companion **[Stylus No-Flash Preload UserStyle](https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/extras/ehx-preload.user.css)** to eliminate the unstyled flash before Tampermonkey injects.
4. Optional: enable **Allow in Incognito** in Tampermonkey settings to sync credentials, visited history, filters, and tag bookmarks across normal and incognito windows.

## Modules

Every feature is an `EhxModule` in `src/modules/index.ts` and can be toggled live from the **Settings & Modules** hub without reloading:

- **`auth` (Core — Auth & Session)**
  - `28x28px` status dock in any configurable corner (green signed in / orange sign-in needed).
  - Automated forum login via `GM_xmlhttpRequest` + `igneous` fetch, tolerant cookie import (Cookie-Editor JSON, Netscape `cookies.txt`, raw `Cookie` header), and cookie guard rejecting `mystery`/`deleted`.
- **`app.shell` (Soft Navigation / SPA Shell)**
  - In-place `softNavigate()` transitions across Front Page, Watched, Popular, Favorites, Torrents, Settings, My Tags, and Gallery pagination (`table.ptt` / `table.ptb` capture-phase interception) with LRU cache and scroll restoration.
- **`ui.shadcn` (Shadcn UI Theme & Redesign)**
  - Scoped to `html[data-ehx-ui~="shadcn"]` — disabling cleanly restores native ExHentai.
  - 12 theme presets, 8 accent colors, 4 corner radii, modular CSS under `src/modules/shadcnSite/styles/`.
  - Complete overhaul for `#nb`, `#searchbox`, gallery hero & dead-center `.ehx-gtoolbar`, `#formdiv` comment composer, Favorites, Uploads, MyTags, Torrents, Settings (`uconfig.php`), and the `/s/...` single-image reader page (with fit modes, `Ctrl+Wheel` zoom, Lens translate, and collapsible filmstrip).
- **`gallery.reader` (Lightbox Reader + Chrome Lens + IndexedDB Cache)**
  - Built on native `pinus-ui-kit` `lightbox()` preserving transparent backdrop, floating counter/toolbar, hero animation, and thumbnail strip.
  - Reading modes: **Single**, **Double-page spread** (`+1` offset, auto-single wide scans, RTL), **Vertical Scroll**, and **Horizontal Scroll** — with strict 1-by-1 anti-ban lazy loading (`lookahead = 0` in `Safe`).
  - **ComicRead-style IndexedDB blob cache** (`ehx-reader-cache`, 80 entries / 80 MB / 7-day TTL) + session metadata cache (`showkey` & resolved URLs).
  - **Chrome Lens image translator** with full Manga & Bubble settings (bubble shape fit, box growth, horizontal reflow, vertical text, patch/hull erasing, outline scale, fonts, colors, supersample, webtoon tiling), **live in-viewer display panel**, and **Peek Original** (hold `` ` ``).
- **`core.translate` (7-Provider Text Translator for Comments)**
  - Keyless **Google**, **Yandex**, **Lara**, **DeepL Free**, plus **OpenAI-compatible** (with presets for OpenAI, Gemini, OpenRouter, DeepSeek, Groq, Mistral, Ollama, LM Studio), **Gemini**, and **DeepL API** with automatic fallback chain and `<think>` stripping.
- **`search.tagSuggest` (Tag Autocomplete & Bookmarks)**
  - Clean-room autocomplete using `POST /api.php` (`tagsuggest`), interactive **Tag Chips Bar**, short namespace aliases, qualifiers, operators (`-`, `~`), TTL cache, and GM-synced bookmarks (`Alt+B`).
- **`gallery.tracker` (Tracker & Filters)**
  - GM-synced `visited`, `hidden`, and `downloaded` stores, Shift+Click range selection (Tracker & Favorites), history modal, regex filters (title, uploader, tags), and min pages/rating limits.
- **`gallery.autopager` (Autopager & Perks)**
  - Infinite list scroll & lazy gallery thumbnails with prefetch, pause/resume, full-width toggle, and ads-be-gone.
- **`gallery.enhancer` (Page Enhancer)**
  - Quick Favorites picker, redesigned in-page **Torrents modal** (`#ett` 3×2 grid + list view pills), **inline `.torrent` & `Magnet` buttons** on `/torrents.php` with quick toggle, clickable tags & inline copy button (`⧉`) + right-click copy, hover preview, comment URL linkification & translation, fav/rating ratio badge, MPV enhancements, keyboard nav (`J`/`K`), and daily Dawn reward.
- **`favorites.export` (Favorites Export)**
  - Crawls all favorites pages across all 5 display modes with retry queue and exports TXT / JSON / CSV.

## Anti-Ban & Rate Limiting

All ExHentai / E-Hentai requests flow through `src/core/queue.ts` (`queuedRequest`, `maxConcurrent: 1`, `Safe` / `Balanced` / `Fast` profiles, jitter, cross-tab sync, and automatic exponential backoff on `429`/`503`/`509`/ban notices).

## Development

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run typecheck
bun test
bun run build
```

Output: `dist/exdeck.user.js` (committed copy at repo root: `exdeck.user.js`).

## Credits & Inspirations

ExDeck builds upon and credits the following open-source projects and userscripts:

- **[pinus-ui-kit](https://github.com/bropines/pinus-ui-kit)** — Zero-dependency UI kit, `lightbox()`, `zoomCanvas`, `dialog()`, `sideTabs()`, and design tokens.
- **[chrome-lens-userscript](https://github.com/bropines/chrome-lens-userscript)** — Vendored Chrome Lens OCR & Manga speech-bubble translation renderer (`src/vendor/lens/`).
- **[kemono-download-button](https://github.com/bropines/kemono-download-button)** — Live Lens display panel design, smooth `wheelPager`, and 7-provider text translator architecture.
- **[ComicReadScript](https://github.com/hymbz/ComicReadScript)** — Dual-page spread, scroll reading modes, and persistent image caching inspiration.
- **[e-hentai-helper-suite](https://github.com/ciccabanana/e-hentai-helper-suite)** — Complete tag autocomplete qualifiers and alias conventions.
- **JHenTai** — Cookie guard semantics (`igneous` validation & cross-domain sync).
- **EhxVisited** & **E-Hentai - UX Tweaks** — Visited/hidden tracking and regex filter concepts.
- **Super_preloaderPlus_one_New** & **Unlock Hath Perks** — Autopager and full-width/ad-hiding perks.
- **Exhentai Enhancer**, **LOLICON**, & **Mayriad's EH Master Script** — Quick favorites, magnet copy, comment linkification, and keyboard navigation ideas.
- **Sadpanda Save/Export All Favorites** — Favorites crawler & TXT/JSON/CSV export concept.

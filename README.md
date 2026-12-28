# ExDeck

[![CI](https://github.com/bropines/ExDeck/actions/workflows/build.yml/badge.svg)](https://github.com/bropines/ExDeck/actions/workflows/build.yml)
[![Release](https://img.shields.io/github/v/release/bropines/ExDeck?label=release)](https://github.com/bropines/ExDeck/releases/latest)
[![UI Kit](https://img.shields.io/badge/ui--kit-pinus--ui--kit%20v0.11.0-18181b)](https://github.com/bropines/pinus-ui-kit)

Modular Tampermonkey userscript suite & UI overhaul for ExHentai / E-Hentai built on [pinus-ui-kit](https://github.com/bropines/pinus-ui-kit) (zero runtime framework dependencies, CSSOM-only, `px`-only sizing, isolated Shadow DOM, 100% reversible).

## Install

[![Install with Tampermonkey](https://img.shields.io/badge/Install-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://github.com/bropines/ExDeck/releases/latest/download/exdeck.user.js)
[![Install Stylus Preload](https://img.shields.io/badge/Install-Stylus%20Preload-00B4AB?style=for-the-badge&logo=stylus&logoColor=white)](https://github.com/bropines/ExDeck/releases/latest/download/ehx-preload.user.css)
[![Download Release](https://img.shields.io/badge/Releases-Latest-18181b?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bropines/ExDeck/releases/latest)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or Violentmonkey).
2. Click **Install** above to use the latest stable GitHub release. The original userscript and Stylus namespaces are retained across the move to `bropines/ExDeck` so existing installations keep their settings.
3. Optional: install the companion **[Stylus No-Flash Preload UserStyle](https://github.com/bropines/ExDeck/releases/latest/download/ehx-preload.user.css)** to eliminate the unstyled flash before Tampermonkey injects.
4. Optional: enable **Allow in Incognito** in Tampermonkey settings to sync credentials, visited history, filters, and tag bookmarks across normal and incognito windows.

## What's new in 2.5.3

- Translate individual news posts and changelog entries on demand. The button uses the same language and providers as comment translation. Show the original again without losing your place.
- Expanded Russian coverage for settings, My Tags, reports, account limits, donations, Hentai@Home, perks, exchanges, credit history, rankings and bounties.
- Search perks and log entries in English or Russian. Use the segmented bounty sorter to compare rewards on the current page or restore the original order.
- Redesigned perk details for wide and narrow screens. Settings show a clearer Apply button while keeping the original submission value.

## What's new in 2.5.2

- Choose the site language separately from the ExDeck interface in General. Keep the original site, follow ExDeck, or select Russian. Category names, gallery titles and tag values stay unchanged. The userscript manager installs the matching Russian JSON dictionary with each release.
- In Appearance, choose bars, dots, numbers or a combined search range. Bars are the default. Preview tag sizing and choose a page backdrop.
- Use the floating page number to open or collapse scrolling controls. Gallery history and selection have their own side panel. In selection mode, Ctrl-click individual cards and Shift-click to select a range.

## What's new in 2.5.1

- Copy any tag on a gallery page, including tags after the first one in a row. Use the star beside a tag on gallery pages and lists to add or remove it from ExDeck bookmarks.
- Under **Tag Autocomplete → Gallery tags**, adjust the scale from 80% to 200% and choose a panel height of 144, 208, 280 or 360 px. Long lists scroll inside the panel. The tag menu stays visible near the lower edge.
- Older settings backups import with the default 100% scale and 208 px height.

## What's new in 2.5

- Enable **Reader → Image cache → Auto-cache pages in the background** to preload an entire gallery or a set number of pages ahead. The feature starts off. Open the progress meter to view individual pages, pause, resume or retry. Safe mode requires a manual start.
- Choose **Save images to a folder** on the gallery or in Reading controls in desktop Chrome or Edge. Save all pages or a range as numbered files. To resume, select the same folder. Use a dedicated folder because existing images are checked by name and file signature only.
- Reading, caching and folder saves share reader-size requests within a tab. Background loading uses viewing quota. Originals are a separate option and may cost points.
- The disk cache defaults to 512 MiB per site, adjustable from 16 to 8192 MiB. Cached pages expire after seven days. Tampermonkey now recognizes H@H and EHGT image hosts explicitly.

## What's new in 2.4

- Open **Library** to save searches, highlight new results, resume reading, organize local collections and filter the current list. Use **Select** to copy links or queue galleries.
- **Editions & export** compares titles and series, explains matches and exports metadata. **Panda Backup** sends the displayed query to panda.chaika.moe only when requested. LANraragi indexing is optional.
- **Archive queue** saves ZIP or CBZ files with ComicInfo.xml. Each archive supports up to 250 pages and 192 MiB of image data. Downloads use the site's viewing quota. Allow multiple downloads in the browser. Closing the queue stops the current export and keeps unfinished jobs.
- Reader controls include orientation profiles, a magnifier, filename display, GIF navigation and optional local Eagle and aria2 actions.
- **Upload Files** supports sorting and batches. After an interruption, reselect the same files in the same tab, restore the checkpoint and verify the server list before confirming a batch. File names alone cannot prove content equality. Checkpoints expire after 24 hours. Publishing remains manual.
- Reorder the header separately for mobile and desktop. Other additions include a calendar, dismissible encounters, local tag tools, comment history, forum filters and bounty sorting.
- Settings from 2.3 carry over. New backups include header order, reader device preferences, local filters and tag sets. Collections and reading history stay local.

## What's new in 2.3

- Use the keyboard icon in the reader to remap shortcuts, adjust auto-scroll speed or jump to pages linked in comments. Press **A** to start or stop scrolling. Long-page detection is optional.
- Translate a page, then use the pencil to correct paragraphs. **Ctrl+Enter** saves and **Escape** cancels. Corrections persist with the local Lens cache when available. Clearing this cache removes them.
- Under **General & Modules**, export or restore a settings backup. Keep the file private because it contains bookmarks and filters. Credentials, service addresses, history and caches are excluded. Drag saved tags or use the arrow buttons to reorder them.
- The magnifier beside the gallery title opens an editable search. **Find torrents** searches the selected RSS feed (Nyaa or Sukebei). **Auto search** starts with the displayed query, then tries distinct title, archive, keyword and creator variants in sequence. It stops on an exact infohash when available from **Torrents**, otherwise on a normalized title match. Results are grouped by infohash, falling back to the listing URL. **Stop** keeps results so far. Turn off **Auto search** to send only the displayed query. Opening the dialog sends nothing. Add HTTPS search templates like `https://example.org/search?q={q}` under **Appearance**.
- The pencil also lets you edit the OCR transcript, copy it or export the current page as TXT. Editing OCR does not trigger a new translation.
- Select an RJ/BJ code from the gallery title or comments when available. **Search nhentai** requests the first page anonymously. Covers load individually on click. If the site challenges the request, use the external search link.
- In **Appearance**, optionally enter trusted [qBittorrent Web UI](https://github.com/qbittorrent/qBittorrent/wiki/WebUI-API-(qBittorrent-5.0)) and [LANraragi](https://sugoi.gitbook.io/lanraragi/api-documentation/search-api) origins. HTTPS or loopback HTTP only. Sign in in your browser. The integrations rely on browser sessions and may be blocked by cookie or server policies. **Torrents → qBittorrent** asks for confirmation before sending a bare magnet with the stopped flag. **Find by title → LANraragi** searches local archives. Clear the addresses to disable.
- Open **Local library** in favorites export to browse a JSON snapshot or compare it against an earlier one. Possible versions are title-based hints. Only metadata is available offline and files stay in memory while the dialog is open.
- In the favorites export dialog, expand **Top tags** after the crawl finishes. Statistics use only tags visible in the collected rows. Extended view works best.

See the [integration notes](docs/integrations-2.3.md) for the comparison with other tools.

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
  - **Image cache** in Lightbox Reader settings. Background caching is opt-in. Set Pages ahead to 0 for the entire gallery or 1–2000 for a rolling window. The reader shows a compact meter with an expandable page map, pause, resume and retry. Safe mode requires manual start. The disk cache lasts up to seven days and defaults to 512 MiB per origin (16–8192 MiB). In-memory URLs remain limited to 80 entries / 80 MiB.
  - **Save images to a folder** on the gallery or in Reading controls. In desktop Edge or Chrome choose a parent directory, image size and pages (e.g. `1-30, !5, 42`). Select the same directory after interruption to skip valid numbered files. Use a dedicated folder. Existing images are checked by name and file signature, not compared against the server. Originals require a site-provided download link and may consume extra quota. Reading, background caching and folder saves share reader-size requests within a tab.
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

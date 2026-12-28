import { DEFAULT_NS_COLORS } from '../../tagSuggest/namespaceColors';

function tagColorCss(namespace: string, tint: string): string {
  if (!/^[a-z][a-z0-9_-]{0,47}$/.test(namespace) || !/^#[a-f0-9]{6}$/i.test(tint)) return '';
  return `
:is(.gt, .gtl, .gtw):is([id^="td_${namespace}:"], [title^="${namespace}:"]),
.ehx-hero-tag[data-ehx-ns="${namespace}"] {
  border-color: color-mix(in srgb, ${tint} 35%, transparent);
  background-color: color-mix(in srgb, ${tint} 14%, transparent);
  color: color-mix(in srgb, ${tint} 42%, var(--ehx-foreground));
  color: light-dark(
    color-mix(in srgb, ${tint} 29%, var(--ehx-foreground)),
    color-mix(in srgb, ${tint} 70%, var(--ehx-foreground))
  );
}
`;
}

export function tagPaletteCss(colors: Readonly<Record<string, string>>) {
  return Object.entries({ ...DEFAULT_NS_COLORS, ...colors })
    .map(([namespace, tint]) => tagColorCss(namespace, tint)).join('\n');
}

export const TAG_BUTTONS_CSS = `:is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn) {
  display: inline-flex;
  box-sizing: border-box;
  flex: none;
  align-self: center;
  vertical-align: middle;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  min-width: 14px;
  padding: 0;
  margin: 0 -2px 0 1px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: currentColor;
  font-size: 0;
  line-height: 0;
  opacity: 0.75;
  cursor: pointer;
  transition: opacity 120ms ease, background-color 120ms ease;
}
:is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn) svg { display:block; pointer-events:none; margin:0; }

.gt:hover :is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn),
.gtl:hover :is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn),
.gtw:hover :is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn),
.ehx-hero-tag:hover :is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn),
:is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn):is(:hover, :focus-visible) {
  opacity: 1;
}

:is(.ehx-tag-copy-btn,.ehx-tag-bookmark-btn):is(:hover, :focus-visible) {
  background-color: color-mix(in srgb, currentColor 14%, transparent);
}

button.ehx-tag-bookmark-btn[aria-pressed="true"] {
  opacity: 1;
  color: #fbbf24;
  color: light-dark(#92400e,#fbbf24);
}
.ehx-tag-bookmark-btn[aria-pressed="true"] path { fill: currentColor; }
.ehx-tag-copy-btn--ok {
  opacity: 1 !important;
  color: var(--ehx-success, #4ade80);
}`;

export const LISTS_CSS = `
/* ==========================================================================
   Gallery List Views (table.itg, .gltc, .glte, .gltm, .gld, .gl1t)
   ========================================================================== */

table.itg,
table.itg.glte,
table.itg.gltc,
table.itg.gltm {
  width: 100%;
  max-width: 1220px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  border-collapse: separate;
  border-spacing: 0;
  margin: 12px auto;
  box-sizing: border-box;
}

table.itg > tbody > tr > th,
table.itg > thead > tr > th {
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 9px 10px;
  border-bottom: 1px solid var(--ehx-border);
  text-align: left;
}

table.itg > tbody > tr:first-child > th:first-child,
table.itg > tbody > tr:first-child > td:first-child,
table.itg > thead > tr:first-child > th:first-child {
  border-top-left-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr:first-child > th:last-child,
table.itg > tbody > tr:first-child > td:last-child,
table.itg > thead > tr:first-child > th:last-child {
  border-top-right-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr:last-child > td:first-child {
  border-bottom-left-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr:last-child > td:last-child {
  border-bottom-right-radius: calc(var(--ehx-radius) - 1px);
}

table.itg > tbody > tr {
  background-color: transparent;
  transition: background-color 120ms ease;
}

table.itg > tbody > tr:nth-child(even) {
  background-color: color-mix(in srgb, var(--ehx-secondary) 35%, transparent);
}

table.itg > tbody > tr:hover {
  background-color: var(--ehx-layer-2) !important;
}
table.itg.glte > tbody > tr:hover > td { background:transparent !important; }
table.itg.glte .gl2e .gl4e { border-color:var(--ehx-border) !important; }
table.itg.glte .glink { color:var(--ehx-foreground) !important; }
table.itg.glte a:hover .glink { color:var(--ehx-link) !important; }

table.itg > tbody > tr > td {
  border: none;
  border-bottom: 1px solid var(--ehx-border);
  padding: 8px 10px;
  color: var(--ehx-foreground);
  vertical-align: middle;
}

table.itg.glte > tbody > tr > td {
  vertical-align: top;
}

table.itg a:hover .gt,
table.itg a:hover .gtl,
table.itg a:hover .gtw {
  text-decoration: none;
}

table.itg a:hover,
.gl2e a,
.gl2e a:hover,
.gl4e a,
.gl4e a:hover,
.gl3c a:hover,
.gl3m a:hover,
.glname a:hover {
  text-decoration: none !important;
}

.gl2e > div > a {
  min-width: 0;
  flex: 1 1 auto;
}

.gl2e > div > a,
.gl3c > a,
.gl3m > a {
  cursor: default;
}

.gl4e td.tc,
.gl2e a:hover td.tc {
  color: var(--ehx-muted-foreground);
  text-decoration: none !important;
  cursor: default;
}

.gl4e .glink,
.gl3c .glink,
.gl3m .glink {
  display: inline-block;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: normal;
  cursor: pointer;
}

.gl4e .glink:hover,
.gl3c .glink:hover,
.gl3m .glink:hover {
  color: var(--ehx-link);
  text-decoration: underline !important;
  text-underline-offset: 3px;
}

.gl2e > div {
  display: flex;
  align-items: stretch;
  gap: 0;
}

.gl3e {
  position: static !important;
  display: flex !important;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 136px !important;
  min-width: 136px;
  flex-shrink: 0;
  padding: 10px 8px !important;
  box-sizing: border-box;
  border-right: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.gl3e > div {
  position: static !important;
  top: auto !important;
  left: auto !important;
  width: auto !important;
  height: auto !important;
  margin: 0 !important;
}

.gl3e > .ir {
  width: 80px !important;
  height: 16px !important;
}

.gl3e > .gldown,
.gldown {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: auto !important;
  height: auto !important;
  margin: 0;
  padding: 0;
  background: none !important;
}

.gldown img {
  display: none !important;
}

.gldown > a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(16, 185, 129, 0.42);
  background-color: rgba(16, 185, 129, 0.14);
  color: var(--ehx-status-good);
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.gldown > a::before,
.gldown:not(:has(a))::before {
  content: "";
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
}

.gldown > a:is(:hover, :focus-visible) {
  background-color: #10b981;
  border-color: #10b981;
  color: #052e16;
  transform: translateY(-1px);
  text-decoration: none;
}

:is(.gl3e > .gldown, .gldown):not(:has(a)) {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background) !important;
  color: var(--ehx-muted-foreground);
  box-sizing: border-box;
}

.gl3e .ehx-tr-meta {
  margin-top: auto;
  padding-top: 6px;
}

.gl4e {
  flex: 1 1 auto;
  min-width: 0;
  padding: 10px 14px !important;
  box-sizing: border-box;
}

/* Dense list columns can be wider than phones, especially with a long
   uploader name. Keep the table scrollable without widening the page. */
@media (max-width: 760px) {
  table.itg:is(.gltc, .gltm),
  .ido:has(#torrentform) table.itg {
    display: block;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: thin;
  }

  table.itg > tbody > tr > :is(td, th) {
    padding: 6px;
  }

  /* Extended rows share a grid. Keep the native gallery anchors intact. */
  table.itg.glte,
  table.itg.glte > tbody {
    display:block;
    min-width:0;
    width:100%;
  }
  table.itg.glte > tbody > tr:has(> .gl1e + .gl2e):not([hidden]) {
    display:grid;
    grid-template-columns:min(44%, 200px) minmax(0,1fr);
    gap:10px;
    padding:10px;
    border-bottom:1px solid var(--ehx-border);
  }
  table.itg.glte > tbody > tr > td:is(.gl1e,.gl2e,.glfe) {
    width:auto !important;
    min-width:0;
    padding:0;
    border:0;
  }
  table.itg.glte .gl1e {
    grid-area:1 / 1;
    align-self:start;
  }
  table.itg.glte .gl1e > div,
  table.itg.glte .gl1e > div > a,
  table.itg.glte .gl1e img {
    display:block;
    width:100% !important;
    height:auto !important;
    min-width:0;
    max-height:none;
  }
  table.itg.glte .gl1e img {
    position:static !important;
    margin:0 !important;
  }
  table.itg.glte td.gl2e,
  table.itg.glte td.gl2e > div:has(> .gl3e) {
    display:contents;
  }
  table.itg.glte .gl2e > .ehx-tr-hide-btn {
    grid-area:1 / 1;
    place-self:start end;
    position:static;
    margin:6px;
    box-shadow:0 1px 5px #0006;
  }
  table.itg.glte td.glfe {
    grid-area:1 / 1;
    place-self:start;
    margin:6px;
    z-index:1;
  }
  table.itg.glte td.glfe label.lc {
    display:grid;
    place-items:center;
    background:var(--ehx-background);
    border:1px solid var(--ehx-control-border);
    border-radius:var(--ehx-radius);
    width:28px; height:28px;
    box-sizing:border-box;
  }

  table.itg.glte .gl3e {
    grid-area:1 / 2;
    min-width:0;
    width:auto !important;
    padding:8px 4px !important;
    border:0;
    justify-content:center;
    background:var(--ehx-layer-1);
    border-radius:var(--ehx-radius);
    overflow-wrap:anywhere;
    white-space:normal;
  }
  table.itg.glte .gl3e > div { max-width:100%; }
  table.itg.glte .gl3e .ehx-tr-meta { margin:0; padding:0; max-width:100%; }
  table.itg.glte .gl2e > div > a,
  table.itg.glte .gl4e,
  table.itg.glte .favnote {
    grid-column:1 / -1;
    min-width:0;
    min-height:0 !important;
    max-width:100%;
    white-space:normal;
    overflow-wrap:anywhere;
  }
  table.itg.glte .gl4e {
    padding:0 !important;
    border:0;
  }
  table.itg.glte .gl4e .glink {
    font-size:14px;
    line-height:1.4;
    margin-bottom:5px;
  }
  table.itg.glte .gl4e table {
    width:100%;
    table-layout:fixed;
  }
  table.itg.glte .gl4e td.tc {
    width:72px;
    white-space:normal;
    overflow-wrap:anywhere;
  }
  table.itg.glte .gl4e :is(.gt,.gtl,.gtw) {
    white-space:normal;
  }
}

.gl3e a {
  color: var(--ehx-foreground);
}

table.itg > tbody > tr:last-child > td {
  border-bottom: none;
}

.gl1e img,
.gl2c .glthumb img,
.gl2m .glthumb img {
  border-radius: calc(var(--ehx-radius) - 2px);
}

.gl2c .glthumb,
.gl2m .glthumb {
  background-color: var(--ehx-popover);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
  padding: 4px;
}

/* Thumbnail Grid (.itg.gld / .gl1t) */
.itg.gld {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr));
  gap: 14px;
  width: 100%;
  max-width: 1220px;
  margin: 14px auto;
  padding: 0;
  background: transparent;
  border: none;
  box-sizing: border-box;
}

.gl1t {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  width: auto;
  min-width: 0;
  height: auto;
  max-width: none;
  margin: 0;
  padding: 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
}

.gl1t:hover {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 1px var(--ehx-ring), var(--ehx-shadow);
}

.gl3t {
  box-sizing: border-box;
  width: 100%;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(var(--ehx-radius) - 2px);
  overflow: hidden;
  background-color: var(--ehx-background);
}

.gl3t img {
  border-radius: calc(var(--ehx-radius) - 2px);
  max-width: 100%;
  height: auto;
  display: block;
}

.gl1t .glink,
.gl5t > * {
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.gl4t,
.glname {
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.38;
  overflow-wrap: anywhere;
}

.gl1t .gl4t {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.76em;
}

.gl4t a,
.glname a {
  color: var(--ehx-foreground);
  text-decoration: none;
}

.gl4t a:hover {
  color: var(--ehx-link);
  text-decoration: underline;
}

.gl5t,
.gl6t,
.gl2c,
.gl4c,
.gl2m,
.gl4m,
.gl5m {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.gl5t {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

/* Category Badges (.glcat, .cn) */
.glcat .cn,
.cn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(var(--ehx-radius) - 2px);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 2px 8px;
  line-height: 1.45;
  height: auto;
  width: auto;
  box-shadow: none;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
}

/* Use the metadata column for the full category label, including Doujinshi
   and Artist CG, without enlarging compact list or thumbnail badges. */
table.itg.glte .gl3e :is(.glcat, :has(> .cn), .cn) {
  width:100% !important;
  min-width:0;
  box-sizing:border-box;
}
table.itg.glte .gl3e .cn {
  min-height:32px;
  height:auto !important;
  padding:5px 6px;
  font-size:14px;
  font-weight:650;
  line-height:1.35;
  text-align:center;
  white-space:normal;
  overflow-wrap:anywhere;
  border-radius:var(--ehx-radius);
}

/* Tag Pills (.gt, .gtl, .gtw) */
:is(.gt,.gtl,.gtw,.ehx-hero-tag)[data-ehx-bookmarked]:not(:has(.ehx-tag-bookmark-btn))::before {
  content:"★";
  color:#fbbf24;
  color:light-dark(#a16207,#fbbf24);
  font:12px/1 system-ui,sans-serif;
  flex:none;
  pointer-events:none;
}
.ehx-hero-tag[data-ehx-bookmarked]::before { margin-inline-end:3px; }
.gt,
.gtl,
.gtw {
  display: inline-flex;
  box-sizing: border-box;
  max-width: 100%;
  overflow-wrap: anywhere;
  align-items: center;
  gap: 3px;
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: 9999px;
  padding: 1px 8px;
  margin: 2px 3px 2px 0;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

/* The site's .glname rule sets its ink on every descendant, including SVG paths. */
body .glname :is(div:not([class]),table,tbody,tr,td,svg,svg *),
body a .glname :is(div:not([class]),table,tbody,tr,td,svg,svg *) { color:inherit; }
body a:visited .glink { color:var(--ehx-foreground); }
body a:hover .glink { color:var(--ehx-link); }

body button.ehx-tr-hide-btn {
  background:var(--ehx-background);
  border:1px solid var(--ehx-control-border);
  color:var(--ehx-foreground);
  padding:0;
  min-height:28px; border-radius:var(--ehx-radius);
}
body button.ehx-tr-hide-btn:is(:hover,:focus-visible,[aria-pressed="true"]) {
  background:var(--ehx-primary); color:var(--ehx-primary-foreground);
  border-color:var(--ehx-primary);
}

${TAG_BUTTONS_CSS}

.gtl {
  border-style: dashed;
}

.gt a:not(.tup):not(.tdn),
.gtl a:not(.tup):not(.tdn),
.gtw a:not(.tup):not(.tdn) {
  color: inherit;
  text-decoration: none;
}

.gt a.tup,
.gtl a.tup,
.gtw a.tup {
  color: var(--ehx-success);
  text-decoration: none;
}

.gt a.tdn,
.gtl a.tdn,
.gtw a.tdn {
  color: var(--ehx-danger);
  text-decoration: line-through;
}

.gt:hover,
.gtl:hover,
.gtw:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

`;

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
  background-color: var(--ehx-accent);
}

table.itg > tbody > tr > td {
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
  color: #34d399;
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, transform 120ms ease;
}

.gldown > a::before {
  content: "";
  width: 14px;
  height: 14px;
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E") center / 14px 14px no-repeat;
}

.gldown > a:hover {
  background-color: #10b981;
  border-color: #10b981;
  color: #052e16;
  transform: translateY(-1px);
  text-decoration: none;
}

.gldown:not(:has(a))::before {
  content: "";
  display: inline-block;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  opacity: 0.35;
  box-sizing: border-box;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/%3E%3Cpolyline points='7 10 12 15 17 10'/%3E%3Cline x1='12' y1='15' x2='12' y2='3'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 13px 13px;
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
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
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

/* Tag Pills (.gt, .gtl, .gtw) */
.gt,
.gtl,
.gtw {
  display: inline-flex;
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

.ehx-tag-copy-btn {
  display: inline-flex;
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
  font-size: 10px;
  line-height: 1;
  opacity: 0.45;
  cursor: pointer;
  transition: opacity 120ms ease, background-color 120ms ease;
}

.gt:hover .ehx-tag-copy-btn,
.gtl:hover .ehx-tag-copy-btn,
.gtw:hover .ehx-tag-copy-btn,
.ehx-hero-tag:hover .ehx-tag-copy-btn,
.ehx-tag-copy-btn:hover {
  opacity: 1;
}

.ehx-tag-copy-btn:hover {
  background-color: rgba(255, 255, 255, 0.14);
}

.ehx-tag-copy-btn--ok {
  opacity: 1 !important;
  color: var(--ehx-success, #4ade80);
}

.gtl {
  border-style: dashed;
}

.gt a:not(.tup):not(.tdn),
.gtl a:not(.tup):not(.tdn),
.gtw a:not(.tup):not(.tdn) {
  color: var(--ehx-secondary-foreground);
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

/* Tag Namespace Color Highlighting */
.gt[id^="td_female:"],
.gtl[id^="td_female:"],
.gtw[id^="td_female:"],
.gt[title^="female:"],
.gtl[title^="female:"],
.gtw[title^="female:"],
.ehx-hero-tag[data-ehx-ns="female"] {
  border-color: color-mix(in srgb, #f472b6 35%, transparent);
  background-color: color-mix(in srgb, #f472b6 14%, transparent);
  color: color-mix(in srgb, #f472b6 70%, var(--ehx-foreground));
}
.gt[id^="td_female:"] a:not(.tup):not(.tdn),
.gtl[id^="td_female:"] a:not(.tup):not(.tdn),
.gtw[id^="td_female:"] a:not(.tup):not(.tdn),
.gt[title^="female:"] a:not(.tup):not(.tdn),
.gtl[title^="female:"] a:not(.tup):not(.tdn),
.gtw[title^="female:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #f472b6 70%, var(--ehx-foreground));
}

.gt[id^="td_male:"],
.gtl[id^="td_male:"],
.gtw[id^="td_male:"],
.gt[title^="male:"],
.gtl[title^="male:"],
.gtw[title^="male:"],
.ehx-hero-tag[data-ehx-ns="male"] {
  border-color: color-mix(in srgb, #60a5fa 35%, transparent);
  background-color: color-mix(in srgb, #60a5fa 14%, transparent);
  color: color-mix(in srgb, #60a5fa 70%, var(--ehx-foreground));
}
.gt[id^="td_male:"] a:not(.tup):not(.tdn),
.gtl[id^="td_male:"] a:not(.tup):not(.tdn),
.gtw[id^="td_male:"] a:not(.tup):not(.tdn),
.gt[title^="male:"] a:not(.tup):not(.tdn),
.gtl[title^="male:"] a:not(.tup):not(.tdn),
.gtw[title^="male:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #60a5fa 70%, var(--ehx-foreground));
}

.gt[id^="td_artist:"],
.gtl[id^="td_artist:"],
.gtw[id^="td_artist:"],
.gt[title^="artist:"],
.gtl[title^="artist:"],
.gtw[title^="artist:"],
.ehx-hero-tag[data-ehx-ns="artist"],
.gt[id^="td_group:"],
.gtl[id^="td_group:"],
.gtw[id^="td_group:"],
.gt[title^="group:"],
.gtl[title^="group:"],
.gtw[title^="group:"],
.ehx-hero-tag[data-ehx-ns="group"] {
  border-color: color-mix(in srgb, #fbbf24 35%, transparent);
  background-color: color-mix(in srgb, #fbbf24 14%, transparent);
  color: color-mix(in srgb, #fbbf24 70%, var(--ehx-foreground));
}
.gt[id^="td_artist:"] a:not(.tup):not(.tdn),
.gtl[id^="td_artist:"] a:not(.tup):not(.tdn),
.gtw[id^="td_artist:"] a:not(.tup):not(.tdn),
.gt[title^="artist:"] a:not(.tup):not(.tdn),
.gtl[title^="artist:"] a:not(.tup):not(.tdn),
.gtw[title^="artist:"] a:not(.tup):not(.tdn),
.gt[id^="td_group:"] a:not(.tup):not(.tdn),
.gtl[id^="td_group:"] a:not(.tup):not(.tdn),
.gtw[id^="td_group:"] a:not(.tup):not(.tdn),
.gt[title^="group:"] a:not(.tup):not(.tdn),
.gtl[title^="group:"] a:not(.tup):not(.tdn),
.gtw[title^="group:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #fbbf24 70%, var(--ehx-foreground));
}

.gt[id^="td_parody:"],
.gtl[id^="td_parody:"],
.gtw[id^="td_parody:"],
.gt[title^="parody:"],
.gtl[title^="parody:"],
.gtw[title^="parody:"],
.ehx-hero-tag[data-ehx-ns="parody"],
.gt[id^="td_character:"],
.gtl[id^="td_character:"],
.gtw[id^="td_character:"],
.gt[title^="character:"],
.gtl[title^="character:"],
.gtw[title^="character:"],
.ehx-hero-tag[data-ehx-ns="character"] {
  border-color: color-mix(in srgb, #a78bfa 35%, transparent);
  background-color: color-mix(in srgb, #a78bfa 14%, transparent);
  color: color-mix(in srgb, #a78bfa 70%, var(--ehx-foreground));
}
.gt[id^="td_parody:"] a:not(.tup):not(.tdn),
.gtl[id^="td_parody:"] a:not(.tup):not(.tdn),
.gtw[id^="td_parody:"] a:not(.tup):not(.tdn),
.gt[title^="parody:"] a:not(.tup):not(.tdn),
.gtl[title^="parody:"] a:not(.tup):not(.tdn),
.gtw[title^="parody:"] a:not(.tup):not(.tdn),
.gt[id^="td_character:"] a:not(.tup):not(.tdn),
.gtl[id^="td_character:"] a:not(.tup):not(.tdn),
.gtw[id^="td_character:"] a:not(.tup):not(.tdn),
.gt[title^="character:"] a:not(.tup):not(.tdn),
.gtl[title^="character:"] a:not(.tup):not(.tdn),
.gtw[title^="character:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #a78bfa 70%, var(--ehx-foreground));
}

.gt[id^="td_language:"],
.gtl[id^="td_language:"],
.gtw[id^="td_language:"],
.gt[title^="language:"],
.gtl[title^="language:"],
.gtw[title^="language:"],
.ehx-hero-tag[data-ehx-ns="language"] {
  border-color: color-mix(in srgb, #34d399 35%, transparent);
  background-color: color-mix(in srgb, #34d399 14%, transparent);
  color: color-mix(in srgb, #34d399 70%, var(--ehx-foreground));
}
.gt[id^="td_language:"] a:not(.tup):not(.tdn),
.gtl[id^="td_language:"] a:not(.tup):not(.tdn),
.gtw[id^="td_language:"] a:not(.tup):not(.tdn),
.gt[title^="language:"] a:not(.tup):not(.tdn),
.gtl[title^="language:"] a:not(.tup):not(.tdn),
.gtw[title^="language:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #34d399 70%, var(--ehx-foreground));
}

.gt[id^="td_mixed:"],
.gtl[id^="td_mixed:"],
.gtw[id^="td_mixed:"],
.gt[title^="mixed:"],
.gtl[title^="mixed:"],
.gtw[title^="mixed:"],
.ehx-hero-tag[data-ehx-ns="mixed"],
.gt[id^="td_cosplayer:"],
.gtl[id^="td_cosplayer:"],
.gtw[id^="td_cosplayer:"],
.gt[title^="cosplayer:"],
.gtl[title^="cosplayer:"],
.gtw[title^="cosplayer:"],
.ehx-hero-tag[data-ehx-ns="cosplayer"] {
  border-color: color-mix(in srgb, #fb923c 35%, transparent);
  background-color: color-mix(in srgb, #fb923c 14%, transparent);
  color: color-mix(in srgb, #fb923c 70%, var(--ehx-foreground));
}
.gt[id^="td_mixed:"] a:not(.tup):not(.tdn),
.gtl[id^="td_mixed:"] a:not(.tup):not(.tdn),
.gtw[id^="td_mixed:"] a:not(.tup):not(.tdn),
.gt[title^="mixed:"] a:not(.tup):not(.tdn),
.gtl[title^="mixed:"] a:not(.tup):not(.tdn),
.gtw[title^="mixed:"] a:not(.tup):not(.tdn),
.gt[id^="td_cosplayer:"] a:not(.tup):not(.tdn),
.gtl[id^="td_cosplayer:"] a:not(.tup):not(.tdn),
.gtw[id^="td_cosplayer:"] a:not(.tup):not(.tdn),
.gt[title^="cosplayer:"] a:not(.tup):not(.tdn),
.gtl[title^="cosplayer:"] a:not(.tup):not(.tdn),
.gtw[title^="cosplayer:"] a:not(.tup):not(.tdn) {
  color: color-mix(in srgb, #fb923c 70%, var(--ehx-foreground));
}

`;

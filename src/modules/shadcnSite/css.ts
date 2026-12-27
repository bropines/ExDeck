// Clean shadcn/ui site overhaul CSS for ExHentai & E-Hentai (zero !important except #i3 img height override).
// Scoped onto `html[data-ehx-ui~="shadcn"]` via `scopeCss` in `./index.ts`.

const NOT_KIT =
  ':where(:not(#ehx-root, #ehx-root *, .ehx-scope, .ehx-scope *, .ehx-tokens, .ehx-tokens *))';

export function buildShadcnSiteCss(): string {
  return `
/* ==========================================================================
   Base & Typography
   ========================================================================== */

:root {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  scrollbar-color: var(--ehx-border) var(--ehx-background);
  scrollbar-width: thin;
}

body {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  padding: 0 0 32px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a${NOT_KIT} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${NOT_KIT}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${NOT_KIT} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

input${NOT_KIT}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]),
select${NOT_KIT},
textarea${NOT_KIT} {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-input);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  padding: 6px 10px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;
}

select${NOT_KIT} {
  padding-right: 26px;
}

input${NOT_KIT}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):focus,
select${NOT_KIT}:focus,
textarea${NOT_KIT}:focus {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${NOT_KIT}::placeholder,
textarea${NOT_KIT}::placeholder {
  color: var(--ehx-muted-foreground);
}

input[type="checkbox"]${NOT_KIT},
input[type="radio"]${NOT_KIT} {
  appearance: none;
  -webkit-appearance: none;
  display: inline-grid;
  place-content: center;
  width: 16px;
  height: 16px;
  min-width: 16px;
  min-height: 16px;
  margin: 0;
  padding: 0;
  vertical-align: middle;
  background-color: var(--ehx-background);
  border: 1px solid color-mix(in srgb, var(--ehx-primary) 55%, var(--ehx-input));
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

input[type="checkbox"]${NOT_KIT} {
  border-radius: 4px;
}

input[type="radio"]${NOT_KIT} {
  border-radius: 9999px;
}

input[type="checkbox"]${NOT_KIT}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${NOT_KIT}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${NOT_KIT}:focus-visible,
input[type="radio"]${NOT_KIT}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${NOT_KIT}:disabled,
input[type="radio"]${NOT_KIT}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

label.lc {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  vertical-align: middle;
  margin: 2px 10px 2px 0;
  padding-left: 0;
  text-indent: 0;
}

label.lc > span {
  display: none;
}

label.lc > input[type="checkbox"],
label.lc > input[type="radio"] {
  display: inline-grid;
  flex-shrink: 0;
  opacity: 1;
  position: static;
  width: 16px;
  height: 16px;
  margin: 0;
}

button${NOT_KIT},
input[type="submit"]${NOT_KIT},
input[type="button"]${NOT_KIT},
input[type="reset"]${NOT_KIT} {
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 12px;
  cursor: pointer;
  line-height: 1.3;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
}

button${NOT_KIT}:hover,
input[type="submit"]${NOT_KIT}:hover,
input[type="button"]${NOT_KIT}:hover,
input[type="reset"]${NOT_KIT}:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}

button${NOT_KIT}:focus-visible,
input[type="submit"]${NOT_KIT}:focus-visible,
input[type="button"]${NOT_KIT}:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

:root::-webkit-scrollbar,
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:root::-webkit-scrollbar-track,
::-webkit-scrollbar-track {
  background: var(--ehx-background);
}

:root::-webkit-scrollbar-thumb,
::-webkit-scrollbar-thumb {
  background: var(--ehx-border);
  border-radius: 9999px;
  border: 2px solid var(--ehx-background);
}

:root::-webkit-scrollbar-thumb:hover,
::-webkit-scrollbar-thumb:hover {
  background: var(--ehx-muted-foreground);
}

/* ==========================================================================
   Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  max-width: none;
  min-height: 46px;
  margin: 0;
  padding: 6px 16px;
  box-sizing: border-box;
  background-color: var(--ehx-card);
  border-bottom: 1px solid var(--ehx-border);
}

#nb > div {
  display: inline-flex;
  align-items: center;
  height: auto;
  margin: 0;
  padding: 0;
  background: none;
}

#nb > div::before,
#nb > div::after {
  content: none;
}

#nb img,
#nb > div > img {
  display: none;
}

#nb a {
  display: inline-flex;
  align-items: center;
  padding: 6px 11px;
  border-radius: var(--ehx-radius);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

#nb a:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  text-decoration: none;
}

#nb a.nbw {
  color: var(--ehx-foreground);
  font-weight: 600;
}

#nb a[data-ehx-nav-active="1"] {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-border);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  font-weight: 600;
}

/* ==========================================================================
   Main Container (.ido) & Search Box (#searchbox, .cs, #advdiv)
   ========================================================================== */

div.ido {
  background-color: var(--ehx-background);
  border: none;
  border-radius: var(--ehx-radius);
  max-width: 1380px;
  width: auto;
  margin: 16px auto;
  padding: 16px 20px;
  box-sizing: border-box;
}

h1.ih {
  color: var(--ehx-foreground);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 14px;
  padding: 0;
  border: none;
}

#searchbox {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 960px;
  width: auto;
  margin: 0 auto 16px;
  padding: 14px 16px;
  box-sizing: border-box;
}

#searchbox form > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

#searchbox table.itc {
  margin: 0 auto 10px;
  border-collapse: separate;
  border-spacing: 5px;
}

#searchbox table.itc td {
  padding: 0;
}

.cs {
  border-radius: calc(var(--ehx-radius) - 2px);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 4px 10px;
  height: auto;
  line-height: 1.4;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
  box-shadow: none;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  transition: transform 120ms ease, filter 150ms ease, box-shadow 150ms ease;
}

.cs:hover {
  filter: brightness(1.08);
}

#searchbox input[name="f_search"],
#f_search {
  flex: 1 1 320px;
  width: auto;
  min-width: 240px;
  max-width: 620px;
  height: 36px;
  padding: 6px 12px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"],
#searchbox input[type="button"] {
  height: 36px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 0 14px;
}

#searchbox input[type="submit"]:hover,
#searchbox button[type="submit"]:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background));
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#searchbox p.nopm,
#searchbox .nopm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 10px 0 0;
  color: var(--ehx-muted-foreground);
}

#searchbox p.nopm a,
#searchbox .nopm a {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#searchbox p.nopm a:hover,
#searchbox .nopm a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

form[action*="torrents"] a,
#torrentsearch a,
.ido > div > p a[href*="torrents.php"] {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  margin: 2px 4px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

form[action*="torrents"] a:hover,
#torrentsearch a:hover,
.ido > div > p a[href*="torrents.php"]:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#advdiv {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 12px auto 0;
  padding: 12px 14px;
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

#advdiv table {
  margin: 0 auto;
  border-spacing: 6px;
}

#advdiv td {
  color: var(--ehx-foreground);
  font-size: 12px;
}

#fsdiv,
.searchtext,
.searchwarn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

/* ==========================================================================
   Favorites Category Pills (.ido > .nosel)
   ========================================================================== */

.ido > .nosel {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  max-width: 960px;
  margin: 0 auto 14px;
  padding: 10px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

.ido > .nosel > br,
.ido > .nosel > .c {
  display: none;
}

.ido > .nosel > .fp,
.ido > .nosel > .fps {
  float: none;
  width: auto;
  min-width: 150px;
  height: auto;
  min-height: 30px;
  margin: 0;
  padding: 5px 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
}

.ido > .nosel > .fps {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  font-weight: 600;
}

.ido > .nosel > .fp > div,
.ido > .nosel > .fps > div {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  line-height: 1.3;
}

.ido > .nosel > .fp > div.i,
.ido > .nosel > .fps > div.i {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.ido > .nosel > .fp:not(:has(.i)) {
  min-width: auto;
  padding: 5px 14px;
  font-weight: 500;
  background-color: var(--ehx-secondary);
}

/* ==========================================================================
   Pagination (.ptt, .ptb, .searchnav)
   ========================================================================== */

table.ptt,
table.ptb {
  margin: 14px auto;
  border-collapse: separate;
  border-spacing: 4px;
  background: transparent;
  border: none;
}

table.ptt td,
table.ptb td {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 0;
  min-width: 34px;
  height: 32px;
  text-align: center;
  transition: background-color 150ms ease, border-color 150ms ease;
}

table.ptt td:hover:not(.ptdd):not(.ptds),
table.ptb td:hover:not(.ptdd):not(.ptds) {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

table.ptt td a,
table.ptb td a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 0 10px;
  color: var(--ehx-foreground);
  font-weight: 500;
  font-size: 13px;
  box-sizing: border-box;
  text-decoration: none;
}

table.ptt td.ptds,
table.ptb td.ptds {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
}

table.ptt td.ptds a,
table.ptb td.ptds a {
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

table.ptt td.ptdd,
table.ptb td.ptdd {
  opacity: 0.45;
  color: var(--ehx-muted-foreground);
  cursor: default;
}

.searchnav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 12px auto;
  padding: 8px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

.searchnav > div {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 0;
  margin: 0;
  width: auto;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
}

.searchnav a,
.searchnav span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--ehx-radius);
  white-space: nowrap;
  font-size: 13px;
  font-weight: 500;
  box-sizing: border-box;
}

.searchnav a {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-foreground);
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.searchnav a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.searchnav span {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  opacity: 0.45;
  cursor: default;
}

.searchnav select {
  width: auto;
  min-width: 120px;
  max-width: 220px;
  height: 32px;
  padding: 0 24px 0 10px;
}

/* ==========================================================================
   Gallery List Views (table.itg, .gltc, .glte, .gltm, .gld, .gl1t)
   ========================================================================== */

table.itg {
  width: 100%;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  border-collapse: separate;
  border-spacing: 0;
  margin: 12px auto;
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
  max-width: none;
  margin: 14px auto;
  padding: 0;
  background: transparent;
  border: none;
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

.gl4t a:hover,
.glname a:hover {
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
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-border);
  border-radius: 9999px;
  padding: 1px 8px;
  margin: 2px 3px 2px 0;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
  transition: background-color 120ms ease, border-color 120ms ease;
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

/* ==========================================================================
   Gallery Detail Page (.gm, #gd1–#gd5, #taglist, #gdt, #cdiv, .c1)
   ========================================================================== */

#gd5 p.g2 img,
#gd5 p.g3 img,
#gdf img[src*="mr.gif"],
#gd6 img[src*="mr.gif"] {
  display: none;
}

div.gm:not(#cdiv) {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  gap: 12px 16px;
  align-items: start;
  max-width: 1220px;
  width: auto;
  height: auto;
  margin: 16px auto;
  padding: 16px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

div.gm > .c,
#gmid > .c {
  display: none;
}

#gleft {
  position: static;
  float: none;
  grid-column: 1;
  grid-row: 1 / span 2;
  margin: 0;
  width: auto;
  height: auto;
  background: transparent;
}

#gmid {
  position: static;
  float: none;
  grid-column: 2;
  grid-row: 2;
  width: auto;
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.ehx-gm-cols {
  display: grid;
  grid-template-columns: minmax(200px, 230px) minmax(0, 1fr) minmax(175px, 195px);
  gap: 14px;
  align-items: start;
  width: 100%;
}

@media (max-width: 1020px) {
  div.gm:not(#cdiv) {
    grid-template-columns: 1fr;
  }

  #gleft,
  #gd2,
  #gmid {
    grid-column: 1;
    grid-row: auto;
  }

  .ehx-gm-cols {
    grid-template-columns: 1fr;
  }
}

#gd1 {
  border-radius: calc(var(--ehx-radius) - 2px);
  overflow: hidden;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
}

#gd1 > div {
  border-radius: calc(var(--ehx-radius) - 2px);
}

#gd2 {
  position: static;
  float: none;
  grid-column: 2;
  grid-row: 1;
  width: auto;
  height: auto;
  min-height: 0;
  background: transparent;
  border-bottom: 1px solid var(--ehx-border);
  padding: 0 0 10px;
  margin: 0;
}

#gd2 h1#gn {
  color: var(--ehx-foreground);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.35;
  margin: 0 0 4px;
}

#gd2 h1#gj {
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
  margin: 0;
}

#gd3 {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0 12px 0 0;
  background: transparent;
  border-right: 1px solid var(--ehx-border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

#gdd,
#gdr,
#gdf,
#gd6,
#gd7 {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  background: transparent;
}

#gdn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 0;
}

#gdd table {
  width: 100%;
  border-collapse: collapse;
}

#gdd td.gdt1 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  padding: 2px 6px 2px 0;
}

#gdd td.gdt2 {
  color: var(--ehx-foreground);
  font-size: 12px;
  padding: 2px 0;
}

#gdr {
  padding-top: 8px;
  border-top: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
}

#gd4 {
  float: none;
  width: auto;
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  overflow: visible;
  box-sizing: border-box;
}

#taglist {
  height: auto;
  max-height: none;
  overflow: visible;
  background: transparent;
  color: var(--ehx-foreground);
}

#taglist table {
  width: 100%;
  border-collapse: collapse;
}

#taglist td.tc {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px 4px 0;
  vertical-align: top;
  white-space: nowrap;
}

#taglist td {
  padding: 3px 0;
}

#tagmenu_act,
#tagmenu_new {
  position: static;
  float: none;
  width: auto;
  height: auto;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 10px;
  margin-top: 10px;
  box-sizing: border-box;
}

#tagmenu_new form {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}

#tagmenu_new input[type="text"] {
  flex: 1 1 auto;
  min-width: 0;
  width: auto;
}

table.itg.glte td.tc {
  white-space: nowrap;
}

#profile_outer button${NOT_KIT},
#profile_outer input[type="submit"]${NOT_KIT},
#profile_outer input[type="button"]${NOT_KIT},
#tagmenu_act button${NOT_KIT},
#tagmenu_act input[type="submit"]${NOT_KIT},
#tagmenu_act input[type="button"]${NOT_KIT},
#tagmenu_new button${NOT_KIT},
#tagmenu_new input[type="submit"]${NOT_KIT},
#tagmenu_new input[type="button"]${NOT_KIT},
#advdiv button${NOT_KIT},
#advdiv input[type="submit"]${NOT_KIT},
#advdiv input[type="button"]${NOT_KIT},
#ddact button${NOT_KIT},
#ddact input[type="submit"]${NOT_KIT},
#ddact input[type="button"]${NOT_KIT} {
  background-color: var(--ehx-background);
  border-color: color-mix(in srgb, var(--ehx-foreground) 18%, var(--ehx-border));
}

#profile_outer button${NOT_KIT}:hover,
#profile_outer input[type="submit"]${NOT_KIT}:hover,
#profile_outer input[type="button"]${NOT_KIT}:hover,
#tagmenu_act button${NOT_KIT}:hover,
#tagmenu_act input[type="submit"]${NOT_KIT}:hover,
#tagmenu_act input[type="button"]${NOT_KIT}:hover,
#tagmenu_new button${NOT_KIT}:hover,
#tagmenu_new input[type="submit"]${NOT_KIT}:hover,
#tagmenu_new input[type="button"]${NOT_KIT}:hover,
#advdiv button${NOT_KIT}:hover,
#advdiv input[type="submit"]${NOT_KIT}:hover,
#advdiv input[type="button"]${NOT_KIT}:hover,
#ddact button${NOT_KIT}:hover,
#ddact input[type="submit"]${NOT_KIT}:hover,
#ddact input[type="button"]${NOT_KIT}:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#gd5 {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 10px;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
}

#gd5 p.g2,
#gd5 p.g3 {
  margin: 0;
  padding: 0;
}

#gd5 p.g2 a,
#gd5 p.g3 a {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 6px 10px;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#gd5 p.g2 a:hover,
#gd5 p.g3 a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#gdf,
#gd6,
#gd7 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#gdf a,
#favoritelink {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#gdf a:hover,
#favoritelink:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#gd6 a,
#gd7 a {
  color: var(--ehx-link);
}

#gdt {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 14px auto;
  padding: 14px;
  box-sizing: border-box;
}

#gdt .gdtm > div,
#gdt .gdtl img,
#gdt > a > div {
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

#gdt .gdtm > div:hover,
#gdt .gdtl:hover img,
#gdt > a:hover > div {
  border-color: var(--ehx-ring);
  box-shadow: 0 0 0 1px var(--ehx-ring);
}

div.gtb {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  max-width: 1220px;
  width: auto;
  margin: 12px auto;
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

p.gpc {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 6px 0;
}

#gdo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  max-width: 1220px;
  width: auto;
  height: auto;
  margin: 8px auto;
  padding: 0 4px;
  float: none;
  position: static;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  box-sizing: border-box;
}

#gdo > div {
  position: static;
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
}

#gdo > div > div,
#gdo2,
#gdo4 {
  position: static;
  top: auto;
  left: auto;
  right: auto;
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px;
  width: auto;
  height: auto;
  float: none;
  margin: 0;
  padding: 0;
}

.ths,
.tha {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 36px;
  height: 26px;
  padding: 0 9px;
  margin: 0;
  float: none;
  white-space: nowrap;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ths {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

.tha:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

/* ==========================================================================
   Comments (#cdiv, .c1–.c8)
   ========================================================================== */

#cdiv {
  display: block;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  height: auto;
  margin: 14px auto;
  padding: 14px 16px;
  box-sizing: border-box;
}

#cdiv > a {
  display: none;
}

.c1 {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 0 0 10px;
  padding: 0;
  width: auto;
  overflow: hidden;
  box-sizing: border-box;
}

.c2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background-color: var(--ehx-secondary);
  border: none;
  border-bottom: 1px solid var(--ehx-border);
  padding: 8px 14px;
  margin: 0;
  height: auto;
  min-height: 0;
}

.c2 > .c {
  display: none;
}

.c3,
.c4,
.c5 {
  float: none;
  width: auto;
  height: auto;
  background: transparent;
  border: none;
  padding: 0;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.c4 a {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.c4 a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.c6 {
  padding: 12px 14px;
  color: var(--ehx-foreground);
  font-size: 13px;
  line-height: 1.55;
  word-break: break-word;
}

.c7,
.c8 {
  padding: 0 14px 10px;
  margin: 0;
  color: var(--ehx-muted-foreground);
  font-size: 11px;
}

#postnewcomment {
  display: flex;
  justify-content: center;
  margin-top: 12px;
}

#postnewcomment a {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  font-weight: 500;
}

#postnewcomment a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

/* ==========================================================================
   Reader Page (#i1 – #i7)
   ========================================================================== */

#i1 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 12px auto;
  padding: 14px 16px;
  max-width: calc(100vw - 24px);
  box-sizing: border-box;
}

#i1 h1 {
  color: var(--ehx-foreground);
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 10px;
}

#i2,
#i4 {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 8px 12px;
  margin: 8px auto;
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

#i3 {
  margin: 12px auto;
  text-align: center;
}

#i3 img {
  border-radius: calc(var(--ehx-radius) - 2px);
  max-width: 100%;
  height: auto !important;
  box-shadow: var(--ehx-shadow);
}

#i5 {
  margin: 10px auto 6px;
}

#i5 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
}

#i5 a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#i6,
#i7 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 8px auto 0;
  padding: 6px 0 0;
  border-top: 1px solid var(--ehx-border);
}

#i6 a,
#i7 a {
  color: var(--ehx-muted-foreground);
}

#i6 a:hover,
#i7 a:hover {
  color: var(--ehx-link);
}

/* ==========================================================================
   Settings Page (uconfig.php: #outer, .ehx-uconfig-group, .optouter)
   ========================================================================== */

#outer {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1260px;
  width: auto;
  margin: 16px auto;
  padding: 20px;
  box-sizing: border-box;
  color: var(--ehx-foreground);
}

#outer h1,
#outer h2 {
  color: var(--ehx-foreground);
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
  padding-bottom: 6px;
  margin: 0 0 12px;
}

#outer > div > form:has(h2) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}

@media (max-width: 920px) {
  #outer > div > form:has(h2) {
    grid-template-columns: 1fr;
  }
}

#profile_outer,
#apply,
.ehx-uconfig-group[data-ehx-wide="1"] {
  grid-column: 1 / -1;
}

.ehx-uconfig-group {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  min-width: 0;
}

.ehx-uconfig-group > h2 {
  margin: 0;
  padding: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
}

.ehx-uconfig-group .optouter {
  background-color: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  margin: 0;
}

.ehx-uconfig-group .optouter + .optouter {
  padding-top: 10px;
  border-top: 1px solid var(--ehx-border);
}

.optouter {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  margin: 0 0 14px;
  box-sizing: border-box;
}

.optmain {
  color: var(--ehx-foreground);
}

.optsub {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin-top: 6px;
}

#profile_outer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 0;
  box-sizing: border-box;
}

#profile_select,
#profile_action {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  float: none;
  width: auto;
  margin: 0;
  color: var(--ehx-foreground);
}

#catset {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

#catset .cs {
  margin: 0;
}

#apply {
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px solid var(--ehx-border);
  text-align: center;
}

#apply input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 8px 20px;
}

/* ==========================================================================
   Additional ExHentai Containers (Light/Dark Parity)
   ========================================================================== */

#formdiv {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin-top: 12px;
  box-sizing: border-box;
}

#commenttext {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-input);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.fp,
.fps {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 6px 10px;
  box-sizing: border-box;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.fp:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

.fps {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  font-weight: 600;
}

.favnote {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  color: var(--ehx-foreground);
  padding: 4px 8px;
  margin-top: 4px;
  font-size: 12px;
}

#favform,
.stuffbox,
#db,
#torrentinfo {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 14px 16px;
  margin: 12px auto;
  box-sizing: border-box;
}

#ddact {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 12px;
  margin: 10px auto;
  box-sizing: border-box;
}

div.dp {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 16px auto 8px;
  text-align: center;
}

div.dp a {
  color: var(--ehx-muted-foreground);
}

div.dp a:hover {
  color: var(--ehx-link);
}

.sn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: var(--ehx-foreground);
}

.optrow {
  color: var(--ehx-foreground);
  border-bottom: 1px solid var(--ehx-border);
  padding: 6px 0;
}

.optrow:last-child {
  border-bottom: none;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido {
  max-width: none;
  margin-left: 16px;
  margin-right: 16px;
}

/* My Tags (/mytags) */
#tagset_outer,
#usertags_outer {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 12px auto;
  box-sizing: border-box;
}

#tagset_outer input[type="button"],
#tagset_outer input[type="submit"],
#usertags_outer input[type="button"],
#usertags_outer input[type="submit"] {
  width: auto;
  min-width: 72px;
  white-space: nowrap;
}

#tagset_outer select,
#usertags_outer select {
  width: auto;
  min-width: 140px;
  height: 32px;
}

.tagcomplete-items {
  background-color: var(--ehx-popover);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-popover-foreground);
  box-shadow: var(--ehx-shadow);
}

/* Multi-Page Viewer (/mpv/) */
#pane_outer {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
}

#pane_thumbs {
  background-color: var(--ehx-card);
  border-right: 1px solid var(--ehx-border);
}

#pane_images {
  background-color: var(--ehx-background);
}

.mbar {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#bar3 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}
`;
}

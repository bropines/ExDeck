// Clean, !important-free shadcn/ui site overhaul CSS for ExHentai & E-Hentai.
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
  accent-color: var(--ehx-primary);
  cursor: pointer;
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
}

#nb > div > img {
  display: none;
}

#nb a {
  display: inline-flex;
  align-items: center;
  padding: 6px 11px;
  border-radius: var(--ehx-radius);
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease;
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
  max-width: 760px;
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
  gap: 6px;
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
  min-width: 280px;
  width: min(460px, 100%);
  height: 34px;
  padding: 6px 12px;
}

#searchbox input[type="submit"],
#searchbox button[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  height: 34px;
  padding: 0 14px;
}

#searchbox input[type="submit"]:hover,
#searchbox button[type="submit"]:hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background));
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#searchbox p.nopm,
.nopm {
  margin: 8px 0 0;
  color: var(--ehx-muted-foreground);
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
  padding: 0;
}

.searchnav > div {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  margin: 0;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
}

.searchnav a {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

.searchnav a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

.searchnav select {
  height: 32px;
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

div.gm {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 16px auto;
  padding: 16px;
  box-sizing: border-box;
}

#gleft {
  margin-right: 16px;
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
  background: transparent;
  border-bottom: 1px solid var(--ehx-border);
  padding: 0 0 10px;
  margin: 0 0 12px;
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
  border-right: 1px solid var(--ehx-border);
  padding-right: 12px;
}

#gdn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 6px 0;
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
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
}

#gd4 {
  border: none;
  padding: 0 12px;
  box-sizing: border-box;
}

#taglist {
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

#gd5 {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 10px 12px;
  box-sizing: border-box;
}

#gd5 p.g2,
#gd5 p.g3 {
  margin: 4px 0;
  padding: 2px 0;
}

#gd5 a {
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
}

#gd5 a:hover {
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

#cdiv {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 1220px;
  width: auto;
  margin: 14px auto;
  padding: 14px 16px;
  box-sizing: border-box;
}

.c1 {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 0 0 10px;
  padding: 10px 14px;
  width: auto;
  box-sizing: border-box;
}

.c2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--ehx-border);
  padding-bottom: 6px;
  margin-bottom: 8px;
}

.c3,
.c4,
.c5 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.c6 {
  color: var(--ehx-foreground);
  font-size: 13px;
  line-height: 1.55;
  padding: 4px 0;
}

.c7,
.c8 {
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  margin-top: 6px;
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
   Settings Page (uconfig.php: #outer, .optouter)
   ========================================================================== */

#outer {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  max-width: 960px;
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

#apply {
  margin-top: 16px;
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

div.gtb {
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
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.ths,
.tha {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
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

#tagmenu_act,
#tagmenu_new {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 8px 10px;
  margin-top: 8px;
  box-sizing: border-box;
}

#gdf,
#gd6,
#gd7 {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#gdf a,
#gd6 a,
#gd7 a {
  color: var(--ehx-link);
}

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

#profile_outer {
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 0 0 14px;
  box-sizing: border-box;
}

#profile_select {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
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

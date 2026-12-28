export const NAV_CSS = `
#nb > div.ehx-in-more { display:none !important; }
#nb a { user-select:none; -webkit-touch-callout:none; }
#nb a.ehx-grabbing {cursor:grabbing;opacity:.5}
#nb a.ehx-drop {outline:2px solid var(--ehx-primary);outline-offset:-2px}
.ehx-comment-filters {
 display:flex; flex-wrap:wrap; align-items:center; gap:7px; padding:10px; margin:12px auto; max-width:1220px; box-sizing:border-box;
 background:var(--ehx-layer-2);border-radius:var(--ehx-radius);
}
.ehx-comment-filters input { width:155px !important; max-width:45%; }
.ehx-comment-filters input[type=number] { width:110px !important; }
.ehx-comment-filters small { margin-left:auto; }
#gdt a:has([data-orgtype="gif" i]) { position:relative; }
#gdt a:has([data-orgtype="gif" i])::after {
 content:"GIF"; position:absolute; top:6px; left:6px; pointer-events:none; padding:3px 7px;
 background:var(--ehx-background);color:var(--ehx-foreground);border-radius:6px;font-size:12px;font-weight:700;
}
#cdiv .c1.ehx-cmt-filtered {display:none !important}
.ehx-cmt-update,.ehx-tr-fresh {padding:3px 7px; border-radius:6px; background:var(--ehx-primary); color:var(--ehx-primary-foreground);}

/* Shared subnavigation for My Home, Bounties and Uploads. */
body #lb {
  width: auto !important;
  min-width: 0 !important;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 1220px;
  margin: 14px auto;
  padding: 0 16px;
  box-sizing: border-box;
}

body #lb > div {
  width: auto;
  float: none;
  background: none;
  border: none;
  height: auto;
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  align-items: center;
  margin: 0;
  padding: 0;
}

body #lb a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 14px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-card);
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 140ms ease, border-color 140ms ease;
}

body #lb a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

body #lb a[style*="bold"], body #lb a[data-ehx-upload-current] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

/* ==========================================================================
   Compact Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  min-width: 0;
  display: flex;
  flex-wrap: nowrap;
  overflow-x:auto;
  scrollbar-width:thin;
  align-items: center;
  justify-content: safe center;
  gap: 3px 4px;
  width: 100%;
  max-width: none;
  min-height: 42px;
  max-height: none !important;
  height: auto !important;
  margin: 0;
  padding: 5px 12px;
  box-sizing: border-box;
  background-color: var(--ehx-card);
  border-bottom: 1px solid var(--ehx-border);
}

#nb > div {
  display: inline-flex;
  flex-shrink:0;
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
  display: inline-block;
  padding: 5px 9px;
  border-radius: calc(var(--ehx-radius) - 1px);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.35;
  white-space: nowrap;
  vertical-align: middle;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

#nb .ehx-nav-icon {
  display:none; width:17px; height:17px; vertical-align:middle; pointer-events:none;
  fill:none; stroke:currentColor; stroke-width:1.85; stroke-linecap:round; stroke-linejoin:round;
}
:root[data-ehx-nav-mode="both"] #nb .ehx-nav-icon { display:inline-block; margin-right:6px; }
@media (max-width:1640px) {
  :root[data-ehx-nav-mode="both"] #nb a { padding-inline:5px; }
  :root[data-ehx-nav-mode="both"] #nb { column-gap:1px; }
}
:root[data-ehx-nav-mode="icons"] #nb .ehx-nav-icon { display:block; width:18px; height:18px; }
:root[data-ehx-nav-mode="icons"] #nb a:has(.ehx-nav-icon) {
  display:inline-grid; place-items:center; width:36px; height:32px;
  padding:0; font-size:0; box-sizing:border-box;
}
:root[data-ehx-nav-mode="icons"] #nb a:has(.ehx-nav-icon) :not(svg,svg *),
:root[data-ehx-nav-mode="icons"] #nb a:has(.ehx-nav-icon)::after { display:none; }
#nb div[data-ehx-nav-sep="1"] {
  width: 1px;
  height: 20px;
  margin: 0 4px;
  background-color: var(--ehx-border);
}

#nb [data-ehx-nav-ext="1"] a::after {
  content: " ↗";
  font-size: 10px;
  opacity: 0.65;
  margin-left: 2px;
}

#nb a:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  text-decoration: none;
}

#nb a[data-ehx-nav-active="1"] {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-border);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  font-weight: 600;
}

#nb div[data-ehx-tor-btn="1"] a {
  color: color-mix(in srgb, #a78bfa 80%, var(--ehx-foreground));
  border-color: color-mix(in srgb, #a78bfa 35%, transparent);
  background-color: color-mix(in srgb, #a78bfa 10%, transparent);
}

#nb div[data-ehx-tor-btn="1"] a:hover {
  background-color: color-mix(in srgb, #a78bfa 20%, transparent);
  border-color: color-mix(in srgb, #a78bfa 55%, transparent);
}

/* ==========================================================================
   Main Container (.ido) & Compact Search Box (#searchbox, #advdiv, #fsdiv)
   ========================================================================== */

div.ido {
  min-width: 0;
  background-color: var(--ehx-background);
  border: none;
  border-radius: var(--ehx-radius);
  max-width: 1260px;
  width: auto;
  margin: 10px auto;
  padding: 10px 18px;
  box-sizing: border-box;
}

h1.ih {
  color: var(--ehx-foreground);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin: 0 0 10px;
  padding: 0;
  border: none;
}

div.ido:has(#searchbox) > h1.ih,
div.ido:has(#torrentform) > h1.ih,
div.ido:has(.nosel) > h1.ih {
  display: none;
}

#searchbox {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 10px;
  padding: 8px 12px;
  box-sizing: border-box;
}

#searchbox > form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 6px;
  width: 100%;
}

#searchbox form > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

#searchbox form > div:has(#f_search) {
  flex: 1 1 520px;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  min-width: 0;
}

#searchbox form > div:has(a[onclick*="toggle_advsearch_pane"]),
#searchbox form > div:has(a[onclick*="toggle_filesearch_pane"]) {
  flex: 0 0 auto;
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 6px;
  margin: 0;
}

#searchbox table.itc {
  display: block;
  flex: 1 0 100%;
  width: 100%;
  margin: 0;
  border-collapse: separate;
  border-spacing: 0;
}

#searchbox table.itc tbody {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 4px;
  width: 100%;
}

#searchbox table.itc tr,
#searchbox table.itc td {
  display: contents;
}

@media (max-width: 900px) {
  #searchbox table.itc tbody {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

.cs {
  border-radius: calc(var(--ehx-radius) - 2px);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 5px 10px;
  height: auto;
  line-height: 1.35;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
  box-shadow: none;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
  transition: transform 120ms ease, filter 150ms ease, box-shadow 150ms ease;
}

#searchbox table.itc .cs {
  width: 100%;
  min-width: 0;
  padding: 6px 6px;
  font-size: 12px;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
}

#searchbox table.itc .cs[data-disabled="1"] {
  opacity: 1;
  background: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  border-color: var(--ehx-border);
  text-shadow: none;
}
#searchbox table.itc .cs[data-disabled="1"]:hover {
  color: var(--ehx-foreground);
  border-color: var(--ehx-primary);
}
.cs:hover {
  filter: brightness(1.08);
}

#searchbox input[name="f_search"],
#f_search {
  flex: 1 1 auto;
  width: auto;
  min-width: min(200px, 100%);
  max-width: none;
  height: 32px;
  padding: 4px 10px;
}

@media (max-width: 560px) {
  #nb {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    scrollbar-width: thin;
    padding-inline: 6px;
  }

  #nb > div {
    flex-shrink: 0;
  }

  div.ido {
    padding-inline: 8px;
  }

  #searchbox table.itc tbody {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  #searchbox form > div:has(#f_search) {
    flex-wrap: wrap;
  }

  #searchbox input[name="f_search"] {
    flex-basis: 100%;
  }
}

#searchbox input[type="submit"],
#searchbox button[type="submit"],
#searchbox input[type="button"] {
  flex: 0 0 auto;
  height: 32px;
  padding: 0 12px;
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
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background)) !important;
  color: var(--ehx-primary-foreground) !important;
  border-color: var(--ehx-primary) !important;
}

#searchbox p.nopm,
#searchbox .nopm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 6px 0 0;
  color: var(--ehx-muted-foreground);
}

#searchbox form > div > a,
#searchbox p.nopm a,
#searchbox .nopm a,
.searchtext a,
p.ip a {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 10px;
  margin: 0;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#searchbox form > div > a {
  height: 32px;
  padding: 0 10px;
  font-size: 12px;
  white-space: nowrap;
}

p.ip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.searchtext a,
p.ip a {
  margin-left: 8px;
}

#searchbox form > div > a:hover,
#searchbox p.nopm a:hover,
#searchbox .nopm a:hover,
.searchtext a:hover,
p.ip a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#searchbox .ehx-ts-chips {
  flex: 1 0 100%;
  order: 5;
  max-width: none;
  width: 100%;
}

#searchbox .ehx-ts-chips[hidden] {
  display: none !important;
}

#advdiv {
  flex: 1 0 100%;
  order: 6;
  width: 100%;
  background-color: color-mix(in srgb, var(--ehx-background) 55%, var(--ehx-card));
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  margin: 2px 0 0;
  padding: 8px;
  color: var(--ehx-foreground);
  box-sizing: border-box;
  text-align: left;
}

#advdiv .searchadv {
  display: grid !important;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  width: 100% !important;
  max-width: none !important;
  margin: 0 !important;
}

@media (max-width: 960px) {
  #advdiv .searchadv {
    grid-template-columns: 1fr;
  }
}

#advdiv .searchadv > div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  padding: 7px 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 1px);
  box-sizing: border-box;
  min-width: 0;
}

#advdiv .searchadv > div:last-child {
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  align-content: center;
  gap: 8px 12px;
}

#advdiv .searchadv > div:last-child > div:first-child {
  flex: 1 0 100%;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ehx-muted-foreground);
}

#advdiv .searchadv > div > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ehx-foreground);
}

#f_spf,
#f_spt {
  width: 64px !important;
  height: 28px;
  padding: 2px 8px;
  text-align: center;
  margin: 0 4px;
}

#fsdiv {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 10px;
  padding: 10px 12px;
  color: var(--ehx-foreground);
  font-size: 12px;
  box-sizing: border-box;
  text-align: left;
}

#fsdiv form {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) auto;
  gap: 10px;
  align-items: stretch;
  margin: 0;
  padding: 0;
}

@media (max-width: 860px) {
  #fsdiv form {
    grid-template-columns: 1fr;
  }
}

#fsdiv form > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#fsdiv .ehx-fs-dropzone {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  margin: 0 !important;
  padding: 8px 14px !important;
  border: 1.5px dashed color-mix(in srgb, var(--ehx-ring) 55%, var(--ehx-border));
  border-radius: var(--ehx-radius);
  background-color: color-mix(in srgb, var(--ehx-background) 70%, var(--ehx-card));
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}

#fsdiv .ehx-fs-native-input {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  opacity: 0 !important;
  cursor: pointer !important;
  z-index: 2;
  margin: 0 !important;
  padding: 0 !important;
}

#fsdiv .ehx-fs-dropzone:hover,
#fsdiv .ehx-fs-dropzone[data-drag="1"] {
  border-color: var(--ehx-primary);
  background-color: color-mix(in srgb, var(--ehx-primary) 10%, var(--ehx-background));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-primary) 20%, transparent);
}

#fsdiv .ehx-fs-icon {
  width: 36px;
  height: 36px;
  margin: 0 !important;
  padding: 0 !important;
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--ehx-primary);
  overflow: hidden;
}

#fsdiv .ehx-fs-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

#fsdiv .ehx-fs-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  margin: 0 !important;
  padding: 0 !important;
  min-width: 0;
  flex: 1 1 auto;
}

#fsdiv .ehx-fs-title {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 13px;
  font-weight: 600;
  color: var(--ehx-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#fsdiv .ehx-fs-sub {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  line-height: 1.35;
}

#fsdiv .ehx-fs-side {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin: 0 !important;
  padding: 8px 12px 8px 14px !important;
  background-color: color-mix(in srgb, var(--ehx-background) 60%, var(--ehx-card));
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

#fsdiv .ehx-fs-side .searchadv,
#fsdiv .ehx-fs-side .searchadv > div,
#fsdiv .ehx-fs-side .searchadv > div > div {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  width: auto !important;
  margin: 0 !important;
  padding: 0 !important;
}

#fsdiv .ehx-fs-side label.lc {
  display: inline-flex;
  align-items: center;
  margin: 0 !important;
  padding: 0 !important;
  line-height: 1;
}

#fsdiv .ehx-fs-side input[type="submit"],
#fsdiv input[type="submit"] {
  width: auto;
  min-width: 112px;
  height: 32px;
  margin: 0 !important;
  padding: 0 16px;
  font-weight: 600;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

.searchtext,
.searchwarn {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  text-align: center;
}

.searchtext p {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 6px 0;
}

/* ==========================================================================
   Pagination (.ptt, .ptb, .searchnav, #rangebar)
   ========================================================================== */

body table:is(.ptt,.ptb) {
  color:var(--ehx-foreground) !important;
  float: none !important;
  display: block;
  width: fit-content !important;
  min-width: 0 !important;
  max-width: 100% !important;
  border-spacing: 0 !important;
  border-collapse: separate !important;
  border: none !important;
  background: transparent !important;
  margin: 12px auto !important;
  font-variant-numeric: tabular-nums;
}
body table:is(.ptt,.ptb) > tbody { display:block; }
body table:is(.ptt,.ptb) > tbody > tr {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  padding: 4px;
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-2);
}
body table:is(.ptt,.ptb) > tbody > tr > td {
  color: var(--ehx-foreground) !important;
  display: grid;
  place-items: center;
  transition: background-color 150ms ease, border-color 150ms ease;
  box-sizing: border-box;
  width: auto !important;
  height: 32px !important;
  min-width: 32px;
  padding: 0 !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  background: var(--ehx-card) !important;
}
body table:is(.ptt,.ptb) td > a {
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  font-size: 12px;
  min-height: 30px;
  line-height: 1;
  padding: 0 9px !important;
  color: var(--ehx-foreground) !important;
  text-decoration: none !important;
  border-radius: inherit;
}
body table:is(.ptt,.ptb) > tbody > tr > td:is(:hover,:focus-within):not(.ptdd) {
  border-color: var(--ehx-primary) !important;
  background: var(--ehx-accent) !important;
}
body table:is(.ptt,.ptb) > tbody > tr > td.ptds {
  box-shadow: 0 1px 3px rgb(0 0 0 / 16%) !important;
  background: var(--ehx-background) !important;
  border-color: var(--ehx-layer-3) !important;
}
body table:is(.ptt,.ptb) td.ptds a { font-weight: 700; cursor: default; }
body table:is(.ptt,.ptb) td[onclick] { cursor:pointer; font-weight:600; }
body table:is(.ptt,.ptb) td.ptdd { opacity: .6; }
body table:is(.ptt,.ptb) td:is(:first-child,:last-child) { min-width: 36px; }
@media (max-width:520px) {
  body table:is(.ptt,.ptb) > tbody > tr > td { min-width:28px; }
  body table:is(.ptt,.ptb) td > a { padding-inline:6px !important; }
}
body .searchnav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  height: auto;
  width: 100%;
  max-width: 1220px;
  margin: 8px auto;
  padding: 6px 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

body .searchnav > div,
body .searchnav > div:not(:first-child):not(:last-child),
body .searchnav > div.jumpbox,
body .searchnav > div:first-child,
body .searchnav > div:last-child {
  display: inline-flex;
  flex-wrap: wrap;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  padding: 0 !important;
  margin: 0;
  width: auto !important;
  min-width: 0;
  max-width: none;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

body .searchnav > div:first-child {
  flex: 1 1 0;
  justify-content: flex-start;
  margin-right: 0;
}

body .searchnav > div:last-of-type {
  flex: 1 1 0;
  justify-content: flex-end;
  margin-left: 0;
}

/* The five paging controls sit between two slots, even if a slot is empty.
   Mirror the calendar track on the left so changing its label never shifts Jump. */
body .searchnav:has(> div:nth-of-type(7):last-of-type) {
  display: grid;
  grid-template-columns: var(--ehx-date-slot,0px) minmax(0,1fr) repeat(2,66px) 96px repeat(2,66px) minmax(0,1fr) var(--ehx-date-slot,0px);
}
body .searchnav > div:first-of-type:nth-last-of-type(7) { grid-column:1/3; }
body .searchnav > div:nth-of-type(7):last-of-type { grid-column:8 / var(--ehx-mode-end,-1); }
body .searchnav:has(> div:nth-of-type(7)) > div:nth-of-type(n+2):nth-of-type(-n+6) > :is(a,span) {
  width:100%; min-width:0; padding-inline:2px !important;
}
body .searchnav:has(> .ehx-jump-date) { --ehx-date-slot:110px; --ehx-mode-end:9; }
body .searchnav > button.ehx-jump-date {
  display:inline-flex; align-items:center; justify-content:center; gap:7px;
  min-width:0; height:32px; box-sizing:border-box; margin:0; padding:0 6px;
  font-size:12px; color:var(--ehx-foreground); background:var(--ehx-layer-2);
  border:1px solid var(--ehx-control-border); border-radius:var(--ehx-radius); cursor:pointer;
}
body .searchnav > button.ehx-jump-date:hover { background:var(--ehx-accent); }
@media(max-width:940px) {
  body .searchnav:has(> .ehx-jump-date) { --ehx-date-slot:34px; }
  body .searchnav > button.ehx-jump-date span { display:none; }
}

body .searchnav .jumppop.stuffbox {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 4px 0 0;
  padding: 10px;
  background-color: var(--ehx-popover);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}

body .searchnav .jumppop.stuffbox > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

body .searchnav .jumppop.stuffbox input[type="button"],
body .searchnav .jumppop.stuffbox button {
  flex: 1 1 auto;
  min-width: 40px;
  height: 28px;
  padding: 0 10px;
  margin: 0;
  font-size: 12px;
}

body .searchnav a,
body .searchnav > div > span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--ehx-radius) - 1px);
  white-space: nowrap;
  font-size: 12px;
  font-weight: 500;
  box-sizing: border-box;
}

body .searchnav a {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-control-border);
  color: var(--ehx-foreground);
  text-decoration: none;
  transition: background-color 150ms ease, border-color 150ms ease;
}

body .searchnav a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

body .searchnav > div > span {
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  cursor: default;
}

body .searchnav select {
  width: auto;
  min-width: 112px;
  max-width: 220px;
  height: 28px;
  padding: 0 26px 0 9px;
  font-size: 12px;
}

body .ehx-ranges details { display:none; }
:root[data-ehx-range-view="both"] .ehx-ranges details { display:block; }
:root:not([data-ehx-range-view="numbers"]) .ehx-ranges #rangebar {
  display:flex;
  align-items:center;
  gap:clamp(1px,0.24vw,4px);
  max-width:none;
  padding:2px 8px;
}
:root:not([data-ehx-range-view="numbers"]) .ehx-ranges #rangebar > * {
  flex:1 1 0;
  min-width:0;
}
:root:not([data-ehx-range-view="numbers"]) .ehx-ranges #rangebar a {
  display:grid;
  align-items:center;
  height:20px;
}
:root:not([data-ehx-range-view="numbers"]) .ehx-ranges #rangebar div {
  position:relative;
  width:100%;
  height:7px;
  border-radius:99px;
  background:color-mix(in srgb,var(--ehx-foreground) 18%,var(--ehx-card));
}
:root:not([data-ehx-range-view="numbers"]) .ehx-ranges #rangebar div[data-inrange="1"] {
  background:var(--ehx-primary);
}
:root[data-ehx-range-view="dots"] body .ehx-ranges #rangebar div {
  max-width:8px;
  margin:auto;
  aspect-ratio:1;
  height:auto;
}
:root:not([data-ehx-range-view="numbers"]) .ehx-ranges #rangebar span {
  position:absolute;
  inset:-6px 0;
  font-size:0;
}
body #rangebar:empty {
  display: none;
}

body .ehx-ranges {
  width: 100%;
  margin: 0 auto 6px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  text-align: center;
}

body .ehx-ranges summary {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  min-height: 28px;
  margin: auto;
  padding: 0 10px;
  border-radius: var(--ehx-radius);
  background: var(--ehx-card);
  color: var(--ehx-muted-foreground);
  font-weight: 600;
  list-style: none;
  cursor: pointer;
}

body .ehx-ranges summary::-webkit-details-marker { display:none; }
body .ehx-ranges summary span:empty { display:none; }
body .ehx-ranges summary span {
  color: var(--ehx-foreground);
  font-variant-numeric: tabular-nums;
}

body .ehx-ranges summary::after {
  content: '';
  width: 6px;
  height: 6px;
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  transform: translateY(-2px) rotate(45deg);
}
body .ehx-ranges details[open] > summary::after { transform: translateY(2px) rotate(225deg); }
body .ehx-ranges summary:hover {
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
}
body .ehx-ranges details > p { margin: 8px 0; line-height: 1.5; }

body .ehx-ranges :is(#rangebar,.ehx-range-grid) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(36px, 1fr));
  gap: 4px;
  width: 100%;
  max-width: 1020px;
  height: auto;
  margin: 0 auto 8px;
  padding: 8px;
  background: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
  font-variant-numeric: tabular-nums;
}

body .ehx-ranges :is(#rangebar,.ehx-range-grid) > a {
  display: block;
  border-radius: var(--ehx-radius);
  text-decoration: none;
}
body .ehx-ranges :is(#rangebar,.ehx-range-grid) div {
  display: grid;
  place-items: center;
  width: auto;
  height: 32px;
  border-radius: var(--ehx-radius);
  color: var(--ehx-muted-foreground);
  background: var(--ehx-background);
}
body .ehx-ranges :is(#rangebar,.ehx-range-grid) a > div {
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
}
body .ehx-ranges :is(#rangebar,.ehx-range-grid) div[data-inrange="1"] {
  background: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  font-weight: 700;
}
body .ehx-ranges :is(#rangebar,.ehx-range-grid) a:is(:hover, :focus-visible),
body .ehx-ranges summary:focus-visible {
  outline: 2px solid var(--ehx-primary);
  outline-offset: 1px;
}
@media (max-width:760px) {
  #nb { scrollbar-width:none; }
  body .searchnav:has(> div:nth-of-type(7):last-of-type) {
    grid-template-columns:repeat(2,minmax(0,1fr)) minmax(0,1.42fr) repeat(2,minmax(0,1fr));
    padding:6px; gap:5px;
  }
  body .searchnav > div:first-of-type:nth-last-of-type(7) { grid-area:2/1/3/4; }
  body .searchnav > div:nth-of-type(7):last-of-type { grid-area:2/4/3/6; }
  body .searchnav:has(> .ehx-jump-date) > div:first-of-type:nth-last-of-type(7) { grid-column:1/3; }
  body .searchnav > div:nth-of-type(7) + button.ehx-jump-date { grid-area:2/3/3/4; }
  body .searchnav:has(> div:nth-of-type(7)) > div > :is(a,span,.ehx-select-trigger,select) {
    width:100%; min-width:0; justify-content:center; padding-inline:2px !important; font-size:11px;
  }
  body .searchnav > div:is(:first-of-type,:last-of-type):empty { display:none; }
  body .searchnav > div:first-of-type:empty ~ div:nth-of-type(7):last-of-type { grid-column:1/-1; }
  body .searchnav > div:first-of-type:empty ~ div:nth-of-type(7):last-of-type:has(+ .ehx-jump-date) { grid-column:1/5; }
  body .searchnav > div:first-of-type:empty ~ div:nth-of-type(7) + button.ehx-jump-date { grid-column:5/6; }
  body .searchnav > div:first-of-type:empty ~ div:nth-of-type(7):empty + button.ehx-jump-date { grid-column:1/-1; }
  body .searchnav > div:first-of-type:empty ~ div:nth-of-type(7):empty + button.ehx-jump-date span { display:inline; }
  body .searchnav > div:first-of-type:nth-last-of-type(7):not(:empty) {
    flex-wrap:nowrap; gap:4px; font-size:11px;
  }
  body .searchnav > div:first-of-type:nth-last-of-type(7) .ehx-select-trigger {
    flex:1; min-width:0;
  }
}
@media (max-width:560px) {
  #searchbox table.itc .cs { font-size:clamp(10px,2.85vw,12px); padding-inline:0; min-width:0; }
  #searchbox form > div:has(> a + a):not(#advdiv) {
    display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; width:100%;
  }
  #searchbox form > div > a { justify-content:center; padding-inline:3px; font-size:11px; }
}
@media (max-width:369px) {
  #searchbox table.itc tbody { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
`;

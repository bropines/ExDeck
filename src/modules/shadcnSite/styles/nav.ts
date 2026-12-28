export const NAV_CSS = `
/* ==========================================================================
   Compact Top Navigation Bar (#nb)
   ========================================================================== */

#nb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 3px 4px;
  width: 100%;
  max-width: none;
  min-height: 42px;
  margin: 0;
  padding: 5px 12px;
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
  display: inline-block;
  padding: 5px 9px;
  border-radius: calc(var(--ehx-radius) - 1px);
  border: 1px solid transparent;
  color: var(--ehx-muted-foreground);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.35;
  white-space: nowrap;
  vertical-align: middle;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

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

.cs:hover {
  filter: brightness(1.08);
}

#searchbox input[name="f_search"],
#f_search {
  flex: 1 1 auto;
  width: auto;
  min-width: 200px;
  max-width: none;
  height: 32px;
  padding: 4px 10px;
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

table.ptt,
table.ptb {
  margin: 12px auto;
  border-collapse: separate;
  border-spacing: 4px;
  background: transparent;
  border: none;
}

table.ptt td,
table.ptb td {
  background-color: var(--ehx-card);
  border: 1px solid color-mix(in srgb, var(--ehx-foreground) 16%, var(--ehx-border));
  border-radius: var(--ehx-radius);
  padding: 0;
  min-width: 32px;
  height: 30px;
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
  padding: 0 9px;
  color: var(--ehx-foreground);
  font-weight: 500;
  font-size: 12px;
  box-sizing: border-box;
  text-decoration: none;
}

table.ptt td.ptds,
table.ptb td.ptds {
  background-color: var(--ehx-secondary);
  border-color: var(--ehx-ring);
  box-shadow: inset 0 -2px 0 var(--ehx-primary);
  color: var(--ehx-foreground);
  font-weight: 600;
}

table.ptt td.ptds a,
table.ptb td.ptds a {
  color: var(--ehx-foreground);
  font-weight: 600;
}

table.ptt td.ptdd,
table.ptb td.ptdd {
  opacity: 0.55;
  color: var(--ehx-muted-foreground);
  cursor: default;
}

body .searchnav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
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

body .searchnav > div:last-child {
  flex: 1 1 0;
  justify-content: flex-end;
  margin-left: 0;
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
  border: 1px solid var(--ehx-border);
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
  opacity: 0.55;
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

body #rangebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3px;
  width: 100%;
  max-width: 1220px;
  height: auto;
  margin: 0 auto 8px;
  padding: 5px 10px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-sizing: border-box;
}

body #rangebar a {
  flex: 1 1 0;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border-radius: 9999px;
}

body #rangebar a > div {
  width: 100%;
  height: 5px;
  margin: 0;
  border-radius: 9999px;
  background-color: var(--ehx-secondary);
  border: 1px solid var(--ehx-border);
  transition: background-color 120ms ease, transform 120ms ease;
}

body #rangebar a:hover > div {
  background-color: var(--ehx-muted-foreground);
  transform: scaleY(1.4);
}

body #rangebar a > div[data-inrange="1"] {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
}
`;

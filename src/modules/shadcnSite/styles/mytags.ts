export const MYTAGS_CSS = `
/* My Tags (/mytags) */
body #outer:has(> #usertag_form) {
  max-width: 1120px !important;
  --tag-control: 34px;
}
body #tagset_outer,
body #usertags_mass,
body #usertags_outer {
  min-width: 0 !important;
  max-width: none !important;
  overflow: visible;
  width: 100%;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 0 auto;
  box-sizing: border-box;
}

body #tagset_outer,
body #usertags_mass {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: auto;
  float: none;
  box-sizing: border-box;
}

body #tagset_outer {
  justify-content: flex-start;
  margin-bottom: 12px;
}
body #tagset_outer > div:has(.ehx-ui-btn) { margin-left:auto !important; }
body #usertags_outer {
  background: var(--ehx-secondary);
  padding: 0;
  container-type: inline-size;
}
body #usertags_outer > div:not(:first-child) {
  background: var(--ehx-card);
}
body #usertags_outer > div:last-child {
  border-radius: 0 0 var(--ehx-radius) var(--ehx-radius);
}
body #usertags_outer > div:not(:first-child):hover {
  background: var(--ehx-secondary);
}

body #usertags_outer > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 100px 82px 34px 94px 58px 98px;
  max-width: none !important;
  padding: 9px 14px;
  margin: 0;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: auto;
  float: none;
  box-sizing: border-box;
}

body #usertags_outer > div > div:last-child { justify-content:center; }
@container (max-width: 810px) {
  body #usertags_outer > div {
    grid-template-columns: 34px 94px 54px minmax(0,1fr);
    gap: 8px;
    padding: 12px;
  }
  body #usertags_outer > div > div:first-child { grid-column:1/-1; }
  body #usertags_outer > div > div:nth-child(2) { grid-column:1/3; }
  body #usertags_outer > div > div:nth-child(3) { grid-column:3/5; }
  body #usertags_outer > div > div:last-child { justify-content:flex-end; }
}
@container (max-width: 320px) {
  body #usertags_outer > div > div:last-child { grid-column:1/-1; }
}
@media (max-width: 600px) {
  body #outer:has(> #usertag_form) { padding: 10px !important; }
  body #tagset_outer > div:has(.ehx-ui-btn) { margin-left:0 !important; }
  body #tagset_outer, body #usertags_mass { gap:8px; padding:12px; }
}

body #tagset_outer > div,
body #usertags_outer > div > div,
body #usertags_mass > div {
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  border: none !important;
  border-top: none !important;
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

body #usertags_outer > div > div:first-child {
  display: flex;
  min-width: 0;
  width: 100%;
}

.tagcomplete {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
}

#usertags_outer :is(.tagcomplete, #tagname_new, #usertag_0 > div:first-child) {
  max-width: none !important;
}
body #usertags_outer #tagsave_0:disabled {
  background: var(--ehx-card) !important;
  border: 1px solid var(--ehx-control-border) !important;
}
#tagname_new {
  text-overflow: ellipsis;
  width: 100% !important;
  min-width: 0;
  box-sizing: border-box;
}

button.jscolor {
  width: 28px;
  height: 28px;
  min-width: 28px;
  padding: 0;
  margin: 0;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-control-border);
  cursor: pointer;
}
button.jscolor:is(:hover,:focus-visible) { border-color:var(--ehx-ring); }

body #usertags_outer > div + div {
  border-top: 1px solid var(--ehx-border);
}

body :is(#tagset_outer, #usertags_outer, #usertags_mass) :is(input[type="text"], input[type="button"], input[type="submit"], button.jscolor, button.ehx-select-trigger, .ehx-ui-btn) {
  box-sizing: border-box !important;
  height: var(--tag-control) !important;
  min-height: var(--tag-control) !important;
  margin: 0 !important;
  border-radius: var(--ehx-radius) !important;
  font-size: 13px !important;
  line-height: 1.4 !important;
}
body :is(#tagset_outer, #usertags_outer) input[type="text"] {
  padding: 0 10px !important;
  font-family: inherit !important;
  font-weight: 400 !important;
}
body :is(#tagset_outer, #usertags_outer) input:is([id^="tagweight"],[id^="tagcolor"]) {
  width: 100% !important;
  min-width: 0 !important;
  padding: 0 5px !important;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
body #tagset_outer > div:has(#tagcolor) { width:94px; }
body :is(#tagset_outer,#usertags_outer) button.jscolor { width:var(--tag-control); }
body #usertags_mass {
  margin-top: 12px;
  justify-content: flex-end;
}

body #usertag_target {
  height: 32px;
  padding: 0 26px 0 10px;
  line-height: 1.4;
  width: auto;
  min-width: 150px;
}

body #usertags_button {
  width: auto;
  height: 32px;
  padding: 0 14px;
  white-space: nowrap;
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
  overflow: hidden;
}

.tagcomplete-items > div {
  padding: 6px 10px;
  cursor: pointer;
  color: var(--ehx-popover-foreground);
  font-size: 12px;
}

.tagcomplete-items > div:hover,
.tagcomplete-items > div.tagcomplete-active {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
}

`;

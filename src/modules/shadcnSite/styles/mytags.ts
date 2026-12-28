export const MYTAGS_CSS = `
/* My Tags (/mytags) */
#tagset_outer,
#usertags_outer {
  min-width: 0 !important;
  max-width: 100%;
  overflow-x: auto;
  width: 100%;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 12px 14px;
  margin: 12px auto;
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
}

body #usertags_outer > div {
  display: grid;
  grid-template-columns: minmax(200px, 1fr) auto auto 28px 84px 64px 86px;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: auto;
  float: none;
  box-sizing: border-box;
}

@media (max-width: 820px) {
  body #usertags_outer > div {
    display: flex;
    flex-wrap: wrap;
  }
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

#tagname_new {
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
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--ehx-border);
}

body #usertags_outer input[id^="tagweight"] {
  width: 56px;
  padding: 4px 6px;
  text-align: center;
}

body #usertags_mass {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 10px 14px;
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

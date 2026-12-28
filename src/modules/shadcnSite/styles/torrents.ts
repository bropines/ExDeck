export const TORRENTS_CSS = `
/* ==========================================================================
   Torrents Search & Info (/torrents.php)
   ========================================================================== */

#torrentform {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  width: 100%;
  max-width: 1220px;
  margin: 0 auto 12px;
  padding: 10px 14px;
  box-sizing: border-box;
  text-align: left;
}

#torrentform br {
  display: none;
}

#torrentform #focusme {
  order: 1;
  flex: 1 1 360px;
  width: auto !important;
  min-width: 220px;
  height: 34px;
  font-size: 13px !important;
}

#torrentform input:is([value="Search Torrents"],[value="Поиск торрентов"]) {
  order: 2;
  height: 34px;
  padding: 0 14px;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#torrentform input:is([value="Search Torrents"],[value="Поиск торрентов"]):hover {
  background-color: color-mix(in srgb, var(--ehx-primary) 88%, var(--ehx-background)) !important;
  color: var(--ehx-primary-foreground) !important;
  border-color: var(--ehx-primary) !important;
}

#torrentform input:is([value="Clear"],[value="Очистить"]) {
  order: 3;
  height: 34px;
  padding: 0 12px;
}

#torrentform p {
  order: 4;
  flex: 1 0 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  margin: 0;
  padding: 0 !important;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#torrentform p a {
  display: inline-flex;
  align-items: center;
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none !important;
  transition: background-color 150ms ease, border-color 150ms ease;
}

#torrentform p a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#torrentform p a:not([style*="text-decoration"]) {
  background-color: color-mix(in srgb, var(--ehx-primary) 20%, var(--ehx-secondary));
  border-color: var(--ehx-primary);
  color: var(--ehx-foreground);
}

div.ido > form[action*="favorites.php"] input[type="submit"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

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

body:not(:has(#nb)):has(> .stuffbox) {
  padding: 8px !important;
}

body:not(:has(#nb)):has(> .stuffbox) > .stuffbox {
  width: auto !important;
  height: auto !important;
  margin: 0 auto !important;
}

.stuffbox #torrentinfo {
  border: none;
  padding: 0;
  margin: 0;
  background: transparent;
}

#torrentinfo table,
#torrentinfo div[style*="border"] {
  border-color: var(--ehx-border) !important;
}

input[name="torrent_info"] {
  width: auto !important;
}

/* Inline Torrents Table Action Buttons */
.ehx-tt-col,
.ehx-tt-cell {
  width: 1%;
  white-space: nowrap;
  text-align: center !important;
}

.ehx-tt-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}

.ehx-tt-btn,
.ehx-tt-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 9px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ehx-tt-btn--dl {
  background-color: color-mix(in srgb, var(--ehx-primary) 18%, var(--ehx-secondary));
  border-color: color-mix(in srgb, var(--ehx-primary) 45%, var(--ehx-border));
  color: var(--ehx-foreground);
}

.ehx-tt-btn--dl:hover:not(:disabled) {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-tt-btn--magnet:hover:not(:disabled) {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

.ehx-tt-toggle {
  margin-left: auto;
  height: 26px;
  padding: 0 10px;
  font-size: 12px;
}

.ehx-tt-toggle[data-active="1"] {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-tt-btn:disabled {
  opacity: 0.55;
  cursor: wait;
}
`;

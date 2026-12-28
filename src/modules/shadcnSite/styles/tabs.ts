// Share the selected, hover and focus states across native and embedded tabs.
// Keep links as links for history, keyboard navigation and opening a new tab.
const rows = ':is(#lb,#coinselector,.ehx-directory,.ehx-news-choice,.ehx-portal-links,.ehx-portal-sections)';
const tracks = ':is(#lb,#coinselector,.ehx-directory,.ehx-news-choice,.ehx-portal-links,.ehx-portal-sections,.ehx-record-groups,.ehx-cmt-modes,.ehx-seg-track,.ehx-sp-seg)';
const item = `body ${tracks} :is(button,a:not(:has(> div)),a > div)`;

export const TABS_CSS = `
body ${tracks} {
  border-radius:var(--ehx-radius) !important;
  background:color-mix(in srgb,var(--ehx-secondary) 82%,var(--ehx-card)) !important;
  padding:4px !important; gap:2px !important; border:0 !important;
  box-sizing:border-box; align-items:center;
}
body ${rows} {
  width:fit-content !important; min-width:0 !important;
  max-width:calc(100% - 16px) !important;
  margin-inline:auto !important;
  justify-content:center;
}
body #lb > div {gap:2px; min-width:0; max-width:100%;}
body #lb {margin-block:14px !important;}
body .ehx-portal-sections {margin-block:10px 0;}
body #coinselector a {text-decoration:none;}
body :is(.ehx-record-tools,.ehx-cmt-editor) :is(.ehx-record-groups,.ehx-cmt-modes) {
  background:var(--ehx-layer-3) !important;
}
${item} {
  border-radius:max(3px,calc(var(--ehx-radius) - 3px)) !important;
  background:transparent !important; color:var(--ehx-muted-foreground) !important;
  border:0 !important; box-shadow:none !important; margin:0 !important;
  font-family:var(--ehx-font) !important; font-weight:600 !important;
  text-shadow:none !important; text-decoration:none !important;
  line-height:1.35; box-sizing:border-box; cursor:pointer;
  transition:background-color .12s ease,color .12s ease;
}
body ${rows} :is(a:not(:has(> div)),a > div,button[type=button]) {
  display:inline-flex; align-items:center; justify-content:center;
  height:auto !important; min-height:30px !important; padding:6px 11px !important;
  font-size:13px !important; text-align:center;
}
${item}:hover, body #coinselector a > div:not([data-selected]):hover {
  background:color-mix(in srgb,var(--ehx-foreground) 7%,transparent) !important;
  color:var(--ehx-foreground) !important;
}
${item}:is([aria-pressed=true],[aria-current=page],[data-selected],[data-active="1"],[data-ehx-upload-current],[style*="bold"],.ehx-seg-btn--active),
body #nb a[data-ehx-nav-active="1"] {
  color:var(--ehx-foreground) !important; background:var(--ehx-background) !important;
  box-shadow:0 1px 3px rgb(0 0 0 / 16%) !important;
  border-color:transparent !important;
}
${item}:focus-visible {outline:2px solid var(--ehx-ring);outline-offset:-2px;}
body .ehx-sp-seg {padding:2px !important;}
body .ehx-portal:is([data-page=news],[data-page=home],[data-page=exchange]) {
  width:96vw; height:94dvh;
}
@media (max-width:760px) {
  body ${rows} :is(a:not(:has(> div)),a > div,button[type=button]) {
    font-size:12px !important; padding:6px 8px !important;
  }
  body .ehx-portal .ehx-portal-links {justify-content:flex-start;}
}
`;

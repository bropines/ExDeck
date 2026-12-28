export const SURFACES_CSS = `
:root[data-ehx-swap] body > :not(#ehx-root):not([data-ehx-persist]) {
  opacity: 0 !important; pointer-events: none !important; transition: none !important;
}
/* Retain the native submitter and all of its event handlers. */
body span.ehx-submit-caption {
  display:inline-grid; vertical-align:middle; max-width:100%;
  grid-template-columns:minmax(0,1fr); align-items:stretch;
  color:var(--ehx-foreground); font-size:13px; font-weight:600;
}
body #adon span.ehx-submit-caption {margin:auto auto 0;}
body #favact span.ehx-submit-caption > input[type=submit] {background:var(--ehx-secondary) !important;}
body span.ehx-submit-caption > span {
  display:block !important; grid-area:1/1; position:relative; pointer-events:none; align-self:center;
  text-align:center; padding:6px 12px; overflow-wrap:anywhere; color:inherit;
}
body span.ehx-submit-caption:has(input:disabled) > span {opacity:.55;}
body #fsdiv .ehx-submit-caption {color:var(--ehx-primary-foreground);}
body :is(#fsdiv,.homebox,#favact,#fpm,#adon,#b.stuffbox) span.ehx-submit-caption > input[type=submit] {
  grid-area:1/1; width:100% !important; height:100% !important; min-width:0 !important;
  margin:0 !important; -webkit-text-fill-color:transparent !important; text-shadow:none !important;
}
body :is(.ido,#m,.stuffbox:not(.jumppop)) {
  background-color: var(--ehx-layer-1) !important;
}
body :is(.ehx-uconfig-group,.ehx-portal > header,#profile_outer) {
  background: var(--ehx-layer-2) !important;
}
body .ehx-uconfig-group > h2 {
  text-align: left !important; margin: 0 0 8px !important;
  padding: 2px 0 2px 10px !important; border: 0 !important;
  border-left: 3px solid var(--ehx-primary) !important;
}
body .ehx-uconfig-group {
  border-color: color-mix(in srgb,var(--ehx-primary) 12%,var(--ehx-border)) !important;
}
body #profile_outer :is(input[type=button],input[type=submit],button:not(.ehx-select-trigger)) {
  background-color:var(--ehx-layer-3);
  border-color:var(--ehx-control-border);
}
body #profile_outer :is(input,button):enabled:hover {border-color:var(--ehx-ring);}
body :is(#nb,.ehx-portal-sections) {
  background-color: var(--ehx-layer-1) !important;
}
body :is(.ehx-uconfig-group,#b.stuffbox,#t.stuffbox) th {
  background-color:var(--ehx-layer-3) !important;
}
`;

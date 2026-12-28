export const SURFACES_CSS = `
:root[data-ehx-swap] body > :not(#ehx-root):not([data-ehx-persist]) {
  opacity: 0 !important; pointer-events: none !important; transition: none !important;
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
body :is(#nb,#apply,.ehx-portal-sections) {
  background-color: var(--ehx-layer-1) !important;
}
body :is(.ehx-uconfig-group,#b.stuffbox,#t.stuffbox) th {
  background-color:var(--ehx-layer-3) !important;
}
`;

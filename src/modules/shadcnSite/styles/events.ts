// Native event links can carry a single-use encounter. Keep the original DOM and handlers.
export const EVENTS_CSS = `
:is(body,dialog.ehx-portal) > #eventpane {
  box-sizing:border-box; flex:none;
  width:min(820px,calc(100% - 24px)) !important;
  height:auto !important;
  margin:14px auto !important;
  padding:15px 18px !important;
  border:1px solid var(--ehx-control-border) !important;
  border-radius:calc(var(--ehx-radius) + 4px);
  color:var(--ehx-foreground) !important;
  background:var(--ehx-layer-2) !important;
  font-size:14px !important;
  line-height:1.45;
  overflow-wrap:anywhere;
}
:is(body,dialog.ehx-portal) > #eventpane > div { margin:0 !important; }
:is(body,dialog.ehx-portal) > #eventpane > div + div { margin-top:6px !important; }
:is(body,dialog.ehx-portal) > #eventpane > div:first-child { font-size:15px !important; }
:is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i]) {
  display:grid;
  grid-template-columns:42px minmax(0,1fr) auto auto;
  align-items:center;
  gap:10px 14px;
  text-align:left !important;
  background:linear-gradient(105deg,color-mix(in srgb,var(--ehx-status-warn) 11%,var(--ehx-layer-1)),var(--ehx-layer-1) 65%) !important;
  border-color:color-mix(in srgb,var(--ehx-status-warn) 36%,var(--ehx-border)) !important;
}
:is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i])::before {
  content:"";
  width:36px; height:36px;
  background:var(--ehx-status-warn);
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' stroke='black' stroke-width='1.7' fill='none' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M3 3l4 1 11 12-2 2L4 7zM14 20l6-6m-3 3 4 4M14.5 8.5 18 4l3-1-1 4-3 3M10 14l-4 4m-2-4 6 6m-3-3-4 4'/%3E%3C/svg%3E") center/contain no-repeat;
}
:is(body,dialog.ehx-portal) > #eventpane > div:has(a[href*="hentaiverse.org" i]) { margin:0 !important; }
:is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i]) > div:first-child { text-align:left; }
:is(body,dialog.ehx-portal) > #eventpane a[href*="hentaiverse.org" i] {
  display:block; padding:9px 13px; border-radius:var(--ehx-radius);
  color:var(--ehx-background); background:var(--ehx-status-warn);
  text-align:center; font-size:13px; font-weight:650;
}
:is(body,dialog.ehx-portal) > #eventpane a[href*="hentaiverse.org" i]:is(:hover,:focus-visible) {
  background:var(--ehx-primary); color:var(--ehx-primary-foreground); text-decoration:none;
}
#eventpane.ehx-dismissed {display:none !important;}
#eventpane button.ehx-encounter-close {
  width:32px !important; height:32px; min-width:32px; display:grid;place-items:center;
  color:var(--ehx-foreground);background:var(--ehx-secondary);padding:0 !important;
  border:1px solid var(--ehx-control-border);border-radius:var(--ehx-radius);font:20px/1 system-ui;cursor:pointer;
}
#eventpane button.ehx-encounter-close:hover {background:var(--ehx-accent)}
@media (max-width:680px) {
  #eventpane .ehx-encounter-close {grid-row:1;grid-column:3}
  :is(body,dialog.ehx-portal) > #eventpane:has(a[href*="hentaiverse.org" i]) {
    grid-template-columns:36px minmax(0,1fr) auto;
    padding:12px !important;
  }
  :is(body,dialog.ehx-portal) > #eventpane > div:has(a[href*="hentaiverse.org" i]) { grid-column:1/-1; }
}
`;

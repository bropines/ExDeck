export const PORTAL_CSS = `
dialog.ehx-portal {
  box-sizing:border-box; width:96vw; max-width:96vw; height:94dvh; max-height:94dvh;
  margin: auto; padding: 0; border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius); background: var(--ehx-background);
  color: var(--ehx-foreground); overflow: hidden;
}
dialog.ehx-portal[open] { display: flex; flex-direction: column; }
dialog.ehx-portal::backdrop { background: rgb(0 0 0 / 62%); }
.ehx-portal > header {
  flex:none; display: flex; gap: 10px; align-items: center; padding: 10px 14px;
  background: var(--ehx-card); border-bottom: 1px solid var(--ehx-border);
}
.ehx-portal > header strong { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; background:transparent !important; }
.ehx-portal > header a { white-space: nowrap; }
dialog.ehx-portal > header .ehx-portal-action {
  display:inline-grid !important; place-items:center; box-sizing:border-box;
  width:32px !important; min-width:32px !important; height:32px !important;
  padding:0 !important; border:1px solid var(--ehx-control-border) !important;
  border-radius:var(--ehx-radius); background:var(--ehx-layer-1) !important;
  color:var(--ehx-foreground) !important;
}
dialog.ehx-portal > header .ehx-portal-action:is(:hover,:focus-visible) {
  background:var(--ehx-accent) !important;
}
.ehx-action-icon { width:17px; height:17px; stroke:currentColor; stroke-width:2;
  stroke-linecap:round; stroke-linejoin:round; fill:none; pointer-events:none; }
.ehx-portal-links .ehx-new-tab::after { content:"↗"; margin-left:4px; }
.ehx-portal > header button[hidden] { display: none !important; }
.ehx-portal > section { min-height:0; min-width:0; scrollbar-gutter:stable both-edges; overflow: auto; overscroll-behavior: contain; padding: 12px; flex: 1; line-height: 1.55; }
.ehx-portal > section table { margin-inline: auto; }
.ehx-portal-links { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.ehx-portal-links > * { display: contents; }
.ehx-portal-links a[href] {
  display: inline-flex; padding: 5px 10px; background: var(--ehx-card);
  border: 1px solid var(--ehx-border); border-radius: var(--ehx-radius);
}
.ehx-portal-links a[href]:hover { background: var(--ehx-accent); }
.ehx-portal-links a[aria-current="page"] {
  border-color: var(--ehx-primary);
  color: var(--ehx-foreground);
  box-shadow: inset 0 -2px var(--ehx-primary);
}
.ehx-portal-form {
  display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center;
  gap: 10px; padding: 10px 0;
}
.ehx-portal-form label {
  display: grid; gap: 4px; flex: 1 1 130px; min-width: 0;
  color: var(--ehx-muted-foreground); font-size: 12px; text-align: left;
}
.ehx-portal-form :is(input, select) {
  width: 100% !important; height: 34px; min-width: 0; box-sizing: border-box;
  background: var(--ehx-background); color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border); border-radius: var(--ehx-radius);
  font-variant-numeric: tabular-nums; padding: 4px 8px;
}
.ehx-portal button {
  min-height: 32px; border-radius: var(--ehx-radius); padding: 5px 10px;
  color: var(--ehx-foreground); background: var(--ehx-secondary);
  border: 1px solid var(--ehx-control-border); cursor: pointer;
}
.ehx-portal button:hover { border-color: var(--ehx-primary); }
.ehx-portal button:disabled { opacity: .6; cursor: wait; }
@media (max-width: 540px) {
  .ehx-portal > header { padding: 8px; gap: 5px; }
  .ehx-portal > section { padding: 6px; }
}
html:has(dialog.ehx-portal[open]) { overflow: hidden; }
`;

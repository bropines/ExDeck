export const PORTAL_LAYOUT_CSS = `
.ehx-portal-sections, .ehx-directory, .ehx-portal-links {
  display: flex; justify-content: center; gap: 4px; flex-wrap: wrap;
  font-size: 13px; align-items: center;
}
.ehx-portal-sections {
  background: var(--ehx-card); border-bottom: 1px solid var(--ehx-border);
  padding: 5px 10px 0; flex: none;
}
.ehx-portal-sections a {
  display: block; padding: 7px 14px; color: var(--ehx-muted-foreground);
  font-weight: 600; border-bottom: 2px solid transparent;
}
.ehx-portal-sections a[aria-current], .ehx-directory button[aria-pressed=true] {
  color: var(--ehx-foreground); border-color: var(--ehx-primary);
  background: color-mix(in srgb,var(--ehx-primary) 10%,transparent);
}
.ehx-portal-sections a:hover { color: var(--ehx-foreground); text-decoration: none; }
.ehx-directory { margin: 4px 0 12px; }
.ehx-portal .ido:has(.ehx-directory) > h1 {display:none;}
.ehx-portal .ido:has(.ehx-directory) { margin-top:0 !important; padding-top:0 !important; }
.ehx-portal .ido > div.dc[hidden], .ehx-portal .ido:has(.ehx-directory) > hr,
.ehx-portal .dc > .c, .ehx-portal section > div:empty { display: none !important; }
.ehx-portal .ido > .dc:has(.tdo) {
  grid-template-columns: repeat(auto-fit,minmax(min(224px,100%),1fr));
  align-items: start; gap: 10px;
}
.ehx-portal .tdo > p a { color: var(--ehx-primary); }
.ehx-portal .tdo tr:hover { background:var(--ehx-accent); }
.ehx-portal .tdo td { padding-block: 4px; }
.ehx-portal .tdo td.pso { width: 20px; }
.ehx-portal .tdo tr:nth-child(-n+3) .pso { color:var(--ehx-primary) !important; font-weight:700; }
.ehx-portal details > summary {
  cursor: pointer; color: var(--ehx-foreground); font-size: 14px; font-weight: 600;
  padding: 10px 12px; background: var(--ehx-card); border-radius: var(--ehx-radius);
}
.ehx-portal details { margin-bottom: 12px; }
.ehx-portal #newsinner > table > tbody > tr {
  display: grid; grid-template-columns:minmax(0,1fr) minmax(0,2fr); gap: 14px;
}
.ehx-portal #newsinner > table > tbody > tr > td { display: block; width: auto !important; min-width: 0; }
.ehx-portal #newsinner > table { width: 100%; }
.ehx-portal .newstext { line-height: 1.7; overflow-wrap:anywhere; }
.ehx-portal-form textarea { width:100%; min-height:72px; resize:vertical; box-sizing:border-box; }
.ehx-portal-form label:has(textarea) { flex-basis:100%; }
.ehx-portal .ehx-portal-links { gap:3px; margin:auto; }
.ehx-portal .ehx-portal-links a[href] { font-size:12px; padding:5px 8px; }
.ehx-portal [data-ehx-tone=good] {color:var(--ehx-status-good);}
.ehx-portal [data-ehx-tone=bad] {color:var(--ehx-status-bad);}
.ehx-portal[data-page=bounty] table.itg { width:100%; }
.ehx-portal[data-page=bounty] table.itg td { padding:7px; }
.ehx-portal[data-page=bounty] table.itg tr:hover { background:var(--ehx-accent); }
.ehx-portal[data-page=bounty] table.itg td:first-child { white-space:normal; overflow-wrap:anywhere; }
.ehx-portal[data-page=bounty] .ehx-portal-form { background:var(--ehx-background); border-radius:var(--ehx-radius); padding:12px; }
.ehx-portal[data-page=bounty] .ehx-portal-form label:first-child { flex-grow:2; }

@media (max-width:760px) {
  .ehx-portal-sections a { font-size:12px; padding:6px; }
  .ehx-portal #newsinner > table > tbody > tr { grid-template-columns:minmax(0,1fr); }
  .ehx-portal #newsouter { padding:0; }
  .ehx-portal .ehx-portal-links {
    flex-wrap:nowrap; justify-content:flex-start; overflow-x:auto; scrollbar-width:thin;
    padding-bottom:6px;
  }
  .ehx-portal .ehx-portal-links a[href] { flex:none; }
}
`;

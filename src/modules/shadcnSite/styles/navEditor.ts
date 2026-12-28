export const NAV_EDITOR=`
.ehx-nav-editor{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
.ehx-nav-editor small{color:var(--ehx-muted-foreground);line-height:1.45}
.ehx-nav-editor :is(small,.ehx-nav-shortcuts):empty{display:none}
.ehx-nav-shortcuts,.ehx-nav-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.ehx-nav-tools{justify-content:space-between}
.ehx-nav-shortcuts>span{display:inline-flex;align-items:center;border-radius:8px;background:var(--ehx-secondary);padding-left:9px}
.ehx-nav-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;max-height:43dvh;overflow:auto;overscroll-behavior:contain;padding:2px}
.ehx-nav-tile{display:flex;align-items:center;min-height:38px;gap:4px;padding:2px 4px;background:var(--ehx-secondary);border:1px solid var(--ehx-border);border-radius:9px;user-select:none;font-size:13px;font-weight:550}
.ehx-nav-tile.is-muted{background:transparent;color:var(--ehx-muted-foreground);border-style:dashed}
.ehx-nav-tile span{flex:1}
.ehx-nav-tile button{display:grid;place-items:center;background:transparent;color:var(--ehx-muted-foreground);border:0;border-radius:6px;width:30px;height:30px;cursor:pointer}
.ehx-nav-tile [data-handle]{touch-action:none;cursor:grab}
.ehx-nav-tile button:hover,.ehx-nav-tile button:focus-visible{background:var(--ehx-background);color:var(--ehx-foreground)}
.ehx-nav-tile svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round}
.ehx-nav-tile svg.ehx-grip{stroke-width:3}
.ehx-nav-tile.ehx-grabbing{opacity:.55}
.ehx-nav-tile.ehx-drop{outline:2px solid var(--ehx-primary);outline-offset:-2px}
.ehx-nav-add{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr) auto;gap:7px;align-items:center}
.ehx-nav-add input{min-width:0;width:100%}
@media(max-width:520px){.ehx-nav-grid{grid-template-columns:minmax(0,1fr)}.ehx-nav-add{grid-template-columns:1fr auto}.ehx-nav-add input:first-child{grid-column:1/-1}}
`;

export const COMMENT_EDITOR_CSS = `
.ehx-cmt-editor {
  container-type:inline-size;
  width:100% !important; min-width:0; max-width:100%;
  color:var(--ehx-foreground); background:var(--ehx-background);
  text-align:left; font-size:13px; font-weight:400; line-height:1.55;
  box-sizing:border-box; overflow:hidden;
}
#uploadform .ehx-cmt-editor { border:1px solid var(--ehx-border); border-radius:var(--ehx-radius); }
.ehx-cmt-editor * { box-sizing:border-box; }
#formdiv .ehx-cmt-editor, #formdiv .ehx-cmt-editor div,
#uploadform .ehx-cmt-editor div {
  font-weight:400 !important; margin:0 !important;
}
#formdiv .ehx-cmt-editor .ehx-cmt-count, #uploadform .ehx-cmt-editor .ehx-cmt-count {
  margin-left:auto !important;
}
.ehx-cmt-editor .ehx-cmt-header { justify-content:space-between; }
.ehx-cmt-editor [hidden], .ehx-cmt-editor[data-mode="preview"] .ehx-cmt-panes > textarea {
  display:none !important;
}
.ehx-cmt-editor :is(.ehx-cmt-header,.ehx-cmt-address,.ehx-cmt-meta) {
  display:flex; flex-wrap:wrap; align-items:center; gap:8px 14px;
  padding:9px 12px; background:var(--ehx-layer-2);
  border-bottom:1px solid var(--ehx-border);
}
.ehx-cmt-editor .ehx-cmt-modes, .ehx-cmt-editor .ehx-cmt-tools {
  display:flex; flex-wrap:wrap; align-items:center; gap:2px;
}
.ehx-cmt-editor .ehx-cmt-modes {
  padding:3px; background:var(--ehx-background); border-radius:var(--ehx-radius);
  border:1px solid var(--ehx-border);
}
.ehx-cmt-editor button.ehx-cmt-btn {
  font-family:var(--ehx-font) !important;
  display:inline-flex; align-items:center; justify-content:center;
  cursor:pointer; padding:5px 9px; margin:0; border:0;
  background:transparent; color:var(--ehx-muted-foreground);
  min-width:30px; min-height:30px; line-height:18px;
  font-size:13px; font-weight:500; border-radius:calc(var(--ehx-radius) - 3px);
}
.ehx-cmt-editor button.ehx-cmt-btn:hover {
  background:var(--ehx-accent); color:var(--ehx-foreground);
}
.ehx-cmt-editor button.ehx-cmt-btn:focus-visible { outline:2px solid var(--ehx-ring); }
.ehx-cmt-editor button.ehx-cmt-btn[aria-pressed=true],
.ehx-cmt-editor button:is(.ehx-cmt-start,.ehx-cmt-insert) {
  background:color-mix(in srgb,var(--ehx-primary) 17%,var(--ehx-layer-1));
  color:var(--ehx-link); box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ehx-primary) 35%,transparent);
}
.ehx-cmt-editor .ehx-cmt-modes button[aria-pressed=true] {
  background:var(--ehx-layer-3); color:var(--ehx-foreground); font-weight:600;
  box-shadow:inset 0 -2px var(--ehx-primary);
}
.ehx-cmt-editor .ehx-cmt-tools button:is(.ehx-cmt-b,.ehx-cmt-u,.ehx-cmt-i,.ehx-cmt-s) {
  font-size:14px; color:var(--ehx-foreground);
}
.ehx-cmt-editor button.ehx-cmt-b {font-weight:800;}
.ehx-cmt-editor button.ehx-cmt-i {font-style:italic;}
.ehx-cmt-editor button.ehx-cmt-u {text-decoration:underline;}
.ehx-cmt-editor button.ehx-cmt-s {text-decoration:line-through;}
.ehx-cmt-editor button.ehx-cmt-url {margin-left:6px;}
.ehx-cmt-address input { flex:1 1 120px; min-width:0; }
.ehx-cmt-address input[aria-invalid=true] {border-color:var(--ehx-destructive) !important;}
.ehx-cmt-editor .ehx-cmt-panes {
  display:grid; grid-template-columns:minmax(0,1fr); align-items:stretch;
  width:100%; min-width:0; --editor-height:clamp(170px,24vh,280px);
}
.ehx-cmt-editor[data-mode=split] .ehx-cmt-panes {grid-template-columns:repeat(2,minmax(0,1fr));}
#formdiv .ehx-cmt-editor textarea, #uploadform #m .ehx-cmt-editor #ulcomment,
.ehx-cmt-editor .ehx-cmt-preview {
  width:100% !important; max-width:100% !important; min-width:0 !important;
  min-height:var(--editor-height) !important; margin:0 !important; padding:12px 14px !important;
  border:none !important; border-radius:0 !important; background:var(--ehx-background) !important;
  color:var(--ehx-foreground); text-align:left !important; line-height:1.65 !important;
  font-family:var(--ehx-font) !important; font-size:13px !important; font-weight:400 !important; overflow-wrap:anywhere; overflow:auto;
}
#formdiv .ehx-cmt-editor textarea, #uploadform #m .ehx-cmt-editor #ulcomment {
  height:var(--editor-height); resize:vertical; outline:none; box-shadow:none !important;
}
.ehx-cmt-editor .ehx-cmt-preview {
  white-space:pre-line; word-break:break-word; max-height:60vh; background:var(--ehx-layer-1) !important;
}
#formdiv .ehx-cmt-editor textarea::placeholder, #uploadform .ehx-cmt-editor textarea::placeholder {
  color:var(--ehx-muted-foreground) !important; opacity:1;
}
.ehx-cmt-editor[data-mode=split] .ehx-cmt-preview {
  border-inline-start:1px solid var(--ehx-border) !important; height:0; min-height:100% !important;
}
.ehx-cmt-preview .ehx-cmt-empty {
  display:grid; place-content:center; justify-items:center; gap:10px;
  min-height:calc(var(--editor-height) - 32px); text-align:center;
  color:var(--ehx-muted-foreground); font-size:13px;
}
.ehx-cmt-preview .ehx-cmt-link {color:var(--ehx-link); text-decoration:none; cursor:help;}
.ehx-cmt-preview .ehx-cmt-link:hover {text-decoration:underline; text-underline-offset:3px;}
.ehx-cmt-editor .ehx-cmt-meta {
  padding:7px 14px; border-top:1px solid var(--ehx-border); border-bottom:none;
  font:400 12px/1.5 var(--ehx-font); color:var(--ehx-muted-foreground); background:var(--ehx-layer-1);
}
.ehx-cmt-meta .ehx-cmt-count { margin-left:auto; font-variant-numeric:tabular-nums; }
#formdiv form > p:has(input[type=submit]) { width:100% !important; }
#formdiv form input[type=submit] { width:auto !important; min-height:34px; padding:6px 16px !important; }
@container (max-width:640px) {
  .ehx-cmt-editor[data-mode=split] .ehx-cmt-panes { grid-template-columns:minmax(0,1fr); }
  .ehx-cmt-editor[data-mode=split] .ehx-cmt-preview {
    height:auto; min-height:140px !important; border-inline-start:0 !important;
    border-top:1px solid var(--ehx-border) !important;
  }
  .ehx-cmt-editor .ehx-cmt-header {padding:7px;gap:6px;}
  .ehx-cmt-editor button.ehx-cmt-btn { padding-inline:4px; min-width:26px; }
  .ehx-cmt-editor button.ehx-cmt-url { margin-left:0; }
  .ehx-cmt-editor .ehx-cmt-tools {justify-content:center; width:100%;}
  .ehx-cmt-editor .ehx-cmt-modes {width:100%;}
  .ehx-cmt-editor .ehx-cmt-modes button {flex:1;}
}
`;

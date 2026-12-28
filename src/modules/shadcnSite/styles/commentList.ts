export const COMMENT_LIST_CSS = `
#postnewcomment[data-ehx-quote-hide] { display: none !important; }
#formdiv[data-ehx-quote-open], form[data-ehx-quote-open] { display: block !important; }
#cdiv .c1 {
  background: var(--ehx-layer-1, var(--ehx-background));
  border-color: var(--ehx-border);
  margin-bottom: 12px;
  scroll-margin-top: 16px;
}
#cdiv .c1 .c2 {
  background: var(--ehx-layer-2, var(--ehx-secondary));
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 65%, transparent);
  gap: 5px;
  padding: 8px 12px;
}
#cdiv .c1 .c3 {
  flex-wrap: wrap;
  min-width: 0;
  gap: 4px;
  overflow-wrap: anywhere;
  text-align: left;
  line-height: 1.5;
}
#cdiv .c1 .c3 a { font-size: 13px; font-weight: 650; }
#cdiv .c1 .c2 button:is(.ehx-quote-comment, .ehx-cmt-translate-btn) {
  box-sizing: border-box;
  min-height: 26px;
  padding: 3px 8px;
  margin: 0;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--ehx-foreground);
  background: var(--ehx-background);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  cursor: pointer;
  box-shadow: none;
}
#cdiv .c1 .c2 button:is(.ehx-quote-comment, .ehx-cmt-translate-btn):is(:hover, :focus-visible) {
  color: var(--ehx-foreground);
  background: var(--ehx-layer-3, var(--ehx-accent));
  border-color: var(--ehx-ring);
}
#cdiv .c1 .c4 { flex-wrap: wrap; }
#cdiv .c1 .c5 { font-variant-numeric: tabular-nums; background: var(--ehx-layer-1, var(--ehx-background)); }
#cdiv .c1 .c6 {
  line-height: 1.65;
  padding: 12px 14px;
  overflow-wrap: anywhere;
  text-align: left;
}
#cdiv .c1 .c6 blockquote {
  margin: 6px 0 10px;
  padding: 8px 12px;
  background: var(--ehx-layer-2, var(--ehx-secondary));
  border: 0;
  border-left: 3px solid var(--ehx-primary);
  border-radius: 0 var(--ehx-radius) var(--ehx-radius) 0;
  color: var(--ehx-muted-foreground);
}
#cdiv .c1 .c6 pre { white-space: pre-wrap; overflow-wrap: anywhere; }
#cdiv .c1 :is(.c7, .c8):empty { padding: 0; }
@media (max-width: 640px) {
  #cdiv .c1 .c3 { flex-basis: 100%; }
  #cdiv .c1 :is(.c2, .c6) { padding: 9px 10px; }
  #cdiv .c1 .c5 { margin-left: auto; }
}
`;

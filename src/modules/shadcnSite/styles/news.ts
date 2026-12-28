export const NEWS_CSS = `

:is(#newsinner #nt,#b .ehx-bounty-text) button.ehx-news-translate {
  display:grid; place-items:center; box-sizing:border-box;
  width:34px !important; height:34px !important; min-width:34px;
  margin:0 !important; padding:0 !important; cursor:pointer;
  background:var(--ehx-layer-3); border:1px solid var(--ehx-control-border);
  border-radius:var(--ehx-radius); color:var(--ehx-foreground);
}
#newsinner #nt .ehx-news-header {
  display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center;
  padding:12px 16px; gap:4px 12px; background:var(--ehx-layer-2);
}
#newsinner #nt .newstable:first-child .ehx-news-header {background:var(--ehx-layer-3);}
#newsinner #nt .newstable .ehx-news-header > :is(.newstitle,.newsdate) {
  grid-column:1; padding:0 !important; overflow-wrap:anywhere; background:transparent !important;
}
#newsinner #nt .ehx-news-header button.ehx-news-translate {
  grid-column:2; grid-row:1/3; background:var(--ehx-layer-1);
}
#newsinner #nt .ehx-news-change { position:relative; }
#newsinner #nt .ehx-news-change > b:first-child { padding-right:42px; min-height:30px; }
#newsinner #nt .ehx-news-change button.ehx-news-translate { position:absolute; top:10px; right:12px; }
:is(#newsinner #nt,#b .ehx-bounty-text) button.ehx-news-translate[data-state=translateError] { color:var(--ehx-status-bad); }
@media (prefers-reduced-motion:no-preference) {
  :is(#newsinner #nt,#b .ehx-bounty-text) button.ehx-news-translate:disabled svg { animation:ehx-news-spin 1s linear infinite; }
}
@keyframes ehx-news-spin { to { transform:rotate(360deg); } }
:is(#newsinner #nt,#b .ehx-bounty-text) button.ehx-news-translate:hover { border-color:var(--ehx-ring); }
:is(#newsinner #nt,#b .ehx-bounty-text) .ehx-news-result {
  margin:10px 0; padding:12px; line-height:1.6; white-space:pre-wrap;
  overflow-wrap:anywhere; background:var(--ehx-layer-2); border-radius:var(--ehx-radius);
}
#newsinner #nt .newstable > .ehx-news-result { margin-inline:16px; }
:is(#newsinner #nt,#b .ehx-bounty-text) .ehx-news-result:not([hidden]) ~ :is(.newstext,.ehx-news-copy,.ehx-news-preview,.ehx-news-expand),
:is(#newsinner #nt,#b .ehx-bounty-text) .ehx-news-result[hidden] { display:none !important; }

#newsouter, #newsouter #newsinner { max-width: none !important; }
#newsinner #nt [data-ehx-news-grid] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}
#newsinner #nt [data-ehx-news-grid] > :not(.newstable, .ehx-news-change) {
  grid-column: 1 / -1;
}
#newsinner #nt [data-ehx-news-grid] > .ehx-news-change {
  background: var(--ehx-layer-2);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  min-width: 0;
  overflow-wrap: anywhere;
}
#newsinner #nt .ehx-news-copy > br:is(:first-child, :first-child + br, :last-child, :has(+ br:last-child), :has(+ br + br:last-child)) {
  display: none;
}
#newsinner #nt .newstable .ehx-news-preview {
  padding: 14px 16px 0;
  line-height: 1.65;
}
#newsinner #nt button.ehx-news-expand {
  display: block;
  background: transparent;
  border: none;
  color: var(--ehx-link);
  margin: 8px 0 0;
  padding: 4px 0;
  font-size: 13px;
  box-shadow: none;
}
#newsinner #nt .newstable button.ehx-news-expand { margin: 8px 16px 12px; }
#newsinner #nt button.ehx-news-expand:hover { text-decoration: underline; }
#newsinner #nt button.ehx-news-more {
  justify-self: center;
  padding: 8px 20px;
  border-radius: var(--ehx-radius);
  font-variant-numeric: tabular-nums;
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border);
  background: var(--ehx-layer-2);
}
#newsinner #nt button.ehx-news-more:hover { background: var(--ehx-layer-3); }
#newsinner #nt :is(.ehx-news-preview, .ehx-news-more)[hidden] { display: none !important; }
@media (max-width: 820px) {
  #newsinner #nt [data-ehx-news-grid] { grid-template-columns: minmax(0, 1fr); gap: 10px; }
}
#newsouter #newsinner > table#nt[data-ehx-news-tabs] > tbody > tr {
  grid-template-columns: minmax(0, 1fr);
}
#newsinner #nt [data-ehx-news-hide] { display: none !important; }
#newsinner .ehx-news-choice {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 5px;
  padding: 5px;
  background: var(--ehx-layer-1);
  border-radius: var(--ehx-radius);
}
#newsinner > .ehx-news-choice { margin-bottom: 12px; }
#newsinner .ehx-news-choice button[type=button] {
  margin: 0;
  padding: 6px 12px;
  border: 1px solid transparent;
  border-radius: var(--ehx-radius);
  background: transparent;
  color: var(--ehx-muted-foreground);
  font-size: 13px;
  min-height: 32px;
  box-shadow: none;
}
#newsinner .ehx-news-choice button[type=button]:hover {
  background: var(--ehx-layer-2);
  color: var(--ehx-foreground);
}
#newsinner .ehx-news-choice button[type=button][aria-pressed=true] {
  background: var(--ehx-layer-3);
  color: var(--ehx-foreground);
  border-color: color-mix(in srgb, var(--ehx-primary) 40%, var(--ehx-border));
}
#newsinner .ehx-news-notice {
  margin: 0 0 12px;
  border-radius: var(--ehx-radius);
  background: color-mix(in srgb, var(--ehx-status-warn) 10%, var(--ehx-layer-1));
  border-left: 3px solid var(--ehx-status-warn);
  text-align: left;
}
#newsinner .ehx-news-notice summary {
  font-weight: 600;
  padding: 10px 15px;
  cursor: pointer;
  color: color-mix(in srgb, var(--ehx-status-warn) 60%, var(--ehx-foreground));
}
#newsinner .ehx-news-notice .ehx-news-warning {
  margin: 0;
  padding-top: 0;
  border: none;
  background: transparent;
}
#newsouter #newsinner > table#nt,
#newsouter #newsinner > table#nt > tbody {
  display: block;
  width: 100% !important;
  border: none !important;
  margin: 0;
  padding: 0;
}
#newsouter #newsinner > table#nt > tbody > tr {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.8fr);
  gap: 16px;
  align-items: start;
}
#newsinner #nt td.nd {
  display: grid;
  gap: 16px;
  min-width: 0;
  width: auto !important;
  padding: 0 !important;
  text-align: left;
  font-size: 13px;
  line-height: 1.6;
}
#newsinner #nt .nd > :is(details, .nwo) {
  margin: 0 !important;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  overflow: hidden;
  background: var(--ehx-layer-1) !important;
  padding: 0 !important;
}
#newsinner #nt .nd > details > .nwo {
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
}
#newsinner #nt .nd :is(.nwo > h2, details > summary) {
  background: var(--ehx-layer-3) !important;
  margin: 0 !important;
  padding: 11px 15px !important;
  font-size: 15px !important;
  font-weight: 650;
  line-height: 1.4;
  border: none !important;
  border-radius: 0;
  color: var(--ehx-foreground) !important;
  text-align: left !important;
}
#newsinner #nt summary { cursor: pointer; }
#newsinner #nt h2 a:not(:hover) { color: inherit; }
#newsinner #nt .nwo > .nwi {
  background: transparent !important;
  padding: 0 !important;
  margin: 0 !important;
  color: var(--ehx-foreground);
}
#newsinner #nt .nd .nwo > .nwi[data-ehx-news-grid] {
  padding: clamp(8px, 1.2vw, 14px) !important;
}
#newsinner #nt .nwo .nwu {
  padding: 12px 14px;
  font-size: 12px;
  background: var(--ehx-layer-2);
}
#newsinner :is(.ehx-news-warning, .ehx-news-change, .ehx-news-status) {
  padding: 13px 15px;
  line-height: 1.55;
}
#newsinner :is(.ehx-news-change, .ehx-news-status) + section {
  border-top: 1px solid var(--ehx-border);
}
#newsinner .ehx-news-change:nth-child(even) {
  background: var(--ehx-layer-2);
}
#newsinner :is(.ehx-news-change, .ehx-news-status) > b:first-child {
  display: block;
  margin-bottom: 6px;
  color: var(--ehx-foreground);
  font-weight: 650;
}
#newsinner .ehx-news-change > b:first-child {
  color: var(--ehx-link);
  font-variant-numeric: tabular-nums;
  letter-spacing: .03em;
}
#newsinner .ehx-news-status > i:last-child {
  display: block;
  margin-top: 6px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  font-style: normal;
}
#newsinner :is(.ehx-news-change, .ehx-news-status, .ehx-news-warning) > br:is(:nth-last-child(-n+3), :nth-child(2), :nth-child(3)) {
  display: none;
}
#newsinner .ehx-news-warning {
  margin: 14px 14px 0;
  border-radius: var(--ehx-radius);
  border-left: 3px solid var(--ehx-status-warn);
  background: color-mix(in srgb, var(--ehx-status-warn) 10%, var(--ehx-layer-1));
}
#newsinner .ehx-news-warning > b,
#newsinner .ehx-news-warning > b > span {
  color: var(--ehx-foreground) !important;
  font-weight: 500;
}
#newsinner #nt .nd > .nwo:has(.newstable) {
  display: grid;
  gap: 14px;
  border: none;
  background: transparent !important;
}
#newsinner #nt .newstable {
  min-width: 0;
  overflow-wrap: anywhere;
  margin: 0 !important;
  padding: 0 !important;
  overflow: hidden;
  background: var(--ehx-layer-1) !important;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
}
#newsinner #nt .newstitle, #newsinner #nt .newsdate {
  margin: 0 !important;
  border: 0 !important;
  background: var(--ehx-layer-2) !important;
  padding: 12px 16px 3px !important;
  text-align: left;
}
#newsinner #nt .newstable:first-child :is(.newstitle,.newsdate) {
  background: var(--ehx-layer-3) !important;
}
#newsinner #nt .newstitle a { font-size: 16px !important; line-height: 1.35; }
#newsinner #nt .newsdate {
  padding: 0 16px 11px !important;
  font-variant-numeric: tabular-nums;
  color: var(--ehx-muted-foreground) !important;
}
#newsinner #nt .newstext {
  padding: 14px 16px !important;
  line-height: 1.65;
  background: transparent;
}
#newsinner #nt .newslink {
  text-align: right;
  padding: 0 16px 14px !important;
}
#newsinner #nt .newslink a {
  display: inline-block;
  padding: 5px 10px;
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
  font-size: 12px;
}
#newsinner #nt .newslink a:hover { background: var(--ehx-layer-3); }
#newsinner #nt .ehx-news-archive {text-align:center; padding:6px 0;}
#newsinner #nt .ehx-news-archive a {color:var(--ehx-muted-foreground);}
#newsinner #nt .ehx-news-archive a:hover {color:var(--ehx-foreground);}
@media (max-width: 820px) {
  #newsouter #newsinner > table#nt > tbody > tr { grid-template-columns: minmax(0, 1fr); }
  #newsouter { padding-inline: 8px; }
  #newsinner .ehx-news-choice button[type=button] { font-size: 12px; padding-inline: 6px; }
}
`;

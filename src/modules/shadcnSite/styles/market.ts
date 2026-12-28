export const MARKET_CSS = `
.stuffbox[data-ehx-exchange] {
  container-type: inline-size;
  min-width: 0 !important;
  font-variant-numeric: tabular-nums;
}
.stuffbox[data-ehx-exchange] > .outer {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 12px;
  margin: 12px 0 !important;
  width: 100% !important;
  min-width: 0 !important;
  height: auto !important;
  box-sizing: border-box;
}
.stuffbox[data-ehx-exchange] > .outer > div {
  float: none !important;
  margin: 0 !important;
  padding: 12px !important;
  min-width: 0 !important;
  height: auto !important;
  background-color: var(--ehx-layer-2);
  overflow-wrap: anywhere;
}
.stuffbox[data-ehx-exchange] > .outer > div > :is(div,form) {
  float: none !important;
  width: auto !important;
  min-width: 0 !important;
  height: auto !important;
  box-sizing: border-box;
  white-space: normal !important;
}
.stuffbox[data-ehx-exchange] .outer :is(h2,h3) {
  margin: 0 0 8px !important;
  padding: 0 !important;
  border: none !important;
  text-align: left !important;
}
.stuffbox[data-ehx-exchange] .outer > div:has(> div > h3) {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 10px;
  align-content: start;
}
.stuffbox[data-ehx-exchange] .outer > div > h2 { grid-column: 1 / -1; }
.stuffbox[data-ehx-exchange] .outer > div > .c:empty { display: none; }
.stuffbox[data-ehx-exchange] .outer table {
  width: 100% !important;
  min-width: 0 !important;
  table-layout: fixed;
  margin: 0 !important;
  background: var(--ehx-layer-1);
  border: 1px solid var(--ehx-border);
  box-sizing: border-box;
  font-size: 12px;
}
.stuffbox[data-ehx-exchange] .outer table :is(td,th) {
  padding: 6px 5px !important;
  border: none;
  white-space: normal !important;
  overflow-wrap: anywhere;
  vertical-align: middle;
  line-height: 1.4;
}
.stuffbox[data-ehx-exchange] .outer table tr:nth-child(even) { background: var(--ehx-layer-2); }
.stuffbox[data-ehx-exchange] .outer table tr:hover,
.stuffbox[data-ehx-exchange] #historytable th { background: var(--ehx-layer-3); }
.stuffbox[data-ehx-exchange] .outer table:not(#historytable) td:first-child { width: 44%; }
.stuffbox[data-ehx-exchange] .outer table:not(#historytable) td:nth-child(2) {
  width: 14px;
  padding-inline: 0 !important;
  text-align: center;
  color: var(--ehx-muted-foreground);
}
.stuffbox[data-ehx-exchange] .outer table:not(#historytable) td:not(:nth-child(2)),
.stuffbox[data-ehx-exchange] #historytable tr > :nth-child(n+4) { text-align: right !important; }
.stuffbox[data-ehx-exchange] #historytable tr > :first-child { width: 12%; }
.stuffbox[data-ehx-exchange] #historytable tr > :last-child { width: 23%; }
.stuffbox[data-ehx-exchange] #historytable td > div {
  width: auto !important;
  height: auto !important;
  overflow: visible !important;
  white-space: normal !important;
}
.stuffbox[data-ehx-exchange] .outer form {
  width: auto !important;
  white-space: normal !important;
  line-height: 2.8;
}
.stuffbox[data-ehx-exchange] .outer form input[type=text] {
  min-width: 0;
  width: 92px !important;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.stuffbox[data-ehx-exchange] .outer form a {
  display: inline-block;
  padding: 0 10px;
  line-height: 30px;
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-3);
  border: 1px solid var(--ehx-control-border);
}
.stuffbox[data-ehx-exchange] .outer form a:is(:hover,:focus-visible) { border-color:var(--ehx-ring); }
@container (max-width: 980px) {
  .stuffbox[data-ehx-exchange] > .outer:has(#historytable) {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container (max-width: 760px) {
  .stuffbox[data-ehx-exchange] > .outer {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container (max-width: 500px) {
  .stuffbox[data-ehx-exchange] .outer > div:has(> div > h3) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 8px;
  }
  .stuffbox[data-ehx-exchange] > .outer > div { padding: 8px !important; }
  .stuffbox[data-ehx-exchange] #historytable tr > :is(th,td) {
    font-size: 11px;
    letter-spacing: normal;
    text-transform: none;
    padding: 6px 2px !important;
  }
  .stuffbox[data-ehx-exchange] #historytable tr > :first-child { width: 36px; }
}
.ehx-market {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(100px, .7fr) minmax(0, 1fr);
  gap: 8px;
  clear: both;
  box-sizing: border-box;
  margin: 12px auto;
  max-width: 100%;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  text-align: left;
  color: var(--ehx-foreground);
}
.ehx-market-bid { --ehx-book-color: #10b981; }
.ehx-market-ask { --ehx-book-color: #818cf8; }
.ehx-market-spread { --ehx-book-color: var(--ehx-muted-foreground); }
.ehx-market > div {
  display: grid;
  gap: 3px;
  align-content: center;
  padding: 10px 12px;
  overflow-wrap: anywhere;
  border: 1px solid color-mix(in srgb, var(--ehx-book-color) 45%, var(--ehx-border));
  border-radius: var(--ehx-radius);
  background: color-mix(in srgb, var(--ehx-book-color) 9%, var(--ehx-card));
}
.ehx-market strong {
  font-size: 12px;
  color: color-mix(in srgb, var(--ehx-book-color) 30%, var(--ehx-foreground));
}
.ehx-market b {
  color: var(--ehx-foreground);
  font-size: clamp(14px, 1.5vw, 18px);
}
.ehx-market small { font-size: 12px; }
.ehx-market .ehx-market-warning {
  --ehx-book-color: #f59e0b;
  grid-column: 1 / -1;
  padding-block: 8px;
  border-inline-start: 4px solid var(--ehx-book-color);
  font-size: 12px;
  font-weight: 600;
}
tr:is(.ehx-market-bid, .ehx-market-ask) > td {
  background: color-mix(in srgb, var(--ehx-book-color) 19%, var(--ehx-card)) !important;
  color: var(--ehx-foreground) !important;
  font-weight: 700 !important;
}
tr:is(.ehx-market-bid, .ehx-market-ask) > td:first-child {
  box-shadow: inset 3px 0 var(--ehx-book-color);
}
@media (max-width: 740px) {
  .ehx-market { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ehx-market > div { padding: 8px; }
  .ehx-market .ehx-market-spread {
    grid-row: 2;
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px;
  }
}
@media (max-width: 400px) {
  .ehx-market { grid-template-columns: minmax(0, 1fr); }
}
`;

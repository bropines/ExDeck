export const OVERVIEW_CSS = `
.stuffbox[data-ehx-overview] {
  font-variant-numeric: tabular-nums;
  text-align: left;
  overflow: visible;
  container-type: inline-size;
}
.stuffbox[data-ehx-overview] > div,
.stuffbox[data-ehx-overview] table {
  max-width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
}
.stuffbox[data-ehx-overview] :is(h1,h2,p) {
  overflow-wrap: anywhere;
}
.stuffbox[data-ehx-overview] > h1 {
  font-size: 19px !important;
  text-align: left !important;
  padding-bottom: 12px !important;
}
.stuffbox[data-ehx-overview] p {
  line-height: 1.6;
  margin: 8px 0 !important;
}
.stuffbox[data-ehx-overview="home"] {
  max-width: 1380px;
  padding: clamp(8px, 1.4vw, 18px) !important;
}
.ehx-home-dashboard {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  gap: 12px;
  width: 100% !important;
  margin: 0 !important;
}
.ehx-home-section {
  min-width: 0;
  padding: 14px 16px;
  background: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  --ehx-section: var(--ehx-status-info);
}
.ehx-home-section:not(.ehx-home-income) { grid-column: 1 / -1; }
.ehx-home-account { display: grid; align-content: start; gap: 10px; min-width: 0; }
.ehx-home-dashboard .ehx-home-section > h2 {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 15px !important;
  letter-spacing: -.015em;
  font-weight: 650;
  padding: 0 !important;
  border: none !important;
  margin: 0 0 10px !important;
}
.ehx-home-section > h2::before {
  content: "";
  width: 8px;
  height: 8px;
  background: var(--ehx-section);
  border-radius: 50%;
}
.ehx-home-dashboard .homebox {
  padding: 0 !important;
  width: 100% !important;
  margin: 0 !important;
  max-width: none;
  border: 0 !important;
  background: transparent !important;
  text-align: left !important;
  overflow-wrap: anywhere;
  border-radius: 0 !important;
}
.ehx-home-dashboard .homebox > div,
.ehx-home-dashboard .homebox p {
  max-width: 100% !important;
  width: auto !important;
  text-align: left !important;
  margin: 5px 0 !important;
  line-height: 1.45;
}
.ehx-home-dashboard .homebox table {
  width: 100% !important;
  margin: 0 !important;
  float: none !important;
}
.ehx-home-dashboard .homebox td {
  width: auto !important;
  padding: 5px 7px !important;
  background: transparent !important;
  border: none !important;
  overflow-wrap: anywhere;
  color: var(--ehx-foreground) !important;
}
.ehx-home-dashboard .homebox td:first-child {
  text-align: left !important;
}
.ehx-home-dashboard .homebox td:last-child {
  text-align: right !important;
}
.ehx-home-tracker {
  --ehx-section: var(--ehx-status-good);
  background: linear-gradient(110deg, color-mix(in srgb,var(--ehx-section) 7%,var(--ehx-card)),var(--ehx-card) 60%);
}
.ehx-home-metrics {
  display: grid;
  grid-template-columns: repeat(6,minmax(0,1fr));
  gap: 8px;
  margin: 0 0 10px;
}
.ehx-home-metrics > div {
  padding: 8px 10px;
  min-width: 0;
  border-radius: calc(var(--ehx-radius) * .75);
  background: var(--ehx-layer-2);
}
.ehx-home-metrics dt {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}
.ehx-home-metrics dd {
  margin: 1px 0 0;
  color: var(--ehx-foreground);
  font-size: clamp(15px,1.5cqw,20px);
  font-weight: 650;
  letter-spacing: -.02em;
}
.ehx-home-tracker .homebox {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  align-items: center;
  font-size: 12px;
}
.ehx-home-tracker .homebox > dl { flex: 1 1 100%; }
.ehx-home-tracker .homebox > form { margin-inline-start: auto; }
.ehx-home-tracker .homebox > p { flex: 1 1 260px; }
.ehx-home-quota .homebox p:has(strong,.ehx-unit-note) {
  background: var(--ehx-layer-2);
  padding: 7px 10px;
  border-radius: calc(var(--ehx-radius) * .7);
}
.ehx-home-quota .ehx-unit-note {
  color: color-mix(in srgb, var(--ehx-status-info) 42%, var(--ehx-foreground));
  font-size: 12px;
  font-weight: 600;
  margin-top: 4px;
}
.ehx-home-rank {
  --ehx-section: var(--ehx-status-warn);
  background: transparent;
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 9px 14px;
}
.ehx-home-dashboard .ehx-home-rank > h2 { flex: 0 0 auto; margin: 0 !important; }
.ehx-home-dashboard .ehx-home-rank .homebox { min-width: 0; }
.ehx-home-rank .homebox td:last-child { font-size: 12px; }
.ehx-home-rank .homebox td:empty { display: none; }
.ehx-home-income {
  --ehx-section: var(--ehx-status-good);
  display: flex;
  flex-direction: column;
  background: linear-gradient(165deg, color-mix(in srgb,var(--ehx-section) 8%,var(--ehx-card)),var(--ehx-card) 60%);
}
.ehx-home-income .homebox { flex: 1; display: flex; flex-direction: column; }
.ehx-home-income .homebox table { flex: 1; }
.ehx-home-income .homebox td:first-child { font-weight: 600; }
.ehx-home-income .homebox td:last-child { font-size: 12px; }
.ehx-home-income .homebox tr + tr td {
  border-top: 1px solid var(--ehx-border) !important;
}
.ehx-home-income .homebox td { padding: 10px 0 !important; }
.ehx-home-power .homebox > table > tbody > tr {
  display: grid;
  grid-template-columns: minmax(115px,.66fr) 1fr 1fr;
  gap: 14px;
  align-items: start;
}
.ehx-home-power .homebox > table > tbody > tr > td:first-child {
  background: var(--ehx-layer-2) !important;
  align-self: stretch;
  display: grid;
  place-content: center;
  text-align: center !important;
  border-radius: var(--ehx-radius);
}
.ehx-home-power .homebox td > div:last-child {
  font-size: 30px;
  font-weight: 650;
  color: var(--ehx-foreground);
}
.ehx-home-power .homebox td table td {
  font-size: 12px;
  padding: 3px 8px !important;
}
.ehx-home-power .homebox td table tr:nth-child(odd) td { background:var(--ehx-layer-1) !important; }
.ehx-home-power .homebox td table td:last-child { font-weight: 650; }
.ehx-gallery-report .ehx-report-head {
  display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom:16px;
}
.ehx-gallery-report .ehx-report-head :is(#gn,.ehx-report-title) {
  font-size:18px !important; line-height:1.4; padding:0 !important; margin:0 !important;
  text-align:left; border:none !important; min-width:0; width:auto !important;
}
.ehx-gallery-report .ehx-report-head :is(#gn,.ehx-report-title) a { color:var(--ehx-foreground) !important; }
.ehx-gallery-report .ehx-report-head > a {
  flex:none; background:var(--ehx-layer-2); border:1px solid var(--ehx-control-border);
  border-radius:var(--ehx-radius); padding:8px 12px; font-weight:600;
}
.ehx-gallery-report .ehx-report-head > a:is(:hover,:focus-visible) {
  background:var(--ehx-layer-3); border-color:var(--ehx-ring);
}
.ehx-report-ranks { display:grid; grid-template-columns: minmax(0,1fr) minmax(0,2fr); gap:12px; }
.ehx-report-visits {
  display:grid; align-content:center; gap:6px; padding:18px;
  background:linear-gradient(115deg,color-mix(in srgb,#388df4 16%,var(--ehx-layer-2)),var(--ehx-layer-2));
  border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
  font-size:14px; color:var(--ehx-muted-foreground);
}
.ehx-report-visits b { font-size:clamp(24px,4cqi,36px); color:var(--ehx-foreground); }
.ehx-gallery-report .ehx-report-ranks table {
  width:100% !important; margin:0 !important; border-collapse:separate !important; border-spacing:0;
  background:var(--ehx-layer-2); border-radius:var(--ehx-radius); overflow:hidden;
}
.ehx-gallery-report .ehx-report-ranks table :is(td,th) {
  border:0 !important; padding:6px 14px; line-height:1.35; font-size:13px;
  color:var(--ehx-foreground); font-style:normal !important;
}
.ehx-gallery-report .ehx-report-ranks table th { background:var(--ehx-layer-3); }
.ehx-gallery-report .ehx-report-ranks table td[colspan="3"] { color:var(--ehx-muted-foreground); }
.ehx-gallery-report .ehx-report-ranks table tr:hover td { background:var(--ehx-layer-3); }
.stuffbox.ehx-gallery-report #graphs { align-items:stretch; }
@container (max-width:640px) {
  .ehx-gallery-report .ehx-report-head { flex-direction:column; align-items:start; gap:8px; }
  .ehx-report-ranks { grid-template-columns:minmax(0,1fr); }
  .ehx-report-visits { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; }
  .ehx-gallery-report .ehx-report-ranks table :is(td,th) { padding:6px; }
}
.ehx-stats-chart {
  min-width: 0;
  padding: clamp(10px, 2vw, 16px);
  border: 1px solid color-mix(in srgb, var(--ehx-primary) 12%, var(--ehx-border));
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
}
.stuffbox .ehx-stats-heading {
  margin: 0 0 10px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 15px !important;
}
.ehx-home-dashboard .homebox :is(input[type="submit"],button[type="submit"]) {
  width: auto !important;
  min-width: min(120px, 100%);
  max-width: 100%;
  height: auto !important;
  min-height: 34px;
  box-sizing: border-box;
  padding: 7px 14px !important;
  line-height: 18px !important;
  text-align: center;
  white-space: normal;
}
.ehx-home-dashboard td .ehx-unit-note { text-wrap: balance; }
.ehx-unit-note {
  display: block;
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 400;
}
.ehx-gp-total {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px 12px;
  text-align: left;
  margin-bottom: 10px;
}
.ehx-gp-total b { font-size: 25px; letter-spacing: -.025em; }
.ehx-gp-total small { font-size: 11px; color: var(--ehx-muted-foreground); }
.ehx-gp-share {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-weight: 400;
}
.ehx-gp-share::before {
  content: "";
  display: inline-block;
  width: min(58%, 165px);
  height: 5px;
  vertical-align: middle;
  border-radius: 3px;
  margin-inline-end: 8px;
  background: linear-gradient(to right, var(--ehx-section) var(--ehx-share), var(--ehx-border) var(--ehx-share));
}
.ehx-report-scroll {
  min-width: 0;
  max-width: 100%;
  overflow: auto;
  scrollbar-width: thin;
  overscroll-behavior-x: contain;
}

.stuffbox[data-ehx-overview] #graphs {
  --ehx-views: color-mix(in srgb, #388df4 80%, var(--ehx-foreground));
  --ehx-hits: color-mix(in srgb, #13b896 84%, var(--ehx-foreground));
  display: grid;
  grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
  gap: 12px;
}
.stuffbox[data-ehx-overview] #graphs > div {
  width: auto !important;
  margin: 0 !important;
  float: none !important;
  min-width: 0;
}
.stuffbox[data-ehx-overview] #graphs > div:first-child {
  grid-column: 1 / -1;
}
.ehx-stats-chart {
  box-sizing: border-box;
  height: 100%;
  text-align: left;
}
.ehx-stats-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}
.ehx-stats-summary:empty { display: none; }
.ehx-stats-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 5px;
}
.ehx-stats-ratio {
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-3, var(--ehx-secondary));
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  padding: 3px 7px;
}
.ehx-stats-stat {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 132px), 1fr));
  align-content: start;
  background: var(--ehx-layer-3);
  padding: 8px 10px;
  border-radius: calc(var(--ehx-radius) * .75);
  border-inline-start: 3px solid var(--ehx-views);
  font-size: 12px;
  overflow-wrap: anywhere;
}
.ehx-stats-stat:nth-child(2) { border-color: var(--ehx-hits); }
.ehx-stats-stat span, .ehx-stats-stat b { grid-column: 1 / -1; }
.ehx-stats-stat b { font-size: 18px; }
.ehx-stats-stat small {
  color: color-mix(in srgb, var(--ehx-foreground) 70%, var(--ehx-muted-foreground));
  font-size: 11px;
}
.ehx-stats-value {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  margin-bottom: 12px;
  font-size: 12px;
}
.ehx-stats-value > span::before {
  content: "";
  display: inline-block;
  margin-right: 5px;
  border-radius: 2px;
  width: 9px;
  height: 9px;
  background: var(--ehx-views);
}
.ehx-stats-value > span:last-child::before { background: var(--ehx-hits); }
.ehx-stats-columns {
  height: 132px;
  display: flex;
  background: repeating-linear-gradient(to top, var(--ehx-border) 0 1px, transparent 1px 25%) var(--ehx-layer-1);
  border-radius: calc(var(--ehx-radius) * .65);
  overflow: hidden;
  cursor: crosshair;
  touch-action: pan-y;
}
.ehx-stats-columns:focus-visible {
  outline: 2px solid var(--ehx-ring, var(--ehx-foreground));
  outline-offset: 3px;
}
.ehx-stats-column {
  display: flex;
  flex: 1 1 0;
  justify-content: center;
  align-items: flex-end;
  gap: min(2px, 0.18cqw);
  opacity: .8;
}
.ehx-stats-column[data-current] {
  background: var(--ehx-layer-3, color-mix(in srgb, var(--ehx-foreground) 9%, transparent));
  opacity: 1;
}
.ehx-stats-column i {
  width: min(38%, 21px);
  background: var(--ehx-views);
  border-radius: 3px 3px 0 0;
}
.ehx-stats-column i:last-child { background: var(--ehx-hits); }
.ehx-stats-axis {
  display: flex;
  justify-content: space-between;
  margin: 5px 0;
  font-size: 11px;
  color: var(--ehx-muted-foreground);
}
.ehx-stats-data summary {
  color: var(--ehx-link);
  cursor: pointer;
  width: fit-content;
  font-size: 12px;
}
.ehx-stats-data table {
  width: 100% !important;
  margin: 10px 0 !important;
}
.ehx-stats-data tr:has(.stdb), .ehx-stats-data tr:has(td:only-child:empty) {
  display: none;
}
.ehx-stats-data td {
  background-color: var(--ehx-layer-1) !important;
  white-space: nowrap;
  text-align: right;
  padding: 5px 8px !important;
  font-size: 12px !important;
}
.ehx-stats-data td.stdk, .ehx-stats-data td:first-child {
  background-color: var(--ehx-layer-3) !important;
}
.ehx-stats-data td:first-child {
  position: sticky;
  left: 0;
  text-align: left;
}
#graphs .ehx-chart-bar {
  display: inline-block;
  width: 7px;
  height: var(--bar-height);
  background: var(--ehx-views);
}
#graphs .ehx-chart-bar[data-series="h"] { background: var(--ehx-hits); }

.stuffbox[data-ehx-overview="hentaiathome"] > div {
  width: auto !important;
  margin: 10px auto !important;
  text-align: left !important;
  overflow-wrap: anywhere;
}
.stuffbox[data-ehx-overview="hentaiathome"] > div > table,
.stuffbox[data-ehx-overview="hentaiathome"] .ehx-report-scroll table {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-background);
  width: 100% !important;
}
.stuffbox[data-ehx-overview="hentaiathome"] th {
  padding: 8px 10px !important;
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  text-align: left;
}
.stuffbox[data-ehx-overview="hentaiathome"] > div > table td:last-child {
  font: 12px/1.5 ui-monospace, monospace;
  user-select: all;
  word-break: break-all;
}
.stuffbox[data-ehx-overview="hentaiathome"] table#hathstats :is(th,td) {
  text-align: right;
  white-space: nowrap;
  text-transform: none;
}
.stuffbox[data-ehx-overview="hentaiathome"] table#hathstats :is(th,td):first-child {
  text-align: left;
  white-space: normal;
  overflow-wrap: normal;
  min-width: 95px;
  font-weight: 600;
}
table#hathstats :is(th[colspan="3"],td:nth-child(3)) {
  text-align: center !important;
}
table#hathstats td:nth-child(3) {
  width: 1%;
  padding-inline: 0 !important;
  color: var(--ehx-muted-foreground);
}
table#hathstats td:nth-child(4) { text-align: left !important; }
table#hathstats tr:last-child > td { background: var(--ehx-secondary); }
@container (max-width: 715px) {
  .stuffbox[data-ehx-overview] #graphs { grid-template-columns: minmax(0, 1fr); }
  .ehx-home-power .homebox > table > tbody > tr { grid-template-columns: 1fr 1fr; gap: 6px; }
  .ehx-home-power .homebox > table > tbody > tr > td:first-child { grid-column: 1 / -1; }
}
@container (max-width: 990px) {
  .ehx-home-metrics { grid-template-columns:repeat(3,minmax(0,1fr)); }
}
@container (max-width: 810px) {
  .ehx-home-dashboard { grid-template-columns:minmax(0,1fr); }
}
@container (max-width: 520px) {
  .ehx-home-power .homebox > table > tbody > tr { grid-template-columns: minmax(0, 1fr); }
  .ehx-home-metrics { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .ehx-home-section { padding: 10px; }
  .ehx-home-rank { display:block; }
  .ehx-home-tracker .homebox > form { margin-inline-start: 0; }
}
`;

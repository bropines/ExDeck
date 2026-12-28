export const EHENTAI_CSS = `
/* ==========================================================================
   E-Hentai Specific Pages (home, stats, hath, perks, exchange,
   logs, bounty, toplist, news)
   ========================================================================== */

/* Hide empty injected ad slots on E-Hentai */
body > ins {
  display: none !important;
}

/* Shared card containers (.stuffbox, .logbox) */
.stuffbox:not(.jumppop),
.logbox {
  background-color: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  color: var(--ehx-foreground) !important;
  max-width: 1120px;
  width: auto !important;
  min-width: 0 !important;
  margin: 14px auto !important;
  padding: clamp(10px, 2vw, 18px) clamp(10px, 2.5vw, 22px) !important;
  box-sizing: border-box;
  font-size: 13px !important;
  line-height: 1.5;
}

/* Limit scrolling to the wide report instead of the entire page. */
.logbox,
.homebox,
#graphs > div,
.stuffbox:has(#hathstats, #hct, .infot, #historytable, table.itg),
.stuffbox .outer > div {
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: thin;
}

.logbox table,
.homebox table,
#graphs table,
#hathstats,
#hct,
#historytable,
div.tdo table {
  font-variant-numeric: tabular-nums;
  border-color: var(--ehx-border) !important;
}

.stuffbox h1,
.stuffbox h2,
.stuffbox h3,
.logbox h1,
.logbox h2 {
  color: var(--ehx-foreground) !important;
  border-bottom: 1px solid var(--ehx-border) !important;
  padding-bottom: 6px !important;
  margin: 16px auto 10px !important;
  width: auto !important;
  text-align: left !important;
}

.stuffbox > h1:first-child,
.stuffbox > h2:first-child,
.logbox > h1:first-child {
  margin-top: 0 !important;
  font-size: 16px !important;
  font-weight: 600;
  text-align: center !important;
}

.stuffbox h2,
.logbox h2 {
  font-size: 14px !important;
  font-weight: 600;
}

.stuffbox h3 {
  font-size: 13px !important;
  font-weight: 600;
  color: var(--ehx-muted-foreground) !important;
}

.stuffbox p,
.logbox p {
  color: var(--ehx-foreground);
}

.stuffbox table:not(.itg),
.logbox table {
  border-collapse: collapse;
  color: var(--ehx-foreground);
}

/* My Home (/home.php) */
.homebox {
  background-color: var(--ehx-background) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  width: 100% !important;
  max-width: 720px;
  margin: 8px auto 16px !important;
  padding: 14px 18px !important;
  box-sizing: border-box;
  color: var(--ehx-foreground);
}

.homebox :is(.c1, .c2) {
  background-color: transparent !important;
  border-color: var(--ehx-border) !important;
  padding: 5px 8px !important;
  overflow-wrap: anywhere;
}

.homebox .c1 {
  color: var(--ehx-foreground) !important;
  font-weight: 600;
}

.homebox .c2 {
  color: var(--ehx-muted-foreground) !important;
}

.homebox tr:has(.c1):hover,
.logbox tr:has(td):hover,
#historytable tr:has(td):hover {
  background-color: var(--ehx-accent);
}

/* My Stats (/stats.php) */
#graphs {
  width: auto !important;
  max-width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  margin-top: 12px;
}

#graphs > div > table {
  border-collapse: separate;
  border-spacing: 0;
  background-color: var(--ehx-background) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  padding: 8px 12px;
}

.stdk,
.stdv {
  border-color: var(--ehx-border) !important;
  color: var(--ehx-foreground) !important;
  background-color: var(--ehx-card) !important;
}

.stdk {
  background-color: var(--ehx-secondary) !important;
}

/* Hentai@Home (/hentaiathome.php) */
#hathstats,
#hct,
.infot {
  width: 100%;
  max-width: 1040px;
  margin: 12px auto !important;
  border-collapse: collapse;
}

#hathstats th,
#hct th {
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 8px 10px !important;
  border-bottom: 1px solid var(--ehx-border) !important;
}

#hathstats td,
#hct td {
  padding: 7px 10px !important;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 55%, transparent);
  color: var(--ehx-foreground);
}

#hathstats tr:last-child td {
  border-top: 1px solid var(--ehx-border) !important;
  font-weight: 600;
}

#hathstats tbody tr:hover,
#hct tbody tr:hover {
  background-color: color-mix(in srgb, var(--ehx-accent) 45%, transparent);
}

.infota,
.infotv {
  border-color: var(--ehx-border) !important;
  padding: 10px 12px !important;
  color: var(--ehx-foreground);
}

/* Hath Perks (/hathperks.php) */
.stuffbox form + table:not(.itg) > tbody > tr > td,
.stuffbox > div:not(.homebox, #graphs, #torrentinfo) > table:not(.itg) > tbody > tr > td {
  padding: 7px 10px;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 50%, transparent);
}

/* GP & Hath Exchange (/exchange.php) */
.stuffbox .outer {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  max-width: 100% !important;
}

.stuffbox .outer > div {
  flex: 1 1 380px;
  width: auto !important;
  background-color: var(--ehx-background);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 12px 16px;
  box-sizing: border-box;
}

#historytable {
  width: 100% !important;
}

#historytable th {
  border-bottom: 1px solid var(--ehx-border);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  text-transform: uppercase;
  padding: 6px 8px;
}

#historytable td {
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 45%, transparent);
  padding: 6px 8px;
}

/* Credit & Karma Logs (/logs.php) */
.logbox table {
  width: 100% !important;
}

.logbox table th {
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground) !important;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  border-bottom: 1px solid var(--ehx-border) !important;
  padding: 8px 10px !important;
}

.logbox table td {
  padding: 7px 10px !important;
  border-bottom: 1px solid color-mix(in srgb, var(--ehx-border) 50%, transparent);
  color: var(--ehx-foreground);
}

.logbox span[style*="color:red"],
.logbox span[style*="color: red"] {
  color: var(--ehx-status-bad) !important;
}

.logbox span[style*="color:green"],
.logbox span[style*="color: green"] {
  color: var(--ehx-status-good) !important;
}

/* Bounties (/bounty.php) */
div#s.stuffbox {
  max-width: 1220px !important;
  width: auto !important;
}

input#s {
  max-width: 100% !important;
  box-sizing: border-box;
}

span.scr {
  color: var(--ehx-status-bad) !important;
}

span.scb {
  color: var(--ehx-status-info) !important;
}

span.scg {
  color: var(--ehx-status-good) !important;
}

span.sco {
  color: var(--ehx-status-warn) !important;
}

/* Toplists (/toplist.php) */
.dc:has(.tdo) {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  width: auto !important;
  max-width: 100%;
  gap: 12px;
  margin: 12px auto 0 !important;
}

.dc > h2 {
  grid-column: 1 / -1;
  color: var(--ehx-foreground) !important;
  font-size: 14px !important;
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
  padding: 4px 0 6px !important;
  margin: 6px 0 2px !important;
}

div.tdo {
  min-width: 0;
  height: auto !important;
  float: none !important;
  width: auto !important;
  margin: 0 !important;
  padding: 12px 14px !important;
  background-color: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  box-sizing: border-box;
  font-size: 12px !important;
}

div.tdo > p {
  margin: 0 0 8px !important;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--ehx-border);
  font-size: 13px;
  font-weight: 600;
}

div.tdo img.mr {
  display: none !important;
}

div.tdo table {
  width: 100%;
  border-collapse: collapse;
}

div.tdo td {
  padding: 2px 4px;
  vertical-align: middle;
}

div.tun {
  width: auto !important;
  max-width: 100%;
  height: auto !important;
  overflow-wrap: anywhere;
  white-space: normal;
}

td.pso {
  width: 28px;
  color: var(--ehx-muted-foreground) !important;
  font-variant-numeric: tabular-nums;
  text-align: right;
  padding-right: 6px !important;
}

/* News (/news.php) */
#newsouter,
#newsinner,
#botm,
div.newstable,
div.nwo {
  width: auto !important;
  min-width: 0 !important;
  box-sizing: border-box;
  overflow-wrap: anywhere;
}

#newsinner img {
  max-width: 100%;
  height: auto;
}

#newsouter {
  overflow-x: auto;
  border: none !important;
  background: transparent !important;
  max-width: 1220px;
  margin: 14px auto !important;
  padding: 0 16px;
  box-sizing: border-box;
}

.baredge,
.bartop {
  display: none !important;
}

#botm {
  background: var(--ehx-card) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius) !important;
  height: auto !important;
  padding: 10px !important;
  margin-bottom: 14px !important;
  box-sizing: border-box;
  overflow: hidden;
}

#botm img {
  max-width: 100% !important;
  height: auto !important;
  border-radius: calc(var(--ehx-radius) - 2px);
  display: block;
  margin: 0 auto;
}

#newsinner {
  background: transparent !important;
  color: var(--ehx-foreground);
}

#newsinner h2,
div.newstitle {
  border-bottom: 1px solid var(--ehx-border) !important;
  color: var(--ehx-foreground) !important;
}

div.newstable {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 12px 16px;
  margin: 0 0 12px !important;
}

div.newstitle {
  padding: 0 0 8px !important;
  margin-bottom: 6px;
}

div.newstitle a {
  color: var(--ehx-foreground) !important;
  font-size: 15px !important;
  font-weight: 600;
}

div.newstitle a:hover {
  color: var(--ehx-link) !important;
}

div.newsdate {
  color: var(--ehx-muted-foreground) !important;
  font-size: 12px !important;
  padding: 0 0 6px !important;
}

div.newstext {
  color: var(--ehx-foreground) !important;
  font-size: 13px !important;
  line-height: 1.55;
  padding: 4px 0 !important;
}

div.newslink {
  padding: 6px 0 0 !important;
}

div.nwo {
  width: auto !important;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 12px 16px !important;
}

table#nt {
  width: 100% !important;
  table-layout: fixed;
  border-spacing: 12px;
  border-collapse: separate;
}

td.nd {
  padding: 0;
  vertical-align: top;
}

@media (max-width: 820px) {
  table#nt,
  table#nt > tbody,
  table#nt > tbody > tr,
  td.nd {
    display: block;
    width: 100% !important;
  }
}
`;

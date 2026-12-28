export const RECORDS_CSS = `
body .logbox { background-color: var(--ehx-layer-1) !important; }
body .logbox th { background-color: var(--ehx-layer-3) !important; }
.stuffbox:has(table[data-ehx-records=perks]) > h1 + div:not(.ehx-record-tools) {
  padding: 10px 14px;
  background-color: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
  text-align: left;
  line-height: 1.5;
}
.stuffbox:has(table[data-ehx-records=perks]) > h1 + div p { margin: 4px 0; }
.stuffbox:has(table[data-ehx-records=perks]) > h1 + div p:last-child span {
  border-radius: calc(var(--ehx-radius) * .65);
  background-color: var(--ehx-layer-3);
  color: var(--ehx-foreground) !important;
  font-weight: 650;
  padding: 2px 6px;
}
.ehx-record-tools, .ehx-record-groups {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ehx-record-tools {
  margin: 8px 0 12px;
  padding: 9px 10px;
  border-radius: var(--ehx-radius);
  background-color: var(--ehx-layer-2);
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.ehx-record-tools strong { font-size: 15px; margin-right: 4px; }
.ehx-record-tools output {
  background: var(--ehx-layer-3);
  border-radius: calc(var(--ehx-radius) * .75);
  padding: 4px 8px;
  color: var(--ehx-foreground);
  font-size: 12px;
  margin-left: auto;
  overflow-wrap: anywhere;
}
.ehx-record-tools input[type=search] {
  flex: 1 1 170px;
  width: 100% !important;
  max-width: 320px;
  min-width: 0;
  height: 32px;
}
.ehx-record-groups {
  gap: 2px;
  padding: 3px;
  background: var(--ehx-secondary);
  border-radius: var(--ehx-radius);
}
.ehx-record-groups button[type=button] {
  min-height: 26px !important;
  padding: 3px 9px !important;
  font-size: 12px !important;
  color: var(--ehx-muted-foreground) !important;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: calc(var(--ehx-radius) - 2px);
}
.ehx-record-groups button[type=button]:hover {
  color: var(--ehx-foreground) !important;
}
.ehx-record-groups button[type=button][aria-pressed=true] {
  background: var(--ehx-card) !important;
  color: var(--ehx-foreground) !important;
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%) !important;
}
.ehx-karma-total {
  margin-left: auto;
  padding: 4px 10px;
  color: var(--ehx-foreground);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-3, var(--ehx-secondary));
  font-weight: 600;
}
.ehx-record-empty {
  display: grid;
  gap: 4px;
  padding: 28px 12px;
  border: 1px dashed var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-2);
  color: color-mix(in srgb, var(--ehx-foreground) 65%, var(--ehx-muted-foreground));
  text-align: center;
}
.ehx-record-empty strong { font-size: 15px; color: var(--ehx-foreground); }
.ehx-record-empty[hidden], table[data-ehx-empty], table[data-ehx-records] tr[data-ehx-filtered] { display: none !important; }
table[data-ehx-records] {
  width: 100% !important;
  max-width: 100%;
  margin: 0 auto !important;
  border-collapse: separate !important;
  border-spacing: 0;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  overflow: hidden;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  --ehx-record-fill: var(--ehx-layer-2);
}
table[data-ehx-records] tr:nth-child(even of tr:has(td):not([data-ehx-filtered])) {
  --ehx-record-fill: color-mix(in srgb, var(--ehx-layer-2) 55%, var(--ehx-layer-1));
}
table[data-ehx-records] tr:has(td):not([data-ehx-filtered]):is(:hover,:focus-within) {
  --ehx-record-fill: var(--ehx-layer-3);
}
table[data-ehx-records] tr > :is(th, td) {
  border: none !important;
  padding: 7px 10px !important;
  text-align: left !important;
  vertical-align: middle;
  background-color: var(--ehx-record-fill) !important;
  color: var(--ehx-foreground) !important;
  overflow-wrap: anywhere;
}
table[data-ehx-records] tr > th {
  background-color: var(--ehx-layer-3) !important;
  color: var(--ehx-foreground) !important;
  font-size: 11px;
  letter-spacing: .04em;
  text-transform: uppercase;
}
table[data-ehx-records] tr + tr > td {
  border-top: 1px solid color-mix(in srgb, var(--ehx-border) 55%, transparent) !important;
}
table[data-ehx-records] tr[data-ehx-new-day] > td { border-top: 2px solid var(--ehx-border) !important; }
table[data-ehx-records]:not([data-ehx-records=perks]) tr > :first-child {
  width: 150px !important;
  color: color-mix(in srgb, var(--ehx-foreground) 65%, var(--ehx-muted-foreground)) !important;
}
table[data-ehx-records]:not([data-ehx-records=perks]) tr > :nth-child(2) {
  width: 112px !important;
  text-align: right !important;
  font-weight: 600;
}
table[data-ehx-records] tr[data-ehx-group=gain] > td:nth-child(2) { --ehx-delta: var(--ehx-status-good); }
table[data-ehx-records] tr[data-ehx-group=loss] > td:nth-child(2) { --ehx-delta: var(--ehx-status-bad); }
table[data-ehx-records]:not([data-ehx-records=perks]) tr[data-ehx-group] > td:nth-child(2),
table[data-ehx-records]:not([data-ehx-records=perks]) tr[data-ehx-group] > td:nth-child(2) > span {
  color: var(--ehx-delta, var(--ehx-foreground)) !important;
}
table[data-ehx-records] td > div { max-width: 100% !important; width: auto !important; white-space: normal !important; }
table[data-ehx-records=perks] td:nth-child(2) > span,
.ehx-perk-status { color: var(--ehx-muted-foreground) !important; font-size: 12px; font-weight: 400; }
table[data-ehx-records=perks] tr[data-ehx-group=owned] td:last-child {
  color: var(--ehx-status-good) !important;
}

@media (max-width: 680px) {
  .ehx-record-tools input[type=search] { max-width: none; }
  table[data-ehx-records], table[data-ehx-records] tbody { display: block; box-sizing: border-box; }
  table[data-ehx-records] tr:has(th) { display: none; }
  table[data-ehx-records] tr:has(td) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, auto);
    gap: 4px 8px;
    padding: 10px;
    background: var(--ehx-record-fill);
  }
  table[data-ehx-records] tr:has(td) + tr { border-top: 1px solid var(--ehx-border); }
  table[data-ehx-records] tbody tr:has(td) > td:nth-child(n) {
    display: block;
    width: auto !important;
    min-width: 0;
    padding: 0 !important;
    border: 0 !important;
    white-space: normal !important;
    background: transparent !important;
  }
  table[data-ehx-records]:not([data-ehx-records=perks]) td:nth-child(n+3) { grid-column: 1 / -1; }
}
table[data-ehx-records=perks] {
  max-width:100% !important;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-flow: row dense;
  gap: 10px;
  border: none !important;
  border-radius: 0;
  overflow: visible;
}
table[data-ehx-records=perks] > :not(.ehx-perk-card, .ehx-perk-details),
table[data-ehx-records=perks] > tbody[hidden] { display: none !important; }
table[data-ehx-records=perks] > .ehx-perk-card,
table[data-ehx-records=perks] > .ehx-perk-card > tr:has(td),
table[data-ehx-records=perks] > .ehx-perk-card > tr:has(td) > td:nth-child(n) {
  display: grid;
  min-width: 0;
  width: auto !important;
  grid-template-columns: minmax(0, 1fr);
  background: transparent !important;
  border: 0 !important;
  padding: 0 !important;
}
.ehx-perk-card button[type=button] {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) 12px;
  gap: 4px 12px;
  align-content: center;
  min-height: 72px;
  width: 100% !important;
  margin: 0 !important;
  padding: 12px 14px !important;
  box-sizing: border-box;
  text-align: left !important;
  border: 1px solid var(--ehx-control-border) !important;
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-2) !important;
  color: var(--ehx-foreground) !important;
  white-space: normal !important;
}
.ehx-perk-card button strong {
  font-size: 14px;
  text-align: left;
  justify-self: start;
  overflow-wrap: anywhere;
}
.ehx-perk-card button span {
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  font-weight: 500;
  justify-self: start;
  grid-column: 1;
}
.ehx-perk-card button::after {
  content: '';
  width: 7px;
  height: 7px;
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
  color: var(--ehx-muted-foreground);
}
.ehx-perk-card button[type=button]:is(:hover,:focus-visible) {
  background: var(--ehx-layer-3) !important;
  border-color: var(--ehx-ring) !important;
}
.ehx-perk-card button[type=button][aria-expanded=true] {
  border-color: var(--ehx-primary) !important;
  background: var(--ehx-layer-3, var(--ehx-accent)) !important;
}
.ehx-perk-card button[aria-expanded=true]::after { transform: rotate(225deg); }
table[data-ehx-records=perks] > .ehx-perk-details {
  display: block;
  width: 100%;
  box-sizing: border-box;
  grid-column: 1 / -1;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  overflow: hidden;
}
table[data-ehx-records=perks] .ehx-perk-details tr:not([data-ehx-filtered]) {
  display:grid;
  grid-template-columns: minmax(120px, 18%) minmax(0,1fr) auto;
  align-items:center;
  gap:8px 18px;
  padding:12px 16px;
  background:var(--ehx-record-fill);
}
table[data-ehx-records=perks] .ehx-perk-details tr + tr {
  border-top:1px solid var(--ehx-border);
}
table[data-ehx-records=perks] .ehx-perk-details tr:only-child {
  grid-template-columns:minmax(0,1fr) auto;
}
table[data-ehx-records=perks] .ehx-perk-details tr:only-child > td:first-child {
  display:none !important;
}
table[data-ehx-records=perks] .ehx-perk-details tr > td:nth-child(n) {
  display:block;
  min-width:0;
  width:auto !important;
  padding:0 !important;
  border:0 !important;
  background:transparent !important;
  line-height:1.55;
}
table[data-ehx-records=perks] .ehx-perk-details tr > td:nth-child(2) span {
  font-size:12px !important;
  font-weight:400 !important;
}
table[data-ehx-records=perks] .ehx-perk-details tr > td:last-child:nth-child(n) {
  display:flex;
  align-items:center;
  justify-content:flex-end;
  gap:12px;
  white-space:nowrap !important;
  font-weight:600;
}
.ehx-perk-details td:last-child > br { display:none; }
.ehx-perk-details [name=purchase] {
  margin:0 !important;
  min-height:32px;
  min-width:90px;
  border:1px solid var(--ehx-control-border) !important;
  border-radius:var(--ehx-radius);
}
.ehx-perk-details [name=purchase]:disabled {
  opacity:1 !important;
  color:var(--ehx-muted-foreground) !important;
  background:var(--ehx-layer-1) !important;
  cursor:not-allowed;
}
@media (max-width: 880px) {
  table[data-ehx-records=perks] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  table[data-ehx-records=perks] .ehx-perk-details tr:not([data-ehx-filtered]) {
    grid-template-columns:minmax(0,1fr);
    padding:12px;
  }
  table[data-ehx-records=perks] .ehx-perk-details tr > td:last-child:nth-child(n) {
    justify-content:space-between;
    flex-wrap:wrap;
  }
}
@media (max-width: 520px) {
  table[data-ehx-records=perks] { grid-template-columns: minmax(0, 1fr); gap: 7px; }
  .ehx-perk-card button[type=button] { min-height: 60px; padding: 9px 12px !important; }
}
`;

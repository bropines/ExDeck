export const DONATIONS_CSS = `
/* Coin links use the same selected, hover and focus states as the other tabs. */
#coinselector {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  height: auto !important;
  margin-block: 14px !important;
}
#coinselector a, #coinselector a > div, #coinselector a > div > span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: auto !important;
  min-width: 0 !important;
  max-width: 100%;
  float: none !important;
}
#coinselector img { width: 18px !important; height: 18px !important; object-fit: contain; margin: 0 !important; }
.stuffbox[data-ehx-donations] {
  max-width: 1220px;
  text-align: left;
  overflow-wrap: anywhere;
  container-type: inline-size;
}
.stuffbox[data-ehx-donations] > hr { display: none; }
[data-ehx-donations] :is(#douter, #aouter, #cwallet, #fpm, #txouter, #currate, #rateinfo, .dinfo, #sdon, #saas) {
  width: auto !important;
  min-width: 0 !important;
  max-width: 100%;
  height: auto !important;
  float: none !important;
  box-sizing: border-box;
  line-height: 1.55;
}
[data-ehx-donations] #douter > h1 {
  text-align: center !important;
  font-size: 20px;
  border: none !important;
  margin: 0 0 10px !important;
}
[data-ehx-donations] .dinfo, [data-ehx-donations] #rateinfo {
  margin: 12px auto !important;
  padding: 10px 14px !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  color: var(--ehx-muted-foreground) !important;
  background: var(--ehx-layer-1) !important;
  font-size: 12px;
  text-align: left;
}
[data-ehx-donations] .dwarning {
  color: var(--ehx-status-warn) !important;
  font-weight: 600;
}
[data-ehx-donations] :is(#wouter,#bal,#adon) {
  display: grid !important;
  gap: 12px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100% !important;
  max-width: 100%;
  height: auto !important;
  margin: 12px auto !important;
  padding: 0 !important;
  box-sizing: border-box;
  background: transparent !important;
  border: 0 !important;
}
[data-ehx-donations] :is(#wouter,#adon,#bal) > div {
  float: none !important;
  margin: 0 !important;
  min-width: 0 !important;
  width: auto !important;
  height: auto !important;
  box-sizing: border-box;
  overflow-wrap: anywhere;
}
[data-ehx-donations] #wouter > div:has(#fpm, #txouter) {
  display: grid;
  gap: 12px;
  padding: 0 !important;
  background: transparent !important;
  border: none !important;
}
[data-ehx-donations] :is(#aouter, #fpm, #txouter),
[data-ehx-donations] :is(#bal, #adon) > div {
  margin: 0 !important;
  padding: 14px 16px !important;
  background: var(--ehx-layer-2) !important;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
}
[data-ehx-donations] :is(#fpm, #txouter, #aouter) > p {
  margin: 6px 0 !important;
  text-align: left;
}
[data-ehx-donations] :is(#fpm, #txouter, #aouter) > p:first-child {
  margin-top: 0 !important;
  color: var(--ehx-foreground) !important;
  font-size: 14px;
  font-weight: 650;
}
[data-ehx-donations] #aouter {
  display: flex;
  flex-direction: column;
  text-align: center;
}
[data-ehx-donations] #cwallet {
  flex: 1;
  display: grid;
  align-content: center;
  justify-items: center;
  margin: 8px 0 0 !important;
  padding: 14px !important;
  background: var(--ehx-layer-1) !important;
  border: 1px dashed var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
[data-ehx-donations] #cwallet :is(canvas,img) { max-width: 100%; height: auto; }
[data-ehx-donations] #txouter > div {
  max-width: 100%;
  overflow-x: auto;
  background: var(--ehx-layer-1);
  border-radius: var(--ehx-radius);
  padding: 6px 10px;
  box-sizing: border-box;
}
[data-ehx-donations] :is(#fpm,#txouter) p:empty { display: none; }
[data-ehx-donations] #bal { grid-template-columns: repeat(3, minmax(0, 1fr)); }
[data-ehx-donations] #bal > div {
  text-align: left !important;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}
[data-ehx-donations] #bal > div:first-child {
  background: var(--ehx-layer-3) !important;
  border-color: color-mix(in srgb, var(--ehx-primary) 40%, var(--ehx-border)) !important;
}
[data-ehx-donations] #bal strong {
  display: block;
  color: var(--ehx-foreground);
  font-size: clamp(16px, 1.6vw, 21px);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  margin-top: 3px;
}
[data-ehx-donations] #currate {
  text-align: center;
  font-variant-numeric: tabular-nums;
  margin: 14px 0 !important;
}
[data-ehx-donations] #currate strong { color: var(--ehx-link); }
.stuffbox[data-ehx-donations] > h2.ehx-donation-section {
  font-size: 16px !important;
  margin: 22px 0 10px !important;
  padding: 0 0 0 10px !important;
  border: none !important;
  border-left: 3px solid var(--ehx-primary) !important;
}
[data-ehx-donations] #adon > div { display: flex; flex-direction: column; }
[data-ehx-donations] #adon > div > h2 { margin: 0 0 12px !important; }
[data-ehx-donations] #adon :is(form,.ehx-portal-form) {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  padding: 0;
  margin: 0;
}
[data-ehx-donations] #adon .ehx-portal-form label { flex: none; }
[data-ehx-donations] :is(#sdon, #saas, #fpm form) {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin: 0 !important;
}
[data-ehx-donations] :is(input, select, button) {
  box-sizing: border-box;
  min-width: 0;
  max-width: 100% !important;
}
[data-ehx-donations] :is(#donation_amount, #aas_slotcount) {
  width: 110px !important;
  font-variant-numeric: tabular-nums;
}
[data-ehx-donations] :is(#donate_readout, #aas_readout) {
  background: var(--ehx-layer-1);
  border-radius: var(--ehx-radius);
  width: auto !important;
  height: auto !important;
  padding: 8px;
  margin: 0 !important;
  text-align: center;
}
[data-ehx-donations] #adon :is(input[type=submit], .ehx-portal-form > button) {
  margin: auto auto 0 !important;
  width: fit-content !important;
}
[data-ehx-donations] #tdon {
  width: 100% !important;
  max-width: 100% !important;
  margin: 0 auto !important;
  border-collapse: separate;
  border-spacing: 0;
  font-variant-numeric: tabular-nums;
  border: 1px solid var(--ehx-border) !important;
  border-radius: var(--ehx-radius);
  overflow: hidden;
}
[data-ehx-donations] #tdon :is(th,td) {
  padding: 9px 10px !important;
  color: var(--ehx-foreground) !important;
  background: var(--ehx-layer-1) !important;
  border: 0 !important;
  text-align: center;
  white-space: normal !important;
}
[data-ehx-donations] #tdon th {
  background: var(--ehx-layer-2) !important;
  color: var(--ehx-muted-foreground) !important;
  font-size: 12px;
}
[data-ehx-donations] #tdon tr + tr td { border-top: 1px solid var(--ehx-border) !important; }
[data-ehx-donations] #tdon td:first-child { font-weight: 650; }
[data-ehx-donations] #tdon td:nth-child(2) { text-align: left; }
[data-ehx-donations] #tdon td p { margin: 3px 0 !important; }
[data-ehx-donations] #tdon .ndinfo { color: var(--ehx-muted-foreground); font-size: 12px; }
[data-ehx-donations] #tdon tr:hover td { background: var(--ehx-layer-2) !important; }
#tdon #dlvl > td { background: var(--ehx-layer-3) !important; }
#tdon #dlvl > td:first-child { box-shadow: inset 3px 0 var(--ehx-primary); }
.ehx-donation-label { display: none; }
@container (max-width: 860px) {
  [data-ehx-donations] #tdon, [data-ehx-donations] #tdon tbody {
    display: block;
    box-sizing: border-box;
  }
  [data-ehx-donations] #tdon tr:has(th) { display: none; }
  [data-ehx-donations] #tdon tr:has(td) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background: var(--ehx-layer-1);
  }
  [data-ehx-donations] #tdon tr td {
    display: block;
    width: auto !important;
    min-width: 0 !important;
    text-align: left !important;
    border: 0 !important;
    padding: 6px 12px !important;
  }
  [data-ehx-donations] #tdon td:nth-child(-n+2) { grid-column: 1 / -1; }
  [data-ehx-donations] #tdon tr td:first-child {
    background: var(--ehx-layer-2) !important;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  [data-ehx-donations] #tdon td:first-child br { display: none; }
  .ehx-donation-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--ehx-muted-foreground);
  }
}
@container (max-width: 680px) {
  [data-ehx-donations] :is(#wouter, #bal, #adon) { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  [data-ehx-donations] #bal > div {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 6px; padding: 9px 12px !important;
  }
  [data-ehx-donations] #bal strong { margin: 0; }
}
`;

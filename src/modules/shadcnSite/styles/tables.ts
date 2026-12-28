// Keep native table sizing and scroll wrappers. Clip painted rows only on
// data tables without floating menus, tooltips or a sticky header.
export const TABLES_CSS = `
body table {
  border-radius:var(--ehx-radius);
}
body table:not(.ptt,.ptb):is(:has(th),.itg,.mt,.infot,#hathstats,#hct,#historytable),
body :is(.logbox,.ehx-report-scroll,.ehx-portal,.tdo,#xlasel,.ehx-uconfig-group) table:not(.ptt,.ptb) {
  border-collapse:separate !important;
  border-spacing:0 !important;
  border-radius:var(--ehx-radius) !important;
}
body table:not(.ptt,.ptb) > :is(thead,tbody,tfoot):first-of-type:first-child > tr:first-child > :is(th,td):first-child {
  border-start-start-radius:calc(var(--ehx-radius) - 1px);
}
body table:not(.ptt,.ptb) > :is(thead,tbody,tfoot):first-of-type:first-child > tr:first-child > :is(th,td):last-child {
  border-start-end-radius:calc(var(--ehx-radius) - 1px);
}
body table:not(.ptt,.ptb) > :is(tbody,tfoot):last-child > tr:last-child > td:first-child {
  border-end-start-radius:calc(var(--ehx-radius) - 1px);
}
body table:not(.ptt,.ptb) > :is(tbody,tfoot):last-child > tr:last-child > td:last-child {
  border-end-end-radius:calc(var(--ehx-radius) - 1px);
}
body :is(.stuffbox,.logbox,.ehx-portal,#xlasel,#m) table:not(.ptt,.ptb):not(:has(table,select,.ehx-select-trigger,.glthumb,.glink)) {
  border-collapse:separate !important;
  border-spacing:0 !important;
  border-radius:var(--ehx-radius) !important;
  overflow:hidden;
}
body .stuffbox[data-ehx-overview="hentaiathome"] table {
  border:1px solid var(--ehx-border) !important;
  background:var(--ehx-layer-1) !important;
}
body .stuffbox[data-ehx-overview="hentaiathome"] table th {
  background:var(--ehx-layer-3) !important;
  border-color:var(--ehx-border) !important;
}
body .stuffbox[data-ehx-overview="hentaiathome"] table tr:nth-child(even) td {
  background-color:var(--ehx-layer-2);
}
body .stuffbox[data-ehx-overview="hentaiathome"] #hathstats tr:last-child td {
  background:var(--ehx-layer-3) !important;
}
body .stuffbox[data-ehx-overview="hentaiathome"] #hathstats th:first-child {text-align:left !important;}
`;

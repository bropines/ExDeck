export const NATIVE_BOUNTY_CSS = `
#b.stuffbox[data-ehx-native-bounty] {
  max-width: 1000px;
  padding: clamp(8px, 2vw, 18px) !important;
}
#b.stuffbox[data-ehx-native-bounty] > h1 {
  border: none !important;
  text-align: center !important;
  padding: 2px 6px !important;
  font-size: 19px !important;
}
#b.stuffbox[data-ehx-native-bounty] form,
#b.stuffbox[data-ehx-native-bounty] form :is(table,tbody) {
  display: block;
  margin: 0 !important;
  width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box;
}
#b.stuffbox[data-ehx-native-bounty] form tr {
  display: grid;
  grid-template-columns: minmax(0, 32%) minmax(0, 1fr);
  gap: 12px;
  padding: 13px 15px;
  background: var(--ehx-layer-2);
  margin-bottom: 5px;
  border-radius: var(--ehx-radius);
  align-items: start;
}
#b.stuffbox[data-ehx-native-bounty] form tr:focus-within {
  box-shadow: inset 3px 0 color-mix(in srgb,var(--ehx-primary) 60%,transparent);
}
#b.stuffbox[data-ehx-native-bounty] form tr td:is(.l,.r,.b) {
  display: block;
  width: auto !important;
  min-width: 0 !important;
  padding: 0 !important;
  background: transparent !important;
  line-height: 1.5;
}
#b.stuffbox[data-ehx-native-bounty] form td.l {
  font-size: 12px;
}
#b.stuffbox[data-ehx-native-bounty] form td.l > p:first-child {
  margin: 0 0 3px;
  font-size: 14px;
}
#b.stuffbox[data-ehx-native-bounty] summary {
  cursor: pointer;
  color: var(--ehx-link);
  padding: 3px 0;
  font-weight: 500;
}
#b.stuffbox[data-ehx-native-bounty] form td.r :is(input[name="btitle"],textarea) {
  display: block;
  width: 100% !important;
  padding: 8px 10px !important;
  margin: 0 !important;
  border-radius: var(--ehx-radius);
  font: inherit;
}
#b.stuffbox[data-ehx-native-bounty] textarea {
  resize: vertical;
  height: clamp(122px, 20vh, 220px);
  min-height: 100px;
  line-height: 1.55;
}
#b.stuffbox[data-ehx-native-bounty] form tr:has(input[name="btitle"]) {
  align-items:center;
}
#b.stuffbox[data-ehx-native-bounty] form td.r > input#t[name="btitle"] {
  width:100% !important; min-width:0 !important; box-sizing:border-box;
  height:44px !important; padding:0 14px !important; font-size:15px !important;
}
.ehx-bounty-count {
  display: block;
  margin-top: 3px;
  text-align: right;
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
#b.stuffbox[data-ehx-native-bounty] input[type="file"] {
  width: 100% !important;
  padding: 8px;
  border: 1px dashed var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-1);
}
#b.stuffbox[data-ehx-native-bounty] form td.r br { display: none; }
#b.stuffbox[data-ehx-native-bounty] form td.r:has(input[name="reward_cred"]) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
}
#b.stuffbox[data-ehx-native-bounty] td.r p:has(input) {
  margin: 0 !important;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
#b.stuffbox[data-ehx-native-bounty] input[name^="reward_"] {
  width: 125px !important;
  font-variant-numeric: tabular-nums;
}
/* Native markup reuses #t for both a text field and a group of radio buttons. */
#b.stuffbox[data-ehx-native-bounty] form td.r > div:is(#t,#h,#c) {
  display: grid !important;
  grid-template-columns: 16px minmax(0,1fr);
  gap: 4px 8px;
  align-items: center;
  padding: 0 !important;
  margin: 0 !important;
  border: 0 !important;
  background: transparent !important;
}
#b.stuffbox[data-ehx-native-bounty] form td.r label {
  display: block;
  padding: 4px 9px;
  margin: 0;
  border-radius: calc(var(--ehx-radius) - 2px);
  cursor: pointer;
  text-align: left;
  white-space: normal;
  color: var(--ehx-muted-foreground);
}
#b.stuffbox[data-ehx-native-bounty] form td.r input:checked + label,
#b.stuffbox[data-ehx-native-bounty] form td.r label:hover {
  background: var(--ehx-layer-3);
  color: var(--ehx-foreground);
}
#b.stuffbox[data-ehx-native-bounty] form tr td.b {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
#b.stuffbox[data-ehx-native-bounty] form td.b p { margin: 0; }
#b.stuffbox[data-ehx-native-bounty] td.b .ehx-submit-caption {
  margin-left:auto;
  color:var(--ehx-primary-foreground);
}
#b.stuffbox[data-ehx-native-bounty] form input[type="submit"] {
  margin-left: auto;
  padding: 8px 18px;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}
@media (max-width: 680px) {
  #b.stuffbox[data-ehx-native-bounty] form tr {
    grid-template-columns: minmax(0,1fr);
    gap: 8px;
    padding: 10px;
  }
  #b.stuffbox[data-ehx-native-bounty] form :is(input[type="submit"],.ehx-submit-caption) {
    width: 100%;
  }
}
`;

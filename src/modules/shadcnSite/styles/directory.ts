export const DIRECTORY_CSS = `
body .ido:has(.ehx-ranking) > :is(hr,h1), .ehx-ranking > .c,
.ehx-ranking[hidden], #b.stuffbox #c > [hidden], table.ehx-sliced tr[hidden] {display:none !important;}
.ehx-directory, .ehx-slice {
  display:flex; flex-wrap:wrap; gap:6px; justify-content:center;
  align-items:center; padding:8px; margin:0 auto 10px;
}
body .ehx-directory button[aria-pressed=true] {
  background:var(--ehx-layer-3); border-color:var(--ehx-primary);
  box-shadow:inset 0 -2px var(--ehx-primary); color:var(--ehx-foreground);
}
body .ido > .ehx-ranking.dc {
  display:grid !important; grid-template-columns:repeat(4,minmax(0,1fr)) !important;
  width:100% !important; box-sizing:border-box; gap:12px; align-items:stretch !important;
}
body .ido > .ehx-ranking.dc > :is(br,.c,h2) {display:none !important;}
@media(max-width:1050px) {
  body .ido > .ehx-ranking.dc {grid-template-columns:repeat(2,minmax(0,1fr)) !important;}
}
@media(max-width:600px) {
  body .ido > .ehx-ranking.dc {grid-template-columns:minmax(0,1fr) !important;}
}
body .ido > .ehx-ranking.dc[hidden] {display:none !important;}
body .ehx-ranking .tdo {
  background:var(--ehx-layer-2) !important;
  padding:10px !important; overflow-wrap:anywhere;
}
body .ehx-ranking .tdo p { background:var(--ehx-layer-3); padding:8px 10px; border-radius:var(--ehx-radius); }
body .ehx-ranking .tdo tr:hover { background:var(--ehx-accent); }
body .ehx-ranking .tdo td { padding-block:5px; }
body .ehx-ranking .tdo td.pso {
  white-space:nowrap !important; width:3em !important; overflow-wrap:normal;
  vertical-align:top; box-sizing:border-box;
}
body .ehx-ranking .tdo .tun { text-align:left !important; }
body .ehx-ranking .tdo tr:nth-child(-n+3) td.pso {color:var(--ehx-primary) !important;font-weight:700;}
.ehx-slice { font-variant-numeric:tabular-nums; background:var(--ehx-layer-2); border-radius:var(--ehx-radius); }
.ehx-slice output { min-width:90px; text-align:center; }
.ehx-slice button:disabled { opacity:.45; cursor:default; }
.ehx-reward-sort {
  display:flex; flex-wrap:wrap; align-items:center; justify-content:center;
  gap:6px 12px; margin:10px auto 14px; padding:10px; box-sizing:border-box;
  border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
  background:var(--ehx-layer-2); font-weight:600;
}
body #s.stuffbox .ehx-reward-sort > .ehx-directory {
  margin:0 !important; max-width:100% !important; background:var(--ehx-layer-3) !important;
}
.ehx-reward-sort button:disabled {opacity:.55; cursor:default !important;}
@media(max-width:620px) {
  body #s.stuffbox .ehx-reward-sort > .ehx-directory {
    display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); width:100% !important;
  }
  body #s.stuffbox .ehx-reward-sort button {white-space:normal !important; height:100% !important;}
}
.ehx-reward-sort small, .ehx-reward-estimate {
  display:block; font-size:12px; color:var(--ehx-muted-foreground);
  font-variant-numeric:tabular-nums;
}
.ehx-reward-sort small { flex:1 0 100%; text-align:center; font-weight:400; }
.ehx-reward-estimate { margin-top:3px; }
#s.stuffbox :is(form:has(input[name=search]), .ehx-portal-form) {
  width: 100% !important;
  max-width: 930px;
  margin: 0 auto 12px !important;
  padding: 10px 12px;
  box-sizing: border-box;
  text-align: center !important;
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
}
#s.stuffbox form:has(input[name=search]) :is(div,p,table):has(input[name=search],select[name=t],select[name=s]) {
  float: none !important;
  width: auto !important;
  max-width: 100%;
  margin-inline: auto !important;
  text-align: center !important;
}
#s.stuffbox :is(form:has(input[name=search]), .ehx-portal-form) :is(input,select,button,.ehx-select-trigger) {
  max-width: 100% !important;
  box-sizing: border-box;
  vertical-align: middle;
}
#s.stuffbox form:has(input[name=search]) input[name=search] {
  width: min(320px, 100%) !important;
}
#s.stuffbox .ehx-portal-form {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}
#s.stuffbox .ehx-portal-form > label {
  flex: 0 1 190px;
  min-width: 0;
  text-align: center;
}
#s.stuffbox .ehx-portal-form > label:first-child { flex: 0 1 280px; }
#s.stuffbox table:is(.ptt,.ptb) {
  float: none !important;
  margin: 12px auto !important;
}
@media (max-width: 740px) {
  #s.stuffbox .ehx-portal-form > label:first-child { flex-basis: 100%; }
  #s.stuffbox .ehx-portal-form > label:not(:first-child) { flex: 1 1 42%; }
  #s.stuffbox .ehx-portal-form > button { flex: 1 1 42%; }
}
#b.stuffbox > #t, #t.stuffbox > .d1 > .d3 {
  display:grid !important; grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  width:100% !important; gap:14px; align-items:start; box-sizing:border-box;
}
#t.stuffbox > .d1, #t.stuffbox > .d1 :is(.d2,.d3,.d4,.d5,.d6),
#b.stuffbox :is(#b1,#b2,#d,#c,#a,#g,#h,#x,#t) {
  float:none !important; position:static !important; min-width:0 !important;
  height:auto !important; width:auto !important; margin:0 !important;
  max-width:100% !important; padding:0 !important; box-sizing:border-box; overflow-wrap:anywhere;
}
#t.stuffbox > .d1 { margin-bottom:14px !important; border:0 !important; }
#t.stuffbox > .d1 :is(.d4,.d5), #b.stuffbox :is(#d,#a,#g,#h,#b2) {
  padding:14px !important; border-radius:var(--ehx-radius); border:1px solid var(--ehx-border) !important;
  background:var(--ehx-layer-2) !important; text-align:left !important;
}
#t.stuffbox > .d1 :is(.d4,.d5) {
  display:grid; grid-template-columns:auto minmax(0,1fr); align-content:start;
  align-self:stretch; column-gap:12px; align-items:center; align-content:center;
}
#t.stuffbox > .d1 :is(.d2,.d6) { align-self:center; line-height:normal !important; }
#t.stuffbox > .d1 :is(.d4,.d5):not(:has(img)) {
  grid-template-columns: minmax(0,1fr);
}
#t.stuffbox > .d1 :is(.d2,.d6):not(:has(img)), #b.stuffbox #b2 > div:not(:has(img)) { display:none !important; }
#t.stuffbox > .d1 :is(.d4,.d5) .ehx-order-info > p { font-size:14px; font-weight:600; margin:0 0 8px; padding:0 !important; height:auto !important; }
#t.stuffbox img.bti { display:block; margin-inline:auto; width:clamp(78px,11vw,142px) !important; max-height:220px; object-fit:contain; height:auto !important; border-radius:var(--ehx-radius); }
#b.stuffbox > #t { grid-template-columns:minmax(170px,26%) minmax(0,1fr); }
#b.stuffbox #b2 {
  text-align:center !important; font:inherit !important; line-height:1.4 !important;
}
#b.stuffbox #b2 > :is(h2,p) {
  font-family:inherit !important; text-align:center !important; line-height:1.4 !important;
  margin:0 !important; padding:0 !important; border:0 !important;
}
#b.stuffbox #b2 > h2 { font-size:14px !important; font-weight:600; margin-bottom:10px !important; }
#b.stuffbox #b2 > p:first-of-type {
  margin:10px 0 2px !important; color:var(--ehx-muted-foreground) !important; font-size:12px !important;
}
#b.stuffbox #b2 > p:last-of-type {
  font-size:15px !important; font-weight:650; font-variant-numeric:tabular-nums; text-wrap:balance;
}
#b.stuffbox #b2 > div { width:100% !important; height:auto !important; display:block !important; }
#b.stuffbox #b2 > div a { display:block; }
#b.stuffbox #b2 p { width:auto !important; }
#b.stuffbox #b2 img { display:block; margin:auto; border:0 !important; border-radius:var(--ehx-radius); height:auto; max-width:100%; max-height:350px; object-fit:contain; }
#b.stuffbox #x, #b.stuffbox #d .ehx-bounty-text > .ehx-news-result {
  margin:0 !important;
  padding:12px !important; line-height:1.55; box-sizing:border-box;
  background:var(--ehx-layer-1); color:var(--ehx-foreground);
  border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
}
#b.stuffbox .ehx-bounty-text { position:relative; min-width:0; overflow-wrap:anywhere; }
#b.stuffbox .ehx-bounty-text > :is(h1,#x,.ehx-news-result) {
  box-sizing:border-box; width:100% !important; min-height:48px; padding-right:52px !important;
}
#b.stuffbox > .ehx-bounty-text {
  margin-bottom:12px; background:var(--ehx-layer-2); border-radius:var(--ehx-radius);
}
#b.stuffbox > .ehx-bounty-text > :is(h1,.ehx-news-result) {
  margin:0 !important; padding:12px 52px !important; background:transparent !important;
  font-family:inherit !important; font-size:16px !important; font-weight:600 !important;
  line-height:24px !important; text-align:center !important; border:none !important;
}
#b.stuffbox .ehx-bounty-text > button {position:absolute; top:6px; right:6px;}
#b.stuffbox .ehx-bounty-text:has(button[aria-expanded=true]) > :is(h1,#x),
#b.stuffbox .ehx-bounty-text:has(button[aria-expanded=true]) + .ehx-description-toggle {display:none !important;}
#b.stuffbox #x[data-ehx-short] { max-height:10em; overflow:hidden; mask-image:linear-gradient(black 80%,transparent); }
#b.stuffbox :is(table,textarea), #t.stuffbox table {
  width:100% !important; max-width:100% !important; min-width:0 !important; box-sizing:border-box;
}
#t.stuffbox td, #b.stuffbox td {
  padding:5px 6px !important; width:auto !important; text-align:left !important;
  white-space:normal !important; overflow-wrap:anywhere; border:0 !important;
}
#t.stuffbox td:first-child, #b.stuffbox #d td:first-child { color:var(--ehx-muted-foreground); }
#b.stuffbox tr:nth-child(even), #t.stuffbox tr:nth-child(even) {background:var(--ehx-layer-1);}
#b.stuffbox > form > table td.l { width:35% !important; vertical-align:top; }
#b.stuffbox > form > table td { padding:12px !important; }
#b.stuffbox > form > table td.l {color:var(--ehx-muted-foreground);line-height:1.45;}
#b.stuffbox > form > table td.l > p:first-child {color:var(--ehx-foreground);font-weight:600;}
#b.stuffbox > form > table td.b {text-align:center !important;background:var(--ehx-layer-3);}
#b.stuffbox > form :is(input,textarea) {max-width:100%;box-sizing:border-box;}
#b.stuffbox #c {margin-top:16px !important;}
#b.stuffbox #c p {width:auto !important;line-height:1.5;}
#b.stuffbox #c textarea {min-height:110px;}
#b.stuffbox .ehx-description-toggle {margin-top:8px;}
@media (max-width:950px){
  #t.stuffbox > .d1 > .d3 {grid-template-columns:minmax(0,1fr);}
}
@media (max-width:800px){
  #s.stuffbox table.itg, #s.stuffbox table.itg > tbody {
    display:block !important; min-width:0 !important; width:100% !important; box-sizing:border-box;
  }
  #s.stuffbox table.itg tr:not([hidden]):has(>td) {
    display:grid !important; grid-template-columns:repeat(2,minmax(0,1fr)); padding:10px;
    background:var(--ehx-layer-2) !important; border:1px solid var(--ehx-border);
    border-radius:var(--ehx-radius); margin-bottom:8px;
  }
  #s.stuffbox table.itg tr:has(>th):not(:has(a)) {display:none !important;}
  #s.stuffbox table.itg td.itd {
    width:auto !important; min-width:0 !important; white-space:normal !important; overflow-wrap:anywhere;
    padding:4px !important; text-align:left !important; background:transparent !important; border:0 !important;
  }
  #s.stuffbox table.itg td.itd:nth-child(2) {grid-column:1/-1; grid-row:1; font-weight:600;}
  #s.stuffbox table.itg td.itd:nth-child(5) {grid-column:1/-1; color:var(--ehx-primary); font-weight:600;}
  #s.stuffbox input {max-width:100%; box-sizing:border-box;}
}
@media (max-width:650px){
  #b.stuffbox > #t {grid-template-columns:minmax(0,1fr);}
  #b.stuffbox #b2 img { max-height:170px; }
  #t.stuffbox > .d1 :is(.d4,.d5) {display:block;}
  #t.stuffbox > .d1 :is(.d2,.d6) {text-align:center; margin-bottom:10px !important;}
  #b.stuffbox > form > table, #b.stuffbox > form > table > tbody,
  #b.stuffbox > form > table tr, #b.stuffbox > form > table td:is(.l,.r,.b) {
    display:block !important; width:100% !important; box-sizing:border-box;
  }
  #b.stuffbox > form > table :is(td,tr,div,p,input,textarea,select) {
    min-width:0 !important; max-width:100% !important; white-space:normal !important;
    overflow-wrap:anywhere; box-sizing:border-box;
  }
}
`;

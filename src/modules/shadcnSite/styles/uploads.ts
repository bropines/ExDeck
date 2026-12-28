const manager = 'body[data-ehx-upload="manage"] #m';
const list = manager + ' table.mt';

export const UPLOADS_CSS = `
/* Upload manager, folder settings and gallery editor share native controls. */
body[data-ehx-upload] :is(#ui,#m,#o,#uploadform,#folderform) {
  width: auto !important;
  min-width: 0 !important;
  box-sizing: border-box;
}

body[data-ehx-upload] :where(#m,#folderform,#u) input[type="submit"],
${manager} .h .r a,
${list} .gtc5 a {
  box-sizing: border-box;
  min-height: 32px;
  padding: 5px 12px;
  margin: 0;
  vertical-align: middle;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  color: var(--ehx-foreground);
  background: var(--ehx-layer-2);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  text-decoration: none;
}

${manager} .h .r a,
${list} .gtc5 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

${manager} .h .r a:is(:hover,:focus-visible),
${list} .gtc5 a:is(:hover,:focus-visible) {
  background: var(--ehx-layer-3);
  border-color: var(--ehx-ring);
}

${list} .gtc5 a[href*="act=delete"]:is(:hover,:focus-visible) {
  border-color: var(--ehx-danger);
  background: color-mix(in srgb, var(--ehx-danger) 12%, var(--ehx-layer-1));
  color: var(--ehx-status-bad);
}

${manager} {
  max-width: 1220px;
  margin: 14px auto;
  padding: clamp(8px, 1.6vw, 18px);
  background: var(--ehx-layer-1);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  overflow-x: auto;
  scrollbar-width: thin;
}

${manager} div.s,
${manager} .h {
  min-width: 0 !important;
  width: auto !important;
  height: auto !important;
  background: transparent !important;
}

${manager} .h,
.ehx-upload-search {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-bottom: 12px;
}

${manager} .h { justify-content: space-between; }
${manager} .h .l { font-size: 15px; font-weight: 600; }
${manager} .h .r { display: flex; flex-wrap: wrap; gap: 6px; }
${manager} .h .c { display: none; }
${manager} .h :is(.l,.r) {
  float: none;
  width: auto !important;
  height: auto !important;
}

.ehx-upload-search input {
  flex: 1;
  max-width: 420px;
  min-width: min(230px, 100%);
}

.ehx-upload-count, .ehx-upload-summary {
  font-variant-numeric: tabular-nums;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

${list} {
  width: 100% !important;
  margin: 0 0 12px;
  border: 1px solid var(--ehx-border);
  background: var(--ehx-layer-1) !important;
  font-variant-numeric: tabular-nums;
}

${list} tr[data-ehx-upload-filtered] { display: none !important; }

/* The site paints alternating backgrounds on rows AND individual cells.
   Set just one opaque row surface, shared by the table and mobile cards. */
${list} tbody { background: transparent !important; }
${list} tr { background: var(--ehx-layer-1) !important; }
${list} tr:nth-child(even) { background: var(--ehx-layer-2) !important; }
${list} tr:is(.gtr,:has(th),:hover,:focus-within,:has(.gtc6 input:checked)) {
  background: var(--ehx-layer-3) !important;
}
${list} tr:has(.gtc6 input:checked) .gtc1 {
  box-shadow: inset 3px 0 var(--ehx-primary);
}

${list} tr > :is(th,td) {
  height: auto !important;
  padding: 7px 9px;
  vertical-align: middle !important;
  background: transparent !important;
  color: var(--ehx-foreground);
  font-size: 12px;
  border: 0 !important;
  border-bottom: 1px solid var(--ehx-border) !important;
  text-align: center;
  white-space: nowrap;
}
${list} tr:last-child > td { border-bottom: 0 !important; }
${list} tr > th {
  font-size: 11px;
  color: var(--ehx-muted-foreground);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
}
${list} th img { vertical-align: middle; margin-inline-start: 4px; }
/* The bitmap arrows use the original site's dark red palette. Preserve native links and alt text. */
${list} th a:has(> img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"])) {
  display:inline-grid;
  place-items:center;
  vertical-align:middle;
  width:22px;
  height:22px;
  margin-inline-start:3px;
  background:var(--ehx-layer-1);
  color:var(--ehx-foreground);
  border:1px solid var(--ehx-control-border);
  border-radius:calc(var(--ehx-radius) - 2px);
}
${list} th a:has(> img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"])):is(:hover,:focus-visible,:has(> img.s)) {
  background:var(--ehx-primary);
  color:var(--ehx-primary-foreground);
  border-color:var(--ehx-primary);
}
${list} th a > img:is([src$="/menu_down.gif"],[src$="/menu_up.gif"]) {
  content:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14'/%3E");
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M3 6l5 5 5-5'/%3E%3C/svg%3E") center/contain no-repeat;
  color:inherit;
  background:currentColor;
  width:14px;
  height:14px;
  border:0;
  padding:0;
  margin:0;
  opacity:1;
}
${list} th a > img[src$="/menu_up.gif"] { transform:rotate(180deg); }
${list} tr > :is(.gtc1,.h1,.l) {
  width: auto !important;
  overflow-wrap: anywhere;
  white-space: normal;
  text-align: left;
}
${list} tr > :is(.gtc2,.gtc3,.gtc4,.gtc5,.gtc6) { width: 1%; }
${list} .gtc1 a, ${list} tr.gtr td { font-weight: 500; }
${list} tr.gtr td.r { text-align: right; }
${list} .gtc4 .e { color: var(--ehx-status-bad); }
${list} .gtc5 a {
  min-height: 28px;
  padding: 4px 8px;
  font-size: 12px;
  border-radius: calc(var(--ehx-radius) - 2px);
  background: var(--ehx-background);
}
${list} .gtc5 a + a { margin-inline-start: 4px; }

/* Keep the two bulk actions in the same columns regardless of label length. */
${manager} form > #t {
  margin-left: auto;
  width: auto !important;
  max-width: 100%;
  border-spacing: 0;
}
${manager} form > #t td {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 160px 128px;
  align-items: center;
  text-align: right;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  gap: 8px;
  padding: 3px 0;
  background: transparent !important;
}
${manager} form > #t td :is(input,select,button) {
  width: 100% !important;
  min-width: 0;
  white-space: normal;
  box-sizing: border-box;
}

@media (max-width: 840px) {
  ${list}, ${list} > tbody {
    display: block;
    width: 100% !important;
    min-width: 0;
    box-sizing: border-box;
  }
  ${list} > tbody > tr {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 5px 12px;
    padding: 9px;
    border-bottom: 1px solid var(--ehx-border);
  }
  ${list} > tbody > tr:last-child { border-bottom: none; }
  ${list} > tbody > tr > :is(td,th) {
    padding: 0;
    width: auto !important;
    border-bottom: 0 !important;
    white-space: normal;
    min-width: 0;
  }
  ${list} tr > .gtc1 {
    flex: 1 1 calc(100% - 34px);
    font-size: 13px;
    line-height: 1.4;
  }
  ${list} tr:has(.gtc6 input:checked) .gtc1 {
    box-shadow: none;
    padding-left: 6px;
    border-left: 3px solid var(--ehx-primary) !important;
  }
  ${list} tr > :is(.gtc2,.gtc3,.gtc4) {
    order: 1;
    color: var(--ehx-muted-foreground);
  }
  ${list} tr > .gtc5 {
    order: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    flex-basis: 100%;
    text-align: left;
  }
  ${list} .gtc5 a + a { margin: 0; }
}
@media (max-width: 560px) {
  ${manager} form > #t { width: 100% !important; table-layout: fixed; }
  ${manager} form > #t td {
    grid-template-columns: repeat(2, minmax(0,1fr));
    text-align: left;
  }
  ${manager} form > #t td :is(select,button) { grid-column: 1; }
}
/* Folder manager */
body[data-ehx-upload] #o:has(#folderform) {
  max-width: 820px;
  margin: 18px auto;
  padding: 0 12px;
  border: 0;
  background: transparent;
}

#folderform #t {
  padding: 0;
  box-sizing: border-box;
  width: 100% !important;
  min-width: 0 !important;
  margin: 0;
  table-layout: auto;
  border-spacing: 0;
  border-collapse: separate;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-1);
  color: var(--ehx-foreground);
  overflow: hidden;
}

#folderform #t :is(td,th) {
  width: auto !important;
  height: auto !important;
  padding: 10px 14px;
  background: transparent;
  color: var(--ehx-foreground);
  border: none;
  vertical-align: middle;
  overflow-wrap: anywhere;
  text-align: left;
}

#folderform #t tr + tr td {
  border-top: 1px solid var(--ehx-border);
}

#folderform #t th,
#folderform #t tr:last-child td {
  background: var(--ehx-layer-2);
  font-weight: 600;
}

#folderform #t td[colspan="3"] {
  padding: 36px 14px;
  text-align: center;
  font-size: 14px;
  color: var(--ehx-muted-foreground);
}

#folderform #t input[type="text"] {
  width: 100% !important;
  min-width: 0;
  margin: 0;
}

#folderform #t input[type="submit"] {
  width: auto !important;
  margin: 0;
  white-space: normal;
}

#folderform #t td[colspan="2"] { text-align:right; }
#folderform #t tr:last-child input[type="submit"] {
  background:var(--ehx-layer-1);
  border-color:var(--ehx-control-border);
}
#folderform #t tr:last-child input[type="submit"]:enabled:hover {
  border-color:var(--ehx-ring);
}
/* With no folders, only the creation row has an action. */
#folderform #t:has(tr:nth-child(2) > td:only-child[colspan="3"]):has(tr:nth-child(3) [name="fname"]) {
  display:block;
  & > tbody, & tr, & td, & th { display:block; }
  & th:not(:first-child), & tr:nth-child(4):last-child { display:none; }
  & tr:has([name="fname"]) {
    display:grid;
    grid-template-columns:minmax(0,1fr) auto;
    align-items:center;
    border-top:1px solid var(--ehx-border);
  }
  & tr:has([name="fname"]) td { border:0; min-width:0; }
  & td[colspan="2"] { padding-left:0; }
  & input[type="submit"] { white-space:nowrap; }
}
#folderform #t tr:has(input[name="fname"]) input[type="submit"],
#uploadform :is(#savebutton, #uploadbutton):enabled {
  background: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

/* Metadata table. Preserve native upload progress, form handlers and rowspans. */
body[data-ehx-upload] #ui {
  max-width: 1160px;
  margin: 12px auto;
  padding: 0 12px;
  background: transparent;
  color: var(--ehx-foreground);
  border: none;
}

#uploadform > h2,
#uploadform #u > h2 {
  margin: 0 0 10px;
  color: var(--ehx-foreground);
  font-weight: 600;
  font-size: 16px;
  text-align: left;
  border: none;
}

#uploadform #m.stuffbox,
#uploadform #u {
  width: 100% !important;
  max-width: none;
  min-width: 0;
  padding: 14px 18px !important;
  margin: 0 auto 14px !important;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  background: var(--ehx-layer-1);
  color: var(--ehx-foreground);
  box-sizing: border-box;
  overflow-wrap: anywhere;
}

#uploadform #m > table {
  table-layout: fixed;
  border-collapse: collapse;
  width: 100% !important;
  margin: 0;
}

#uploadform #m > table > tbody > tr > td {
  height: auto !important;
  vertical-align: top;
  text-align: left;
  padding: 12px 8px !important;
  background: transparent;
  border: 0;
  box-sizing: border-box;
}

#uploadform #m > table > tbody > tr + tr > :is(td.l, td.r) {
  border-top: 1px solid var(--ehx-border);
}

#uploadform #m td.l {
  width: 27% !important;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  line-height: 1.45;
}

#uploadform #m td.l p {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ehx-foreground);
}

#uploadform #m td.r {
  width: auto !important;
  min-width: 0;
}

#uploadform #m td.r p {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  margin: 0 0 6px;
}

#uploadform #m :is(#gname_en,#gname_jp,#ulcomment) {
  display: block;
  width: 100% !important;
  margin: 0;
  min-width: 0;
  max-width: 100%;
}

#uploadform #m #foldername {
  flex: 1;
  min-width: min(180px, 100%);
  max-width: 100%;
}

#uploadform #m #aidiv {
  margin-top: 8px;
  width: auto;
}

#uploadform #m label:is(.lr,.lc) {
  white-space: normal;
  flex-wrap: wrap;
  margin: 3px 6px 3px 0;
  font-size: 12px;
}

#uploadform #m #tlangtype {
  margin: 8px 0 0;
  width: auto;
  max-width: 100%;
  border: none;
}

#uploadform #m #tlangtype td {
  width: auto;
  padding: 0 6px 0 0;
  border: none;
  font-size: 12px;
}

body[data-ehx-upload=managegallery] #reorderform {
  width:100% !important; min-width:0 !important; margin:0 auto; box-sizing:border-box;
}
body[data-ehx-upload=managegallery] #reorderform > div > .stuffbox {
  width:100% !important; max-width:none !important; box-sizing:border-box;
  margin:0 auto 14px !important;
}
#uploadform .ehx-gallery-status {
  margin:0 0 14px; border-radius:var(--ehx-radius); background:var(--ehx-layer-1);
  border:1px solid var(--ehx-border); text-align:left;
}
#uploadform .ehx-gallery-status summary {
  cursor:pointer; padding:12px 16px; font-size:15px; font-weight:600;
}
#uploadform .ehx-gallery-status > table { width:100%; border-spacing:0; }
#uploadform .ehx-gallery-status #d { width:100% !important; padding:0 12px 12px !important; border:none !important; }
#uploadform #d table {
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

#uploadform #d table tbody {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr)); gap:6px; padding:8px;
}
#uploadform #d table tr {
  display:grid; align-content:center; background:var(--ehx-layer-1); padding:6px;
  border-radius:var(--ehx-radius); min-width:0; overflow-wrap:anywhere;
}
#uploadform #d table td {
  border: none;
  padding: 3px 7px;
  color: var(--ehx-muted-foreground);
}

#uploadform #d table td.v {
  color: var(--ehx-foreground);
  text-align: left;
  font-size:13px;
}
#uploadform #d table td.k {text-align:left;}
#uploadform #d table td.n > :is(a,span) {font-size:14px; line-height:1.45;}
#uploadform #d table td.n.d > span {color:var(--ehx-muted-foreground);}
@media (min-width: 1100px) {
  body[data-ehx-upload=managegallery] #ui:has(#uploadform > .ehx-gallery-status) {
    --gallery-rail:clamp(244px,20vw,280px);
    --gallery-gap:16px;
    max-width:min(1456px, calc(100% - 88px)) !important;
  }
  #uploadform:has(> .ehx-gallery-status) {
    display:grid;
    grid-template-columns:var(--gallery-rail) minmax(0,1fr);
    column-gap:var(--gallery-gap);
    align-items:start;
  }
  #uploadform:has(> .ehx-gallery-status) > * { grid-column:2; }
  #uploadform:has(> .ehx-gallery-status) > h2 { grid-column:1/-1; }
  #uploadform > details.ehx-gallery-status { grid-column:1; grid-row:2; min-width:0; }
  #uploadform .ehx-gallery-status #d table tbody { grid-template-columns:minmax(0,1fr); }
  #uploadform .ehx-gallery-status #d table tr:has(.k) {
    grid-template-columns:auto minmax(0,1fr); align-items:center;
  }
  #uploadform .ehx-gallery-status #d table td { padding:5px 3px; white-space:normal; }
  #uploadform .ehx-gallery-status #d table td.v { text-align:right; font-size:14px; }
  body[data-ehx-upload=managegallery] #ui:has(#uploadform > .ehx-gallery-status) :is(#reorderform,.ehx-upload-reorder) {
    width:calc(100% - var(--gallery-rail) - var(--gallery-gap)) !important;
    margin-inline: auto 0;
  }
}
@media (max-width: 560px) {
  #uploadform .ehx-gallery-status #d table tbody { grid-template-columns:repeat(2,minmax(0,1fr)); }
  #uploadform .ehx-gallery-status #d table td { padding-inline:2px; white-space:normal; overflow-wrap:anywhere; }
}
#uploadform #m #s:focus-within { outline:2px solid var(--ehx-ring); outline-offset:-2px; }
#uploadform #u .ehx-upload-requirements {
  display:flex; flex-wrap:wrap; align-items:center; gap:6px; padding:7px 10px;
  background:var(--ehx-layer-2); border-radius:var(--ehx-radius); font-size:12px;
}
#uploadform #u .ehx-upload-message { margin-right:auto; }
#uploadform #u .ehx-upload-requirements button {
  background:var(--ehx-layer-3); padding:4px 10px; font-size:12px;
}
#uploadform #u .ehx-upload-requirements[hidden],
#uploadform #u .ehx-upload-requirements button[hidden] {display:none !important;}

#uploadform #m :is(#s,#i) {
  vertical-align: middle;
  width: auto;
}

#uploadform #m #i {
  text-align: right;
}

#uploadform #m #s > div { margin:0; width:auto; }
@media (min-width:841px) {
  #uploadform #m > table > tbody > tr > td#s[colspan="2"] {
    padding-left:calc(27% + 8px) !important;
  }
}

#uploadform #m #i input {
  width: auto !important;
  max-width: 100%;
  margin: 2px;
  white-space: normal;
}


/* Upload files. The native progress widget owns its own display state. */
#uploadform #u {
  display: grid;
  position: relative;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 5px 12px;
  padding: 12px 16px !important;
  text-align: left;
}

#uploadform #u > * {
  grid-column: 1 / -1;
  width: auto !important;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

#uploadform #u > a[name="upload"] {
  position: absolute;
  top: 0;
  left: 0;
}

#uploadform #u > p {
  margin: 0 !important;
  padding: 0 !important;
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  line-height: 1.45;
}

#uploadform #u > h2 {
  margin: 0 !important;
  grid-row: 1;
  font-size: 14px;
}
#uploadform #u > p:empty { display: none; }
#uploadform #u > p:has(#uploadfiles) {
  grid-area: 2 / 1;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 4px !important;
}
#uploadform #u > p:has(#uploadbutton) {
  grid-area: 2 / 2;
  margin-bottom: 4px !important;
}
#uploadform #u #uploadfiles {
  max-width: 100%;
  min-width: 0;
  height: auto !important;
  flex: 1 1 260px;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  line-height: 30px;
  background: transparent !important;
  border: none;
  color: var(--ehx-foreground);
}
#uploadform #u #uploadfiles::file-selector-button {
  min-height: 32px;
  padding: 5px 12px;
  line-height: 1.3;
  box-sizing: border-box;
  background: var(--ehx-layer-2);
}
#uploadform #u #uploadfiles:enabled::file-selector-button:hover {
  background: var(--ehx-layer-3);
}
#uploadform #u #uploadfiles:disabled,
#uploadform #u #uploadfiles:disabled::file-selector-button {
  color: var(--ehx-muted-foreground) !important;
  -webkit-text-fill-color: currentColor !important;
  border-color: var(--ehx-control-border);
  cursor: not-allowed;
}
#uploadform #u #uploadbutton {
  max-width: 100%;
  width: auto !important;
  height: auto !important;
  white-space: normal;
}
#uploadform #u #progress_readout {
  font-variant-numeric: tabular-nums;
  color: var(--ehx-muted-foreground);
  background: var(--ehx-layer-2);
  border-radius: var(--ehx-radius);
}
#uploadform #u #progress_readout p { margin: 3px 8px; line-height:1.45; }
#uploadform #u .ehx-batches {
  margin-block:6px; padding:10px 12px; background:var(--ehx-layer-2);
  border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
  color:var(--ehx-foreground); overflow-wrap:anywhere; font-size:13px;
}
#uploadform .ehx-batches [hidden], #uploadform #u .ehx-batches[hidden] {display:none !important;}
#uploadform #u:has(.ehx-batches[open]:not([hidden],[data-batch-active])) .ehx-upload-summary {display:none !important;}
.ehx-upload-reorder {
  padding:12px; margin-block:10px; box-sizing:border-box; max-width:100%; text-align:left;
  background:var(--ehx-layer-1); border-radius:var(--ehx-radius); border:1px solid var(--ehx-border);
  overflow-wrap:anywhere;
}
.ehx-upload-reorder summary {cursor:pointer;font-weight:600;}
.ehx-upload-reorder :is(ol,p):empty {display:none;}
.ehx-upload-reorder ol:not(:empty) {
  margin:8px 0; padding:8px 12px; list-style:decimal inside;
  background:var(--ehx-layer-2); border-radius:var(--ehx-radius);
}
.ehx-upload-reorder p {color:var(--ehx-muted-foreground);}
@media(max-width:560px){
  #uploadform #u .ehx-batches button, .ehx-upload-reorder button {
    flex:1 1 124px;min-height:36px;max-width:100%;white-space:normal!important;height:auto!important;
  }
  #uploadform #u .ehx-batches-row label {flex:1 1 180px;justify-content:space-between;}
}
#uploadform .ehx-batches summary {cursor:pointer; font-weight:600; padding-block:4px;}
#uploadform .ehx-batches-row, #uploadform .ehx-batches-row label {
  display:flex; flex-wrap:wrap; align-items:center; gap:8px;
}
#uploadform .ehx-batches-row {margin-top:8px;}
#uploadform .ehx-batches input[type=number] {width:80px !important;min-width:0;}
#uploadform .ehx-batches [role=status] {color:var(--ehx-muted-foreground);line-height:1.55;}
#uploadform .ehx-batches > ol {
  background:var(--ehx-layer-1); border-radius:var(--ehx-radius);
  max-height:220px; overflow:auto; list-style:none; margin:10px 0; padding:6px 12px;
  font-variant-numeric:tabular-nums;
}
#uploadform .ehx-batches > ol:empty {display:none;}
#uploadform .ehx-batches details ol {list-style:decimal inside; padding:0 6px; margin:4px 0; line-height:1.65;}
/* The disabled picker has no running transfer. Keep the native status and
   release its reserved progress row again once uploads are enabled. */
#uploadform #u:has(#uploadfiles:disabled) #progress_readout {
  height:auto !important;
  justify-self:stretch;
  margin:0;
  font-size:12px;
}
#uploadform #u:has(#uploadfiles:disabled) #progress_readout p {
  height:auto !important;
  padding:0;
  white-space:normal;
  display:inline;
}
#uploadform #u:has(#uploadfiles:disabled) #progress_readout {padding:5px 0;}
@media (min-width:880px) {
  #uploadform #u { grid-template-columns:auto minmax(0,1fr) auto; gap:4px 14px; }
  #uploadform #u > h2 { grid-area:1 / 1; }
  #uploadform #u > p:has(#uploadfiles) { grid-area:1 / 2; }
  #uploadform #u > p:has(#uploadbutton) { grid-area:1 / 3; }
}

@media (max-width: 840px) {
  #uploadform #m > table,
  #uploadform #m > table > tbody,
  #uploadform #m > table > tbody > tr,
  #uploadform #m > table > tbody > tr > :is(td.l, td.r, #d, #s, #i) {
    display: block;
    width: 100% !important;
    min-width: 0;
    box-sizing: border-box;
  }
  #uploadform #m > table > tbody > tr > td.r {
    border-top: 0 !important;
    padding-top: 0 !important;
  }
  #uploadform #m #tlangtype tr:first-child { display: flex; flex-wrap: wrap; }
  #uploadform #m #i { text-align: left; }
}

@media (max-width: 560px) {
  #folderform #t :is(th,td) { padding: 8px; }
  #folderform #t input { max-width: 100%; }
  #uploadform #m.stuffbox,
  #uploadform #u { padding: 8px !important; }
  #uploadform #u { grid-template-columns: minmax(0, 1fr); }
  #uploadform #u > p:has(#uploadbutton) { grid-area: 3 / 1; }
  #uploadform #u #uploadbutton { width: 100% !important; }
}
`;

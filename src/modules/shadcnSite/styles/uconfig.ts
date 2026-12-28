export const UCONFIG_CSS = `
/* ==========================================================================
   Settings Page (uconfig.php: #outer, 2-column masonry)
   ========================================================================== */

#outer {
  background-color: transparent;
  border: none;
  border-radius: var(--ehx-radius);
  max-width: 1260px;
  width: auto;
  margin: 12px auto;
  padding: 0 18px;
  box-sizing: border-box;
  color: var(--ehx-foreground);
}

#outer h1,
#outer h2 {
  color: var(--ehx-foreground);
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
  padding-bottom: 6px;
  margin: 0 0 10px;
}

body #profile_outer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  width: 100%;
  max-width: 1220px;
  height: auto;
  min-height: 46px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  padding: 10px 14px;
  margin: 0 auto 14px;
  box-sizing: border-box;
}

#profile_form {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin: 0;
}

#profile_outer > div,
#profile_form > div {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  float: none;
  height: auto;
}

#profile_outer br {
  display: none;
}

body #profile_select {
  display: inline-flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  float: none;
  width: auto;
  height: auto;
  margin: 0;
  color: var(--ehx-foreground);
}

body #profile_select > div {
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 8px;
  float: none;
  width: auto !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0 !important;
}

body #profile_action:empty {
  display: none;
}

#outer > div > form:has(h2) {
  column-count: 2;
  column-gap: 14px;
  max-width: 1220px;
  margin: 0 auto;
}

#outer > div > form:has(h2) > a[name] {
  display: none;
}

@media (max-width: 960px) {
  #outer > div > form:has(h2) {
    column-count: 1;
  }
}

.ehx-uconfig-group {
  break-inside: avoid;
  page-break-inside: avoid;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  margin: 0 0 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-sizing: border-box;
  min-width: 0;
}

.ehx-uconfig-group[data-ehx-wide="1"],
#apply {
  column-span: all;
}

.ehx-uconfig-group > h2 {
  margin: 0;
  padding: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid var(--ehx-border);
}

.ehx-uconfig-group .optouter {
  background-color: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  margin: 0;
}

.ehx-uconfig-group .optouter + .optouter {
  padding-top: 10px;
  border-top: 1px solid var(--ehx-border);
}

.optouter {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  padding: 14px 16px;
  margin: 0 0 14px;
  box-sizing: border-box;
}

.optmain {
  color: var(--ehx-foreground);
  font-size: 12px;
}

.optsub {
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  margin-top: 4px;
}

#outer label.lr,
#outer label.lc {
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  margin: 3px 0;
  font-size: 12px;
}

#outer table label.lc,
#outer table label.lr {
  display: inline-flex;
  margin: 0;
}

.optouter table {
  width: 100%;
  border-collapse: collapse;
  margin: 6px 0;
}

.optouter table th,
.optouter table td {
  padding: 5px 8px;
  border-bottom: 1px solid var(--ehx-border);
  text-align: center;
  font-size: 12px;
  color: var(--ehx-foreground);
}

.optouter table td:first-child {
  text-align: left;
}

.optrow {
  color: var(--ehx-foreground);
  border-bottom: 1px solid var(--ehx-border);
  padding: 6px 0;
}

.optrow:last-child {
  border-bottom: none;
}

#catset,
#catsel,
.ehx-uconfig-group div:has(> div > .cs) {
  display: grid !important;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
  margin: 6px 0;
}

#catset > div,
#catsel > div,
.ehx-uconfig-group div:has(> div > .cs) > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

#catset .cs,
#catsel .cs,
.ehx-uconfig-group div:has(> div > .cs) .cs {
  width: 100%;
  min-width: 0;
  padding: 6px 4px;
  text-align: center;
  box-sizing: border-box;
  margin: 0;
}

/* Key-value & description tables (Cover Scaling, Ratings, Thresholds, Viewport) */
.ehx-uconfig-group table.vdtable {
  width: 100%;
  border-collapse: collapse;
  margin: 4px 0;
}

.ehx-uconfig-group table.vdtable td {
  border-bottom: none;
  padding: 4px 0;
  vertical-align: middle;
  text-align: left;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  line-height: 1.45;
}

.ehx-uconfig-group table.vdtable td:first-child {
  width: 1%;
  white-space: nowrap;
  padding-right: 14px;
  color: var(--ehx-foreground);
}

.ehx-uconfig-group table.vdtable input[type="text"] {
  width: 76px !important;
  min-width: 76px;
  text-align: center;
  margin-right: 6px;
}

#ru {
  width: 96px !important;
  min-width: 96px;
  letter-spacing: 0.08em;
  font-family: ui-monospace, SFMono-Regular, monospace;
}

/* Excluded Languages matrix */
#xlasel {
  width: 100%;
  overflow-x: auto;
}

#xlasel table {
  width: 100% !important;
  table-layout: fixed;
  border-collapse: collapse;
  margin: 6px 0;
}

#xlasel th,
#xlasel td {
  width: auto !important;
  padding: 6px 4px;
  text-align: center;
  vertical-align: middle;
  box-sizing: border-box;
}

#xlasel th:first-child,
#xlasel td:first-child {
  width: 32% !important;
  text-align: left;
  font-weight: 500;
  padding-left: 4px;
}

#xlasel td > div {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 0;
}

#xlasel label.lc {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  gap: 0;
}

/* Image Size Settings */
#xrsel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  width: 100% !important;
}

#xrsel > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

.optouter table:has(input[name="rx"]) {
  width: auto;
}

.optouter table:has(input[name="rx"]) td {
  border-bottom: none;
  text-align: left;
  padding: 4px 12px 4px 0 !important;
  white-space: nowrap;
}

input[name="rx"],
input[name="ry"] {
  width: 84px !important;
  text-align: center;
  margin-right: 6px;
}

/* Thumbnail Settings */
.optouter table:has(#tssel, #trsel) {
  width: 100%;
}

.optouter table:has(#tssel, #trsel) td {
  border-bottom: none;
  text-align: left;
  padding: 5px 8px 5px 0 !important;
  vertical-align: middle;
}

.optouter table:has(#tssel, #trsel) td:first-child {
  width: 56px;
  font-weight: 500;
  color: var(--ehx-muted-foreground);
}

#tssel,
#trsel {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 18px;
  width: 100% !important;
}

#tssel > div,
#trsel > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

/* Favorites category rename grid */
#favsel {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 12px;
  width: 100% !important;
  margin: 8px 0;
}

#favsel > div {
  display: flex;
  align-items: center;
  gap: 8px;
  float: none !important;
  width: auto !important;
  margin: 0 !important;
}

#favsel > div > div {
  float: none !important;
  width: auto !important;
  margin: 0 !important;
  padding: 0 !important;
}

#favsel > div > div:first-child {
  flex: 0 0 auto;
}

#favsel > div > div:last-child {
  flex: 1 1 auto;
  min-width: 0;
}

#favsel input[type="text"] {
  width: 100% !important;
  min-width: 0;
}

/* Excluded Uploaders */
#xu {
  width: 100% !important;
  min-height: 150px;
  box-sizing: border-box;
  resize: vertical;
}

#outer :is(#catsel,#favsel,#xlasel) {
  box-sizing:border-box !important; min-width:0 !important; padding:0 !important;
  max-width:100% !important; height:auto !important; margin-inline:0 !important;
}
#outer #catsel {
  grid-template-columns:repeat(auto-fit,minmax(min(100%,96px),1fr));
}
#outer #catsel > div { min-width:0; height:auto !important; }
#outer #catsel .cs {
  white-space:normal; height:auto !important; min-height:32px;
  opacity:1 !important; cursor:pointer; display:grid; place-items:center;
  color:white; background-image:none; text-shadow:0 1px 2px #0009;
}
#outer #catsel .cs[data-disabled="1"] {
  background:var(--ehx-background) !important; color:var(--ehx-muted-foreground) !important;
  text-shadow:none; border-color:var(--ehx-border);
}
#outer #catsel .cs:hover { border-color:var(--ehx-primary); color:var(--ehx-foreground) !important; }
#outer #xlasel td > div {
  position:static !important; inset:auto !important; float:none !important;
  height:auto !important; min-width:0 !important; width:100% !important;
}
#outer #xlasel table { min-width:0 !important; }
#outer #xlasel th { white-space:normal !important; overflow-wrap:anywhere; }
#outer #favsel > div { min-width:0; box-sizing:border-box; }
#outer .ehx-uconfig-group .optouter { min-width:0; max-width:100%; }
@media (max-width:640px) {
  #outer #favsel { grid-template-columns:minmax(0,1fr); }
  #outer #xlasel th { font-size:10px; padding-inline:1px; }
  #outer #xlasel td { overflow-wrap:anywhere; }
  #outer .ehx-uconfig-group {padding:10px;}
}
/* Sticky Save bar */
#apply {
  column-span: all;
  position: sticky;
  bottom: 12px;
  z-index: 30;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width:fit-content !important;
  max-width:100%;
  padding: 4px;
  margin: 10px 0 0 auto;
  background-color: color-mix(in srgb, var(--ehx-card) 92%, transparent);
  backdrop-filter: blur(8px);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}

body #apply {
  padding: 6px !important;
  box-sizing: border-box;
  background: var(--ehx-layer-3) !important;
  border: 1px solid var(--ehx-control-border) !important;
  box-shadow: 0 4px 16px #0006;
}
body #apply :is(input,button)[type="submit"] {
  width: auto !important;
  min-width: 108px;
  min-height: 36px;
  border-radius: var(--ehx-radius);
  cursor: pointer;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
  padding: 8px 28px;
  font-weight: 600;
}
`;

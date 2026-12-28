export const SETTINGS_CSS = `
.__P__-ui-dialog.__P__-hub-dialog {
  --hub-panel: color-mix(in srgb, var(--__P__-foreground) 5%, var(--__P__-background));
  --hub-edge: color-mix(in srgb, var(--__P__-foreground) 18%, var(--__P__-border));
  width: calc(100% - 24px);
  max-width: 1120px;
  height: min(800px, 92dvh);
  max-height: calc(100dvh - 20px);
  padding: 0;
  gap: 0;
  overflow: hidden;
  border-radius: calc(var(--__P__-radius) + 6px);
  border-color: var(--hub-edge);
}

.__P__-hub-dialog > .__P__-ui-dialog__header {
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 14px 66px 14px 22px;
  background: var(--hub-panel);
  border-bottom: 1px solid var(--__P__-border);
}
.__P__-hub-dialog > .__P__-ui-dialog__close {
  top: 14px;
  right: 16px;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  opacity: 1;
  border-radius: var(--__P__-radius);
  background: var(--__P__-secondary);
  border: 1px solid var(--hub-edge);
}
.__P__-hub-dialog > .__P__-ui-dialog__close:hover {
  border-color: var(--__P__-ring);
}
.__P__-hub-dialog > .__P__-ui-dialog__body {
  padding: 0;
  margin: 0;
  overflow: hidden;
}
.__P__-hub-body, .__P__-hub-sidetabs {
  height: 100%;
  min-height: 0;
  outline: none;
}

.__P__-hub-search {
  position: relative;
  display: flex;
  align-items: center;
  margin-left: auto;
  gap: 4px;
  min-width: 0;
  width: min(400px, 55%);
}
.__P__-hub-search > svg {
  position: absolute;
  left: 10px;
  width: 16px;
  height: 16px;
  pointer-events: none;
  color: var(--__P__-muted-foreground);
}
.__P__-hub-search input[type=search] {
  flex: 1 1 auto;
  width: 100%;
  padding-left: 32px;
  border-color: var(--hub-edge);
  min-width: 0;
  height: 34px;
}

.__P__-hub-search output {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
}

.__P__-hub-search .__P__-ui-btn {
  padding: 0;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}
.__P__-hub-search output:empty ~ button { display:none; }

.__P__-hub-match {
  outline: 2px solid var(--__P__-ring);
  outline-offset: 2px;
  border-radius: 4px;
}

.__P__-hub-sidetabs .__P__-ui-sidetabs__nav {
  background:var(--hub-panel);
}
.__P__-hub-sidetabs .__P__-ui-nav__item {
  min-height:38px;
  font-size:13px;
}
.__P__-hub-sidetabs .__P__-ui-nav__item[aria-current=page] { font-weight:650; }
.__P__-hub-sidetabs .__P__-ui-sidetabs__panels {
  container-type:inline-size;
  overscroll-behavior:contain;
  scrollbar-gutter:stable;
}
.__P__-hub-sidetabs .__P__-ui-card {
  background:var(--hub-panel);
  border-radius:calc(var(--__P__-radius) + 2px);
  box-shadow:none;
}
.__P__-hub-sidetabs .__P__-ui-card__header {
  padding:14px 16px;
  border-bottom:1px solid var(--__P__-border);
}
.__P__-hub-sidetabs .__P__-ui-card__title { font-size:15px; }
.__P__-hub-sidetabs .__P__-ui-card__content { padding:12px 16px 16px; }
.__P__-hub-sidetabs .__P__-ui-set__label { font-weight:600; }
.__P__-hub-sidetabs .__P__-ui-seg {
  height:auto;
  flex-wrap:wrap;
}
.__P__-hub-sidetabs .__P__-ui-seg__item {
  font-size:13px;
  min-height:28px;
  padding:4px 10px;
  white-space:normal;
  max-width:100%;
}
.__P__-hub-sidetabs .__P__-ui-card__content > .__P__-hub-stack:has(> .__P__-ui-set) {
  gap:6px;
}
.__P__-hub-sidetabs .__P__-ui-set__control > * {
  max-width:100%;
}

.__P__-hub-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-hub-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}

@container (max-width: 675px) {
  .__P__-hub-two-col {
    grid-template-columns: minmax(0,1fr);
  }
}

.__P__-hub-select {
  height: 30px;
  min-width: 128px;
  padding: 0 26px 0 10px;
  border-radius: calc(var(--__P__-radius) - 1px);
  border: 1px solid var(--hub-edge);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  cursor: pointer;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
}

.__P__-hub-select:hover,
.__P__-hub-select:focus {
  border-color: var(--__P__-ring);
}

.__P__-hub-example {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px dashed var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 80%, var(--__P__-card));
}

.__P__-hub-example-k {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-manga-bubble {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 76px;
  padding: 12px 18px;
  border-radius: 999px;
  border: 2px solid #27272a;
  background: #ffffff;
  color: #09090b;
  font-size: 14px;
  line-height: 1.25;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition: all 140ms ease;
}

.__P__-hub-swatch-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.__P__-hub-color-chip {
  height: 24px;
  min-width: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.__P__-hub-color-chip[data-active="1"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-preset-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.__P__-hub-preset-chip {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-hub-preset-chip:hover {
  border-color: var(--__P__-ring);
  background: var(--__P__-accent);
}

.__P__-hub-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.__P__-hub-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-foreground);
}

.__P__-hub-muted {
  font-size: 12px;
  color: var(--__P__-muted-foreground);
  margin: 0;
  line-height: 1.45;
}

.__P__-hub-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-hub-mod-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--__P__-border);
}

.__P__-hub-mod-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.__P__-hub-mod-hint-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  margin-bottom: 2px;
  border-bottom: 1px dashed var(--__P__-border);
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-mod-row[data-hidden="1"] {
  display: none;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row {
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 120ms ease;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row:hover {
  background: color-mix(in srgb, var(--__P__-accent) 45%, transparent);
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row[data-hidden="1"] {
  display: flex;
  opacity: 0.6;
  border-bottom-style: dashed;
}

.__P__-hub-mod-hide-btn {
  display: none !important;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-hide-btn {
  display: inline-flex !important;
}

.__P__-hub-mod-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.__P__-hub-mod-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--__P__-foreground);
}

.__P__-hub-mod-desc {
  font-size: 12px;
  line-height: 1.45;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-mod-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.__P__-hub-num {
  width: 92px;
}

.__P__-hub-bm-controls:not([hidden]) {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 180px) auto;
  align-items: center;
  gap: 8px;
}
.__P__-hub-bm-controls :is(input, select) { min-width: 0; width: 100%; }
.__P__-hub-bm-controls span { white-space: nowrap; font-variant-numeric: tabular-nums; }
.__P__-hub-bm-copy {
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 0;
  border: none;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
  text-align: left;
  cursor: copy;
}
.__P__-hub-bm-copy:is(:hover, :focus-visible) { text-decoration: underline; }
.__P__-hub-bm-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.__P__-hub-bm-pill {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow-wrap: anywhere;
  gap: 5px;
  padding: 4px 5px 4px 10px;
  border-radius: 9999px;
  --bm-tint: var(--__P__-muted-foreground);
  border: 1px solid color-mix(in srgb, var(--bm-tint) 42%, transparent);
  background: color-mix(in srgb, var(--bm-tint) 14%, transparent);
  color: color-mix(in srgb, var(--bm-tint) 65%, var(--__P__-foreground));
  color: light-dark(
    color-mix(in srgb, var(--bm-tint) 29%, var(--__P__-foreground)),
    color-mix(in srgb, var(--bm-tint) 65%, var(--__P__-foreground))
  );
  font-size: 12px;
  font-weight: 500;
}

.__P__-hub-bm-pill[draggable=true] { cursor:grab; }
.__P__-hub-bm-pill[data-dragging] { opacity:.45; }
.__P__-hub-bm-pill[data-drop] { outline:2px solid var(--bm-tint); }
.__P__-hub-bm-del:disabled { opacity:.32; cursor:default; }
.__P__-hub-bm-del {
  flex:none;
  width:20px;
  height:20px;
  border-radius:50%;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0 2px;
  font-size: 16px;
  line-height: 1;
}

.__P__-hub-bm-del:enabled:is(:hover, :focus-visible) {
  background: color-mix(in srgb, var(--bm-tint) 25%, transparent);
  color: var(--__P__-foreground);
}

@container (max-width: 590px) {
  .__P__-hub-bm-controls:not([hidden]) { grid-template-columns: minmax(0, 1fr) auto; }
  .__P__-hub-bm-controls input { grid-column: 1 / -1; }
  .__P__-hub-bm-pill .__P__-hub-bm-del { width: 28px; height: 28px; }
  .__P__-hub-sidetabs .__P__-ui-set:has(.__P__-ui-seg,select,textarea,input[type=text]) {
    grid-template-columns:minmax(0,1fr);
    gap:8px;
  }
  .__P__-hub-sidetabs .__P__-ui-set__control:has(.__P__-ui-seg,select,textarea,input[type=text]) {
    justify-content:flex-start;
    flex-wrap:wrap;
  }
  .__P__-hub-sidetabs :is(.__P__-tag-scale,.__P__-tag-height) {
    display:grid;
    width:100%;
    grid-template-columns:repeat(12,minmax(0,1fr));
  }
  .__P__-hub-sidetabs .__P__-tag-scale > .__P__-ui-seg__item { grid-column:span 3; padding-inline:2px; }
  .__P__-hub-sidetabs .__P__-tag-scale > .__P__-ui-seg__item:nth-child(n+5) { grid-column:span 4; }
  .__P__-hub-sidetabs .__P__-tag-height { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .__P__-hub-mod-row { flex-wrap:wrap; }
  .__P__-hub-mod-info { flex:1 1 180px; }
  .__P__-hub-mod-right { flex-shrink:1; }
  .__P__-hub-mod-row > .__P__-hub-mod-right { margin-left:auto; }
  .__P__-hub-sidetabs .__P__-ui-btn { white-space:normal; height:auto; min-height:30px; }
}
@media (max-width: 640px) {
  .__P__-ui-dialog.__P__-hub-dialog {
    width:calc(100% - 12px);
    height:calc(100dvh - 12px);
    max-height:calc(100dvh - 12px);
  }
  .__P__-hub-dialog > .__P__-ui-dialog__header { padding:12px; }
  .__P__-hub-dialog > .__P__-ui-dialog__close { top:8px; right:12px; }
  .__P__-hub-dialog .__P__-ui-dialog__title { line-height:26px; padding-right:40px; }
  .__P__-hub-search { width:calc(100% - var(--hub-gutter, 0px)); margin-left:0; }
}
@container __P__-sidetabs (max-width:600px) {
  .__P__-hub-sidetabs :is(.__P__-ui-sidetabs__menu, .__P__-ui-sidetabs__nav) {
    margin-inline-end:calc(12px + var(--hub-gutter, 0px));
  }
  .__P__-hub-sidetabs .__P__-ui-sidetabs__nav { max-height:min(420px,calc(100dvh - 178px)); }
  .__P__-hub-sidetabs .__P__-ui-sidetabs__body { grid-template-rows:auto minmax(0,1fr); }
  .__P__-hub-sidetabs .__P__-ui-sidetabs__title { display:none; }
}
`;

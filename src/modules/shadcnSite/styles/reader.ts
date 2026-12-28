export const READER_CSS = `
/* ==========================================================================
   Reader Page (/s/...) — Redesigned Modern Stage
   ========================================================================== */

body:has(#i1) {
  background-color: #09090b !important;
  margin: 0 !important;
  padding: 0 !important;
}

body #i1 {
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  max-width: none !important;
  width: 100% !important;
  box-sizing: border-box;
}

/* Sticky Top Header */
.ehx-sp-header {
  position: sticky;
  top: 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 46px;
  padding: 6px 14px;
  background: color-mix(in srgb, var(--ehx-card) 92%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ehx-border);
  box-sizing: border-box;
}

@media (max-width: 1120px) {
  .ehx-sp-header {
    flex-wrap: wrap;
  }
}

.ehx-sp-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.ehx-sp-left {
  flex: 1 1 0;
  min-width: 0;
}

.ehx-sp-nav {
  flex: 0 0 auto;
  padding: 3px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background: var(--ehx-background);
}

.ehx-sp-right {
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-end;
}

@media (max-width: 1120px) {
  .ehx-sp-right {
    flex-wrap: wrap;
    max-width: 100%;
    justify-content: center;
    margin-inline: auto;
  }
}

@media (max-width: 540px) {
  .ehx-sp-header {
    padding-inline: 8px;
    justify-content: center;
    gap: 5px;
  }
  .ehx-sp-left {
    flex-basis: 100%;
  }
}

.ehx-sp-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.25;
}

.ehx-sp-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--ehx-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 340px;
}

.ehx-sp-info {
  font-size: 10px;
  color: var(--ehx-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
}

.ehx-sp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-control-border);
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none !important;
  cursor: pointer;
  white-space: nowrap;
  box-sizing: border-box;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ehx-sp-btn:is(:hover, :focus-visible) {
  background: var(--ehx-accent);
  border-color: var(--ehx-ring);
  color: var(--ehx-foreground);
}

.ehx-sp-btn[data-active="1"] {
  background: var(--ehx-primary);
  border-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

.ehx-sp-back {
  flex: 0 0 auto;
  font-weight: 600;
  padding: 0 10px 0 6px;
}

.ehx-sp-header .ehx-sp-icon-btn {
  width: 30px !important;
  min-width: 30px !important;
  padding: 0 !important;
}

.ehx-sp-header .ehx-sp-btn svg {
  width: 15px !important;
  height: 15px !important;
  flex-shrink: 0;
  display: block;
}

.ehx-sp-counter {
  min-width: 56px;
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--ehx-foreground);
  font-variant-numeric: tabular-nums;
  padding: 0 6px;
}

.ehx-sp-seg {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  background: var(--ehx-background);
  overflow: hidden;
}

.ehx-sp-seg-btn {
  height: 28px;
  padding: 0 8px;
  border: none;
  border-right: 1px solid var(--ehx-border);
  background: transparent;
  color: var(--ehx-muted-foreground);
  font-family: var(--ehx-font);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease;
}

.ehx-sp-seg-btn:last-child {
  border-right: none;
}

.ehx-sp-seg-btn:hover {
  background: var(--ehx-accent);
  color: var(--ehx-foreground);
}

.ehx-sp-seg-btn[data-active="1"] {
  background: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  font-weight: 600;
}

.ehx-sp-zoom-lbl {
  min-width: 44px;
  font-variant-numeric: tabular-nums;
}

/* Main Image Stage */
#i3 {
  display: flex;
  align-items: center;
  justify-content: center;
  justify-content: safe center;
  min-height: calc(100vh - var(--ehx-sp-chrome, 172px));
  padding: 8px 12px calc(var(--ehx-sp-chrome, 172px) - 44px);
  margin: 0 auto;
  box-sizing: border-box;
  overflow: auto;
}

#i3 a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

#i3 img {
  display: block;
  border-radius: 4px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.55);
  transition: max-width 140ms ease, width 140ms ease, max-height 140ms ease;
}

html[data-ehx-sp-fit="screen"] #i3 img {
  max-width: calc(100vw - 24px) !important;
  max-height: calc(100vh - var(--ehx-sp-chrome, 172px) - 16px) !important;
  width: auto !important;
  height: auto !important;
  object-fit: contain;
}

html[data-ehx-sp-fit="width"] #i3 img {
  width: min(1280px, calc(100vw - 24px)) !important;
  max-width: 100% !important;
  height: auto !important;
  max-height: none !important;
}

html[data-ehx-sp-fit="height"] #i3 img {
  height: calc(100vh - var(--ehx-sp-chrome, 172px) - 16px) !important;
  width: auto !important;
  max-width: none !important;
  max-height: none !important;
}

html[data-ehx-sp-fit="original"] #i3 img {
  width: auto !important;
  height: auto !important;
  max-width: none !important;
  max-height: none !important;
}

html[data-ehx-sp-zoom="custom"] #i3 img {
  width: calc(var(--ehx-sp-zoom, 100) * 1%) !important;
  max-width: none !important;
  max-height: none !important;
  height: auto !important;
}

/* Bottom Gallery Filmstrip */
.ehx-sp-strip {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 88;
  height: 112px;
  padding: 8px 12px;
  background: color-mix(in srgb, var(--ehx-card) 92%, transparent);
  backdrop-filter: blur(10px);
  border-top: 1px solid var(--ehx-border);
  box-sizing: border-box;
  overflow-x: auto;
  overflow-y: hidden;
  transition: transform 180ms ease, opacity 180ms ease;
}

.ehx-sp-strip[data-collapsed="1"] {
  transform: translateY(100%);
  opacity: 0;
  pointer-events: none;
}

.ehx-sp-strip-track {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 100%;
  min-width: 100%;
}

.ehx-sp-strip-msg {
  font-size: 12px;
  color: var(--ehx-muted-foreground);
  margin: 0 auto;
}

.ehx-sp-thumb {
  position: relative;
  flex: 0 0 auto;
  height: 92px;
  min-width: 60px;
  max-width: 110px;
  border-radius: 6px;
  border: 2px solid transparent;
  background: var(--ehx-background);
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  opacity: 0.72;
  transition: opacity 120ms ease, border-color 120ms ease, transform 120ms ease;
}

.ehx-sp-thumb:hover {
  opacity: 1;
  border-color: var(--ehx-ring);
}

.ehx-sp-thumb[data-active="1"] {
  opacity: 1;
  border-color: var(--ehx-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-primary) 35%, transparent);
}

.ehx-sp-thumb img {
  height: 100%;
  width: auto;
  max-width: 100%;
  object-fit: cover;
  display: block;
}

.ehx-sp-thumb-sprite {
  flex: 0 0 auto;
  max-width: none;
  background-repeat: no-repeat;
  transform: scale(0.62);
  transform-origin: center;
}

.ehx-sp-thumb-num {
  position: absolute;
  right: 3px;
  bottom: 3px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.72);
  color: #fafafa;
  font-size: 10px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.ehx-sp-more-btn {
  flex: 0 0 auto;
  height: 64px;
  padding: 0 14px;
  border-radius: 6px;
  border: 1px dashed var(--ehx-control-border);
  background: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ehx-sp-more-btn:is(:hover, :focus-visible) {
  background: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

/* Multi-Page Viewer (/mpv/) */
#pane_outer {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
}

#pane_thumbs {
  background-color: var(--ehx-card);
  border-right: 1px solid var(--ehx-border);
}

#pane_images {
  background-color: var(--ehx-background);
}

.mbar {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: calc(var(--ehx-radius) - 2px);
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

#bar3 {
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  box-shadow: var(--ehx-shadow);
}
`;

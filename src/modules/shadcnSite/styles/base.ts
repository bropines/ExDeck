import { NOT_KIT } from './shared';

const NATIVE_BUTTON = `button${NOT_KIT}:where(:not(.jscolor, .ehx-hero-star-half, .ehx-cmt-btn, .ehx-sp-btn, .ehx-sp-seg-btn, .ehx-sp-more-btn, .ehx-seg-btn, .ehx-tt-btn, .ehx-tt-toggle, .ehx-tag-copy-btn, .ehx-tag-bookmark-btn, .ehx-tag-pop-btn, .ehx-hero-btn, .ehx-gtb-page, .ehx-arch-btn, .ehx-select-trigger, .ehx-select-option))`;

export const BASE_CSS = `
/* ==========================================================================
   Base & Typography
   ========================================================================== */

:root {
  --ehx-control-border: color-mix(in srgb, var(--ehx-foreground) 25%, var(--ehx-border));
  --ehx-status-good: #4ade80;
  --ehx-status-bad: #f87171;
  --ehx-status-info: #60a5fa;
  --ehx-status-warn: #fbbf24;
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  scrollbar-color: var(--ehx-border) var(--ehx-background);
  scrollbar-width: thin;
}

@supports (color: light-dark(black, white)) {
  :root {
    --ehx-status-good: light-dark(#166534, #4ade80);
    --ehx-status-bad: light-dark(#991b1b, #f87171);
    --ehx-status-info: light-dark(#1e40af, #60a5fa);
    --ehx-status-warn: light-dark(#92400e, #fbbf24);
  }
}

[data-ehx-replaced="1"] {
  display: none !important;
}

body {
  min-width: 0;
  background-image: none;
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  padding: 0 0 32px;
  text-align: left;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a${NOT_KIT} {
  color: var(--ehx-link);
  text-decoration: none;
  transition: color 150ms ease, opacity 150ms ease;
}

a${NOT_KIT}:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

hr${NOT_KIT} {
  border: none;
  border-top: 1px solid var(--ehx-border);
  margin: 14px 0;
}

/* The native PM bitmap embeds the light site's ink color. Keep the link and tooltip. */
body img:is(.ygm,[src$="/ygm.png"]) {
  content:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18'/%3E");
  width:18px; height:18px; padding:0; vertical-align:middle;
  background-color:var(--ehx-link);
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' stroke='black' fill='none' stroke-width='2' stroke-linejoin='round'%3E%3Crect x='2' y='5' width='20' height='14' rx='3'/%3E%3Cpath d='m3 7 9 6 9-6'/%3E%3C/svg%3E") center/contain no-repeat;
}
body a:is(:hover,:focus-visible) img.ygm { background-color:var(--ehx-foreground); }
body :is(.tha,#tagpopup h2):hover { color:var(--ehx-link); }
body :is(.ths,.tha:hover) { background-color:var(--ehx-accent); }
/* Outrank the site's bare form selectors even when its stylesheet loads late.
   Specific control styles below still own their active colors. */
body :is(input,select,option,optgroup,textarea)${NOT_KIT} {
  color: var(--ehx-foreground);
  background-color: var(--ehx-background);
}
body input[type="image"]${NOT_KIT} { background-color: transparent; }
body :is(input,select,textarea,button)${NOT_KIT}:focus-visible {
  outline: 2px solid var(--ehx-ring);
  outline-offset: 2px;
}

input${NOT_KIT}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]),
select${NOT_KIT},
textarea${NOT_KIT} {
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  margin: 0;
  top: 0;
  padding: 6px 10px;
  box-sizing: border-box;
  transition: border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease;
}

input[type="file"]${NOT_KIT} {
  color: var(--ehx-foreground);
  background-color: transparent;
  font-family: var(--ehx-font);
  font-size: 12px;
}

input[type="file"]${NOT_KIT}::file-selector-button {
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  padding: 5px 12px;
  margin-right: 10px;
  cursor: pointer;
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  transition: background-color 150ms ease, border-color 150ms ease;
}

input[type="file"]${NOT_KIT}:enabled::file-selector-button:hover {
  background-color: var(--ehx-accent);
  color: var(--ehx-accent-foreground);
  border-color: var(--ehx-ring);
}
input[type="file"]${NOT_KIT}:disabled::file-selector-button {
  color: var(--ehx-muted-foreground);
  cursor: not-allowed;
}

select${NOT_KIT} {
  appearance: none;
  -webkit-appearance: none;
  padding: 6px 28px 6px 10px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
  cursor: pointer;
}

body :is(option,optgroup)${NOT_KIT} {
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
}
body :is(option,optgroup)${NOT_KIT}:disabled {
  color: var(--ehx-muted-foreground);
}

input${NOT_KIT}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):hover,
select${NOT_KIT}:hover,
textarea${NOT_KIT}:hover {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
}

input${NOT_KIT}:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="image"]):not([type="file"]):focus,
select${NOT_KIT}:focus,
textarea${NOT_KIT}:focus {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-background) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

input${NOT_KIT}:disabled,
select${NOT_KIT}:disabled,
textarea${NOT_KIT}:disabled {
  -webkit-text-fill-color: currentColor !important;
  opacity: 0.8;
  cursor: not-allowed;
}

body input${NOT_KIT}::placeholder,
body textarea${NOT_KIT}::placeholder,
body .ehx-scope :is(input,textarea)::placeholder {
  color: var(--ehx-muted-foreground) !important;
  -webkit-text-fill-color: var(--ehx-muted-foreground) !important;
  opacity: 1;
}
body :is(#searchbox,.searchnav,.ehx-ts-box) input::selection {
  background-color:var(--ehx-primary);
  color:var(--ehx-primary-foreground);
  -webkit-text-fill-color:var(--ehx-primary-foreground);
}

input[type="checkbox"]${NOT_KIT},
input[type="radio"]${NOT_KIT} {
  appearance: none;
  -webkit-appearance: none;
  display: inline-grid;
  place-content: center;
  width: 16px;
  height: 16px;
  min-width: 16px;
  min-height: 16px;
  margin: 0;
  top: 0;
  padding: 0;
  vertical-align: middle;
  background-color: var(--ehx-background);
  border: 1px solid color-mix(in srgb, var(--ehx-primary) 55%, var(--ehx-input));
  cursor: pointer;
  box-sizing: border-box;
  transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease;
}

input[type="checkbox"]${NOT_KIT} {
  border-radius: 4px;
}

input[type="radio"]${NOT_KIT} {
  border-radius: 9999px;
}

input[type="checkbox"]${NOT_KIT}:checked {
  background-color: var(--ehx-primary);
  border-color: var(--ehx-primary);
  background-image: var(--ehx-check);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 12px 12px;
}

input[type="radio"]${NOT_KIT}:checked {
  border-color: var(--ehx-primary);
  background-image: radial-gradient(circle, var(--ehx-primary) 0 4px, transparent 4.5px);
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]${NOT_KIT}:focus-visible,
input[type="radio"]${NOT_KIT}:focus-visible {
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

input[type="checkbox"]${NOT_KIT}:disabled,
input[type="radio"]${NOT_KIT}:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

body label.lc,
body label.lr {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  vertical-align: middle;
  position: relative;
  width: auto;
  height: auto;
  margin: 2px 10px 2px 0;
  padding-left: 0;
  text-indent: 0;
}

body label.lc > span,
body label.lr > span {
  display: none;
}

body label.lc > input[type="checkbox"],
body label.lc > input[type="radio"],
body label.lr > input[type="checkbox"],
body label.lr > input[type="radio"] {
  display: inline-grid;
  flex-shrink: 0;
  opacity: 1;
  position: static !important;
  width: 16px;
  height: 16px;
  margin: 0;
}

body label.lc > input[type="checkbox"]:disabled,
body label.lc > input[type="radio"]:disabled,
body label.lr > input[type="checkbox"]:disabled,
body label.lr > input[type="radio"]:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

${NATIVE_BUTTON},
input[type="submit"]${NOT_KIT},
input[type="button"]${NOT_KIT},
input[type="reset"]${NOT_KIT} {
  background-color: var(--ehx-secondary);
  color: var(--ehx-secondary-foreground);
  border: 1px solid var(--ehx-control-border);
  border-radius: var(--ehx-radius);
  font-family: var(--ehx-font);
  font-size: 13px;
  font-weight: 500;
  margin: 0;
  padding: 6px 12px;
  cursor: pointer;
  line-height: 1.3;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
}

${NATIVE_BUTTON}:enabled:hover,
input[type="submit"]${NOT_KIT}:enabled:hover,
input[type="button"]${NOT_KIT}:enabled:hover,
input[type="reset"]${NOT_KIT}:enabled:hover {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
}

${NATIVE_BUTTON}:enabled:active,
input[type="submit"]${NOT_KIT}:enabled:active,
input[type="button"]${NOT_KIT}:enabled:active,
input[type="reset"]${NOT_KIT}:enabled:active {
  background: var(--ehx-accent) !important;
  border-color: var(--ehx-ring) !important;
}

/* Mouse focus also matches the site's !important cream focus background. */
body input:is([type="submit"],[type="button"])${NOT_KIT}:enabled:focus:not(:active) {
  background-color:var(--ehx-accent) !important;
  color:var(--ehx-accent-foreground) !important;
  border-color:var(--ehx-ring) !important;
}
${NATIVE_BUTTON}:focus-visible,
input[type="submit"]${NOT_KIT}:focus-visible,
input[type="reset"]${NOT_KIT}:focus-visible,
input[type="button"]${NOT_KIT}:focus-visible {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 35%, transparent);
}

${NATIVE_BUTTON}:disabled,
input[type="submit"]${NOT_KIT}:disabled,
input[type="button"]${NOT_KIT}:disabled,
input[type="reset"]${NOT_KIT}:disabled {
  opacity: 1 !important;
  cursor: not-allowed !important;
  background-color: var(--ehx-secondary) !important;
  color: var(--ehx-muted-foreground) !important;
  border-color: var(--ehx-border) !important;
}

:root::-webkit-scrollbar,
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

:root::-webkit-scrollbar-track,
::-webkit-scrollbar-track {
  background: var(--ehx-background);
}

:root::-webkit-scrollbar-thumb,
::-webkit-scrollbar-thumb {
  background: var(--ehx-border);
  border-radius: 9999px;
  border: 2px solid var(--ehx-background);
}

:root::-webkit-scrollbar-thumb:hover,
::-webkit-scrollbar-thumb:hover {
  background: var(--ehx-muted-foreground);
}

@media (max-width: 1050px) {
  body > div.ido, body > .outer, body > .s, body > div:has(+ .logbox) {
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  div.ido > div:not([id]):has(> table.itg) {
    max-width: 100%;
    overflow-x: auto;
  }
}
div.dp {
  min-width: 0 !important;
  max-width: 100%;
  box-sizing: border-box;
  white-space: normal;
  overflow-wrap: anywhere;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  margin: 16px auto 8px;
  text-align: center;
}

div.dp a {
  color: var(--ehx-muted-foreground);
}

div.dp a:hover {
  color: var(--ehx-link);
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido,
:root[data-ehx-fw="1"] #outer,
:root[data-ehx-fw="1"] #searchbox,
:root[data-ehx-fw="1"] #fsdiv,
:root[data-ehx-fw="1"] .ido > .nosel,
:root[data-ehx-fw="1"] .searchnav,
:root[data-ehx-fw="1"] #rangebar,
:root[data-ehx-fw="1"] table.itg,
:root[data-ehx-fw="1"] .itg.gld,
:root[data-ehx-fw="1"] .ehx-hero,
:root[data-ehx-fw="1"] .ehx-gtoolbar,
:root[data-ehx-fw="1"] div.gtb,
:root[data-ehx-fw="1"] #gdo,
:root[data-ehx-fw="1"] #cdiv,
:root[data-ehx-fw="1"] #lb,
:root[data-ehx-fw="1"] #m,
:root[data-ehx-fw="1"] div.ido > form[action*="favorites.php"],
:root[data-ehx-fw="1"] #torrentform,
:root[data-ehx-fw="1"] #outer > div > form:has(h2),
:root[data-ehx-fw="1"] .stuffbox,
:root[data-ehx-fw="1"] .logbox,
:root[data-ehx-fw="1"] #newsouter,
:root[data-ehx-fw="1"] div#s.stuffbox {
  max-width: none !important;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido {
  margin-left: 16px;
  margin-right: 16px;
}

/* ==========================================================================
   Custom Shadcn-style Select Dropdown
   ========================================================================== */

button.ehx-select-trigger {
  max-width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 112px;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-control-border);
  background-color: var(--ehx-background);
  color: var(--ehx-foreground);
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}

button.ehx-select-trigger:hover:enabled {
  border-color: var(--ehx-ring) !important;
  background-color: var(--ehx-secondary) !important;
}

button.ehx-select-trigger:focus-visible,
button.ehx-select-trigger[aria-expanded="true"] {
  border-color: var(--ehx-ring) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring) 25%, transparent);
}

button.ehx-select-trigger:disabled {
  color: var(--ehx-muted-foreground);
  border-color: var(--ehx-border);
  cursor: not-allowed;
}

.ehx-select-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

.ehx-select-chevron {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  color:inherit;
}

.ehx-select-menu {
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  position: fixed;
  z-index: 2147483000;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-popover);
  color: var(--ehx-popover-foreground);
  box-shadow: var(--ehx-shadow);
  font-family: var(--ehx-font);
  font-size: 12px;
  box-sizing: border-box;
}

.ehx-select-menu > [hidden] { display:none !important; }
.ehx-select-menu > input.ehx-select-search {
  position:sticky; top:0; z-index:1; width:100%; min-width:0; box-sizing:border-box;
  margin:0 0 4px; background:var(--ehx-background); font:inherit;
}
.ehx-select-menu:has(.ehx-select-search) { scroll-padding-top:42px; }
.ehx-select-empty { padding:10px; color:var(--ehx-muted-foreground); }
.ehx-select-group {
  padding: 5px 8px 3px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ehx-muted-foreground);
}

button.ehx-select-option {
  white-space: normal;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border: none !important;
  border-radius: calc(var(--ehx-radius) - 2px);
  background: transparent !important;
  color: var(--ehx-popover-foreground) !important;
  font-family: var(--ehx-font);
  font-size: 12px;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}

button.ehx-select-option:hover:enabled,
button.ehx-select-option[data-active="1"]:enabled {
  background-color: var(--ehx-accent) !important;
  color: var(--ehx-accent-foreground) !important;
}

button.ehx-select-option[data-selected="1"] {
  font-weight: 600;
}

button.ehx-select-option:disabled {
  color: var(--ehx-muted-foreground) !important;
  cursor: not-allowed;
}

.ehx-select-check {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  color: var(--ehx-primary);
}

.ehx-select-preview {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 22px;
  flex-shrink: 0;
  border-radius: 4px;
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-background);
  color: var(--ehx-muted-foreground);
  overflow: hidden;
  transition: border-color 140ms ease, color 140ms ease;
}

.ehx-select-preview--sm {
  width: 22px;
  height: 16px;
}

.ehx-select-preview--sm svg {
  width: 20px;
  height: 14px;
}

button.ehx-select-option:hover:enabled .ehx-select-preview,
button.ehx-select-option[data-selected="1"] .ehx-select-preview {
  border-color: var(--ehx-primary);
  color: var(--ehx-primary);
}

.ehx-select-opt-main {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-width: 0;
  gap: 1px;
  line-height: 1.2;
}

.ehx-select-opt-hint {
  font-size: 10px;
  font-weight: 400;
  color: var(--ehx-muted-foreground);
}
`;

import { onStoredChange } from '@/core/storage';
import type { EhxModule, ModuleContext } from '@/core/types';
import { mountLocalTags } from './tagOverlay';
import { activeRules, findTranslations, translation } from './localTags';
import { onLanguageChange, t } from '@/i18n';
import {
  addKitStyles,
  el,
  ensureKit,
  getKitRoot,
  kitScope,
  svgEl,
  toast,
} from '@/ui/kit';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import {
  fetchTagSuggestions,
  hasCachedTagSuggestions,
  loadTagSuggestSettings,
  TAG_COLORS_CHANGED,
  TAG_SUGGEST_MODULE_ID,
  type TagSuggestion,
} from './api';
import { DEFAULT_NS_COLORS, normalizeColorNamespace } from './namespaceColors';
import { bookmarkPrefix, isBookmarked, listBookmarks, TAG_BOOKMARKS_CHANGED, toggleBookmark } from './bookmarks';
import {
  cycleTagOperator,
  extractActiveToken,
  formatTagForSearch,
  parseSearchTokens,
  serializeSearchChip,
  serializeSearchTokens,
  type ActiveTagToken,
  type ParsedSearchChip,
} from './parser';

const DEBOUNCE_MS = 300;
const LOADING_DELAY_MS = 150;
const MAX_MENU_HEIGHT = 320;
const MIN_FLIP_SPACE = 180;
const MENU_GAP = 4;
const VIEWPORT_PAD = 8;
const STYLE_ID = 'ehx-tagsuggest';

const TAG_SUGGEST_CSS = `
.__P__-ts-menu {
  position: fixed;
  z-index: 90;
  min-width: 280px;
  max-width: 520px;
  max-height: 320px;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-popover);
  color: var(--__P__-popover-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  padding: 4px;
  box-sizing: border-box;
}

.__P__-ts-menu[hidden] {
  display: none;
}

.__P__-ts-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px 6px 8px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--__P__-muted-foreground);
  border-bottom: 1px solid var(--__P__-border);
  margin-bottom: 4px;
}

.__P__-ts-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.__P__-ts-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--__P__-popover-foreground);
  background: transparent;
  box-sizing: border-box;
  user-select: none;
  transition: background-color 100ms ease, box-shadow 100ms ease;
}

.__P__-ts-row:hover {
  background: var(--__P__-accent);
  color: var(--__P__-accent-foreground);
}

.__P__-ts-row--active {
  background: var(--__P__-accent);
  background: color-mix(in srgb, var(--__P__-primary) 14%, var(--__P__-accent));
  color: var(--__P__-accent-foreground);
  box-shadow: inset 2px 0 0 var(--__P__-primary);
}

.__P__-ts-badge {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-muted-foreground);
}

.__P__-ts-badge--female {
  border-color: rgba(244, 114, 182, 0.35);
  background: rgba(244, 114, 182, 0.14);
  color: #f9a8d4;
}

.__P__-ts-badge--male {
  border-color: rgba(96, 165, 250, 0.35);
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
}

.__P__-ts-badge--artist,
.__P__-ts-badge--group {
  border-color: rgba(251, 191, 36, 0.35);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}

.__P__-ts-badge--parody,
.__P__-ts-badge--character {
  border-color: rgba(167, 139, 250, 0.35);
  background: rgba(167, 139, 250, 0.14);
  color: #c4b5fd;
}

.__P__-ts-badge--language {
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.__P__-ts-badge--mixed {
  border-color: rgba(251, 146, 60, 0.35);
  background: rgba(251, 146, 60, 0.14);
  color: #fdba74;
}

.__P__-ts-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
}

.__P__-ts-name {
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-ts-match {
  background: color-mix(in srgb, var(--__P__-primary) 24%, transparent);
  color: inherit;
  border-radius: 2px;
  padding: 0 1px;
  font-weight: 600;
}

.__P__-ts-alias {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-ts-star {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--__P__-muted-foreground);
  line-height: 1;
  cursor: pointer;
  transition: color 120ms ease, background-color 120ms ease;
}

.__P__-ts-star:hover {
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
}

.__P__-ts-star--saved {
  color: #facc15;
}

.__P__-ts-star--saved:hover {
  color: #fde047;
}

.__P__-ts-empty {
  padding: 10px 8px;
  text-align: center;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-ts-error {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 8px;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-ts-retry {
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease;
}

.__P__-ts-retry:hover {
  background: var(--__P__-accent);
}

.__P__-ts-box {
  flex: 1 1 auto;
  min-width: 200px;
  min-height: 34px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: var(--ehx-radius, 6px);
  border: 1px solid var(--ehx-input, #27272a);
  background: var(--ehx-background, #09090b);
  color: var(--ehx-foreground, #fafafa);
  font-family: var(--__P__-font);
  box-sizing: border-box;
  cursor: text;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}

.__P__-ts-box[hidden] {
  display: none !important;
}

.__P__-ts-box:focus-within {
  border-color: var(--ehx-ring, #a1a1aa);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ehx-ring, #a1a1aa) 25%, transparent);
}

.__P__-ts-inline-input {
  flex: 1 1 120px;
  min-width: 80px;
  height: 24px !important;
  padding: 0 2px !important;
  margin: 0 !important;
  border: none !important;
  outline: none !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--ehx-foreground, #fafafa) !important;
  font-family: inherit;
  font-size: 13px !important;
  line-height: 24px !important;
}

.__P__-ts-inline-input::placeholder {
  color: var(--ehx-muted-foreground, #71717a);
  -webkit-text-fill-color: var(--ehx-muted-foreground, #71717a) !important;
  opacity:1;
}

.__P__-ts-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 5px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-secondary-foreground);
  cursor: pointer;
  max-width: 100%;
  box-sizing: border-box;
  user-select: none;
  transition: filter 120ms ease, border-color 120ms ease;
}

.__P__-ts-chip:hover {
  filter: brightness(1.1);
}

.__P__-ts-chip--op-exclude {
  border-color: rgba(239, 68, 68, 0.45) !important;
  background: rgba(239, 68, 68, 0.16) !important;
  color: #fca5a5 !important;
}

.__P__-ts-chip--op-or {
  border-color: rgba(245, 158, 11, 0.45) !important;
  background: rgba(245, 158, 11, 0.16) !important;
  color: #fcd34d !important;
}

.__P__-ts-chip-op {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  padding: 0;
  border: none;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
}

.__P__-ts-chip-op:is(:hover,:focus-visible) {
  background: rgba(255, 255, 255, 0.18);
}

.__P__-ts-chip-ns {
  font-size: 11px;
  opacity: 0.78;
}

.__P__-ts-chip-term {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 240px;
}

.__P__-ts-chip-rm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  padding: 0;
  border: none;
  border-radius: 3px;
  background: transparent;
  color: inherit;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
}

.__P__-ts-chip-rm:is(:hover,:focus-visible) {
  background: rgba(239, 68, 68, 0.25);
  color: #fca5a5;
}

.__P__-ts-chip-editor {
  height: 24px !important;
  min-width: 120px;
  max-width: 300px;
  padding: 0 6px !important;
  margin: 0 !important;
  border-radius: 5px !important;
  border: 1px solid var(--ehx-primary, #3b82f6) !important;
  background: var(--ehx-background, #09090b) !important;
  color: var(--ehx-foreground, #fafafa) !important;
  font-family: inherit;
  font-size: 12px !important;
  outline: none !important;
  box-shadow: none !important;
  box-sizing: border-box;
}

.__P__-ts-chip--female {
  border-color: rgba(244, 114, 182, 0.4);
  background: rgba(244, 114, 182, 0.14);
  color: #f9a8d4;
}

.__P__-ts-chip--male {
  border-color: rgba(96, 165, 250, 0.4);
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
}

.__P__-ts-chip--artist,
.__P__-ts-chip--group {
  border-color: rgba(251, 191, 36, 0.4);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}

.__P__-ts-chip--parody,
.__P__-ts-chip--character {
  border-color: rgba(167, 139, 250, 0.4);
  background: rgba(167, 139, 250, 0.14);
  color: #c4b5fd;
}

.__P__-ts-chip--language {
  border-color: rgba(52, 211, 153, 0.4);
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.__P__-ts-chip--mixed {
  border-color: rgba(251, 146, 60, 0.4);
  background: rgba(251, 146, 60, 0.14);
  color: #fdba74;
}
`;

interface DisplayItem {
  readonly ns: string;
  readonly tn: string;
  readonly mns?: string;
  readonly mtn?: string;
  readonly operator?: '' | '-' | '~';
  readonly qualifier?: string;
}

const CUSTOM_COLORS_STYLE_ID = 'ehx-tagsuggest-colors';

function applyCustomTagColors(): void {
  const { cosplayer, reclass, temp, other } = DEFAULT_NS_COLORS;
  const colors = { cosplayer, reclass, temp, other, ...loadTagSuggestSettings().colors };
  const rules: string[] = [];
  for (const [ns, hex] of Object.entries(colors)) {
    if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) continue;
    rules.push(
      `.ehx-ts-badge--${ns}, .ehx-ts-chip--${ns} {
        border-color: color-mix(in srgb, ${hex} 45%, transparent) !important;
        background: color-mix(in srgb, ${hex} 16%, transparent) !important;
        color: color-mix(in srgb, ${hex} 70%, var(--ehx-foreground)) !important;
      }`,
    );
  }
  addKitStyles(CUSTOM_COLORS_STYLE_ID, rules.join('\n'));
}

type MenuMode = 'bookmarks' | 'suggestions' | 'loading' | 'empty' | 'error';

function createStarIcon(filled: boolean): SVGSVGElement {
  return svgEl(
    'svg',
    {
      width: 14,
      height: 14,
      viewBox: '0 0 24 24',
      fill: filled ? 'currentColor' : 'none',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
    },
    [
      svgEl('polygon', {
        points:
          '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2',
      }),
    ],
  );
}

function updateStarButton(btn: HTMLButtonElement, saved: boolean): void {
  btn.classList.toggle('ehx-ts-star--saved', saved);
  const labelText = saved ? t('ts.unpin') : t('ts.pin');
  btn.title = labelText;
  btn.setAttribute('aria-label', labelText);
  btn.setAttribute('aria-pressed', String(saved));
  btn.textContent = '';
  btn.appendChild(createStarIcon(saved));
}

function buildHighlightedName(tn: string, queryTerm: string): Node[] {
  const needle = queryTerm.trim().toLowerCase();
  if (!needle) {
    return [document.createTextNode(tn)];
  }
  const idx = tn.toLowerCase().indexOf(needle);
  if (idx === -1) {
    return [document.createTextNode(tn)];
  }

  const nodes: Node[] = [];
  if (idx > 0) {
    nodes.push(document.createTextNode(tn.slice(0, idx)));
  }
  nodes.push(
    el('mark', { className: 'ehx-ts-match' }, [tn.slice(idx, idx + needle.length)]),
  );
  if (idx + needle.length < tn.length) {
    nodes.push(document.createTextNode(tn.slice(idx + needle.length)));
  }
  return nodes;
}

function restoreAttr(elNode: Element, name: string, prev: string | null): void {
  if (prev === null) {
    elNode.removeAttribute(name);
  } else {
    elNode.setAttribute(name, prev);
  }
}

let activeCleanup: (() => void) | null = null;
let activeClose: (() => void) | null = null;
let activeRefresh: (() => void) | null = null;

export function closeTagSuggest(): void {
  activeClose?.();
}

export function refreshTagSuggestUI(): void {
  activeRefresh?.();
}

function attachTagSuggest(nativeInput: HTMLInputElement, ctx: ModuleContext): () => void {
  ensureKit({ mode: 'adopted' });
  addKitStyles(STYLE_ID, TAG_SUGGEST_CSS);

  const root = getKitRoot();
  const menu = el('div', {
    className: 'ehx-ts-menu',
    hidden: true,
  });
  menu.setAttribute('role', 'listbox');
  root.appendChild(menu);

  const inlineBox = kitScope([], {
    theme: 'dark',
    className: 'ehx-ts-box',
  });
  const inlineInput = document.createElement('input');
  inlineInput.type = 'text';
  inlineInput.className = 'ehx-ts-inline-input';
  inlineInput.autocomplete = 'off';
  inlineInput.spellcheck = false;
  inlineInput.setAttribute('role', 'combobox');
  inlineInput.setAttribute('aria-autocomplete', 'list');
  inlineInput.setAttribute('aria-expanded', 'false');
  inlineBox.appendChild(inlineInput);

  const prevDisplay = nativeInput.style.display;
  const prevAutocomplete = nativeInput.getAttribute('autocomplete');
  const prevRole = nativeInput.getAttribute('role');
  const prevAriaAutocomplete = nativeInput.getAttribute('aria-autocomplete');
  const prevAriaExpanded = nativeInput.getAttribute('aria-expanded');
  const basePlaceholder = nativeInput.getAttribute('placeholder') || 'Search Keywords';

  nativeInput.insertAdjacentElement('afterend', inlineBox);

  let chips: ParsedSearchChip[] = parseSearchTokens(nativeInput.value);
  let editingIdx: number | null = null;
  let inlineMode = loadTagSuggestSettings().showChips;
  let inputEl: HTMLInputElement = inlineMode ? inlineInput : nativeInput;

  const syncMode = () => {
    const wantInline = loadTagSuggestSettings().showChips;
    inlineMode = wantInline;
    if (wantInline) {
      nativeInput.style.display = 'none';
      inlineBox.hidden = false;
      inputEl = inlineInput;
    } else {
      nativeInput.style.display = prevDisplay;
      inlineBox.hidden = true;
      inputEl = nativeInput;
      syncNativeValue();
    }
  };

  function syncNativeValue(): void {
    const parts = [...chips.map(serializeSearchChip)];
    const pending = inlineInput.value.trim();
    if (pending) parts.push(pending);
    nativeInput.value = parts.filter(Boolean).join(' ');
  }

  function updatePlaceholder(): void {
    inlineInput.placeholder = chips.length === 0 ? basePlaceholder : '';
  }

  let isOpen = false;
  let isApplyingSelection = false;
  let mode: MenuMode = 'bookmarks';
  let items: DisplayItem[] = [];
  let activeIndex = -1;
  let activeToken: ActiveTagToken | null = null;
  let lastQuery = '';
  let debounceTimer: number | null = null;
  let loadingTimer: number | null = null;
  let pasteTimer: number | null = null;
  let requestSeq = 0;

  function clearDebounce(): void {
    if (debounceTimer !== null) {
      window.clearTimeout(debounceTimer);
      debounceTimer = null;
    }
  }

  function clearLoadingTimer(): void {
    if (loadingTimer !== null) {
      window.clearTimeout(loadingTimer);
      loadingTimer = null;
    }
  }

  function clearPasteTimer(): void {
    if (pasteTimer !== null) {
      window.clearTimeout(pasteTimer);
      pasteTimer = null;
    }
  }

  function updateSearchFromChips(nextTokens: readonly ParsedSearchChip[]): void {
    chips = [...nextTokens];
    if (!inlineMode) {
      nativeInput.value = serializeSearchTokens(chips);
    } else {
      syncNativeValue();
    }
    renderChips();
  }

  function commitInlinePending(text = inlineInput.value): boolean {
    const parsed = parseSearchTokens(text);
    if (parsed.length === 0) return false;
    let added = false;
    for (const tok of parsed) {
      const dup = chips.some(
        (c) =>
          c.namespace.toLowerCase() === tok.namespace.toLowerCase() &&
          c.term.toLowerCase() === tok.term.toLowerCase(),
      );
      if (!dup) {
        chips.push(tok);
        added = true;
      }
    }
    inlineInput.value = '';
    syncNativeValue();
    renderChips();
    return added;
  }

  function buildChipNode(token: ParsedSearchChip, idx: number): HTMLElement {
    if (editingIdx === idx) {
      const editor = document.createElement('input');
      editor.type = 'text';
      editor.className = 'ehx-ts-chip-editor';
      editor.value = serializeSearchChip(token);
      let finished = false;
      const finish = (save: boolean) => {
        if (finished) return;
        finished = true;
        editingIdx = null;
        if (save) {
          const edited = parseSearchTokens(editor.value);
          const next = [...chips.slice(0, idx), ...edited, ...chips.slice(idx + 1)];
          updateSearchFromChips(next);
        } else {
          renderChips();
        }
        inlineInput.focus();
      };
      editor.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          finish(true);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          finish(false);
        }
      });
      editor.addEventListener('blur', () => finish(true));
      requestAnimationFrame(() => {
        editor.focus();
        editor.select();
      });
      return editor;
    }

    const classes = ['ehx-ts-chip'];
    if (token.operator === '-') {
      classes.push('ehx-ts-chip--op-exclude');
    } else if (token.operator === '~') {
      classes.push('ehx-ts-chip--op-or');
    } else {
      // Future namespaces can receive a tint without changing how queries are serialized.
      const prefix = token.term.match(/^([^:]+):/)?.[1];
      const ns = token.namespace || (!token.qualifier && prefix && normalizeColorNamespace(prefix));
      if (ns) classes.push(`ehx-ts-chip--${ns}`);
    }

    const chipEl = el('span', {
      className: classes.join(' '),
      title: t('ts.chipHint'),
    });

    const opBtn = document.createElement('button');
    opBtn.type = 'button';
    opBtn.className = 'ehx-ts-chip-op';
    opBtn.textContent = token.operator === '-' ? '−' : token.operator === '~' ? '~' : '+';
    opBtn.title = t('ts.toggleOperator');
    opBtn.setAttribute('aria-label', opBtn.title);
    opBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const next = chips.map((c, i) =>
        i === idx ? { ...c, operator: cycleTagOperator(c.operator) } : c,
      );
      updateSearchFromChips(next);
    });
    chipEl.appendChild(opBtn);

    const prefixParts: string[] = [];
    if (token.qualifier) prefixParts.push(token.qualifier);
    if (token.namespace) prefixParts.push(token.namespace);
    if (prefixParts.length > 0 && token.term) {
      chipEl.appendChild(
        el('span', { className: 'ehx-ts-chip-ns', textContent: `${prefixParts.join(':')}:` }),
      );
    }

    chipEl.appendChild(
      el('span', {
        className: 'ehx-ts-chip-term',
        textContent: token.term ? `${token.term}${token.exact ? '$' : ''}` : token.raw,
      }),
    );

    const rmBtn = document.createElement('button');
    rmBtn.type = 'button';
    rmBtn.className = 'ehx-ts-chip-rm';
    rmBtn.textContent = '×';
    rmBtn.title = t('ts.removeToken');
    rmBtn.setAttribute('aria-label', rmBtn.title);
    const removeChip = () => {
      const next = chips.filter((_, i) => i !== idx);
      updateSearchFromChips(next);
      inlineInput.focus();
    };
    rmBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      removeChip();
    });
    chipEl.appendChild(rmBtn);

    chipEl.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
      editingIdx = idx;
      renderChips();
    });
    chipEl.addEventListener('auxclick', (e: MouseEvent) => {
      if (e.button === 1) {
        e.preventDefault();
        removeChip();
      }
    });
    chipEl.addEventListener('mousedown', (e: MouseEvent) => {
      if (e.button === 1) e.preventDefault();
    });

    return chipEl;
  }

  function renderChips(): void {
    if (!inlineMode) {
      syncMode();
      return;
    }
    // Remove old chips/editors, keep inlineInput mounted at end
    for (const child of Array.from(inlineBox.children)) {
      if (child !== inlineInput) child.remove();
    }
    chips.forEach((token, idx) => {
      inlineBox.insertBefore(buildChipNode(token, idx), inlineInput);
    });
    updatePlaceholder();
  }

  syncMode();

  const onRefresh = () => {
    applyCustomTagColors();
    const wasInline = inlineMode;
    syncMode();
    if (!wasInline && inlineMode) {
      chips = parseSearchTokens(nativeInput.value);
      inlineInput.value = '';
    }
    renderChips();
  };
  activeRefresh = onRefresh;
  applyCustomTagColors();
  window.addEventListener(TAG_COLORS_CHANGED, applyCustomTagColors);

  function positionMenu(): void {
    const anchor = inlineMode ? inlineBox : nativeInput;
    const rect = anchor.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(
      Math.max(rect.width, 280),
      Math.min(520, vw - VIEWPORT_PAD * 2),
    );
    const left = Math.max(
      VIEWPORT_PAD,
      Math.min(rect.left, vw - width - VIEWPORT_PAD),
    );

    const spaceBelow = Math.max(0, vh - rect.bottom - MENU_GAP - VIEWPORT_PAD);
    const spaceAbove = Math.max(0, rect.top - MENU_GAP - VIEWPORT_PAD);
    const flipAbove = spaceBelow < MIN_FLIP_SPACE && spaceAbove > spaceBelow;

    menu.style.left = `${Math.round(left)}px`;
    menu.style.width = `${Math.round(width)}px`;

    if (flipAbove) {
      const maxH = Math.max(80, Math.min(MAX_MENU_HEIGHT, spaceAbove));
      menu.style.maxHeight = `${Math.round(maxH)}px`;
      menu.style.top = '';
      menu.style.bottom = `${Math.round(vh - rect.top + MENU_GAP)}px`;
    } else {
      const maxH = Math.max(80, Math.min(MAX_MENU_HEIGHT, spaceBelow));
      menu.style.maxHeight = `${Math.round(maxH)}px`;
      menu.style.bottom = '';
      menu.style.top = `${Math.round(rect.bottom + MENU_GAP)}px`;
    }
  }

  function openMenu(): void {
    const wasOpen = isOpen;
    isOpen = true;
    menu.hidden = false;
    inputEl.setAttribute('aria-expanded', 'true');
    if (!wasOpen) {
      notifySurfaceOpen('tag-suggest');
    }
    positionMenu();
  }

  function closeMenu(): void {
    clearLoadingTimer();
    isOpen = false;
    activeIndex = -1;
    menu.hidden = true;
    inputEl.setAttribute('aria-expanded', 'false');
  }

  const unregisterSurface = registerSurface('tag-suggest', closeMenu);
  activeClose = closeMenu;

  function applySelection(item: DisplayItem): void {
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    const token = activeToken ?? extractActiveToken(inputEl.value, cursor);
    const targetNs = item.mtn ? (item.mns ?? item.ns) : item.ns;
    const targetTn = item.mtn ?? item.tn;
    const effectiveOp = token.operator || item.operator || '';
    const effectiveQual = token.qualifier || item.qualifier || '';
    const formatted = formatTagForSearch(
      targetNs,
      targetTn,
      effectiveOp,
      effectiveQual,
    );

    if (inlineMode) {
      const [newChip] = parseSearchTokens(formatted);
      const targetNsLow = targetNs.trim().toLowerCase();
      const targetTnLow = targetTn.trim().toLowerCase();
      const isDuplicate = chips.some(
        (c) =>
          c.namespace.toLowerCase() === targetNsLow &&
          c.term.toLowerCase() === targetTnLow,
      );
      if (!isDuplicate && newChip) {
        chips = [...chips, newChip];
      }
      isApplyingSelection = true;
      try {
        inlineInput.value = '';
        syncNativeValue();
      } finally {
        isApplyingSelection = false;
      }
      renderChips();
      closeMenu();
      inlineInput.focus();
      return;
    }

    const existingTokens = parseSearchTokens(nativeInput.value);
    const targetNsLow = targetNs.trim().toLowerCase();
    const targetTnLow = targetTn.trim().toLowerCase();
    const activeRaw = token.raw.trim().toLowerCase();
    const isDuplicate = existingTokens.some((tok) => {
      if (activeRaw && tok.raw.trim().toLowerCase() === activeRaw) return false;
      return (
        tok.namespace.toLowerCase() === targetNsLow &&
        tok.term.toLowerCase() === targetTnLow
      );
    });

    isApplyingSelection = true;
    try {
      if (isDuplicate) {
        nativeInput.value = (
          nativeInput.value.slice(0, token.start) +
          nativeInput.value.slice(token.end)
        )
          .replace(/\s{2,}/g, ' ')
          .trimStart();
      } else {
        const before = nativeInput.value.slice(0, token.start);
        const after = nativeInput.value.slice(token.end);
        const prefix = before.length > 0 && !/\s$/.test(before) ? `${before} ` : before;
        const suffix = after.length > 0 && /^\s/.test(after) ? after : ` ${after}`;
        nativeInput.value = `${prefix}${formatted}${suffix}`;
        const nextCursor = Math.min(prefix.length + formatted.length + 1, nativeInput.value.length);
        nativeInput.setSelectionRange(nextCursor, nextCursor);
      }
      nativeInput.focus();
      nativeInput.dispatchEvent(new Event('input', { bubbles: true }));
    } finally {
      isApplyingSelection = false;
    }
    closeMenu();
  }

  function executeLookup(query: string, bypassCache = false): void {
    clearLoadingTimer();
    const seq = ++requestSeq;
    lastQuery = query;

    const weights = activeRules();
    if (/\p{Script=Cyrillic}/u.test(query)) {
      if (document.activeElement !== inputEl) return;
      items = loadTagSuggestSettings().localTagsEnabled ? findTranslations(activeToken?.term ?? query,activeToken?.namespace ?? '',weights) : [];
      mode = items.length ? 'suggestions' : 'empty';
      activeIndex = items.length ? 0 : -1;
      render();
      return;
    }

    const cached = !bypassCache && hasCachedTagSuggestions(query);
    if (!cached) {
      loadingTimer = window.setTimeout(() => {
        loadingTimer = null;
        if (seq !== requestSeq) return;
        if (document.activeElement !== inputEl) return;
        mode = 'loading';
        items = [];
        activeIndex = -1;
        render();
      }, LOADING_DELAY_MS);
    }

    void fetchTagSuggestions(query, { site: ctx.site, bypassCache })
      .then((suggestions: TagSuggestion[]) => {
        clearLoadingTimer();
        if (seq !== requestSeq) return;
        if (document.activeElement !== inputEl) return;
        if (suggestions.length === 0) {
          mode = 'empty';
          items = [];
          activeIndex = -1;
        } else {
          mode = 'suggestions';
          const weight = (s: TagSuggestion) => weights.get((s.ns+':'+s.tn).toLowerCase())?.weight ?? 0;
          items = [...suggestions].sort((a,b)=>weight(b)-weight(a)).map((s) => ({
            ns: s.ns,
            tn: s.tn,
            mns: s.mns,
            mtn: s.mtn,
          }));
          activeIndex = 0;
        }
        render();
      })
      .catch(() => {
        clearLoadingTimer();
        if (seq !== requestSeq) return;
        if (document.activeElement !== inputEl) return;
        mode = 'error';
        items = [];
        activeIndex = -1;
        render();
      });
  }

  function render(): void {
    const prevScrollTop = menu.scrollTop;
    menu.textContent = '';

    if (mode === 'loading') {
      menu.appendChild(
        el('div', { className: 'ehx-ts-empty' }, [t('ts.loading')]),
      );
      openMenu();
      return;
    }

    if (mode === 'empty') {
      menu.appendChild(
        el('div', { className: 'ehx-ts-empty' }, [t('ts.empty')]),
      );
      openMenu();
      return;
    }

    if (mode === 'error') {
      const retryBtn = el(
        'button',
        {
          type: 'button',
          className: 'ehx-ts-retry',
          onClick: (e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            inputEl.focus();
            if (lastQuery.trim().length >= 2) {
              executeLookup(lastQuery, true);
            }
          },
        },
        [t('common.retry')],
      );
      menu.appendChild(
        el('div', { className: 'ehx-ts-error' }, [
          el('span', {}, [t('ts.error')]),
          retryBtn,
        ]),
      );
      openMenu();
      return;
    }

    if (items.length === 0) {
      closeMenu();
      return;
    }

    const headerTitle =
      mode === 'bookmarks' ? t('ts.bookmarks') : t('ts.tags');
    menu.appendChild(
      el('div', { className: 'ehx-ts-header' }, [
        el('span', {}, [headerTitle]),
        el('span', {}, [String(items.length)]),
      ]),
    );

    const list = el('div', { className: 'ehx-ts-list' });
    const highlightTerm = mode === 'suggestions' ? (activeToken?.term ?? '') : '';
    const rules = activeRules();
    const local = loadTagSuggestSettings().localTagsEnabled;

    items.forEach((item, index) => {
      const saved = isBookmarked(item.ns, item.tn);
      const nsClass = item.ns
        ? `ehx-ts-badge ehx-ts-badge--${item.ns}`
        : 'ehx-ts-badge';

      const starBtn = el('button', {
        type: 'button',
        className: 'ehx-ts-star',
        onClick: (e: MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          toggleBookmark(item.ns, item.tn, {
            operator: activeToken?.operator,
            qualifier: activeToken?.qualifier,
          });
          inputEl.focus();
        },
      });
      updateStarButton(starBtn, saved);

      const localKey = (item.ns+':'+item.tn).toLowerCase();
      const aliasText = item.mtn
        ? `→ ${item.mns ? `${item.mns}:` : ''}${item.mtn}`
        : local ? translation(localKey) : '';

      const row = el(
        'div',
        {
          className:
            index === activeIndex
              ? 'ehx-ts-row ehx-ts-row--active'
              : 'ehx-ts-row',
          onMouseenter: () => {
            if (activeIndex !== index) {
              activeIndex = index;
              updateActiveRowClasses();
            }
          },
          onClick: (e: MouseEvent) => {
            e.preventDefault();
            applySelection(item);
          },
        },
        [
          item.ns || item.operator || item.qualifier
            ? el('span', { className: nsClass }, [bookmarkPrefix(item) + item.ns]) : null,
          el('div', { className: 'ehx-ts-main' }, [
            el(
              'span',
              { className: 'ehx-ts-name' },
              buildHighlightedName(item.tn, highlightTerm),
            ),
            aliasText
              ? el('span', { className: 'ehx-ts-alias' }, [aliasText])
              : null,
          ]),
          starBtn,
        ],
      );
      row.setAttribute('role', 'option');
      const rule=rules.get(localKey);
      if (rule) {
        row.style.borderLeft='3px solid '+rule.color;
        starBtn.before(el('small',{textContent:String(rule.weight)}));
      }
      row.setAttribute('aria-selected', String(index === activeIndex));

      list.appendChild(row);
    });

    menu.appendChild(list);
    openMenu();
    menu.scrollTop = prevScrollTop;
  }

  function updateActiveRowClasses(): void {
    const rows = menu.querySelectorAll('.ehx-ts-row');
    rows.forEach((node, idx) => {
      const active = idx === activeIndex;
      node.classList.toggle('ehx-ts-row--active', active);
      node.setAttribute('aria-selected', String(active));
      if (active && node instanceof HTMLElement) {
        node.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function showBookmarks(): void {
    clearLoadingTimer();
    const bookmarks = listBookmarks();
    if (bookmarks.length === 0) {
      items = [];
      closeMenu();
      return;
    }
    mode = 'bookmarks';
    items = bookmarks;
    activeIndex = -1;
    render();
  }

  function scheduleLookup(): void {
    requestSeq += 1;
    clearDebounce();
    clearLoadingTimer();
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    const token = extractActiveToken(inputEl.value, cursor);
    activeToken = token;

    if (!token.shouldAutocomplete) {
      items = [];
      closeMenu();
      return;
    }

    if (token.query.trim().length === 0) {
      showBookmarks();
      return;
    }

    if (token.query.trim().length < 2) {
      items = [];
      closeMenu();
      return;
    }

    const query = token.query;
    debounceTimer = window.setTimeout(() => {
      debounceTimer = null;
      executeLookup(query);
    }, DEBOUNCE_MS);
  }

  function onFocus(): void {
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    activeToken = extractActiveToken(inputEl.value, cursor);
    if (!activeToken.shouldAutocomplete) {
      closeMenu();
      return;
    }
    if (activeToken.query.trim().length === 0) {
      showBookmarks();
    } else if (activeToken.query.trim().length >= 2) {
      scheduleLookup();
    }
  }

  function onInput(): void {
    if (inlineMode) {
      syncNativeValue();
    }
    if (isApplyingSelection) return;
    scheduleLookup();
  }

  function onChange(): void {
    if (!inlineMode) renderChips();
  }

  function onPaste(): void {
    if (!inlineMode) return;
    clearPasteTimer();
    pasteTimer = window.setTimeout(() => {
      pasteTimer = null;
      const val = inlineInput.value;
      if (!/\p{Script=Cyrillic}/u.test(val) && (val.includes(':') || /\s/.test(val.trim()))) {
        commitInlinePending(val);
      }
    }, 0);
  }

  function onBlur(): void {
    closeMenu();
  }

  function onMenuMouseDown(e: MouseEvent): void {
    e.preventDefault();
  }

  function onBoxClick(e: MouseEvent): void {
    if (e.target === inlineBox) {
      inlineInput.focus();
    }
  }

  function onFormSubmit(): void {
    if (inlineMode) {
      syncNativeValue();
    }
  }

  function onKeyDown(e: KeyboardEvent): void {
    // Inline chip box special keys (when dropdown closed or Backspace on empty)
    if (
      inlineMode &&
      e.key === 'Backspace' &&
      inlineInput.value.length === 0 &&
      (inlineInput.selectionStart ?? 0) === 0 &&
      chips.length > 0
    ) {
      e.preventDefault();
      const popped = chips[chips.length - 1];
      chips = chips.slice(0, -1);
      if (popped) inlineInput.value = serializeSearchChip(popped);
      syncNativeValue();
      renderChips();
      inlineInput.focus();
      return;
    }

    if (inlineMode && e.key === 'Enter' && (!isOpen || activeIndex < 0)) {
      if (inlineInput.value.trim().length > 0) {
        e.preventDefault();
        commitInlinePending();
        closeMenu();
        return;
      }
      syncNativeValue();
      return;
    }

    if (!isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu();
      return;
    }

    if (items.length === 0) return;

    if (
      e.altKey &&
      !e.ctrlKey &&
      !e.metaKey &&
      (e.key.toLowerCase() === 'b' || e.code === 'KeyB') &&
      activeIndex >= 0
    ) {
      const selected = items[activeIndex];
      if (selected) {
        e.preventDefault();
        const nowSaved = toggleBookmark(selected.ns, selected.tn, {
          operator: activeToken?.operator,
          qualifier: activeToken?.qualifier,
        });
        const tagLabel = selected.ns
          ? `${selected.ns}:${selected.tn}`
          : selected.tn;
        toast({
          title: nowSaved ? t('ts.pin') : t('ts.unpin'),
          description: tagLabel,
          variant: nowSaved ? 'success' : 'default',
          duration: 2200,
        });
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % items.length;
      updateActiveRowClasses();
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = activeIndex <= 0 ? items.length - 1 : activeIndex - 1;
      updateActiveRowClasses();
      return;
    }

    if (e.key === 'Tab' && !e.shiftKey) {
      const selected = items[activeIndex >= 0 ? activeIndex : 0];
      if (selected) {
        e.preventDefault();
        applySelection(selected);
      }
      return;
    }

    if (e.key === 'Enter' && activeIndex >= 0) {
      const selected = items[activeIndex];
      if (selected) {
        e.preventDefault();
        applySelection(selected);
      }
    }
  }

  function onDocumentMouseDown(e: MouseEvent): void {
    if (!isOpen) return;
    const path = e.composedPath();
    if (path.includes(inlineBox) || path.includes(nativeInput) || path.includes(menu)) {
      return;
    }
    closeMenu();
  }

  function onReposition(): void {
    if (isOpen) positionMenu();
  }

  const unsubLang = onLanguageChange(() => {
    if (isOpen) render();
    renderChips();
  });

  function onBookmarksChanged() {
    if (!isOpen) return;
    if (mode === 'bookmarks') showBookmarks();
    else if (mode === 'suggestions') {
      menu.querySelectorAll<HTMLButtonElement>('.ehx-ts-star').forEach((btn, index) => {
        const item = items[index];
        if (item) updateStarButton(btn, isBookmarked(item.ns, item.tn));
      });
    }
  }
  window.addEventListener(TAG_BOOKMARKS_CHANGED, onBookmarksChanged);
  menu.addEventListener('mousedown', onMenuMouseDown);
  inlineBox.addEventListener('click', onBoxClick);
  inlineInput.addEventListener('focus', onFocus);
  inlineInput.addEventListener('input', onInput);
  inlineInput.addEventListener('paste', onPaste);
  inlineInput.addEventListener('blur', onBlur);
  inlineInput.addEventListener('keydown', onKeyDown);
  nativeInput.addEventListener('focus', onFocus);
  nativeInput.addEventListener('input', onInput);
  nativeInput.addEventListener('change', onChange);
  nativeInput.addEventListener('blur', onBlur);
  nativeInput.addEventListener('keydown', onKeyDown);
  nativeInput.form?.addEventListener('submit', onFormSubmit);
  document.addEventListener('mousedown', onDocumentMouseDown, true);
  window.addEventListener('resize', onReposition, { passive: true });
  window.addEventListener('scroll', onReposition, { passive: true, capture: true });

  renderChips();

  return () => {
    clearDebounce();
    clearLoadingTimer();
    clearPasteTimer();
    requestSeq += 1;
    unsubLang();
    unregisterSurface();
    window.removeEventListener(TAG_COLORS_CHANGED, applyCustomTagColors);
    window.removeEventListener(TAG_BOOKMARKS_CHANGED, onBookmarksChanged);
    if (activeClose === closeMenu) {
      activeClose = null;
    }
    if (activeRefresh === onRefresh) {
      activeRefresh = null;
    }
    menu.removeEventListener('mousedown', onMenuMouseDown);
    inlineBox.removeEventListener('click', onBoxClick);
    inlineInput.removeEventListener('focus', onFocus);
    inlineInput.removeEventListener('input', onInput);
    inlineInput.removeEventListener('paste', onPaste);
    inlineInput.removeEventListener('blur', onBlur);
    inlineInput.removeEventListener('keydown', onKeyDown);
    nativeInput.removeEventListener('focus', onFocus);
    nativeInput.removeEventListener('input', onInput);
    nativeInput.removeEventListener('change', onChange);
    nativeInput.removeEventListener('blur', onBlur);
    nativeInput.removeEventListener('keydown', onKeyDown);
    nativeInput.form?.removeEventListener('submit', onFormSubmit);
    document.removeEventListener('mousedown', onDocumentMouseDown, true);
    window.removeEventListener('resize', onReposition);
    window.removeEventListener('scroll', onReposition, true);
    nativeInput.style.display = prevDisplay;
    restoreAttr(nativeInput, 'autocomplete', prevAutocomplete);
    restoreAttr(nativeInput, 'role', prevRole);
    restoreAttr(nativeInput, 'aria-autocomplete', prevAriaAutocomplete);
    restoreAttr(nativeInput, 'aria-expanded', prevAriaExpanded);
    menu.remove();
    inlineBox.remove();
  };
}

export const tagSuggestModule: EhxModule = {
  id: TAG_SUGGEST_MODULE_ID,
  name: () => t('mod.search.tagSuggest.name'),
  description: () => t('mod.search.tagSuggest.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: ['galleryList', 'favorites', 'galleryDetail', 'mytags'],
  defaultEnabled: true,

  mount(ctx: ModuleContext) {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }

    const inputEl = document.querySelector<HTMLInputElement>('input[name="f_search"]');
    const detachInput = inputEl ? attachTagSuggest(inputEl, ctx) : undefined;
    let detachTools: (() => void) | undefined;
    let previous = '';
    function syncTools() {
      const {localTagsEnabled,showTagSets} = loadTagSuggestSettings();
      const state = String(localTagsEnabled) + ':' + showTagSets;
      if (state === previous) return;
      previous = state;
      detachTools?.();
      detachTools = localTagsEnabled ? mountLocalTags(ctx,showTagSets) : undefined;
    }
    syncTools();
    const unsubscribe = onStoredChange(key => {
      if (key === 'mod.' + TAG_SUGGEST_MODULE_ID + '.settings') syncTools();
    });
    const cleanup = () => { unsubscribe(); detachTools?.(); detachInput?.(); };
    activeCleanup = cleanup;
    ctx.onCleanup(() => {
      if (activeCleanup === cleanup) {
        activeCleanup = null;
      }
      cleanup();
    });
  },

  unmount() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  },
};

export * from './parser';
export * from './api';
export * from './bookmarks';

import type { EhxModule, ModuleContext } from '@/core/types';
import { onLanguageChange, t } from '@/i18n';
import {
  addKitStyles,
  chip,
  el,
  ensureKit,
  getKitRoot,
  kitScope,
  svgEl,
  toast,
  type ChipVariant,
} from '@/ui/kit';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import {
  fetchTagSuggestions,
  hasCachedTagSuggestions,
  loadTagSuggestSettings,
  TAG_SUGGEST_MODULE_ID,
  type TagSuggestion,
} from './api';
import { isBookmarked, listBookmarks, toggleBookmark } from './bookmarks';
import {
  cycleTagOperator,
  extractActiveToken,
  formatTagForSearch,
  parseSearchTokens,
  replaceTokenInSearch,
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

.__P__-ts-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin: 6px auto 2px;
  padding: 2px 4px;
  max-width: 720px;
}

.__P__-ts-chips[hidden] {
  display: none;
}

.__P__-ts-chip--female {
  border-color: rgba(244, 114, 182, 0.35);
}

.__P__-ts-chip--male {
  border-color: rgba(96, 165, 250, 0.35);
}

.__P__-ts-chip--artist,
.__P__-ts-chip--group {
  border-color: rgba(251, 191, 36, 0.35);
}

.__P__-ts-chip--parody,
.__P__-ts-chip--character {
  border-color: rgba(167, 139, 250, 0.35);
}

.__P__-ts-chip--language {
  border-color: rgba(52, 211, 153, 0.35);
}

.__P__-ts-chip--mixed {
  border-color: rgba(251, 146, 60, 0.35);
}
`;

interface DisplayItem {
  readonly ns: string;
  readonly tn: string;
  readonly mns?: string;
  readonly mtn?: string;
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

function attachTagSuggest(inputEl: HTMLInputElement, ctx: ModuleContext): () => void {
  ensureKit({ mode: 'adopted' });
  addKitStyles(STYLE_ID, TAG_SUGGEST_CSS);

  const root = getKitRoot();
  const menu = el('div', {
    className: 'ehx-ts-menu',
    hidden: true,
  });
  menu.setAttribute('role', 'listbox');
  root.appendChild(menu);

  const chipsBar = kitScope([], {
    theme: 'dark',
    className: 'ehx-ts-chips',
  });
  chipsBar.hidden = true;

  const chipsAnchor =
    inputEl.parentElement &&
    inputEl.parentElement.tagName === 'DIV' &&
    inputEl.parentElement.parentElement
      ? inputEl.parentElement
      : inputEl;
  chipsAnchor.insertAdjacentElement('afterend', chipsBar);

  const prevAutocomplete = inputEl.getAttribute('autocomplete');
  const prevRole = inputEl.getAttribute('role');
  const prevAriaAutocomplete = inputEl.getAttribute('aria-autocomplete');
  const prevAriaExpanded = inputEl.getAttribute('aria-expanded');

  inputEl.setAttribute('autocomplete', 'off');
  inputEl.setAttribute('role', 'combobox');
  inputEl.setAttribute('aria-autocomplete', 'list');
  inputEl.setAttribute('aria-expanded', 'false');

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
    const nextValue = serializeSearchTokens(nextTokens);
    isApplyingSelection = true;
    try {
      inputEl.value = nextValue;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    } finally {
      isApplyingSelection = false;
    }
    renderChips();
  }

  function renderChips(): void {
    if (!loadTagSuggestSettings().showChips) {
      chipsBar.hidden = true;
      chipsBar.textContent = '';
      return;
    }

    const parsed = parseSearchTokens(inputEl.value);
    if (parsed.length === 0) {
      chipsBar.hidden = true;
      chipsBar.textContent = '';
      return;
    }

    chipsBar.textContent = '';
    chipsBar.hidden = false;

    parsed.forEach((token, idx) => {
      const prefix = `${token.operator}${token.qualifier ? `${token.qualifier}:` : ''}${token.namespace ? `${token.namespace}:` : ''}`;
      const label = token.term || token.raw;
      const variant: ChipVariant =
        token.operator === '-'
          ? 'destructive'
          : token.operator === '~'
            ? 'warning'
            : 'secondary';
      const nsClass =
        token.operator === '' && token.namespace
          ? `ehx-ts-chip--${token.namespace}`
          : undefined;

      const removeChip = () => {
        const nextTokens = parsed.filter((_, i) => i !== idx);
        updateSearchFromChips(nextTokens);
      };

      const chipEl = chip({
        prefix: token.term ? prefix : undefined,
        label,
        variant,
        title: t('ts.chipHint'),
        className: nsClass,
        onClick: (e) => {
          e.preventDefault();
          const nextTokens = parsed.map((c, i) =>
            i === idx ? { ...c, operator: cycleTagOperator(c.operator) } : c,
          );
          updateSearchFromChips(nextTokens);
        },
        onRemove: (e) => {
          e.preventDefault();
          removeChip();
        },
      });

      chipEl.addEventListener('auxclick', (e: MouseEvent) => {
        if (e.button === 1) {
          e.preventDefault();
          removeChip();
        }
      });
      chipEl.addEventListener('mousedown', (e: MouseEvent) => {
        if (e.button === 1) {
          e.preventDefault();
        }
      });

      chipsBar.appendChild(chipEl);
    });
  }

  activeRefresh = renderChips;

  function positionMenu(): void {
    const rect = inputEl.getBoundingClientRect();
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
    const formatted = formatTagForSearch(
      targetNs,
      targetTn,
      token.operator,
      token.qualifier,
    );
    const next = replaceTokenInSearch(
      inputEl.value,
      token.start,
      token.end,
      formatted,
    );

    isApplyingSelection = true;
    try {
      inputEl.value = next.value;
      inputEl.focus();
      inputEl.setSelectionRange(next.cursor, next.cursor);
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    } finally {
      isApplyingSelection = false;
    }
    renderChips();
    closeMenu();
  }

  function executeLookup(query: string, bypassCache = false): void {
    clearLoadingTimer();
    const seq = ++requestSeq;
    lastQuery = query;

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
          items = suggestions.map((s) => ({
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
          const nowSaved = toggleBookmark(item.ns, item.tn);
          if (mode === 'bookmarks') {
            showBookmarks();
          } else {
            updateStarButton(starBtn, nowSaved);
          }
          inputEl.focus();
        },
      });
      updateStarButton(starBtn, saved);

      const aliasText = item.mtn
        ? `→ ${item.mns ? `${item.mns}:` : ''}${item.mtn}`
        : null;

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
          item.ns ? el('span', { className: nsClass }, [item.ns]) : null,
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
    items = bookmarks.map((b) => ({ ns: b.ns, tn: b.tn }));
    activeIndex = -1;
    render();
  }

  function scheduleLookup(): void {
    clearDebounce();
    clearLoadingTimer();
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    const token = extractActiveToken(inputEl.value, cursor);
    activeToken = token;

    if (!token.shouldAutocomplete) {
      requestSeq += 1;
      items = [];
      closeMenu();
      return;
    }

    if (token.query.trim().length === 0) {
      requestSeq += 1;
      showBookmarks();
      return;
    }

    if (token.query.trim().length < 2) {
      requestSeq += 1;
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
    renderChips();
    if (isApplyingSelection) return;
    scheduleLookup();
  }

  function onChange(): void {
    renderChips();
  }

  function onPaste(): void {
    clearPasteTimer();
    pasteTimer = window.setTimeout(() => {
      pasteTimer = null;
      renderChips();
    }, 0);
  }

  function onBlur(): void {
    closeMenu();
  }

  function onMenuMouseDown(e: MouseEvent): void {
    e.preventDefault();
  }

  function onKeyDown(e: KeyboardEvent): void {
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
        const nowSaved = toggleBookmark(selected.ns, selected.tn);
        const tagLabel = selected.ns
          ? `${selected.ns}:${selected.tn}`
          : selected.tn;
        if (mode === 'bookmarks') {
          showBookmarks();
        } else {
          const rows = menu.querySelectorAll('.ehx-ts-row');
          const starBtn =
            rows[activeIndex]?.querySelector<HTMLButtonElement>('.ehx-ts-star');
          if (starBtn) {
            updateStarButton(starBtn, nowSaved);
          }
        }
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
    if (path.includes(inputEl) || path.includes(menu)) return;
    closeMenu();
  }

  function onReposition(): void {
    if (isOpen) positionMenu();
  }

  const unsubLang = onLanguageChange(() => {
    if (isOpen) render();
    renderChips();
  });

  menu.addEventListener('mousedown', onMenuMouseDown);
  inputEl.addEventListener('focus', onFocus);
  inputEl.addEventListener('input', onInput);
  inputEl.addEventListener('change', onChange);
  inputEl.addEventListener('paste', onPaste);
  inputEl.addEventListener('blur', onBlur);
  inputEl.addEventListener('keydown', onKeyDown);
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
    if (activeClose === closeMenu) {
      activeClose = null;
    }
    if (activeRefresh === renderChips) {
      activeRefresh = null;
    }
    menu.removeEventListener('mousedown', onMenuMouseDown);
    inputEl.removeEventListener('focus', onFocus);
    inputEl.removeEventListener('input', onInput);
    inputEl.removeEventListener('change', onChange);
    inputEl.removeEventListener('paste', onPaste);
    inputEl.removeEventListener('blur', onBlur);
    inputEl.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('mousedown', onDocumentMouseDown, true);
    window.removeEventListener('resize', onReposition);
    window.removeEventListener('scroll', onReposition, true);
    restoreAttr(inputEl, 'autocomplete', prevAutocomplete);
    restoreAttr(inputEl, 'role', prevRole);
    restoreAttr(inputEl, 'aria-autocomplete', prevAriaAutocomplete);
    restoreAttr(inputEl, 'aria-expanded', prevAriaExpanded);
    menu.remove();
    chipsBar.remove();
  };
}

export const tagSuggestModule: EhxModule = {
  id: TAG_SUGGEST_MODULE_ID,
  name: () => t('mod.search.tagSuggest.name'),
  description: () => t('mod.search.tagSuggest.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: ['galleryList', 'favorites'],
  defaultEnabled: true,

  mount(ctx: ModuleContext) {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }

    const inputEl = document.querySelector<HTMLInputElement>('input[name="f_search"]');
    if (!inputEl) return;

    const cleanup = attachTagSuggest(inputEl, ctx);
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

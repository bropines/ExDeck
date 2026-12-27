import type { EhxModule, ModuleContext } from '@/core/types';
import { resolveLang } from '@/i18n';
import { addKitStyles, el, getKitRoot } from '@/ui/kit';
import {
  fetchTagSuggestions,
  TAG_SUGGEST_MODULE_ID,
  type TagSuggestion,
} from './api';
import { isBookmarked, listBookmarks, toggleBookmark } from './bookmarks';
import {
  extractActiveToken,
  formatTagForSearch,
  replaceTokenInSearch,
  type ActiveTagToken,
} from './parser';

const DEBOUNCE_MS = 300;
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
  transition: background-color 100ms ease;
}

.__P__-ts-row:hover,
.__P__-ts-row--active {
  background: var(--__P__-accent);
  color: var(--__P__-accent-foreground);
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
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--__P__-muted-foreground);
  font-size: 13px;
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
`;

interface DisplayItem {
  readonly ns: string;
  readonly tn: string;
  readonly mns?: string;
  readonly mtn?: string;
}

type MenuMode = 'bookmarks' | 'suggestions' | 'loading';

function label(key: 'moduleName' | 'bookmarks' | 'suggestions' | 'loading' | 'pin' | 'unpin'): string {
  const isRu = resolveLang() === 'ru';
  switch (key) {
    case 'moduleName':
      return isRu ? 'Подсказки тегов' : 'Tag Autocomplete';
    case 'bookmarks':
      return isRu ? 'Закладки тегов' : 'Bookmarked Tags';
    case 'suggestions':
      return isRu ? 'Теги' : 'Tag Suggestions';
    case 'loading':
      return isRu ? 'Поиск тегов...' : 'Searching tags...';
    case 'pin':
      return isRu ? 'Добавить в закладки' : 'Bookmark tag';
    case 'unpin':
      return isRu ? 'Убрать из закладок' : 'Remove bookmark';
  }
}

function attachTagSuggest(inputEl: HTMLInputElement, ctx: ModuleContext): () => void {
  addKitStyles(STYLE_ID, TAG_SUGGEST_CSS);

  const root = getKitRoot();
  const menu = el('div', {
    className: 'ehx-ts-menu',
    role: 'listbox',
    hidden: 'true',
  });
  root.appendChild(menu);

  const prevAutocomplete = inputEl.getAttribute('autocomplete');
  inputEl.setAttribute('autocomplete', 'off');

  let isOpen = false;
  let mode: MenuMode = 'bookmarks';
  let items: DisplayItem[] = [];
  let activeIndex = -1;
  let activeToken: ActiveTagToken | null = null;
  let debounceTimer: number | null = null;
  let requestSeq = 0;

  function positionMenu(): void {
    const rect = inputEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const width = Math.min(Math.max(rect.width, 280), Math.min(520, vw - 16));
    const left = Math.max(8, Math.min(rect.left, vw - width - 8));
    const top = Math.min(rect.bottom + 4, window.innerHeight - 60);

    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
    menu.style.width = `${Math.round(width)}px`;
  }

  function openMenu(): void {
    isOpen = true;
    menu.hidden = false;
    positionMenu();
  }

  function closeMenu(): void {
    isOpen = false;
    activeIndex = -1;
    menu.hidden = true;
  }

  function applySelection(item: DisplayItem): void {
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    const token = activeToken ?? extractActiveToken(inputEl.value, cursor);
    const targetNs = item.mtn ? (item.mns ?? item.ns) : item.ns;
    const targetTn = item.mtn ?? item.tn;
    const formatted = formatTagForSearch(targetNs, targetTn, token.operator);
    const next = replaceTokenInSearch(
      inputEl.value,
      token.start,
      token.end,
      formatted,
    );

    inputEl.value = next.value;
    inputEl.focus();
    inputEl.setSelectionRange(next.cursor, next.cursor);
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    closeMenu();
  }

  function render(): void {
    menu.textContent = '';

    if (mode === 'loading') {
      menu.appendChild(
        el('div', { className: 'ehx-ts-empty' }, [label('loading')]),
      );
      openMenu();
      return;
    }

    if (items.length === 0) {
      closeMenu();
      return;
    }

    const headerTitle =
      mode === 'bookmarks' ? label('bookmarks') : label('suggestions');
    menu.appendChild(
      el('div', { className: 'ehx-ts-header' }, [
        el('span', {}, [headerTitle]),
        el('span', {}, [String(items.length)]),
      ]),
    );

    const list = el('div', { className: 'ehx-ts-list' });

    items.forEach((item, index) => {
      const saved = isBookmarked(item.ns, item.tn);
      const nsClass = item.ns
        ? `ehx-ts-badge ehx-ts-badge--${item.ns}`
        : 'ehx-ts-badge';

      const starBtn = el(
        'button',
        {
          type: 'button',
          className: saved ? 'ehx-ts-star ehx-ts-star--saved' : 'ehx-ts-star',
          title: saved ? label('unpin') : label('pin'),
          'aria-label': saved ? label('unpin') : label('pin'),
          onMousedown: (e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
          },
          onClick: (e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            toggleBookmark(item.ns, item.tn);
            if (mode === 'bookmarks') {
              showBookmarks();
            } else {
              render();
            }
            inputEl.focus();
          },
        },
        [saved ? '★' : '☆'],
      );

      const aliasText = item.mtn
        ? `→ ${item.mns ? `${item.mns}:` : ''}${item.mtn}`
        : null;

      const row = el(
        'div',
        {
          className:             index === activeIndex
              ? 'ehx-ts-row ehx-ts-row--active'
              : 'ehx-ts-row',
          role: 'option',
          'aria-selected': String(index === activeIndex),
          onMouseenter: () => {
            if (activeIndex !== index) {
              activeIndex = index;
              updateActiveRowClasses();
            }
          },
          onMousedown: (e: MouseEvent) => {
            e.preventDefault();
            applySelection(item);
          },
        },
        [
          item.ns ? el('span', { className: nsClass }, [item.ns]) : null,
          el('div', { className: 'ehx-ts-main' }, [
            el('span', { className: 'ehx-ts-name' }, [item.tn]),
            aliasText
              ? el('span', { className: 'ehx-ts-alias' }, [aliasText])
              : null,
          ]),
          starBtn,
        ],
      );

      list.appendChild(row);
    });

    menu.appendChild(list);
    openMenu();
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

  function clearDebounce(): void {
    if (debounceTimer !== null) {
      window.clearTimeout(debounceTimer);
      debounceTimer = null;
    }
  }

  function scheduleLookup(): void {
    clearDebounce();
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    const token = extractActiveToken(inputEl.value, cursor);
    activeToken = token;

    if (inputEl.value.trim().length === 0) {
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

    const seq = ++requestSeq;
    debounceTimer = window.setTimeout(() => {
      debounceTimer = null;
      void fetchTagSuggestions(token.query, { site: ctx.site })
        .then((suggestions: TagSuggestion[]) => {
          if (seq !== requestSeq) return;
          if (document.activeElement !== inputEl) return;
          mode = 'suggestions';
          items = suggestions.map((s) => ({
            ns: s.ns,
            tn: s.tn,
            mns: s.mns,
            mtn: s.mtn,
          }));
          activeIndex = items.length > 0 ? 0 : -1;
          render();
        })
        .catch(() => {
          if (seq !== requestSeq) return;
          items = [];
          closeMenu();
        });
    }, DEBOUNCE_MS);
  }

  function onFocus(): void {
    const cursor = inputEl.selectionStart ?? inputEl.value.length;
    activeToken = extractActiveToken(inputEl.value, cursor);
    if (inputEl.value.trim().length === 0) {
      showBookmarks();
    } else if (activeToken.query.trim().length >= 2) {
      scheduleLookup();
    }
  }

  function onInput(): void {
    scheduleLookup();
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (!isOpen || items.length === 0) return;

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

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu();
      return;
    }

    if (e.key === 'Tab') {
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

  inputEl.addEventListener('focus', onFocus);
  inputEl.addEventListener('input', onInput);
  inputEl.addEventListener('keydown', onKeyDown);
  document.addEventListener('mousedown', onDocumentMouseDown, true);
  window.addEventListener('resize', onReposition, { passive: true });
  window.addEventListener('scroll', onReposition, { passive: true, capture: true });

  return () => {
    clearDebounce();
    requestSeq += 1;
    inputEl.removeEventListener('focus', onFocus);
    inputEl.removeEventListener('input', onInput);
    inputEl.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('mousedown', onDocumentMouseDown, true);
    window.removeEventListener('resize', onReposition);
    window.removeEventListener('scroll', onReposition, true);
    if (prevAutocomplete === null) {
      inputEl.removeAttribute('autocomplete');
    } else {
      inputEl.setAttribute('autocomplete', prevAutocomplete);
    }
    menu.remove();
  };
}

let activeCleanup: (() => void) | null = null;

export const tagSuggestModule: EhxModule = {
  id: TAG_SUGGEST_MODULE_ID,
  name: () => label('moduleName'),
  sites: ['exhentai', 'ehentai'],
  pages: ['galleryList'],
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

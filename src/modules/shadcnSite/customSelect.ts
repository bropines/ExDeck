import { resolveLang } from '@/i18n';

const BOUND_ATTR = 'data-ehx-select-bound';
const MENU_ATTR = 'data-ehx-select-menu';

interface BoundSelect {
  select: HTMLSelectElement;
  trigger: HTMLButtonElement;
  labelSpan: HTMLSpanElement;
  previewSpan: HTMLSpanElement | null;
  prevDisplay: string;
  isDisplayMode: boolean;
}

const CHEVRON_SVG =
  '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

const CHECK_SVG =
  '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

type DisplayModeKey = 'm' | 'p' | 'l' | 'e' | 't';

const DISPLAY_MODE_META: Record<DisplayModeKey, { hint: string; svg: string }> = {
  m: {
    hint: 'Compact table rows',
    svg: '<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="28" height="2" rx="1"/><rect x="2" y="7.5" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="12" width="28" height="2" rx="1" opacity=".75"/><rect x="2" y="16.5" width="28" height="2" rx="1" opacity=".75"/></svg>',
  },
  p: {
    hint: 'Rows with key tags',
    svg: '<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="18" height="2.5" rx="1"/><rect x="22" y="3" width="4" height="2.5" rx="1" opacity=".6"/><rect x="27" y="3" width="3" height="2.5" rx="1" opacity=".6"/><rect x="2" y="9.5" width="16" height="2.5" rx="1"/><rect x="20" y="9.5" width="5" height="2.5" rx="1" opacity=".6"/><rect x="26" y="9.5" width="4" height="2.5" rx="1" opacity=".6"/><rect x="2" y="16" width="19" height="2.5" rx="1"/><rect x="23" y="16" width="4" height="2.5" rx="1" opacity=".6"/><rect x="28" y="16" width="2" height="2.5" rx="1" opacity=".6"/></svg>',
  },
  l: {
    hint: 'Category, title & tags',
    svg: '<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2.5" width="5" height="4" rx="1"/><rect x="8.5" y="2.5" width="14" height="2" rx="1"/><rect x="8.5" y="5.2" width="8" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="9" width="5" height="4" rx="1"/><rect x="8.5" y="9" width="16" height="2" rx="1"/><rect x="8.5" y="11.7" width="10" height="1.3" rx="0.6" opacity=".6"/><rect x="2" y="15.5" width="5" height="4" rx="1"/><rect x="8.5" y="15.5" width="12" height="2" rx="1"/><rect x="8.5" y="18.2" width="9" height="1.3" rx="0.6" opacity=".6"/></svg>',
  },
  e: {
    hint: 'Large cover + all tags',
    svg: '<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="7" height="8" rx="1"/><rect x="11" y="2.5" width="19" height="2" rx="1"/><rect x="11" y="5.6" width="12" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="8.2" width="15" height="1.5" rx="0.7" opacity=".5"/><rect x="2" y="12" width="7" height="8" rx="1"/><rect x="11" y="12.5" width="17" height="2" rx="1"/><rect x="11" y="15.6" width="14" height="1.5" rx="0.7" opacity=".65"/><rect x="11" y="18.2" width="10" height="1.5" rx="0.7" opacity=".5"/></svg>',
  },
  t: {
    hint: 'Thumbnail card grid',
    svg: '<svg viewBox="0 0 32 22" width="32" height="22" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="12" y="2" width="8" height="8" rx="1"/><rect x="22" y="2" width="8" height="8" rx="1"/><rect x="2" y="12" width="8" height="8" rx="1"/><rect x="12" y="12" width="8" height="8" rx="1"/><rect x="22" y="12" width="8" height="8" rx="1"/></svg>',
  },
};

function getDisplayModeKey(opt: HTMLOptionElement | undefined): DisplayModeKey | null {
  if (!opt) return null;
  const val = opt.value.trim().toLowerCase();
  if (val === 'm' || val === 'p' || val === 'l' || val === 'e' || val === 't') return val;
  const label = (opt.textContent ?? '').trim().toLowerCase();
  if (label === 'minimal') return 'm';
  if (label === 'minimal+') return 'p';
  if (label === 'compact') return 'l';
  if (label === 'extended') return 'e';
  if (label === 'thumbnail') return 't';
  return null;
}

function isDisplayModeSelect(select: HTMLSelectElement): boolean {
  const onchange = select.getAttribute('onchange') ?? '';
  if (onchange.includes('inline_set=dm_')) return true;
  if (select.options.length < 4 || select.options.length > 6) return false;
  let matches = 0;
  for (const opt of Array.from(select.options)) {
    if (getDisplayModeKey(opt)) matches += 1;
  }
  return matches >= 4;
}

function getSelectedLabel(select: HTMLSelectElement): string {
  const opt = select.options[select.selectedIndex];
  return opt ? opt.textContent?.trim() || opt.label || opt.value : '';
}

export function enhanceAllSelects(): () => void {
  const bound = new Map<HTMLSelectElement, BoundSelect>();
  let activeMenu: HTMLDivElement | null = null;
  let activeSelect: HTMLSelectElement | null = null;
  let activeTrigger: HTMLButtonElement | null = null;
  let activeFocusIdx = -1;

  const closeMenu = () => {
    if (activeMenu) {
      activeMenu.remove();
      activeMenu = null;
    }
    if (activeTrigger) {
      activeTrigger.setAttribute('aria-expanded', 'false');
    }
    activeSelect = null;
    activeTrigger = null;
    activeFocusIdx = -1;
  };

  const syncLabel = (entry: BoundSelect) => {
    entry.labelSpan.textContent = getSelectedLabel(entry.select);
    entry.trigger.disabled = entry.select.disabled;
    if (entry.previewSpan && entry.isDisplayMode) {
      const modeKey = getDisplayModeKey(entry.select.options[entry.select.selectedIndex]);
      entry.previewSpan.innerHTML = modeKey ? DISPLAY_MODE_META[modeKey].svg : '';
      entry.previewSpan.style.display = modeKey ? 'inline-flex' : 'none';
    }
  };

  const positionMenu = (menu: HTMLDivElement, trigger: HTMLButtonElement) => {
    const rect = trigger.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8;
    const gap = 4;
    const minW = Math.min(vw - pad * 2, Math.max(rect.width, menu.querySelector('input') ? 220 : 160));

    menu.style.minWidth = `${Math.round(minW)}px`;
    menu.style.maxWidth = `${Math.min(360, vw - pad * 2)}px`;
    const menuW = Math.min(Math.max(menu.offsetWidth, minW), vw - pad * 2);
    const left = Math.max(pad, Math.min(rect.left, vw - menuW - pad));
    menu.style.left = `${Math.round(left)}px`;

    const spaceBelow = Math.max(0, vh - rect.bottom - gap - pad);
    const spaceAbove = Math.max(0, rect.top - gap - pad);
    const flip = spaceBelow < 180 && spaceAbove > spaceBelow;

    if (flip) {
      menu.style.maxHeight = `${Math.min(320, Math.max(80, spaceAbove))}px`;
      menu.style.top = '';
      menu.style.bottom = `${Math.round(vh - rect.top + gap)}px`;
    } else {
      menu.style.maxHeight = `${Math.min(320, Math.max(80, spaceBelow))}px`;
      menu.style.bottom = '';
      menu.style.top = `${Math.round(rect.bottom + gap)}px`;
    }
  };

  const updateHighlight = (menu: HTMLDivElement) => {
    const opts = Array.from(
      menu.querySelectorAll<HTMLButtonElement>('.ehx-select-option:not(:disabled):not([hidden])'),
    );
    opts.forEach((btn, idx) => {
      const active = idx === activeFocusIdx;
      btn.dataset.active = active ? '1' : '0';
      if (active) btn.scrollIntoView({ block: 'nearest' });
    });
  };

  const openMenu = (entry: BoundSelect) => {
    if (entry.select.disabled) return;
    if (activeSelect === entry.select) {
      closeMenu();
      return;
    }
    closeMenu();

    const menu = document.createElement('div');
    menu.className = 'ehx-select-menu';
    menu.setAttribute(MENU_ATTR, '1');
    menu.setAttribute('role', 'listbox');

    const appendOption = (opt: HTMLOptionElement, optIdx: number) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ehx-select-option';
      btn.setAttribute('role', 'option');
      btn.disabled = opt.disabled;
      const isSelected = optIdx === entry.select.selectedIndex;
      btn.dataset.selected = isSelected ? '1' : '0';
      btn.setAttribute('aria-selected', String(isSelected));

      const modeKey = entry.isDisplayMode ? getDisplayModeKey(opt) : null;
      if (modeKey) {
        const preview = document.createElement('span');
        preview.className = 'ehx-select-preview';
        preview.innerHTML = DISPLAY_MODE_META[modeKey].svg;
        btn.appendChild(preview);

        const main = document.createElement('span');
        main.className = 'ehx-select-opt-main';
        const title = document.createElement('span');
        title.textContent = opt.textContent?.trim() || opt.label || opt.value;
        const hint = document.createElement('span');
        hint.className = 'ehx-select-opt-hint';
        hint.textContent = DISPLAY_MODE_META[modeKey].hint;
        main.appendChild(title);
        main.appendChild(hint);
        btn.appendChild(main);
      } else {
        const text = document.createElement('span');
        text.textContent = opt.textContent?.trim() || opt.label || opt.value;
        btn.appendChild(text);
      }

      if (isSelected) {
        const check = document.createElement('span');
        check.className = 'ehx-select-check';
        check.innerHTML = CHECK_SVG;
        btn.appendChild(check);
      }

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (opt.disabled) return;
        const changed = entry.select.selectedIndex !== optIdx;
        entry.select.selectedIndex = optIdx;
        syncLabel(entry);
        const targetTrigger = entry.trigger;
        closeMenu();
        targetTrigger.focus();
        if (changed) {
          entry.select.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });

      menu.appendChild(btn);
    };

    let runningIdx = 0;
    for (const child of Array.from(entry.select.children)) {
      if (child instanceof HTMLOptGroupElement) {
        const groupLabel = document.createElement('div');
        groupLabel.className = 'ehx-select-group';
        groupLabel.textContent = child.label;
        menu.appendChild(groupLabel);
        for (const opt of Array.from(child.children)) {
          if (opt instanceof HTMLOptionElement) {
            appendOption(opt, runningIdx++);
          }
        }
      } else if (child instanceof HTMLOptionElement) {
        appendOption(child, runningIdx++);
      }
    }

    if (entry.select.id === 'langtag') {
      const ru = resolveLang() === 'ru';
      const search = document.createElement('input');
      search.type = 'search';
      search.className = 'ehx-select-search';
      search.placeholder = ru ? 'Поиск языка' : 'Search languages';
      search.setAttribute('aria-label', search.placeholder);
      const empty = document.createElement('div');
      empty.className = 'ehx-select-empty';
      empty.setAttribute('role', 'status');
      empty.textContent = ru ? 'Язык не найден' : 'No languages found';
      empty.hidden = true;
      const items = Array.from(menu.children) as HTMLElement[];
      search.addEventListener('input', () => {
        const query = search.value.trim().toLowerCase();
        let group: HTMLElement | null = null;
        let count = 0;
        for (const item of items) {
          if (item.classList.contains('ehx-select-group')) {
            group = item;
            group.hidden = true;
          } else {
            item.hidden = !item.textContent?.toLowerCase().includes(query);
            if (!item.hidden) {
              if (group) group.hidden = false;
              if (!item.matches(':disabled')) count++;
            }
          }
        }
        empty.hidden = count > 0;
        menu.scrollTop = 0;
        activeFocusIdx = count ? 0 : -1;
        updateHighlight(menu);
      });
      search.addEventListener('keydown', e => {
        if (e.isComposing) return;
        if (e.key === 'Tab') {
          closeMenu();
          entry.trigger.focus();
        } else if (['Escape', 'ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
          e.preventDefault();
          handleNavigation(e, entry.trigger);
        }
      });
      menu.prepend(search);
      menu.append(empty);
    }
    document.body.appendChild(menu);
    activeMenu = menu;
    activeSelect = entry.select;
    activeTrigger = entry.trigger;
    entry.trigger.setAttribute('aria-expanded', 'true');
    positionMenu(menu, entry.trigger);

    const enabledOpts = Array.from(
      menu.querySelectorAll<HTMLButtonElement>('.ehx-select-option:not(:disabled)'),
    );
    activeFocusIdx = enabledOpts.findIndex((b) => b.dataset.selected === '1');
    updateHighlight(menu);
    menu.querySelector('input')?.focus({ preventScroll: true });
  };

  const upgradeSelect = (select: HTMLSelectElement) => {
    if (bound.has(select)) return;
    if (select.hasAttribute(BOUND_ATTR)) return;
    if (select.closest('#ehx-root')) return;
    if (select.multiple || select.size > 1) return;
    if (!select.parentNode) return;

    const isDisplayMode = isDisplayModeSelect(select);

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ehx-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    let previewSpan: HTMLSpanElement | null = null;
    if (isDisplayMode) {
      previewSpan = document.createElement('span');
      previewSpan.className = 'ehx-select-preview ehx-select-preview--sm';
      trigger.appendChild(previewSpan);
    }

    const labelSpan = document.createElement('span');
    labelSpan.className = 'ehx-select-label';
    const chevron = document.createElement('span');
    chevron.className = 'ehx-select-chevron';
    chevron.innerHTML = CHEVRON_SVG;

    trigger.appendChild(labelSpan);
    trigger.appendChild(chevron);

    const prevDisplay = select.style.display;
    const entry: BoundSelect = {
      select,
      trigger,
      labelSpan,
      previewSpan,
      prevDisplay,
      isDisplayMode,
    };
    syncLabel(entry);

    select.setAttribute(BOUND_ATTR, '1');
    select.style.display = 'none';
    select.insertAdjacentElement('afterend', trigger);

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openMenu(entry);
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (activeSelect !== select) {
          e.preventDefault();
          openMenu(entry);
          return;
        }
      }
      if (activeSelect !== select || !activeMenu) return;
      handleNavigation(e, trigger);
    });

    select.addEventListener('change', () => syncLabel(entry));
    bound.set(select, entry);
  };

  function handleNavigation(e: KeyboardEvent, trigger: HTMLButtonElement) {
      if (!activeMenu) return;
      const enabledOpts = Array.from(
        activeMenu.querySelectorAll<HTMLButtonElement>('.ehx-select-option:not(:disabled):not([hidden])'),
      );
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        trigger.focus();
      } else if (!enabledOpts.length) return;
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeFocusIdx = (activeFocusIdx + 1) % enabledOpts.length;
        updateHighlight(activeMenu);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeFocusIdx =
          activeFocusIdx <= 0 ? enabledOpts.length - 1 : activeFocusIdx - 1;
        updateHighlight(activeMenu);
      } else if (e.key === 'Enter' && activeFocusIdx >= 0) {
        e.preventDefault();
        enabledOpts[activeFocusIdx]?.click();
      }
  }

  const scan = (root: ParentNode = document) => {
    const selects = root.querySelectorAll<HTMLSelectElement>('select');
    for (const s of Array.from(selects)) {
      upgradeSelect(s);
    }
  };

  const onDocMouseDown = (e: MouseEvent) => {
    if (!activeMenu) return;
    const target = e.target as Node | null;
    if (!target) return;
    if (activeMenu.contains(target)) return;
    if (activeTrigger?.contains(target)) return;
    closeMenu();
  };

  const onScrollOrResize = (e: Event) => {
    if (!activeMenu) return;
    if (e.type === 'scroll' && e.target instanceof Node && activeMenu.contains(e.target)) {
      return;
    }
    closeMenu();
  };

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of Array.from(m.addedNodes)) {
        if (!(node instanceof Element)) continue;
        if (node.closest('#ehx-root') || node.hasAttribute(MENU_ATTR)) continue;
        if (node instanceof HTMLSelectElement) {
          upgradeSelect(node);
        } else if (node.querySelector?.('select')) {
          scan(node);
        }
      }
    }
  });

  scan();
  document.addEventListener('mousedown', onDocMouseDown, true);
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }

  return () => {
    observer.disconnect();
    closeMenu();
    document.removeEventListener('mousedown', onDocMouseDown, true);
    window.removeEventListener('resize', onScrollOrResize);
    window.removeEventListener('scroll', onScrollOrResize, true);
    for (const entry of bound.values()) {
      entry.trigger.remove();
      entry.select.style.display = entry.prevDisplay;
      entry.select.removeAttribute(BOUND_ATTR);
    }
    bound.clear();
  };
}

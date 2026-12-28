/** Shift extends from the last single pick, in the current visible DOM order. */
export function pickCards(selected: Set<string>, key: string, anchor: string | null, visible?: string[]) {
  if (anchor && visible) {
    const a = visible.indexOf(anchor);
    const b = visible.indexOf(key);
    if (a !== -1 && b !== -1 && a !== b) {
      for (const id of visible.slice(Math.min(a,b), Math.max(a,b) + 1)) selected.add(id);
      return anchor;
    }
  }
  if (selected.has(key)) selected.delete(key);
  else selected.add(key);
  return key;
}

export function selectionEvents(
  enabled: () => boolean, inMode: () => boolean,
  pick: (key: string, range: boolean) => void, close: () => void,
) {
  function cardFor(event: MouseEvent | KeyboardEvent) {
    if (!enabled() || event.altKey || !(event.target instanceof Element)) return;
    const modified = event.ctrlKey || event.metaKey || event.shiftKey;
    if (!modified && !inMode()) return;
    // Keep site-owned forms, including the native Favorites selection, independent.
    if (event.target.closest('input,select,textarea,label,[contenteditable=true]')) return;
    if (!modified && event.target.closest('button,[role=button]')) return;
    return event.target.closest<HTMLElement>('[data-ehx-tracked="1"]')?.dataset.ehxKey;
  }
  function click(event: MouseEvent) {
    if (event.button !== 0) return;
    const key = cardFor(event);
    if (!key) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    pick(key, event.shiftKey);
  }
  function down(event: MouseEvent) {
    if (event.button === 0 && event.shiftKey && cardFor(event)) event.preventDefault();
  }
  function keydown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.isComposing || event.repeat) return;
    if (event.key === 'Escape' && inMode() && !document.querySelector('dialog[open]') &&
        !(event.target instanceof Element && event.target.closest('input,textarea,select,[contenteditable=true],#ehx-root'))) {
      close();
    } else if (event.key === ' ' && inMode()) {
      const key = cardFor(event);
      if (key) {
        event.preventDefault();
        event.stopImmediatePropagation();
        pick(key, event.shiftKey);
      }
    }
  }
  // Run before link navigation and visit bookkeeping, including on appended pages.
  window.addEventListener('click', click, true);
  window.addEventListener('mousedown', down, true);
  window.addEventListener('keydown', keydown);
  return () => {
    window.removeEventListener('click', click, true);
    window.removeEventListener('mousedown', down, true);
    window.removeEventListener('keydown', keydown);
  };
}

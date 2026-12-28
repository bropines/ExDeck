import { gmCopy } from '@/core/gm';
import { t } from '@/i18n';
import { loadTagSuggestSettings } from '@/modules/tagSuggest/api';
import {
  bookmarkLabel, exportBookmarksJson, importBookmarksJson, listBookmarks,
  matchesBookmark, MAX_BOOKMARKS, moveBookmarkTo, toggleBookmark,
} from '@/modules/tagSuggest/bookmarks';
import { DEFAULT_NS_COLORS, normalizeColorNamespace } from '@/modules/tagSuggest/namespaceColors';
import { formatTagForSearch } from '@/modules/tagSuggest/parser';
import { button, card, el, input, select, textarea, toast } from './kit';

function copy(text: string) {
  const copied = gmCopy(text);
  toast({ title: copied ? t('common.copied') : t('ts.copyFailed'), variant: copied ? 'success' : 'destructive' });
}

export function bookmarkSettings(onChange: () => void) {
  const search = input({
    type: 'search', autocomplete: 'off', placeholder: t('ts.findBookmarks'),
    ariaLabel: t('ts.findBookmarks'), onInput: () => renderBookmarks(),
  });
  const namespace = select({
    ariaLabel: t('ts.allNamespaces'), options: [], onChange: () => renderBookmarks(),
  });
  const count = el('span', { className: 'ehx-hub-muted' });
  count.setAttribute('role', 'status');
  const controls = el('div', { className: 'ehx-hub-bm-controls' }, [search, namespace, count]);

  function refresh() {
    const namespaces = [...new Set(listBookmarks().map(item => item.ns))].sort();
    const previous = namespace.selectedIndex > 0 ? namespace.value : undefined;
    namespace.replaceChildren(
      el('option', { textContent: t('ts.allNamespaces'), value: '' }),
      ...namespaces.map(ns => el('option', { textContent: ns || t('ts.noNamespace'), value: ns })),
    );
    namespace.selectedIndex = previous === undefined ? 0 : namespaces.indexOf(previous) + 1;
    if (!namespaces.length) search.value = '';
    controls.hidden = !namespaces.length;
    renderBookmarks();
    onChange();
  }

  const bmListWrap = el('div', { className: 'ehx-hub-bm-list' });
  const renderBookmarks = () => {
    bmListWrap.textContent = '';
    const all = listBookmarks();
    const filter = {
      query: search.value, namespace: namespace.selectedIndex > 0 ? namespace.value : undefined,
    };
    const items = all.filter(matchesBookmark(filter));
    count.textContent = items.length + ' / ' + all.length;
    if (!all.length) {
      bmListWrap.appendChild(
        el('p', { className: 'ehx-hub-muted', textContent: t('ts.noBookmarks') }),
      );
      return;
    }
    if (!items.length) {
      bmListWrap.append(
        el('span', { className: 'ehx-hub-muted', textContent: t('ts.empty') }),
        button({ label: t('ts.clearFilter'), variant: 'outline', size: 'sm', onClick: () => {
          search.value = '';
          namespace.selectedIndex = 0;
          renderBookmarks();
          search.focus();
        } }),
      );
      return;
    }
    const palette = { ...DEFAULT_NS_COLORS, ...loadTagSuggestSettings().colors };
    let dragging = -1;
    for (const [index, bm] of items.entries()) {
      const label = bookmarkLabel(bm);
      const move = (from: number, to: number) => {
        moveBookmarkTo(from, to, filter);
        renderBookmarks();
        const row = bmListWrap.children[to];
        const key = to < from ? 'prev' : 'next';
        (row?.querySelector<HTMLButtonElement>(`[data-move="${key}"]:enabled`) ??
          row?.querySelector<HTMLButtonElement>('[data-move]:enabled'))?.focus();
      };
      const step = (delta: -1 | 1) => {
        const target = index + delta;
        const title = delta < 0 ? t('ts.moveEarlier') : t('ts.moveLater');
        return el('button', {
          type: 'button', className: 'ehx-hub-bm-del', title, ariaLabel: title + ' ' + label,
          textContent: delta < 0 ? '←' : '→', dataset: {move: delta < 0 ? 'prev' : 'next'},
          disabled: target < 0 || target >= items.length,
          onClick: () => move(index, target),
        });
      };
      const delBtn = el('button', {
        type: 'button',
        className: 'ehx-hub-bm-del',
        textContent: '×',
        title: t('ts.unpin'),
        ariaLabel: t('ts.unpin') + ' ' + label,
        onClick: () => {
          toggleBookmark(bm.ns, bm.tn);
          refresh();
          const next = bmListWrap.children[Math.min(index, bmListWrap.childElementCount - 1)];
          (next?.querySelector<HTMLButtonElement>('.ehx-hub-bm-copy') ?? importArea).focus();
        },
      });
      const pill = el('span', { className: 'ehx-hub-bm-pill' }, [
        el('button', {
          type: 'button', className: 'ehx-hub-bm-copy', textContent: label,
          title: t('ts.copySearchTag'), ariaLabel: t('ts.copySearchTag') + ' ' + label,
          onClick: () => copy(formatTagForSearch(bm.ns, bm.tn, bm.operator, bm.qualifier)),
        }),
        ...(items.length > 1 ? [step(-1), step(1)] : []),
        delBtn,
      ]);
      pill.draggable = items.length > 1;
      pill.addEventListener('dragstart', e => {
        if (!e.dataTransfer) return;
        dragging = index;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application/x-exdeck-position', String(index));
        pill.dataset.dragging = '1';
      });
      pill.addEventListener('dragover', e => {
        if (dragging < 0 || dragging === index) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        pill.dataset.drop = '1';
      });
      pill.addEventListener('dragleave', e => {
        if (!(e.relatedTarget instanceof Node && pill.contains(e.relatedTarget))) delete pill.dataset.drop;
      });
      pill.addEventListener('dragend', () => {
        dragging = -1;
        delete pill.dataset.dragging;
        bmListWrap.querySelectorAll('[data-drop]').forEach(node => node.removeAttribute('data-drop'));
      });
      pill.addEventListener('drop', e => {
        if (dragging < 0 || dragging === index) return;
        e.preventDefault();
        move(dragging, index);
      });
      const ns = normalizeColorNamespace(bm.ns);
      if (ns && palette[ns]) pill.style.setProperty('--bm-tint', palette[ns]);
      bmListWrap.append(pill);
    }
  };
  const importArea = textarea({
    placeholder: '[{"ns":"female","tn":"mind control"}]',
    rows: 2, ariaLabel: t('ts.importBookmarks'),
  });

  const importBtn = button({
    label: t('tracker.import'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      const count = importBookmarksJson(importArea.value);
      if (count > 0) {
        importArea.value = '';
        search.value = '';
        namespace.selectedIndex = 0;
        refresh();
        toast({ title: `${t('tracker.imported')}: ${count}`, variant: 'success' });
      } else {
        const full = listBookmarks().length >= MAX_BOOKMARKS;
        toast({ title: full ? t('ts.bookmarksFull') : t('ts.nothingImported'), variant: 'warning' });
      }
    },
  });

  const copyBtn = button({
    label: t('ts.copyBookmarks'),
    variant: 'outline',
    size: 'sm',
    onClick: () => copy(exportBookmarksJson()),
  });

  refresh();
  const root = card({
    title: t('ts.bookmarksManage'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        controls, bmListWrap,
        el('div', { className: 'ehx-hub-block' }, [
          el('span', { className: 'ehx-hub-label', textContent: t('ts.importBookmarks') }),
          importArea,
        ]),
        el('div', { className: 'ehx-hub-mod-right' }, [copyBtn, importBtn]),
      ]),
    ],
  });
  return { root, refresh };
}

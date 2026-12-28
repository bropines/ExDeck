import { openCenter } from '../downloadCenter/modal';
import { centerEnabled, centerName } from '../downloadCenter/settings';
import { ICONS } from '../reader/viewerIcons';
import { fetchGDataBatch, getCachedGData, type GDataItem } from '@/core/api';
import { gmCopy } from '@/core/gm';
import { resolveLang, t } from '@/i18n';
import {
  addKitStyles,
  button,
  dialog,
  el,
  emptyState,
  ensureKit,
  tabs,
  textarea,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import {
  clearStore,
  countStore,
  deleteRecord,
  exportStoreText,
  formatRelativeTime,
  importAllJson,
  importStoreText,
  listStoreEntries,
  parseKey,
  type StoreName,
} from './store';

const MODAL_STYLE_ID = 'ehx-tracker-history';
const PAGE_SIZE = 25;
const CLEAR_CONFIRM_MS = 3000;

const MODAL_CSS = `
.__P__-trh-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.__P__-trh-count {
  margin-left: auto;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-trh-import-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
  padding: 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
}

.__P__-trh-import-box[hidden] {
  display: none;
}

.__P__-trh-import-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
}

.__P__-trh-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.__P__-trh-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-card-foreground);
}

.__P__-trh-thumb {
  flex: 0 0 42px;
  width: 42px;
  height: 58px;
  border-radius: 4px;
  object-fit: cover;
  background: var(--__P__-muted);
  border: 1px solid var(--__P__-border);
}

.__P__-trh-info {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.__P__-trh-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--__P__-foreground);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-trh-title:hover {
  text-decoration: underline;
}

.__P__-trh-meta {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-trh-pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 12px;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}
`;

const STORE_LABELS: Record<StoreName, () => string> = {
  visited: () => t('tracker.visited'),
  hidden: () => t('tracker.hidden'),
  downloaded: () => t('tracker.downloaded'),
};

function emitTrackerChanged(): void {
  window.dispatchEvent(new CustomEvent('ehx:tracker-changed'));
}

function buildMetaLine(
  record: { ts: number; lastPage?: number; totalPages?: number },
  meta: GDataItem | null,
): string {
  const parts: string[] = [];
  const rel = formatRelativeTime(record.ts, resolveLang());
  if (rel) parts.push(rel);
  if (record.lastPage !== undefined) {
    parts.push(
      record.totalPages !== undefined
        ? `${record.lastPage}/${record.totalPages}`
        : `p.${record.lastPage}`,
    );
  }
  if (meta) {
    if (meta.category) parts.push(meta.category);
    if (meta.filecount) parts.push(`${meta.filecount}p`);
    if (meta.rating) parts.push(`${meta.rating}`);
    if (meta.uploader) parts.push(meta.uploader);
  }
  return parts.join(' | ');
}

let activeDialog: DialogHandle | null = null;

export function openHistoryModal(initialTab: StoreName = 'visited'): void {
  ensureKit({ mode: 'adopted' });
  addKitStyles(MODAL_STYLE_ID, MODAL_CSS);

  if (activeDialog?.isOpen()) {
    activeDialog.close();
  }

  const pageByStore: Record<StoreName, number> = {
    visited: 0,
    hidden: 0,
    downloaded: 0,
  };
  const renderSeqByStore: Record<StoreName, number> = {
    visited: 0,
    hidden: 0,
    downloaded: 0,
  };
  const clearTimers: Partial<Record<StoreName, number>> = {};
  const clearTabUI: Partial<Record<StoreName, () => void>> = {};

  let tabsRoot: HTMLDivElement | null = null;

  const clearAllTimers = () => {
    for (const store of ['visited', 'hidden', 'downloaded'] as const) {
      const id = clearTimers[store];
      if (id !== undefined) {
        window.clearTimeout(id);
        delete clearTimers[store];
      }
    }
  };

  const updateTabLabels = () => {
    if (!tabsRoot) return;
    const triggers = tabsRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    const order: readonly StoreName[] = ['visited', 'hidden', 'downloaded'];
    order.forEach((store, idx) => {
      const trigger = triggers[idx];
      if (trigger) {
        trigger.textContent = `${STORE_LABELS[store]()} (${countStore(store)})`;
      }
    });
  };

  const buildStorePanel = (store: StoreName): HTMLElement => {
    const container = el('div', { className: 'ehx-trh-panel' });
    const countLabel = el('span', { className: 'ehx-trh-count' });
    const listWrap = el('div', { className: 'ehx-trh-list' });
    const pagerWrap = el('div', { className: 'ehx-trh-pager' });

    const importInput = textarea({
      rows: 4,
      placeholder: 'gid.token:ts; | /g/12345/abcdef/ | JSON',
    });
    const importBox = el('div', { className: 'ehx-trh-import-box', hidden: true }, [
      importInput,
      el('div', { className: 'ehx-trh-import-actions' }, [
        button({
          label: t('common.close'),
          variant: 'ghost',
          size: 'sm',
          onClick: () => {
            importBox.hidden = true;
          },
        }),
        button({
          label: t('tracker.import'),
          size: 'sm',
          onClick: () => {
            const raw = importInput.value.trim();
            if (!raw) return;
            let imported = 0;
            if (raw.startsWith('{')) {
              const counts = importAllJson(raw);
              imported = counts.visited + counts.hidden + counts.downloaded;
            } else {
              imported = importStoreText(store, raw);
            }
            toast({
              title: `${t('tracker.imported')}: ${imported}`,
              variant: imported > 0 ? 'success' : 'warning',
            });
            importInput.value = '';
            importBox.hidden = true;
            updateTabLabels();
            renderList();
            emitTrackerChanged();
          },
        }),
      ]),
    ]);

    let clearArmed = false;
    const clearBtn = button({
      label: t('tracker.clear'),
      variant: 'outline',
      size: 'sm',
      onClick: () => {
        if (!clearArmed) {
          clearArmed = true;
          clearBtn.textContent = `${t('tracker.clear')}?`;
          clearBtn.classList.add('ehx-ui-btn--destructive');
          clearBtn.classList.remove('ehx-ui-btn--outline');
          const timerId = clearTimers[store];
          if (timerId !== undefined) window.clearTimeout(timerId);
          clearTimers[store] = window.setTimeout(() => {
            clearArmed = false;
            delete clearTimers[store];
            clearBtn.textContent = t('tracker.clear');
            clearBtn.classList.remove('ehx-ui-btn--destructive');
            clearBtn.classList.add('ehx-ui-btn--outline');
          }, CLEAR_CONFIRM_MS);
          return;
        }
        const timerId = clearTimers[store];
        if (timerId !== undefined) {
          window.clearTimeout(timerId);
          delete clearTimers[store];
        }
        clearArmed = false;
        clearBtn.textContent = t('tracker.clear');
        clearBtn.classList.remove('ehx-ui-btn--destructive');
        clearBtn.classList.add('ehx-ui-btn--outline');
        clearStore(store);
        pageByStore[store] = 0;
        toast({ title: t('tracker.cleared'), variant: 'success' });
        updateTabLabels();
        renderList();
        emitTrackerChanged();
      },
    });

    const toolbar = el('div', { className: 'ehx-trh-toolbar' }, [
      button({
        label: t('tracker.export'),
        variant: 'outline',
        size: 'sm',
        onClick: () => {
          const text = exportStoreText(store);
          if (gmCopy(text)) {
            toast({ title: t('common.copied'), variant: 'success' });
          } else {
            importInput.value = text;
            importBox.hidden = false;
            importInput.focus();
            importInput.select();
          }
        },
      }),
      button({
        label: t('tracker.import'),
        variant: 'outline',
        size: 'sm',
        onClick: () => {
          importBox.hidden = !importBox.hidden;
          if (!importBox.hidden) importInput.focus();
        },
      }),
      clearBtn,
      countLabel,
    ]);

    const renderList = () => {
      const seq = ++renderSeqByStore[store];
      const allEntries = listStoreEntries(store);
      const total = allEntries.length;
      const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      if (pageByStore[store] >= totalPages) {
        pageByStore[store] = totalPages - 1;
      }
      const currentPage = pageByStore[store];
      countLabel.textContent = String(total);
      listWrap.replaceChildren();
      pagerWrap.replaceChildren();

      if (total === 0) {
        listWrap.appendChild(
          emptyState({
            title: t('tracker.emptyTitle'),
            description: t('tracker.noRecords'),
          }),
        );
        return;
      }

      const slice = allEntries.slice(
        currentPage * PAGE_SIZE,
        (currentPage + 1) * PAGE_SIZE,
      );

      const rowRefs = new Map<
        string,
        {
          thumb: HTMLImageElement;
          title: HTMLAnchorElement;
          meta: HTMLDivElement;
          record: { ts: number; lastPage?: number; totalPages?: number };
        }
      >();
      const missingEntries: Array<{ gid: number; token: string }> = [];

      for (const { key, record } of slice) {
        const parsed = parseKey(key);
        if (!parsed) continue;
        const cached = getCachedGData(parsed.gid, parsed.token);

        const thumb = el('img', {
          className: 'ehx-trh-thumb',
          alt: '',
          loading: 'lazy',
        });
        if (cached?.thumb) {
          thumb.src = cached.thumb;
        }

        const titleLink = el('a', {
          className: 'ehx-trh-title',
          href: `${location.origin}/g/${parsed.gid}/${parsed.token}/`,
          target: '_blank',
          rel: 'noopener noreferrer',
          textContent: cached?.title || key,
        });
        if (cached?.title_jpn) {
          titleLink.title = cached.title_jpn;
        }

        const metaDiv = el('div', {
          className: 'ehx-trh-meta',
          textContent: buildMetaLine(record, cached),
        });

        const delBtn = button({
          label: t('tracker.delete'),
          variant: 'ghost',
          size: 'sm',
          onClick: () => {
            deleteRecord(store, key);
            updateTabLabels();
            renderList();
            emitTrackerChanged();
          },
        });

        const row = el('div', { className: 'ehx-trh-row' }, [
          thumb,
          el('div', { className: 'ehx-trh-info' }, [titleLink, metaDiv]),
          delBtn,
        ]);
        if(centerEnabled('history')){
          const download=button({size:'icon',variant:'outline',onClick:()=>{
            if(!centerEnabled('history'))return;
            activeDialog?.close();
            openCenter([new URL(titleLink.href)],titleLink.textContent===key?'':titleLink.textContent??'');
          }});
          download.setAttribute('aria-label',centerName());
          download.title=centerName();
          download.append(ICONS.download());
          delBtn.before(download);
        }
        listWrap.appendChild(row);
        rowRefs.set(key, { thumb, title: titleLink, meta: metaDiv, record });

        if (!cached) {
          missingEntries.push({ gid: parsed.gid, token: parsed.token });
        }
      }

      if (totalPages > 1) {
        pagerWrap.append(
          button({
            label: t('ap.prev'),
            variant: 'outline',
            size: 'sm',
            disabled: currentPage === 0,
            onClick: () => {
              pageByStore[store] = Math.max(0, currentPage - 1);
              renderList();
            },
          }),
          el('span', { textContent: `${currentPage + 1} / ${totalPages}` }),
          button({
            label: t('ap.next'),
            variant: 'outline',
            size: 'sm',
            disabled: currentPage >= totalPages - 1,
            onClick: () => {
              pageByStore[store] = Math.min(totalPages - 1, currentPage + 1);
              renderList();
            },
          }),
        );
      }

      if (missingEntries.length > 0) {
        void fetchGDataBatch(missingEntries)
          .then((fetched) => {
            if (seq !== renderSeqByStore[store]) return;
            if (!activeDialog?.isOpen()) return;
            for (const [key, meta] of fetched) {
              const ref = rowRefs.get(key);
              if (!ref) continue;
              if (meta.thumb) ref.thumb.src = meta.thumb;
              if (meta.title) ref.title.textContent = meta.title;
              if (meta.title_jpn) ref.title.title = meta.title_jpn;
              ref.meta.textContent = buildMetaLine(ref.record, meta);
            }
          })
          .catch(() => {
            // Keep key fallback display on API errors
          });
      }
    };

    clearTabUI[store] = renderList;
    container.append(toolbar, importBox, listWrap, pagerWrap);
    renderList();
    return container;
  };

  tabsRoot = tabs({
    value: initialTab,
    ariaLabel: t('tracker.history'),
    items: [
      {
        value: 'visited',
        label: `${STORE_LABELS.visited()} (${countStore('visited')})`,
        content: () => buildStorePanel('visited'),
      },
      {
        value: 'hidden',
        label: `${STORE_LABELS.hidden()} (${countStore('hidden')})`,
        content: () => buildStorePanel('hidden'),
      },
      {
        value: 'downloaded',
        label: `${STORE_LABELS.downloaded()} (${countStore('downloaded')})`,
        content: () => buildStorePanel('downloaded'),
      },
    ],
    onChange: (value) => {
      const store = value as StoreName;
      clearTabUI[store]?.();
    },
  });

  const handle = dialog({
    title: t('tracker.history'),
    size: 'lg',
    content: [tabsRoot],
    onClose: () => {
      clearAllTimers();
      if (activeDialog === handle) {
        activeDialog = null;
      }
    },
  });
  activeDialog = handle;
  handle.open();
}

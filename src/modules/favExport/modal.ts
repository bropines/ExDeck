import { gmCopy } from '@/core/gm';
import { detectSite } from '@/core/router';
import { resolveLang, t } from '@/i18n';
import { favoriteTagStats } from './tagStats';
import { favoriteLibrary } from './libraryPanel';
import {
  addKitStyles,
  alert,
  button,
  dialog,
  el,
  ensureKit,
  isSwitchOn,
  progress,
  select,
  setProgress,
  switchControl,
  textarea,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import { crawlFavorites, type CrawlProgress } from './crawler';
import {
  formatAsCsv,
  formatAsJson,
  formatAsTxt,
  triggerFileDownload,
  type ExportedFavorite,
} from './formatters';

const STYLE_ID = 'ehx-fav-export';
const PAGINATED_QUERY_RE = /[?&](page|prev|next|jump)=/i;

const MODAL_CSS = `
.__P__-favexp-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-favexp-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.__P__-favexp-field {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-favexp-select {
  width: 112px;
}

.__P__-favexp-switch-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--__P__-foreground);
  cursor: pointer;
  user-select: none;
}

.__P__-favexp-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-favexp-log {
  height: 110px;
  overflow-y: auto;
  padding: 8px 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-muted);
  color: var(--__P__-foreground);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.45;
  box-sizing: border-box;
}

.__P__-favexp-log-line {
  white-space: pre-wrap;
  word-break: break-word;
}

.__P__-favexp-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  line-height: 1.4;
}

.__P__-favexp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  width: 100%;
}

.__P__-favexp-footer-spacer {
  flex: 1 1 auto;
}
`;

let activeDialog: DialogHandle | null = null;
let activeAbort: AbortController | null = null;
let copiedTimer: number | null = null;

function clearCopiedTimer(): void {
  if (copiedTimer !== null) {
    window.clearTimeout(copiedTimer);
    copiedTimer = null;
  }
}

function makeFilename(ext: string): string {
  const site = detectSite();
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  return `${site}-favorites-${stamp}.${ext}`;
}

function formatTimestamp(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function closeFavExportModal(): void {
  clearCopiedTimer();
  if (activeAbort) {
    activeAbort.abort();
    activeAbort = null;
  }
  if (activeDialog) {
    const handle = activeDialog;
    activeDialog = null;
    if (handle.isOpen()) {
      handle.close();
    }
  }
}

export function openFavExportModal(): void {
  if (activeDialog && activeDialog.isOpen()) {
    return;
  }

  ensureKit({ mode: 'adopted' });
  addKitStyles(STYLE_ID, MODAL_CSS);

  let results: ExportedFavorite[] = [];
  const ru = resolveLang() === 'ru';
  const library = favoriteLibrary(ru);
  const stats = document.createElement('details');
  stats.hidden = true;
  const summary = document.createElement('summary');
  summary.style.cursor = 'pointer';
  summary.textContent = ru ? 'Частые теги' : 'Top tags';
  const statsBody = el('div');
  stats.append(summary, statsBody);
  stats.ontoggle = () => {
    if (!stats.open || !results.length) return;
    const { tagged, ranks } = favoriteTagStats(results);
    statsBody.replaceChildren(el('p', { textContent: tagged
      ? (ru ? 'Галерей с видимыми тегами' : 'Galleries with visible tags') + ' · ' + tagged + ' / ' + results.length
      : (ru ? 'Включите режим Extended, чтобы видеть теги.' : 'Use Extended view to include tags.') }));
    if (!tagged) return;
    const rows = el('div');
    rows.style.cssText = 'display:grid;grid-template-columns:1fr auto;gap:6px 12px;max-height:200px;overflow:auto;overflow-wrap:anywhere';
    const show = (group: string) => {
      rows.replaceChildren();
      for (const [tag, count] of ranks.filter(([tag]) => !group || tag.startsWith(group + ':')).slice(0,20)) {
        rows.append(el('span', { textContent:tag }), el('strong',{textContent:String(count)}));
      }
    };
    const groups = [...new Set(ranks.map(([tag]) => tag.split(':')[0]!))].sort();
    const filter = select({
      options:[{value:'',label:ru ? 'Все группы' : 'All namespaces'}, ...groups.map(value => ({value, label:value}))],
      value:'', onChange:show,
    });
    filter.setAttribute('aria-label', ru ? 'Группа тегов' : 'Tag namespace');
    statsBody.append(filter, rows);
    show('');
  };
  let includeTitles = true;
  let running = false;

  const isPaginated = PAGINATED_QUERY_RE.test(location.search);

  const warnBanner = isPaginated
    ? alert({
        variant: 'warning',
        title: t('fav.warnOffset'),
      })
    : null;

  const startStopBtn = button({
    label: t('fav.start'),
    variant: 'default',
    size: 'sm',
  });

  const delaySelect = select({
    className: 'ehx-favexp-select',
    ariaLabel: t('fav.delay'),
    value: '2000',
    options: [
      { value: '1500', label: '1500 ms' },
      { value: '2000', label: '2000 ms' },
      { value: '3000', label: '3000 ms' },
      { value: '5000', label: '5000 ms' },
    ],
  });

  const hideSwitch = switchControl({
    id: 'ehx-favexp-hide-table',
    checked: false,
    ariaLabel: t('fav.hideTable'),
  });

  const hideLabel = el('label', { className: 'ehx-favexp-switch-label' }, [
    hideSwitch,
    el('span', { textContent: t('fav.hideTable') }),
  ]);

  const progressBar = progress({
    value: 0,
    max: 100,
    ariaLabel: t('fav.title'),
  });

  const statusText = el('span', { textContent: t('fav.idle') });
  const counterText = el('span', { textContent: `0 ${t('fav.pages')} / 0 ${t('fav.items')}` });

  const logBox = el('div', { className: 'ehx-favexp-log' });
  logBox.setAttribute('role', 'log');
  logBox.setAttribute('aria-live', 'polite');

  const previewArea = textarea({
    rows: 10,
    readOnly: true,
    resize: 'vertical',
    className: 'ehx-favexp-preview',
    placeholder: t('fav.idle'),
    ariaLabel: t('fav.title'),
  });

  const toggleTitlesBtn = button({
    label: t('fav.toggleTitles'),
    variant: 'outline',
    size: 'sm',
    disabled: true,
  });

  const copyBtn = button({
    label: t('common.copy'),
    variant: 'secondary',
    size: 'sm',
    disabled: true,
  });

  const txtBtn = button({
    label: t('fav.downloadTxt'),
    variant: 'default',
    size: 'sm',
    disabled: true,
  });

  const jsonBtn = button({
    label: t('fav.downloadJson'),
    variant: 'default',
    size: 'sm',
    disabled: true,
  });

  const csvBtn = button({
    label: t('fav.downloadCsv'),
    variant: 'default',
    size: 'sm',
    disabled: true,
  });

  function appendLog(message: string): void {
    const line = el('div', {
      className: 'ehx-favexp-log-line',
      textContent: `[${formatTimestamp()}] ${message}`,
    });
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
  }

  function refreshOutputs(): void {
    const hasItems = results.length > 0;
    previewArea.value = hasItems ? formatAsTxt(results, includeTitles) : '';
    toggleTitlesBtn.disabled = !hasItems;
    copyBtn.disabled = !hasItems;
    txtBtn.disabled = !hasItems;
    jsonBtn.disabled = !hasItems;
    csvBtn.disabled = !hasItems;
  }

  function updateButtonState(isRunning: boolean): void {
    running = isRunning;
    delaySelect.disabled = isRunning;
    hideSwitch.disabled = isRunning;
    startStopBtn.textContent = '';
    startStopBtn.appendChild(
      el('span', { textContent: isRunning ? t('fav.stop') : t('fav.start') }),
    );
    startStopBtn.className = isRunning
      ? 'ehx-ui-btn ehx-ui-btn--destructive ehx-ui-btn--size-sm'
      : 'ehx-ui-btn ehx-ui-btn--default ehx-ui-btn--size-sm';
  }

  function handleProgress(p: CrawlProgress): void {
    counterText.textContent = `${p.page} ${t('fav.pages')} / ${p.itemsCount} ${t('fav.items')}`;
    appendLog(p.message);

    if (p.phase === 'running' || p.phase === 'retrying') {
      statusText.textContent = `${t('fav.running')}...`;
      setProgress(progressBar, null);
    } else if (p.phase === 'done') {
      statusText.textContent = t('fav.done');
      setProgress(progressBar, p.itemsCount > 0 ? 100 : 0);
      if (p.itemsCount === 0) {
        appendLog(t('fav.noHits'));
      }
    } else if (p.phase === 'stopped') {
      statusText.textContent = t('fav.stopped');
      setProgress(progressBar, 0);
    } else if (p.phase === 'error') {
      statusText.textContent = p.message;
      setProgress(progressBar, 0);
    }
  }

  function startCrawl(): void {
    if (running) return;
    results = [];
    stats.open = false;
    stats.hidden = true;
    statsBody.replaceChildren();
    logBox.textContent = '';
    refreshOutputs();

    const controller = new AbortController();
    activeAbort = controller;
    updateButtonState(true);
    setProgress(progressBar, null);

    const parsedDelay = Number.parseInt(delaySelect.value, 10);
    const delayMs = Number.isFinite(parsedDelay) ? parsedDelay : 1500;
    const hideTable = isSwitchOn(hideSwitch);

    void crawlFavorites({
      startUrl: location.href,
      delayMs,
      hideTable,
      signal: controller.signal,
      onProgress: handleProgress,
      onItems: (items) => {
        results = items.slice();
        refreshOutputs();
      },
    }).finally(() => {
      if (activeAbort === controller) {
        activeAbort = null;
      }
      updateButtonState(false);
      stats.hidden = !results.length;
      if (results.length) library.useExport(results);
    });
  }

  function stopCrawl(): void {
    if (activeAbort) {
      activeAbort.abort();
    }
  }

  startStopBtn.addEventListener('click', () => {
    if (running) {
      stopCrawl();
    } else {
      startCrawl();
    }
  });

  toggleTitlesBtn.addEventListener('click', () => {
    includeTitles = !includeTitles;
    refreshOutputs();
  });

  copyBtn.addEventListener('click', () => {
    if (results.length === 0) return;
    const ok = gmCopy(formatAsTxt(results, includeTitles));
    if (ok) {
      toast({ title: t('common.copied'), duration: 2000 });
      clearCopiedTimer();
      copyBtn.textContent = '';
      copyBtn.appendChild(el('span', { textContent: t('common.copied') }));
      copiedTimer = window.setTimeout(() => {
        copiedTimer = null;
        copyBtn.textContent = '';
        copyBtn.appendChild(el('span', { textContent: t('common.copy') }));
      }, 1500);
    }
  });

  txtBtn.addEventListener('click', () => {
    if (results.length === 0) return;
    triggerFileDownload(
      makeFilename('txt'),
      formatAsTxt(results, includeTitles),
      'text/plain;charset=utf-8',
    );
  });

  jsonBtn.addEventListener('click', () => {
    if (results.length === 0) return;
    triggerFileDownload(
      makeFilename('json'),
      formatAsJson(results, detectSite()),
      'application/json;charset=utf-8',
    );
  });

  csvBtn.addEventListener('click', () => {
    if (results.length === 0) return;
    triggerFileDownload(
      makeFilename('csv'),
      formatAsCsv(results),
      'text/csv;charset=utf-8',
    );
  });

  const body = el('div', { className: 'ehx-favexp-stack' }, [
    warnBanner,
    el('div', { className: 'ehx-favexp-controls' }, [
      startStopBtn,
      el('div', { className: 'ehx-favexp-field' }, [
        el('span', { textContent: t('fav.delay') }),
        delaySelect,
      ]),
      hideLabel,
    ]),
    progressBar,
    el('div', { className: 'ehx-favexp-status' }, [statusText, counterText]),
    logBox,
    library.panel,
    stats,
    previewArea,
  ]);

  const footerRow = el('div', { className: 'ehx-favexp-footer' }, [
    toggleTitlesBtn,
    el('div', { className: 'ehx-favexp-footer-spacer' }),
    copyBtn,
    txtBtn,
    jsonBtn,
    csvBtn,
  ]);

  const handle = dialog({
    title: t('fav.title'),
    size: 'lg',
    content: body,
    footer: [footerRow],
    onClose: () => {
      clearCopiedTimer();
      if (activeAbort) {
        activeAbort.abort();
        activeAbort = null;
      }
      if (activeDialog === handle) {
        activeDialog = null;
      }
    },
  });

  activeDialog = handle;
  handle.open();
}

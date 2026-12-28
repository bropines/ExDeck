import {
  extractGidToken,
  fetchGDataBatch,
  getCachedGData,
  parseRatingSprite,
  type GDataItem,
} from '@/core/api';
import { archiveQueueButton } from '../reader/archiveQueue';
import { LIST_OPTION_CSS } from './listOptions';
import { createShelf } from './shelf';
import { readStored, writeStored } from '@/core/storage';
import { isRateLimited } from '@/core/queue';
import { isGalleryListLike } from '@/core/router';
import type { EhxModule, ModuleContext } from '@/core/types';
import { resolveLang, t } from '@/i18n';
import {
  addKitStyles,
  button,
  el,
  ensureKit,
  getKitRoot,
  kitScope,
  toast,
} from '@/ui/kit';
import {
  evaluateGalleryFilter,
  loadTrackerSettings,
  saveTrackerSettings,
  type GalleryEvalMeta,
  type TrackerSettings,
} from './filters';
import { openHistoryModal } from './historyModal';
import {
  countStore,
  formatRelativeTime,
  getVisit,
  isDownloaded,
  isHidden,
  isVisited,
  markDownloaded,
  markVisited,
  toggleHidden,
} from './store';

export * from './store';
export * from './filters';
export * from './historyModal';

const KIT_STYLE_ID = 'ehx-tracker-kit';
const PAGE_STYLE_ID = 'ehx-tracker-page-styles';
const MUTATION_DEBOUNCE_MS = 180;
const HOVER_DELAY_MS = 450;
const BATCH_OPEN_LIMIT = 5;
const BATCH_OPEN_INTERVAL_MS = 1800;
const VIEWPORT_PAD = 12;

const TRACKER_KIT_CSS = `
.__P__-tr-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  margin: 6px auto;
  padding: 4px 10px;
  width: 100%;
  max-width: 1220px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-card-foreground);
  font-family: var(--__P__-font);
  font-size: 11px;
  box-sizing: border-box;
}

.__P__-tr-bar[hidden] {
  display: none;
}

.__P__-tr-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  color: var(--__P__-muted-foreground);
  margin-right: auto;
}

.__P__-tr-stat strong {
  color: var(--__P__-foreground);
  font-weight: 600;
}

.__P__-tr-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.__P__-tr-actions [hidden] {
  display: none !important;
}
@media (max-width:760px) {
  .__P__-tr-bar { padding:8px; }
  .__P__-tr-stats { width:100%; justify-content:space-between; gap:4px; }
  .__P__-tr-actions {
    display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); width:100%; gap:5px;
  }
  .__P__-tr-actions button.__P__-ui-btn {
    min-width:0; height:auto; min-height:34px; padding:4px 3px;
    white-space:normal; line-height:1.2; overflow-wrap:anywhere; text-align:center;
  }
  .__P__-tr-actions button.__P__-ui-btn > span { min-width:0; white-space:normal; }
}
@media (max-width:359px) {
  .__P__-tr-actions { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
.__P__-tr-shelf .__P__-ui-seg {
  display:flex; flex-wrap:wrap; height:auto; min-width:0; width:100%; overflow:clip;
}
.__P__-tr-shelf .__P__-ui-seg__item {
  padding:4px 6px; min-height:30px; height:auto; font-size:13px;
}
.__P__-tr-shelf .__P__-ui-btn {
  max-width:100%; min-width:0; min-height:32px; height:auto;
  padding-block:6px; overflow-wrap:anywhere; white-space:normal; line-height:1.25;
}
@media (max-width:620px) {
  .__P__-tr-shelf > .__P__-ui-seg {
    display:grid; grid-template-columns:repeat(3,minmax(0,1fr));
  }
  .__P__-tr-shelf .__P__-ui-seg__item { padding:4px 2px; font-size:12px; }
}
@media (max-width:409px) {
  .__P__-tr-shelf > .__P__-ui-seg { grid-template-columns:repeat(2,minmax(0,1fr)); }
}

.__P__-tr-preview {
  position: fixed;
  z-index: 85;
  width: 360px;
  max-width: 420px;
  max-height: 360px;
  overflow-y: auto;
  padding: 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-popover);
  color: var(--__P__-popover-foreground);
  box-shadow: var(--__P__-shadow);
  font-family: var(--__P__-font);
  font-size: 12px;
  line-height: 1.4;
  pointer-events: none;
  box-sizing: border-box;
}

.__P__-tr-preview[hidden] {
  display: none;
}

.__P__-tr-pv-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--__P__-foreground);
  margin-bottom: 2px;
  word-break: break-word;
}

.__P__-tr-pv-jp {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  margin-bottom: 6px;
  word-break: break-word;
}

.__P__-tr-pv-meta {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  padding-bottom: 6px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--__P__-border);
}

.__P__-tr-pv-groups {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.__P__-tr-pv-group {
  display: flex;
  align-items: flex-start;
  gap: 6px;
}

.__P__-tr-pv-ns {
  flex: 0 0 64px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--__P__-muted-foreground);
  padding-top: 2px;
}

.__P__-tr-pv-tags {
  flex: 1 1 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.__P__-tr-pv-tag {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 11px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-secondary-foreground);
}

.__P__-tr-pv-tag--female {
  border-color: rgba(244, 114, 182, 0.35);
  background: rgba(244, 114, 182, 0.14);
  color: #f9a8d4;
}

.__P__-tr-pv-tag--male {
  border-color: rgba(96, 165, 250, 0.35);
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
}

.__P__-tr-pv-tag--artist,
.__P__-tr-pv-tag--group {
  border-color: rgba(251, 191, 36, 0.35);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
}

.__P__-tr-pv-tag--parody,
.__P__-tr-pv-tag--character {
  border-color: rgba(167, 139, 250, 0.35);
  background: rgba(167, 139, 250, 0.14);
  color: #c4b5fd;
}

.__P__-tr-pv-tag--language {
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
}

.__P__-tr-pv-tag--mixed {
  border-color: rgba(251, 146, 60, 0.35);
  background: rgba(251, 146, 60, 0.14);
  color: #fdba74;
}
`;

const PAGE_CSS = LIST_OPTION_CSS + `
.ehx-tr-soft {
  opacity: 0.22 !important;
  transition: opacity 150ms ease;
}

.ehx-tr-soft:hover, .ehx-tr-soft:focus-within {
  opacity: 0.85 !important;
}

.ehx-tr-hard {
  display: none !important;
}

.ehx-tr-visited {
  box-shadow: inset 3px 0 0 var(--ehx-link, #3b82f6);
}

.ehx-tr-down {
  box-shadow: inset 3px 0 0 var(--ehx-success, #22c55e);
}

.ehx-tr-visited.ehx-tr-down {
  box-shadow: inset 3px 0 0 var(--ehx-success, #22c55e);
}

.ehx-tr-meta {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-left: 4px;
  margin-top: 6px;
  vertical-align: middle;
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 10px;
  line-height: 1;
}

.ehx-tr-sel-cb {
  width: 14px;
  height: 14px;
  margin: 0 2px 0 0;
  cursor: pointer;
  accent-color: var(--ehx-primary, #3b82f6);
}

html[data-ehx-ui] .ehx-tr-meta > input.ehx-tr-sel-cb:checked {
  background-color:var(--ehx-primary)!important; border-color:var(--ehx-primary)!important;
}
@media (max-width:760px) {
  html[data-ehx-ui] .ehx-tr-meta > input.ehx-tr-sel-cb {
    min-width:20px; min-height:20px;
  }
}
.ehx-tr-sel-cb[hidden], .ehx-tr-meta:not(:has(> :not([hidden]))) {
  display: none !important;
}

.ehx-tr-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 5px;
  border-radius: 3px;
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
}

.ehx-tr-badge[hidden] {
  display: none;
}

.ehx-tr-badge--visited {
  border-color: color-mix(in srgb, var(--ehx-link, #3b82f6) 45%, transparent);
  background: color-mix(in srgb, var(--ehx-link, #3b82f6) 18%, transparent);
  color: var(--ehx-link, #93c5fd);
}

.ehx-tr-badge--down {
  border-color: color-mix(in srgb, var(--ehx-success, #22c55e) 45%, transparent);
  background: color-mix(in srgb, var(--ehx-success, #22c55e) 18%, transparent);
  color: var(--ehx-success, #86efac);
}

button.ehx-tr-hide-btn {
  display:inline-grid;
  place-items:center;
  vertical-align:middle;
  box-sizing:border-box;
  width:28px;
  height:28px;
  padding:0;
  border-radius:6px;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
  font-family: inherit;
  font-size: 10px;
  line-height: 1;
  cursor: pointer;
}
.ehx-tr-hide-btn svg { pointer-events:none; display:block; }
.ehx-tr-hide-btn[aria-pressed="false"] .ehx-eye-off,
.ehx-tr-hide-btn[aria-pressed="true"] .ehx-eye { display:none; }
:is(.gl2e,.gl1t):has(> .ehx-tr-hide-btn) { position:relative; }
:is(.gl2e,.gl1t) > .ehx-tr-hide-btn {
  position:absolute; top:8px; right:8px; z-index:2;
}
@media (min-width:761px) {
  .gl2e:has(> .ehx-tr-hide-btn) .gl4e { padding-right:44px !important; }
}
@media (max-width:760px) {
  /* The end of an extended row may be outside the horizontal scrollport. */
  .gl1e + .gl2e > button.ehx-tr-hide-btn { right:calc(100% + 12px); }
}

.ehx-tr-hide-btn:hover {
  background: var(--ehx-accent, #3f3f46);
  border-color: var(--ehx-ring, #a1a1aa);
  color: var(--ehx-foreground, #ffffff);
}
`;

const PAGE_COUNT_RE = /(\d+)\s*pages?/i;

function extractKeyFromUrlOrParams(rawUrl: string): string | null {
  const fromPath = extractGidToken(rawUrl);
  if (fromPath) return fromPath.key;
  try {
    const parsed = new URL(rawUrl, location.origin);
    const gidStr = parsed.searchParams.get('gid');
    const token = parsed.searchParams.get('t') ?? parsed.searchParams.get('token');
    if (gidStr && token) {
      const gid = Number.parseInt(gidStr, 10);
      if (Number.isFinite(gid) && gid > 0 && /^[a-f0-9]+$/i.test(token)) {
        return `${gid}.${token.toLowerCase()}`;
      }
    }
  } catch {
    // Ignore malformed URL
  }
  return null;
}

function getGalleryCards(root: Document | Element = document): HTMLElement[] {
  const cards: HTMLElement[] = [];
  const tables = root.querySelectorAll('.itg');
  for (const table of tables) {
    if (table.matches('div.itg.gld')) {
      for (const node of table.querySelectorAll<HTMLElement>(':scope > div.gl1t')) {
        cards.push(node);
      }
    } else if (
      table.matches('table.itg.gltm') ||
      table.matches('table.itg.gltc') ||
      table.matches('table.itg.glte')
    ) {
      for (const row of table.querySelectorAll<HTMLElement>('tr')) {
        if (row.querySelector('th')) continue;
        cards.push(row);
      }
    }
  }
  return cards;
}

function getCardAnchor(card: HTMLElement): HTMLAnchorElement | null {
  return (
    card.querySelector<HTMLAnchorElement>('.glname a[href*="/g/"]') ??
    card.querySelector<HTMLAnchorElement>('.gl3m a[href*="/g/"]') ??
    card.querySelector<HTMLAnchorElement>('.gl3e a[href*="/g/"]') ??
    card.querySelector<HTMLAnchorElement>('a[href*="/g/"]')
  );
}

function getBadgeMountTarget(card: HTMLElement, anchor: HTMLAnchorElement): HTMLElement {
  return (
    card.querySelector<HTMLElement>('.gl3e') ??
    card.querySelector<HTMLElement>('.gl5t') ??
    card.querySelector<HTMLElement>('.gl4t') ??
    card.querySelector<HTMLElement>('.gl3m') ??
    card.querySelector<HTMLElement>('.glname') ??
    card.querySelector<HTMLElement>('.gl2e') ??
    anchor.parentElement ??
    card
  );
}

function extractCardMeta(card: HTMLElement, key: string): GalleryEvalMeta {
  const titleEl = card.querySelector('.glink');
  const title = (titleEl?.textContent ?? getCardAnchor(card)?.textContent ?? '').trim();

  const uploaderEl = card.querySelector(
    '.gl4m a, .gl5c a, .gl4c a, .gl3e a[href*="/uploader/"], a[href*="/uploader/"]',
  );
  const uploader = (uploaderEl?.textContent ?? '').trim();

  const tags: string[] = [];
  const tagNodes = card.querySelectorAll('.gt, .gtl, .gtw');
  for (const node of tagNodes) {
    const attrTitle = node.getAttribute('title');
    if (attrTitle && attrTitle.includes(':')) {
      tags.push(attrTitle.trim());
    } else if (node.textContent) {
      tags.push(node.textContent.trim());
    }
  }

  let pages = 0;
  const pageCandidates = card.querySelectorAll('.gl3t, .gl5t, .gl4c, .gl5e, .gl3e, .gl4m, td');
  for (const cell of pageCandidates) {
    const m = PAGE_COUNT_RE.exec(cell.textContent ?? '');
    if (m && m[1]) {
      const n = Number.parseInt(m[1], 10);
      if (Number.isFinite(n) && n > 0) {
        pages = n;
        break;
      }
    }
  }

  const starEl = card.querySelector<HTMLElement>('.ir');
  const rating = starEl ? parseRatingSprite(starEl.style.backgroundPosition || '') : null;

  return {
    key,
    title,
    uploader,
    tags,
    pages,
    rating,
    isVisited: isVisited(key),
    isHidden: isHidden(key),
  };
}

function groupTagsByNamespace(tags: readonly string[]): Array<[string, string[]]> {
  const groups = new Map<string, string[]>();
  for (const raw of tags) {
    const idx = raw.indexOf(':');
    const ns = idx >= 0 ? raw.slice(0, idx) : 'misc';
    const val = idx >= 0 ? raw.slice(idx + 1) : raw;
    let bucket = groups.get(ns);
    if (!bucket) {
      bucket = [];
      groups.set(ns, bucket);
    }
    bucket.push(val);
  }
  return Array.from(groups.entries());
}

let activeCleanup: (() => void) | null = null;
let activeRefresh: (() => void) | null = null;

export function refreshTrackerUI(): void {
  activeRefresh?.();
}

function mountListTracker(): () => void {
  ensureKit({ mode: 'adopted' });
  addKitStyles(KIT_STYLE_ID, TRACKER_KIT_CSS);

  let pageStyle = document.getElementById(PAGE_STYLE_ID) as HTMLStyleElement | null;
  if (!pageStyle) {
    pageStyle = el('style', { id: PAGE_STYLE_ID, textContent: PAGE_CSS });
    (document.head ?? document.documentElement).appendChild(pageStyle);
  }

  const firstItg = document.querySelector<HTMLElement>('.itg');
  const statsVisited = el('strong', { textContent: String(countStore('visited')) });
  const statsHidden = el('strong', { textContent: String(countStore('hidden')) });
  const statsFiltered = el('strong', { textContent: '0' });

  let filteredOnPage = 0;
  let isScanning = false;
  let mutationTimer: number | null = null;
  let hoverTimer: number | null = null;
  let hoveredCard: HTMLElement | null = null;
  let hoveredKey: string | null = null;
  let previewSeq = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  const batchTimers = new Set<number>();

  const hideVisitedBtn = button({
    label: '',
    size: 'sm',
    variant: 'outline',
    onClick: () => {
      const s = loadTrackerSettings();
      saveTrackerSettings({ hideVisited: !s.hideVisited });
      scanAndRender();
    },
  });

  const showHiddenBtn = button({
    label: '',
    size: 'sm',
    variant: 'outline',
    onClick: () => {
      const s = loadTrackerSettings();
      saveTrackerSettings({ showHidden: !s.showHidden });
      scanAndRender();
    },
  });

  const filtersBtn = button({
    label: '',
    size: 'sm',
    variant: 'outline',
    onClick: () => {
      const s = loadTrackerSettings();
      saveTrackerSettings({ filtersEnabled: !s.filtersEnabled });
      scanAndRender();
    },
  });

  const historyBtn = button({
    label: t('tracker.history'),
    size: 'sm',
    variant: 'outline',
    onClick: () => openHistoryModal('visited'),
  });

  let selectMode = false;
  const selectedKeys = new Set<string>();
  let lastSelectedKey: string | null = null;

  const selectBtn = button({
    label: t('tracker.selectMode'),
    size: 'sm',
    variant: 'outline',
    onClick: () => {
      selectMode = !selectMode;
      if (!selectMode) {
        selectedKeys.clear();
        lastSelectedKey = null;
      }
      scanAndRender();
    },
  });

  const openSelectedBtn = button({
    label: t('tracker.openSelected'),
    size: 'sm',
    variant: 'default',
    onClick: () => {
      if (isRateLimited()) {
        toast({ title: t('antiban.toast'), variant: 'destructive' });
        return;
      }
      const chosen: Array<{ key: string; href: string; card: HTMLElement }> = [];
      for (const card of getGalleryCards()) {
        const key = card.dataset['ehxKey'];
        if (!key || !selectedKeys.has(key)) continue;
        const anchor = getCardAnchor(card);
        if (!anchor) continue;
        chosen.push({ key, href: anchor.href, card });
      }
      if (chosen.length === 0) return;
      toast({ title: `${t('tracker.batchOpened')}: ${chosen.length}`, variant: 'success' });
      chosen.forEach((item, index) => {
        const jitter = index === 0 ? 0 : Math.floor(Math.random() * 350);
        const timerId = window.setTimeout(() => {
          batchTimers.delete(timerId);
          if (isRateLimited()) return;
          markVisited(item.key);
          window.open(item.href, '_blank', 'noopener,noreferrer');
          updateCardUI(item.card, loadTrackerSettings());
          recountFilteredAndBar(loadTrackerSettings());
        }, index * BATCH_OPEN_INTERVAL_MS + jitter);
        batchTimers.add(timerId);
      });
      selectedKeys.clear();
      lastSelectedKey = null;
      selectMode = false;
      scanAndRender();
    },
  });
  openSelectedBtn.hidden = true;

  const hideSelectedBtn = button({
    label: t('tracker.hideSelected'),
    size: 'sm',
    variant: 'outline',
    onClick: () => {
      for (const key of selectedKeys) {
        if (!isHidden(key)) toggleHidden(key);
      }
      selectedKeys.clear();
      lastSelectedKey = null;
      selectMode = false;
      scanAndRender();
    },
  });
  hideSelectedBtn.hidden = true;

  const shelf=createShelf(()=>scanAndRender(),selectedKeys);
  const ru=resolveLang()==='ru';
  const shelfBtn=button({label:ru?'Библиотека':'Library',variant:'outline',size:'sm',onClick:()=>shelf.open()});
  const copyBtn=button({label:ru?'Ссылки':'Copy URLs',variant:'outline',size:'sm',onClick:()=>shelf.copy()});
  const copyBbBtn=button({label:'BBCode',variant:'outline',size:'sm',onClick:()=>shelf.copy(true)});
  const collectionBtn=button({label:ru?'+ В коллекцию':'+ Collection',variant:'outline',size:'sm',onClick:()=>shelf.open('collections')});
  const queue=archiveQueueButton(()=>selectedKeys);
  const batchBtn = button({
    label: t('tracker.batchOpen'),
    size: 'sm',
    variant: 'secondary',
    onClick: () => runBatchOpen(),
  });
  batchBtn.title = 'Open first 5 unvisited galleries on this page';

  const bar = kitScope(
    [
      el('div', { className: 'ehx-tr-stats' }, [
        el('span', { className: 'ehx-tr-stat' }, [
          `${t('tracker.visited')}: `,
          statsVisited,
        ]),
        el('span', { className: 'ehx-tr-stat' }, [
          `${t('tracker.hidden')}: `,
          statsHidden,
        ]),
        el('span', { className: 'ehx-tr-stat' }, [
          `${t('tracker.hiddenCount')}: `,
          statsFiltered,
        ]),
      ]),
      el('div', { className: 'ehx-tr-actions' }, [
        hideVisitedBtn,
        showHiddenBtn,
        filtersBtn,
        historyBtn,
        shelfBtn,
        queue.button,
        copyBtn,
        copyBbBtn,
        collectionBtn,
        selectBtn,
        openSelectedBtn,
        hideSelectedBtn,
        batchBtn,
      ]),
    ],
    { theme: 'dark', className: 'ehx-tr-bar' },
  );

  if (firstItg) {
    document.querySelectorAll('.ehx-tr-bar').forEach((n) => n.remove());
    firstItg.insertAdjacentElement('beforebegin', bar);
  } else {
    // An empty favorite category still has local names and collection controls.
    document.querySelector('.ido > .nosel:has(> .fp, > .fps)')?.insertAdjacentElement('afterend', bar);
  }

  const previewPopup = el('div', { className: 'ehx-tr-preview', hidden: true });
  getKitRoot().appendChild(previewPopup);

  const updateControlBar = (settings: TrackerSettings) => {
    bar.hidden = !settings.showBar;
    statsVisited.textContent = String(countStore('visited'));
    statsHidden.textContent = String(countStore('hidden'));
    statsFiltered.textContent = String(filteredOnPage);

    hideVisitedBtn.textContent = settings.hideVisited
      ? t('tracker.showVisited')
      : t('tracker.hideVisited');
    showHiddenBtn.textContent = settings.showHidden
      ? t('tracker.hideHidden')
      : t('tracker.showHidden');
    filtersBtn.textContent = settings.filtersEnabled
      ? t('tracker.filtersOn')
      : t('tracker.filtersOff');

    selectBtn.textContent = selectMode
      ? t('common.close')
      : t('tracker.selectMode');
    const selCount = selectedKeys.size;
    openSelectedBtn.hidden = !selectMode || selCount === 0;
    copyBtn.hidden=copyBbBtn.hidden=collectionBtn.hidden=!selectMode || !selCount;
    hideSelectedBtn.hidden = !selectMode || selCount === 0;
    openSelectedBtn.textContent = `${t('tracker.openSelected')} (${selCount})`;
    hideSelectedBtn.textContent = `${t('tracker.hideSelected')} (${selCount})`;
    batchBtn.hidden = selectMode;
  };

  const updateCardUI = (card: HTMLElement, settings: TrackerSettings): boolean => {
    const anchor = getCardAnchor(card);
    if (!anchor) return false;
    const parsed = extractGidToken(anchor.href);
    if (!parsed) return false;
    const key = parsed.key;

    card.dataset['ehxTracked'] = '1';
    card.dataset['ehxKey'] = key;
    shelf.cover(card);

    let metaWrap = card.querySelector<HTMLElement>(':scope .ehx-tr-meta');
    if (!metaWrap) {
      const visitedBadge = el('span', {
        className: 'ehx-tr-badge ehx-tr-badge--visited',
        hidden: true,
      });
      const downBadge = el('span', {
        className: 'ehx-tr-badge ehx-tr-badge--down',
        textContent: 'DL',
        hidden: true,
      });
      const hideBtn = el('button', {
        type: 'button',
        className: 'ehx-tr-hide-btn',
        onClick: (e: MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          toggleHidden(key);
          const curSettings = loadTrackerSettings();
          updateCardUI(card, curSettings);
          recountFilteredAndBar(curSettings);
        },
      });
      hideBtn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="ehx-eye"><path d="M2 12Q6 4.5 12 4.5T22 12Q18 19.5 12 19.5T2 12Z"/><circle cx="12" cy="12" r="3.2"/></g>
        <g class="ehx-eye-off"><path d="M3 3l18 18M9.5 5Q17 3 22 12l-2.5 3.5M6 6.5Q3.5 9 2 12q5 9 14.5 6.5M9.7 9.7a3.25 3.25 0 0 0 4.6 4.6"/></g>
      </svg>`;
      const selCb = document.createElement('input');
      selCb.type = 'checkbox';
      selCb.setAttribute('aria-label', t('tracker.selectMode') + ' · ' + (card.querySelector('.glink')?.textContent?.trim() || key));
      selCb.className = 'ehx-tr-sel-cb';
      selCb.dataset.ehxKey = key;
      selCb.hidden = !selectMode;
      selCb.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.shiftKey && lastSelectedKey && lastSelectedKey !== key) {
          const all = Array.from(
            document.querySelectorAll<HTMLInputElement>('.ehx-tr-sel-cb'),
          ).filter((cb) => !cb.hidden && cb.offsetParent !== null);
          const a = all.findIndex((cb) => cb.dataset.ehxKey === lastSelectedKey);
          const b = all.findIndex((cb) => cb.dataset.ehxKey === key);
          if (a >= 0 && b >= 0) {
            const [start, end] = a < b ? [a, b] : [b, a];
            const targetState = selCb.checked;
            for (let i = start; i <= end; i += 1) {
              const cb = all[i];
              if (!cb) continue;
              cb.checked = targetState;
              const k = cb.dataset.ehxKey;
              if (k) {
                if (targetState) selectedKeys.add(k);
                else selectedKeys.delete(k);
              }
            }
            updateControlBar(loadTrackerSettings());
          }
        }
        lastSelectedKey = key;
      });
      selCb.addEventListener('change', () => {
        if (selCb.checked) selectedKeys.add(key);
        else selectedKeys.delete(key);
        updateControlBar(loadTrackerSettings());
      });
      metaWrap = el('span', { className: 'ehx-tr-meta' }, [
        selCb,
        visitedBadge,
        downBadge,
      ]);
      getBadgeMountTarget(card, anchor).appendChild(metaWrap);
      const corner = card.matches('.gl1t') ? card : card.querySelector(':scope > .gl2e');
      (corner ?? metaWrap).appendChild(hideBtn);
    }

    const selCb = metaWrap.querySelector<HTMLInputElement>('.ehx-tr-sel-cb');
    if (selCb) {
      selCb.hidden = !selectMode;
      selCb.checked = selectedKeys.has(key);
    }

    const visitedBadge = metaWrap.querySelector<HTMLElement>('.ehx-tr-badge--visited');
    const downBadge = metaWrap.querySelector<HTMLElement>('.ehx-tr-badge--down');
    const hideBtn = card.querySelector<HTMLButtonElement>('.ehx-tr-hide-btn');

    const visit = getVisit(key);
    const visited = visit !== null;
    const downloaded = isDownloaded(key);
    const hidden = isHidden(key);

    if (visitedBadge) {
      visitedBadge.hidden = !visited;
      if (visited) {
        visitedBadge.textContent = settings.showRelativeTime
          ? formatRelativeTime(visit.ts, resolveLang()) || t('tracker.visited')
          : t('tracker.visited');
      }
    }
    if (downBadge) {
      downBadge.hidden = !downloaded;
    }
    if (hideBtn) {
      hideBtn.title = hidden ? t('tracker.unhide') : t('tracker.hide');
      hideBtn.setAttribute('aria-label', hideBtn.title);
      hideBtn.setAttribute('aria-pressed', String(hidden));
    }

    const meta = extractCardMeta(card, key);
    const cache=getCachedGData(parsed.gid,parsed.token);
    if(visitedBadge && visit?.lastPage) visitedBadge.textContent+=' · '+visit.lastPage+'/'+(visit.totalPages||meta.pages||'?');
    let fresh=metaWrap.querySelector<HTMLElement>('.ehx-tr-fresh');
    if(shelf.isNew(parsed.gid)){
      if(!fresh)metaWrap.append(el('span',{className:'ehx-tr-badge ehx-tr-fresh',textContent:ru?'Новое':'New'}));
    }else fresh?.remove();
    const tags=cache?.tags ?? meta.tags;
    const ai=tags.some(t=>/^(?:misc:|other:)?ai generated$/i.test(t)) ? true : tags.length?false:null;
    const torrents=cache? Number(cache.torrentcount)>0 : card.querySelector('a[href*="gallerytorrents.php"]')?true:card.querySelector('img[src$="/td.png"]')?false:null;
    const reason = evaluateGalleryFilter(meta, settings) ?? (settings.filtersEnabled?shelf.reason(meta.pages||Number(cache?.filecount),ai,torrents):null);
    card.dataset['ehxFilterReason'] = reason ?? '';

    card.classList.toggle('ehx-tr-visited', visited);
    card.classList.toggle('ehx-tr-down', downloaded);

    if (reason !== null) {
      card.classList.toggle('ehx-tr-soft', settings.softHide);
      card.classList.toggle('ehx-tr-hard', !settings.softHide);
      return true;
    }
    card.classList.remove('ehx-tr-soft', 'ehx-tr-hard');
    return false;
  };

  const recountFilteredAndBar = (settings: TrackerSettings) => {
    let count = 0;
    for (const card of getGalleryCards()) {
      if (card.dataset['ehxFilterReason']) count += 1;
    }
    filteredOnPage = count;
    updateControlBar(settings);
  };

  const scanAndRender = () => {
    if (isScanning) return;
    isScanning = true;
    try {
      const settings = loadTrackerSettings();
      let filtered = 0;
      for (const card of getGalleryCards()) {
        if (updateCardUI(card, settings)) {
          filtered += 1;
        }
      }
      filteredOnPage = filtered;
      updateControlBar(settings);
    } finally {
      isScanning = false;
    }
  };

  activeRefresh = scanAndRender;

  const runBatchOpen = () => {
    if (isRateLimited()) {
      toast({ title: t('antiban.toast'), variant: 'destructive' });
      return;
    }
    const settings = loadTrackerSettings();
    const candidates: Array<{ key: string; href: string; card: HTMLElement }> = [];
    for (const card of getGalleryCards()) {
      if (card.classList.contains('ehx-tr-soft') || card.classList.contains('ehx-tr-hard')) {
        continue;
      }
      const anchor = getCardAnchor(card);
      if (!anchor) continue;
      const parsed = extractGidToken(anchor.href);
      if (!parsed || isVisited(parsed.key) || isHidden(parsed.key)) continue;
      candidates.push({ key: parsed.key, href: anchor.href, card });
      if (candidates.length >= BATCH_OPEN_LIMIT) break;
    }

    if (candidates.length === 0) {
      toast({ title: t('tracker.noRecords'), variant: 'warning' });
      return;
    }

    toast({
      title: `${t('tracker.batchOpened')}: ${candidates.length}`,
      variant: 'success',
    });

    candidates.forEach((item, index) => {
      const jitter = index === 0 ? 0 : Math.floor(Math.random() * 350);
      const timerId = window.setTimeout(() => {
        batchTimers.delete(timerId);
        if (isRateLimited()) {
          for (const id of batchTimers) {
            window.clearTimeout(id);
          }
          batchTimers.clear();
          toast({ title: t('antiban.toast'), variant: 'destructive' });
          return;
        }
        markVisited(item.key);
        window.open(item.href, '_blank', 'noopener,noreferrer');
        updateCardUI(item.card, loadTrackerSettings());
        recountFilteredAndBar(loadTrackerSettings());
      }, index * BATCH_OPEN_INTERVAL_MS + jitter);
      batchTimers.add(timerId);
    });

    updateControlBar(settings);
  };

  const positionPreview = (x: number, y: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = previewPopup.getBoundingClientRect();
    const pw = rect.width || 360;
    const ph = rect.height || 200;

    let left = x + 16;
    if (left + pw + VIEWPORT_PAD > vw) {
      left = Math.max(VIEWPORT_PAD, x - pw - 16);
    }

    let top = y + 16;
    if (top + ph + VIEWPORT_PAD > vh) {
      top = Math.max(VIEWPORT_PAD, y - ph - 16);
    }

    previewPopup.style.left = `${Math.round(left)}px`;
    previewPopup.style.top = `${Math.round(top)}px`;
  };

  const thumbnailTitles = new Map<HTMLImageElement,string>();
  const hidePreview = () => {
    for (const [image,title] of thumbnailTitles) {
      if (!image.title) image.title=title;
    }
    thumbnailTitles.clear();
    if (hoverTimer !== null) {
      window.clearTimeout(hoverTimer);
      hoverTimer = null;
    }
    hoveredCard = null;
    hoveredKey = null;
    previewSeq += 1;
    previewPopup.hidden = true;
  };

  const renderPreviewContent = (meta: GDataItem) => {
    const metaParts: string[] = [];
    if (meta.category) metaParts.push(meta.category);
    if (meta.filecount) metaParts.push(`${meta.filecount}p`);
    if (meta.rating) metaParts.push(`rating ${meta.rating}`);
    if (meta.uploader) metaParts.push(meta.uploader);

    const groups = groupTagsByNamespace(meta.tags ?? []);
    const groupNodes = groups.map(([ns, values]) =>
      el('div', { className: 'ehx-tr-pv-group' }, [
        el('span', { className: 'ehx-tr-pv-ns', textContent: ns }),
        el(
          'div',
          { className: 'ehx-tr-pv-tags' },
          values.map((tag) =>
            el('span', {
              className: `ehx-tr-pv-tag ehx-tr-pv-tag--${ns}`,
              textContent: tag,
            }),
          ),
        ),
      ]),
    );

    previewPopup.replaceChildren(
      el('div', { className: 'ehx-tr-pv-title', textContent: meta.title || '' }),
      meta.title_jpn && meta.title_jpn !== meta.title
        ? el('div', { className: 'ehx-tr-pv-jp', textContent: meta.title_jpn })
        : '',
      el('div', { className: 'ehx-tr-pv-meta', textContent: metaParts.join(' | ') }),
      el('div', { className: 'ehx-tr-pv-groups' }, groupNodes),
    );
    for (const image of hoveredCard?.querySelectorAll<HTMLImageElement>('a[href*="/g/"] img[title]') ?? []) {
      if(!image.title)continue;
      thumbnailTitles.set(image,image.title);
      image.title='';
    }
    previewPopup.hidden = false;
    positionPreview(lastPointerX, lastPointerY);
  };

  const onPointerOver = (e: PointerEvent) => {
    if (!loadTrackerSettings().tagPreviewOnHover) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    const card = target.closest<HTMLElement>('[data-ehx-tracked="1"]');
    if (!card || card.closest('table.itg.glte')) return;
    if (card === hoveredCard) return;

    const key = card.dataset['ehxKey'];
    const anchor = getCardAnchor(card);
    if (!key || !anchor) return;
    const parsed = extractGidToken(anchor.href);
    if (!parsed) return;

    hidePreview();
    hoveredCard = card;
    hoveredKey = key;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    const seq = ++previewSeq;

    hoverTimer = window.setTimeout(() => {
      hoverTimer = null;
      if (hoveredKey !== key || seq !== previewSeq) return;
      const cached = getCachedGData(parsed.gid, parsed.token);
      if (cached) {
        renderPreviewContent(cached);
        return;
      }
      if (isRateLimited()) return;
      void fetchGDataBatch([{ gid: parsed.gid, token: parsed.token }])
        .then((res) => {
          if (hoveredKey !== key || seq !== previewSeq) return;
          const fetched = res.get(key);
          if (fetched) renderPreviewContent(fetched);
        })
        .catch(() => {
          // Ignore hover preview fetch errors
        });
    }, HOVER_DELAY_MS);
  };

  const onPointerMove = (e: PointerEvent) => {
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    if (!previewPopup.hidden) {
      positionPreview(e.clientX, e.clientY);
    }
  };

  const onPointerOut = (e: PointerEvent) => {
    if (!hoveredCard) return;
    const related = e.relatedTarget;
    if (related instanceof Node && hoveredCard.contains(related)) return;
    hidePreview();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && !previewPopup.hidden) {
      hidePreview();
    }
  };

  const onGalleryClick = (e: MouseEvent) => {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.closest('.ehx-tr-hide-btn')) return;
    const anchor = target.closest<HTMLAnchorElement>('a[href*="/g/"]');
    if (!anchor) return;
    const parsed = extractGidToken(anchor.href);
    if (!parsed) return;
    markVisited(parsed.key);
    const card = anchor.closest<HTMLElement>('[data-ehx-tracked="1"]');
    const settings = loadTrackerSettings();
    if (card) {
      updateCardUI(card, settings);
    }
    recountFilteredAndBar(settings);
  };

  const scheduleScan = () => {
    // Appending a page fires both a DOM mutation and a custom event.
    // Coalesce both, and keep the work bounded to newly arrived cards.
    if (mutationTimer !== null) return;
    mutationTimer = window.setTimeout(() => {
      mutationTimer = null;
      const settings = loadTrackerSettings();
      const cards = getGalleryCards();
      let filtered = 0;
      for (const card of cards) {
        if (!card.dataset.ehxTracked || !card.querySelector('.ehx-tr-meta')) {
          updateCardUI(card, settings);
        }
        if (card.dataset.ehxFilterReason) filtered++;
      }
      filteredOnPage = filtered;
      updateControlBar(settings);
    }, MUTATION_DEBOUNCE_MS);
  };

  const observerTarget =
    firstItg?.parentElement ?? document.querySelector('.ido') ?? document.body;
  const observer = new MutationObserver((mutations) => {
    if (isScanning) return;
    let relevant = false;
    for (const m of mutations) {
      if (m.type !== 'childList') continue;
      if (Array.from(m.removedNodes).some(node=>node instanceof Element &&
          (node.hasAttribute('data-ehx-tracked') || node.querySelector('[data-ehx-tracked]')))) {
        relevant = true;
        break;
      }
      for (const node of m.addedNodes) {
        if (node instanceof Element) {
          if (node.classList.contains('ehx-tr-meta') || node.classList.contains('ehx-tr-bar')) {
            continue;
          }
          if (
            node.matches('.itg, tr, .gl1t') ||
            node.querySelector('.itg, a[href*="/g/"]')
          ) {
            relevant = true;
            break;
          }
        }
      }
      if (relevant) break;
    }
    if (relevant) scheduleScan();
  });

  if (observerTarget) {
    observer.observe(observerTarget, { childList: true, subtree: true });
  }

  document.addEventListener('click', onGalleryClick, true);
  document.addEventListener('auxclick', onGalleryClick, true);
  document.addEventListener('pointerover', onPointerOver, true);
  document.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('pointerout', onPointerOut, true);
  window.addEventListener('scroll', hidePreview, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('ehx:page-appended', scheduleScan);
  window.addEventListener('ehx:tracker-changed', scanAndRender);

  scanAndRender();

  return () => {
    hidePreview();
    observer.disconnect();
    if (mutationTimer !== null) {
      window.clearTimeout(mutationTimer);
      mutationTimer = null;
    }
    for (const id of batchTimers) {
      window.clearTimeout(id);
    }
    batchTimers.clear();

    document.removeEventListener('click', onGalleryClick, true);
    document.removeEventListener('auxclick', onGalleryClick, true);
    document.removeEventListener('pointerover', onPointerOver, true);
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerout', onPointerOut, true);
    window.removeEventListener('scroll', hidePreview);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('ehx:page-appended', scheduleScan);
    window.removeEventListener('ehx:tracker-changed', scanAndRender);

    queue.cancel();
    shelf.close();
    bar.remove();
    previewPopup.remove();
    pageStyle?.remove();

    for (const card of document.querySelectorAll<HTMLElement>('[data-ehx-tracked="1"]')) {
      card.removeAttribute('data-ehx-tracked');
      card.removeAttribute('data-ehx-key');
      card.removeAttribute('data-ehx-filter-reason');
      card.classList.remove(
        'ehx-tr-soft',
        'ehx-tr-hard',
        'ehx-tr-visited',
        'ehx-tr-down',
      );
    }
    for (const node of document.querySelectorAll('.ehx-tr-meta,.ehx-tr-hide-btn')) {
      node.remove();
    }

    activeRefresh = null;
  };
}

function mountDownloadTracker(): () => void {
  const resolveDownloadKey = (target: EventTarget | null): string | null => {
    if (target instanceof Element) {
      const anchor = target.closest<HTMLAnchorElement>('a[href]');
      if (anchor) {
        const fromHref = extractKeyFromUrlOrParams(anchor.href);
        if (fromHref) return fromHref;
      }
      const form = target.closest<HTMLFormElement>('form[action]');
      if (form) {
        const fromAction = extractKeyFromUrlOrParams(form.action);
        if (fromAction) return fromAction;
      }
    }
    return extractKeyFromUrlOrParams(location.href);
  };

  const onClick = (e: MouseEvent) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const isTorrentLink = Boolean(
      target.closest('a[href*="gettorrent"], a[href*=".torrent"], a[href*="magnet:"]'),
    );
    const isArchiveControl = Boolean(
      target.closest('input[type="submit"], button[type="submit"], a[href*="hath"], a[href*="start="]'),
    );
    if (!isTorrentLink && !isArchiveControl) return;
    const key = resolveDownloadKey(target);
    if (key) {
      markDownloaded(key);
    }
  };

  const onSubmit = (e: SubmitEvent) => {
    const key = resolveDownloadKey(e.target);
    if (key) {
      markDownloaded(key);
    }
  };

  document.addEventListener('click', onClick, true);
  document.addEventListener('submit', onSubmit, true);

  return () => {
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('submit', onSubmit, true);
  };
}

export const trackerModule: EhxModule = {
  id: 'gallery.tracker',
  name: () => t('mod.gallery.tracker.name'),
  description: () => t('mod.gallery.tracker.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: 'any',
  defaultEnabled: true,

  mount(ctx: ModuleContext) {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }

    void import('./store').then(({ hydrateTrackerFromIdb }) =>
      hydrateTrackerFromIdb().then((changed) => {
        if (changed) window.dispatchEvent(new CustomEvent('ehx:tracker-changed'));
      }),
    );

    let cleanup: (() => void) | null = null;
    const isArchiver = location.pathname.includes('/archiver.php');
    const isTorrents =
      ctx.page === 'torrents' || location.pathname.includes('/gallerytorrents.php');

    if (ctx.page === 'galleryDetail') {
      const parsed = extractGidToken(location.href);
      if (parsed && !document.querySelector('body > div > p > a[href*="nw=session"]')) {
        markVisited(parsed.key);
        const title=document.querySelector("#gn")?.textContent.trim();
        if(title){const titles=readStored<Record<string,string>>("reader.titles",{});delete titles[parsed.key];writeStored("reader.titles",Object.fromEntries([...Object.entries(titles).slice(-999),[parsed.key,title]]));}
      }
    } else if (isTorrents || isArchiver) {
      cleanup = mountDownloadTracker();
    } else if (isGalleryListLike(ctx.page)) {
      cleanup = mountListTracker();
    }

    if (ctx.page === 'favorites') {
      const favForm = document.getElementById('favform');
      if (favForm) {
        let lastFavCb: HTMLInputElement | null = null;
        const onFavClick = (e: MouseEvent) => {
          const target = e.target;
          if (!(target instanceof HTMLInputElement)) return;
          if (target.type !== 'checkbox' || target.name !== 'modifygids[]') return;
          if (e.shiftKey && lastFavCb && lastFavCb !== target) {
            const boxes = Array.from(
              favForm.querySelectorAll<HTMLInputElement>(
                'input[type="checkbox"][name="modifygids[]"]',
              ),
            );
            const a = boxes.indexOf(lastFavCb);
            const b = boxes.indexOf(target);
            if (a >= 0 && b >= 0) {
              const [start, end] = a < b ? [a, b] : [b, a];
              const state = target.checked;
              for (let i = start; i <= end; i += 1) {
                const cb = boxes[i];
                if (cb) cb.checked = state;
              }
            }
          }
          lastFavCb = target;
        };
        favForm.addEventListener('click', onFavClick);
        ctx.onCleanup(() => favForm.removeEventListener('click', onFavClick));
      }
    }

    if (cleanup) {
      activeCleanup = cleanup;
      ctx.onCleanup(() => {
        if (activeCleanup === cleanup) {
          cleanup();
          activeCleanup = null;
        }
      });
    }
  },

  unmount() {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  },
};

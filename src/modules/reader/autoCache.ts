import { getRateLimitProfile, isRateLimited } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { addKitStyles, button, el } from '@/ui/kit';
import { autoCacheQueue, type CacheProgress } from './autoCacheQueue';
import type { GallerySource } from './gallerySource';

const styles = `
.__P__-ac {
  --ready: #48caae; --load: #fbbf24; --error: #fb7185;
  position: fixed; z-index: 12; left: max(16px, env(safe-area-inset-left));
  top: calc(max(16px, env(safe-area-inset-top)) + 40px);
  display: grid; width: min(174px, 100vw - 32px); box-sizing: border-box;
  background: #141418ed; color: #fafafa; border: 1px solid #ffffff25;
  border-radius: 10px; font: 500 12px/1.45 var(--__P__-font, sans-serif);
  font-variant-numeric: tabular-nums; text-align: left; touch-action: auto;
}
@media (min-width: 1031px) {
  .__P__-reader-window:has(.__P__-reader-name:not([hidden])) .__P__-ac {
    top: calc(max(16px, env(safe-area-inset-top)) + 74px);
  }
}
@media (max-width: 1030px) {
  .__P__-reader-window .__P__-ac {
    top: calc(max(16px, env(safe-area-inset-top)) + 86px);
  }
}
.__P__-ui-lightbox--idle .__P__-ac:not([data-open]):not(:focus-within),
.__P__-ui-lightbox--dragging .__P__-ac { opacity:0; pointer-events:none; }
.__P__-ac[data-open] { width: min(316px, 100vw - 32px); box-shadow: var(--__P__-shadow); }
.__P__-ac [hidden] { display:none !important; }
.__P__-ac > button {
  all: unset; cursor: pointer; display: grid; gap: 5px; padding: 7px 10px;
  border-radius: 9px; color: inherit; background: transparent;
}
.__P__-ac > button:hover { background:#ffffff0c; }
.__P__-ac > button:focus-visible { outline: 2px solid #93c5fd; }
.__P__-ac-head { display:flex; align-items:center; justify-content:space-between; gap:6px; }
.__P__-ac-head::after { content:''; width:6px; height:6px; border:solid #a1a1aa; border-width:0 1.5px 1.5px 0; transform:translateY(-2px) rotate(45deg); }
.__P__-ac[data-open] .__P__-ac-head::after { transform:translateY(2px) rotate(225deg); }
.__P__-ac-meter { display:flex; height:5px; border-radius:3px; overflow:hidden; }
.__P__-ac-meter > * { flex:1; }
.__P__-ac-body { display:grid; gap:9px; padding:10px; border-top:1px solid #ffffff14;
  max-height:calc(100dvh - 162px - env(safe-area-inset-top)); overflow:auto; overscroll-behavior:contain; }
.__P__-ac-map { display:grid; grid-template-columns:repeat(auto-fit,minmax(32px,1fr)); gap:4px;
  max-height: min(220px,32dvh); overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; padding:2px; }
.__P__-ac-map > button { all:unset; cursor:pointer; border-radius:5px; text-align:center; line-height:28px; font-size:11px; }
.__P__-ac-map > button:is(:hover,:focus-visible) { box-shadow:inset 0 0 0 2px currentColor; }
.__P__-ac-map [aria-current] { outline:1px solid white; outline-offset:1px; }
.__P__-ac [data-state="waiting"] { background:#373740; color:#d4d4d8; }
.__P__-ac [data-state="ready"] { background:var(--ready); color:#042f2e; }
.__P__-ac [data-state="failed"] { background:var(--error); color:#4c0519; }
.__P__-ac [data-state="loading"] { background:var(--load); color:#422006; }
.__P__-ac-actions { display:flex; flex-wrap:wrap; gap:6px; }
.__P__-ac-key { display:flex; gap:10px; flex-wrap:wrap; color:#d4d4d8; font-size:11px; }
.__P__-ac-key > span::before { content:''; display:inline-block; width:7px; height:7px;
  margin-right:4px; background:var(--swatch); border-radius:2px; }
`;

export function mountAutoCache(host: HTMLElement, source: GallerySource, depth: number, onPage: (page: number) => void) {
  addKitStyles('ehx-reader-autocache', styles);
  const ru = resolveLang() === 'ru';
  const label = ru ? 'Кеш' : 'Cache';
  const { total } = source;
  const messages = ru ? {
    safe: 'Safe · Для фоновой загрузки нажмите «Начать». Расходуется лимит просмотра.',
    manual: 'На паузе', limit: 'Лимит просмотра. Продолжите позже.',
    errors: 'Несколько ошибок подряд. Проверьте соединение.',
    storage: 'Кеш недоступен или заполнен. Проверьте размер кеша и свободное место.',
    loading: 'Загрузка', ready: 'В кеше', waiting: 'Без кеша', failed: 'Ошибки',
  } : {
    safe: 'Safe · Press Start for background loading. Uses viewing quota.',
    manual: 'Paused', limit: 'Viewing limit reached. Resume later.',
    errors: 'Several pages failed. Check your connection.',
    storage: 'Cache full or unavailable. Check your cache size and free space.',
    loading: 'Loading', ready: 'Cached', waiting: 'Not cached', failed: 'Failed',
  };
  const title = el('span');
  const count = el('span');
  const meter = el('span', { className: 'ehx-ac-meter' });
  const segments = Array.from({ length: Math.min(total, 120) }, () => el('span'));
  meter.append(...segments);
  const toggle = el('button', { type:'button' }, [
    el('span', { className: 'ehx-ac-head' }, [title, count]), meter,
  ]);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.title = ru ? 'Кеширование страниц' : 'Page caching';
  const note = el('div');
  note.setAttribute('role','status');
  const grid = el('div', { className:'ehx-ac-map' });
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', ru ? 'Перейти на страницу' : 'Go to page');
  const pause = button({ size:'sm', variant:'secondary' });
  const retry = button({ size:'sm', label: ru ? 'Повторить' : 'Retry' });
  const key = el('div', { className:'ehx-ac-key' });
  for (const [name, swatch] of [[messages.ready,'ready'], [messages.loading,'load'], [messages.failed,'error']] as const) {
    const item = el('span', { textContent:name });
    item.style.setProperty('--swatch', 'var(--' + swatch + ')');
    key.append(item);
  }
  const body = el('div', { className:'ehx-ac-body' }, [
    note, grid, key, el('div', { className:'ehx-ac-actions' }, [pause, retry]),
  ]);
  body.hidden = true;
  const panel = el('div', { className:'ehx-ac' }, [toggle, body]);
  host.append(panel);

  const cells: HTMLButtonElement[] = [];
  let active = 0;
  function focusCell(index: number) {
    const target = cells[index];
    if (!target) return;
    if (cells[active]) cells[active]!.tabIndex = -1;
    active = index;
    target.tabIndex = 0;
  }
  function handleKey(event: KeyboardEvent) {
    if (body.hidden || !event.composedPath().includes(grid) || event.altKey || event.ctrlKey || event.metaKey) return false;
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const destination: Record<string, number> = {
      ArrowLeft: active - 1, ArrowRight: active + 1,
      ArrowUp: active - columns, ArrowDown: active + columns, Home: 0, End: cells.length - 1,
    };
    if (!Object.hasOwn(destination, event.key)) return false;
    event.preventDefault();
    event.stopImmediatePropagation();
    focusCell(Math.min(cells.length - 1, Math.max(0, destination[event.key]!)));
    cells[active]?.focus();
    return true;
  }
  let latest: CacheProgress;
  function paint(s: CacheProgress) {
    latest = s;
    const state = (n: number) => n === s.loading ? 'loading'
      : s.failed.has(n) ? 'failed' : s.ready.has(n) ? 'ready' : 'waiting';
    count.textContent = s.ready.size + ' / ' + total;
    title.textContent = label + (s.failed.size ? ' !' : s.paused ? ' Ⅱ' : s.loading ? ' · ' + s.loading : '');
    const size = segments.length;
    const weight = { ready:0, waiting:1, failed:2, loading:3 };
    const summary: ReturnType<typeof state>[] = Array(size).fill('ready');
    for (let n = 1; n <= total; n++) {
      const i = Math.floor((n - 1) * size / total);
      const value = state(n);
      // Large galleries share pixels. Only a completely cached group turns green.
      if (weight[value] > weight[summary[i]!]) summary[i] = value;
      if (body.hidden) continue;
      let cell = cells[n - 1];
      if (!cell) {
        cell = el('button', { type:'button', textContent:String(n) });
        cell.tabIndex = -1;
        cell.onfocus = () => focusCell(n - 1);
        cell.onclick = () => {
          toggle.click();
          toggle.focus({ preventScroll:true });
          onPage(n);
        };
        cells.push(cell);
        grid.append(cell);
      }
      if (cell.dataset.state !== value) {
        cell.dataset.state = value;
        cell.title = '#' + n + ' · ' + messages[value];
        cell.setAttribute('aria-label', cell.title);
      }
      if (n === s.current) cell.setAttribute('aria-current','page');
      else cell.removeAttribute('aria-current');
    }
    segments.forEach((segment, i) => {
      if (segment.dataset.state !== summary[i]) segment.dataset.state = summary[i];
    });
    if (body.hidden) return;
    note.textContent = (s.paused ? messages[s.paused] : s.loading ? messages.loading + ' · ' + s.loading
      : s.ready.size === total ? messages.ready + ' · ' + total
      : depth ? (ru ? 'Вперёд на ' : 'Lookahead · ') + depth : label) +
      (s.failed.size ? ' · ' + messages.failed + ' ' + s.failed.size : '');
    pause.textContent = s.paused === 'safe' ? ru ? 'Начать' : 'Start'
      : s.paused ? ru ? 'Продолжить' : 'Resume' : ru ? 'Пауза' : 'Pause';
    pause.hidden = !s.paused && s.ready.size === total;
    retry.hidden = !s.failed.size;
  }
  const queue = autoCacheQueue(source, depth, paint, () =>
    isRateLimited() ? 'limit' : getRateLimitProfile() === 'safe' ? 'safe' : undefined);
  pause.onclick = () => latest.paused ? queue.resume() : queue.pause();
  retry.onclick = () => queue.retry();
  toggle.onclick = () => {
    body.hidden = !body.hidden;
    panel.toggleAttribute('data-open', !body.hidden);
    toggle.setAttribute('aria-expanded', String(!body.hidden));
    if (!body.hidden && latest) {
      paint(latest);
      focusCell(Math.max(0, latest.current - 1));
      const current = cells[active];
      if (current) grid.scrollTop = current.offsetTop - grid.offsetTop - grid.clientHeight / 2;
    }
  };
  return {
    handleKey,
    go: queue.go,
    destroy() { queue.destroy(); panel.remove(); },
  };
}

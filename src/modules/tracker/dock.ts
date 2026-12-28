import { heartPath } from '../enhancer/listFavorites';
import { button, el, kitScope, svgEl } from '@/ui/kit';

const paths = {
  favorite:heartPath,
  menu: 'M4 5h16M4 12h16M4 19h16',
  fold: 'M6 6l6 6-6 6M13 6l6 6-6 6',
  close: 'M6 6l12 12M6 18L18 6',
  filters: 'M3 5h18l-7 8v6l-4 2v-8z',
  history: 'M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2',
  library: 'M4 4v16M8 4v16M12 4v16M16 5l5 14',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  archive: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
  copy: 'M9 8h11v13H9zM5 16H3V3h11v2',
  code: 'M7 6l-5 6 5 6M17 6l5 6-5 6M14 4l-4 16',
  add: 'M5 21V4h14v17l-7-5zM9 10h6M12 7v6',
  select: 'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5M8 12l3 3 6-7',
  open: 'M14 4h6v6M20 4l-9 9M9 5H4v15h15v-5',
  hide: 'M3 3l18 18M9 5Q17 3 22 12l-2.5 3.5M6 6.5Q3.5 9 2 12q5 9 14.5 6.5M9.7 9.7a3.25 3.25 0 0 0 4.6 4.6',
  batch: 'M7 4h14v12H7zM3 9v11h13M11 10h6M14 7v6',
};
type Action = keyof typeof paths;
function icon(node: HTMLElement, name: Action, label: string) {
  node.removeAttribute('title');
  node.setAttribute('aria-label', label);
  if (node.dataset.icon === name) return;
  node.dataset.icon = name;
  node.replaceChildren(svgEl('svg', {
    viewBox:'0 0 24 24', width:18, height:18, fill:'none', stroke:'currentColor',
    'stroke-width':1.8, 'stroke-linecap':'round', 'stroke-linejoin':'round', 'aria-hidden':'true',
  }, [svgEl('path', { d: paths[name] })]));
}

export function trackerDock(ru: boolean, actions: [Action, HTMLElement][], options: HTMLElement) {
  const title = ru ? 'Просмотры и выбор галерей' : 'Gallery history and selection';
  const compact = matchMedia('(max-width: 1340px)');
  const toggle = button({ variant:'ghost', size:'icon' });
  const caption = el('small');
  const count = el('strong');
  count.setAttribute('role','status');
  const stats = el('div', { className:'ehx-tr-stats' }, [caption,count]);
  const rail = el('div', { className:'ehx-tr-actions' }, [stats]);
  for (const [name, node] of actions) {
    icon(node, name, node.title || node.textContent || name);
    rail.append(node);
  }
  const bar = kitScope([toggle, rail, options], { theme:'dark', className:'ehx-tr-bar' });
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label', title);
  const filters = rail.querySelector<HTMLElement>('[data-icon="filters"]')!;
  const select = rail.querySelector<HTMLElement>('[data-icon="select"]')!;
  function show(open: boolean) {
    rail.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    icon(toggle, open ? 'fold' : 'menu', open ? (ru ? 'Свернуть панель' : 'Collapse panel') : title);
    if (!open) closeOptions();

  }
  function closeOptions() {
    options.hidden = true;
    filters.setAttribute('aria-expanded','false');
  }
  const resize = () => show(!compact.matches);
  const outside = (e: Event) => {
    if (!bar.contains(e.target as Node)) {
      closeOptions();
      if (compact.matches && !picking) show(false);
    }
  };
  const escape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && !options.hidden) {
      closeOptions();
      filters.focus();
    }
  };
  toggle.onclick = () => show(rail.hidden);
  compact.addEventListener('change',resize);
  document.addEventListener('pointerdown',outside,true);
  document.addEventListener('keydown',escape);
  resize();
  let picking = false;
  return {
    bar,
    update(mode: boolean, selected: number, seen: number, total: number, filtered: number) {
      if (mode !== picking) {
        picking = mode;
        if (mode || compact.matches) show(mode);
        closeOptions();
      }
      caption.textContent = mode ? (ru ? 'Выбор' : 'Picked') : (ru ? 'Просм.' : 'Seen');
      count.textContent = mode ? String(selected) : seen + '/' + total;
      stats.title = mode ? (ru ? 'Выбрано галерей' : 'Selected galleries')
        : (ru ? 'Просмотрено из загруженных галерей' : 'Viewed among loaded galleries');
      icon(select, mode ? 'close' : 'select', mode ? (ru ? 'Сбросить выбор · Esc' : 'Clear selection · Esc')
        : (ru ? 'Выбор · Ctrl по одной · Shift диапазон' : 'Select · Ctrl for one · Shift for a range'));
      icon(filters,'filters',(ru ? 'Фильтры и статистика' : 'Filters and stats') + (filtered ? ' · ' + filtered : ''));
      toggle.dataset.count = mode && selected ? String(selected) : '';
    },
    destroy() {
      compact.removeEventListener('change',resize);
      document.removeEventListener('pointerdown',outside,true);
      document.removeEventListener('keydown',escape);
      bar.remove();
    },
  };
}

export const DOCK_CSS = `
.__P__-tr-bar {
  position:fixed; right:max(12px,env(safe-area-inset-right)); top:46%; transform:translateY(-50%);
  display:flex; flex-direction:column; padding:4px; gap:3px; z-index:90;
  background:var(--__P__-card); color:var(--__P__-foreground); box-sizing:border-box;
  border:1px solid var(--__P__-border); border-radius:14px; box-shadow:0 4px 18px #0003;
  font:500 12px/1.35 var(--__P__-font); text-align:center;
}
.__P__-tr-bar[hidden], .__P__-tr-bar [hidden] {display:none!important;}
.__P__-tr-actions {display:grid; gap:3px; justify-items:center;}
.__P__-tr-bar button.__P__-ui-btn[data-icon] {
  position:relative; padding:0; width:38px; min-width:0; height:36px; border:0;
  background:transparent; color:var(--__P__-foreground); box-shadow:none; border-radius:9px;
}
.__P__-tr-bar button.__P__-ui-btn[data-icon]:is(:hover,:focus-visible,[aria-pressed=true],[data-icon=filters][aria-expanded=true]) {
  color:var(--__P__-primary-foreground); background:var(--__P__-primary);
}
.__P__-tr-bar button[data-icon] svg {width:18px;height:18px;}
.__P__-tr-stats {font-variant-numeric:tabular-nums;max-width:38px;overflow-wrap:anywhere; padding-block:4px 7px; border-bottom:1px solid var(--__P__-border);}
.__P__-tr-stats small, .__P__-tr-stat {color:var(--__P__-muted-foreground);font-size:11px;display:block;}
.__P__-tr-stats strong {font-size:11px;}
.__P__-tr-options {
  position:absolute;right:calc(100% + 8px);top:50%;transform:translateY(-50%);z-index:2;
  width:min(240px,100vw - 90px);box-sizing:border-box;padding:12px;display:grid;gap:6px;
  max-height:80dvh;overflow:auto;background:var(--__P__-card);border:1px solid var(--__P__-border);
  border-radius:12px;box-shadow:0 6px 24px #0004;
}
.__P__-tr-stat {display:flex;justify-content:space-between;font-size:12px;}
.__P__-tr-stat strong {color:var(--__P__-foreground);}
.__P__-tr-bar button[data-icon=menu]:not([data-count=""])::before {
  content:attr(data-count);position:absolute;top:-8px;right:-6px;background:var(--__P__-primary);
  color:var(--__P__-primary-foreground);padding:2px 5px;border-radius:10px;font-size:11px;
}
@media (hover:hover) {
  .__P__-tr-bar button[data-icon]:is(:hover,:focus-visible)::after {
    z-index:3;
    content:attr(aria-label);position:absolute;right:calc(100% + 12px);width:max-content;
    max-width:min(270px,100vw - 90px);white-space:normal;pointer-events:none;
    padding:7px 10px;border:1px solid var(--__P__-border);background:var(--__P__-popover);
    color:var(--__P__-foreground);font-size:12px;border-radius:8px;box-shadow:0 4px 14px #0003;
  }
}
@media(max-height:660px) {
  .__P__-tr-actions {grid-template-columns:repeat(2,38px);}
  .__P__-tr-bar {align-items:center;top:42%;}
  .__P__-tr-bar:has(.__P__-tr-actions:not([hidden])) {right:max(50px,env(safe-area-inset-right));}
  .__P__-tr-options {width:min(224px,100vw - 160px);}
}
`;

import { resolveLang, t } from '@/i18n';
import { el, kitScope, svgEl } from '@/ui/kit';

const paths = {
  top: 'M5 4h14M6 14l6-6 6 6M12 8v12',
  prev: 'M6 15l6-6 6 6',
  next: 'M6 9l6 6 6-6',
  bottom: 'M5 20h14M6 10l6 6 6-6M12 16V4',
  pause: 'M8 5v14M16 5v14',
  resume: 'M7 4v16l12-8z',
  link: 'M14 4h6v6M20 4l-9 9M9 5H4v15h15v-5',
  fold: 'M15 6l-6 6 6 6',
  expand: 'M9 6l6 6-6 6',
};
function icon(name: keyof typeof paths) {
  return svgEl('svg', {
    viewBox:'0 0 24 24', width:18, height:18, fill:'none', stroke:'currentColor',
    'stroke-width':name === 'pause' ? 3 : 1.8, 'stroke-linecap':'round',
    'stroke-linejoin':'round', 'aria-hidden':'true',
  }, [svgEl('path', { d:paths[name] })]);
}

export interface ListPage {
  wrapper: HTMLElement;
  href: string;
}

/** Find the last boundary above the reading line without measuring every page. */
export function currentPageIndex(pages: readonly ListPage[], line: number): number {
  let low = 0;
  let high = pages.length;
  while (low + 1 < high) {
    const middle = Math.floor((low + high) / 2);
    if (pages[middle]!.wrapper.getBoundingClientRect().top <= line) low = middle;
    else high = middle;
  }
  return low;
}

export function mountPagerDock(pages: readonly ListPage[], isPaused: () => boolean, togglePause: () => void) {
  const narrow = matchMedia('(max-width:1340px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const button = (fn: () => void) => el('button', { type:'button', onClick:fn });
  let active = 0;
  let frame = 0;
  const behavior = () => reduced.matches ? 'instant' : 'smooth';
  const bottom = () => window.scrollTo({ top:document.documentElement.scrollHeight, behavior:behavior() });
  function jump(delta: number) {
    const target = pages[Math.max(0, active + delta)];
    if (!target) return bottom();
    const top = window.scrollY + target.wrapper.getBoundingClientRect().top - 56;
    window.scrollTo({ top, behavior:behavior() });
  }
  const number = el('strong');
  const toggle = button(() => expand(actions.hidden));
  const top = button(() => window.scrollTo({ top:0, behavior:behavior() }));
  const prev = button(() => jump(-1));
  const next = button(() => jump(1));
  const end = button(bottom);
  const pause = button(togglePause);
  const link = el('a', { target:'_blank', rel:'noopener noreferrer' });
  const actions = el('div', { className:'ehx-ap-actions' }, [top, prev, next, end, pause, link]);
  const bar = kitScope([toggle, actions], {theme:'dark', className:'ehx-ap-dock'});
  bar.setAttribute('role','navigation');
  function label(node: HTMLElement, name: keyof typeof paths, text: string) {
    node.setAttribute('aria-label', text);
    if (node.dataset.icon === name) return;
    node.dataset.icon = name;
    if (node === toggle) node.replaceChildren(number, icon(name));
    else node.replaceChildren(icon(name));
  }
  function update() {
    const ru = resolveLang() === 'ru';
    const page = t('ap.page') + ' ' + (active + 1);
    const open = !actions.hidden;
    const paused = isPaused();
    bar.setAttribute('aria-label', ru ? 'Навигация по страницам' : 'Page navigation');
    bar.classList.toggle('ehx-ap-paused', paused);
    number.textContent = String(active + 1);
    toggle.setAttribute('aria-expanded', String(open));
    label(toggle, open ? 'fold' : 'expand', page + ' · ' + (open
      ? (ru ? 'Свернуть панель' : 'Collapse panel')
      : (ru ? 'Навигация по страницам' : 'Page navigation')) + (paused ? ' · ' + t('ap.paused') : ''));
    label(top, 'top', t('ap.top'));
    label(prev, 'prev', ru ? 'Предыдущая страница' : 'Previous page');
    label(next, 'next', ru ? 'Следующая страница' : 'Next page');
    label(end, 'bottom', t('ap.bottom'));
    label(pause, paused ? 'resume' : 'pause', (paused ? t('ap.resume') : t('ap.pause')) +
      (ru ? ' · Автозагрузка' : ' · Infinite scroll'));
    pause.setAttribute('aria-pressed', String(paused));
    link.href = pages[active]!.href;
    label(link, 'link', page + (ru ? ' · Открыть в новой вкладке' : ' · Open in new tab'));
  }
  function expand(open: boolean) {
    actions.hidden = !open;
    update();
  }
  function sync() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const index = currentPageIndex(pages, Math.max(60, window.innerHeight * .25));
      if (index === active) return;
      active = index;
      update();
    });
  }
  const resize = () => expand(!narrow.matches);
  const outside = (e: Event) => {
    if (narrow.matches && !actions.hidden && !bar.contains(e.target as Node)) expand(false);
  };
  bar.onkeydown = e => {
    if (e.key === 'Escape' && !actions.hidden) {
      expand(false);
      toggle.focus();
    }
  };
  document.body.append(bar);
  resize();
  sync();
  narrow.addEventListener('change', resize);
  document.addEventListener('pointerdown', outside, true);
  window.addEventListener('scroll', sync, {passive:true});
  window.addEventListener('resize', sync);
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(sync);
  observer?.observe(pages[0]!.wrapper);
  return {
    update, sync,
    destroy() {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      narrow.removeEventListener('change', resize);
      document.removeEventListener('pointerdown', outside, true);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      bar.remove();
    },
  };
}

export const PAGER_DOCK_CSS = `
.__P__-ap-dock {
  position:fixed; left:max(12px,env(safe-area-inset-left)); top:46%; transform:translateY(-50%);
  z-index:89; display:grid; gap:3px; padding:4px; background:var(--__P__-card);
  color:var(--__P__-foreground); border:1px solid var(--__P__-border);
  border-radius:14px; box-shadow:0 4px 18px #0003; font:600 12px/1 var(--__P__-font);
}
.__P__-ap-actions { display:grid; gap:3px; }
.__P__-ap-actions[hidden] { display:none!important; }
.__P__-ap-dock :is(button,a)[data-icon] {
  position:relative; display:flex; align-items:center; justify-content:center;
  padding:0; width:38px; min-width:0; height:36px; border:none; border-radius:9px;
  background:transparent; color:inherit; font:inherit; cursor:pointer;
}
.__P__-ap-dock > button[data-icon] {
  background:var(--__P__-secondary); font-variant-numeric:tabular-nums;
}
.__P__-ap-dock > button[data-icon] svg { width:12px; height:12px; }
.__P__-ap-dock.__P__-ap-paused > button[data-icon] { box-shadow: inset 0 -2px #e6a23c; }
.__P__-ap-dock :is(button,a)[data-icon]:is(:hover,:focus-visible,[aria-pressed=true]) {
  background:var(--__P__-primary); color:var(--__P__-primary-foreground);
}
@media (hover:hover) {
  .__P__-ap-dock [data-icon]:is(:hover,:focus-visible)::after {
    content:attr(aria-label); position:absolute; left:calc(100% + 12px); pointer-events:none;
    width:max-content; max-width:min(240px,100vw - 90px); padding:7px 10px; white-space:normal;
    color:var(--__P__-foreground); background:var(--__P__-popover); border-radius:8px;
    border:1px solid var(--__P__-border); box-shadow:0 4px 14px #0003; line-height:1.35;
  }
}
@media (max-width:1340px) {
  .__P__-ap-dock { left:env(safe-area-inset-left); border-radius:0 12px 12px 0; }
  .__P__-ap-dock:has(> button[aria-expanded=false]) { padding:1px; opacity:.82; }
  .__P__-ap-dock > button[data-icon=expand] { width:26px; height:42px; flex-direction:column; }
}
@media (max-height:405px) {
  .__P__-ap-dock { top:52%; }
  .__P__-ap-actions { grid-template-columns:repeat(2,38px); }
  .__P__-ap-dock > button[data-icon=fold] { width:100%; }
}
`;

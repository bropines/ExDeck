import { loadEnhancerSettings } from '../enhancer/settings';
import { bountyTranslation } from './newsTranslation';
import { resolveLang } from '@/i18n';
import { enableBountySort } from './bountySort';

type Cleanup = () => void;

function tabs(groups: HTMLElement[], labels: string[], undo: Cleanup[]) {
  const menu = document.createElement('nav');
  menu.className = 'ehx-directory';
  const original = groups.map(el => el.hidden);
  groups[0]!.before(menu);
  groups.forEach((group, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = labels[i] || String(i + 1);
    button.onclick = () => {
      groups.forEach(item => { item.hidden = item !== group; });
      for (const item of menu.children) item.setAttribute('aria-pressed',String(item === button));
    };
    menu.append(button);
  });
  menu.querySelector('button')?.click();
  undo.push(() => {
    groups.forEach((el,i) => { el.hidden = original[i]!; });
    menu.remove();
  });
}

function paginate(table: HTMLTableElement, undo: Cleanup[]) {
  const rows = [...table.rows].filter(row => row.cells.length > 1 && !row.querySelector('th') && !row.hidden);
  if (rows.length <= 12) return;
  const ru = resolveLang() === 'ru';
  const nav = document.createElement('div');
  nav.className = 'ehx-slice';
  const prev = document.createElement('button');
  const next = document.createElement('button');
  prev.type = next.type = 'button';
  prev.textContent = '←';
  next.textContent = '→';
  prev.setAttribute('aria-label',ru ? 'Назад' : 'Previous');
  next.setAttribute('aria-label',ru ? 'Далее' : 'Next');
  const count = document.createElement('output');
  const all = document.createElement('button');
  all.type = 'button';
  let offset = 0;
  let expanded = false;
  function refresh() {
    rows.forEach((row,i) => { row.hidden = !expanded && (i < offset || i >= offset + 12); });
    prev.disabled = expanded || offset === 0;
    next.disabled = expanded || offset + 12 >= rows.length;
    count.textContent = expanded ? String(rows.length) : (offset+1)+'–'+Math.min(offset+12,rows.length)+' / '+rows.length;
    all.textContent = expanded ? (ru ? 'Свернуть' : 'Collapse') : (ru ? 'Все строки' : 'All rows');
  }
  prev.onclick = () => { offset -= 12; refresh(); };
  next.onclick = () => { offset += 12; refresh(); };
  all.onclick = () => { expanded = !expanded; refresh(); };
  nav.append(prev,count,next,all);
  table.before(nav);
  table.classList.add('ehx-sliced');
  refresh();
  undo.push(() => {
    rows.forEach(row => { row.hidden = false; });
    nav.remove();
    table.classList.remove('ehx-sliced');
    if (!table.className) table.removeAttribute('class');
  });
}

export function enhanceDirectory(root: ParentNode, url: URL): Cleanup {
  const undo: Cleanup[] = [];
  const ru = resolveLang() === 'ru';
  const path = url.pathname;
  if (path === '/toplist.php') {
    const groups = Array.from(root.querySelectorAll<HTMLElement>('.ido > div:has(> .tdo)'));
    if (groups.length > 1) {
      tabs(groups,groups.map(el => {
        const title = el.querySelector('h2')?.textContent.trim().replace(/ Toplists$/i,'') ?? '';
        // Avoid the singular uploader metadata caption on the leaderboard.
        return title === 'Uploader' ? 'Uploaders' : title === 'Gallery' ? 'Galleries' : title;
      }),undo);
    }
    for (const group of groups) {
      const cls = group.getAttribute('class');
      group.classList.add('dc','ehx-ranking');
      undo.push(() => cls === null ? group.removeAttribute('class') : group.setAttribute('class',cls));
    }
  }
  if (path === '/bounty.php') {
    for (const table of root.querySelectorAll<HTMLTableElement>('table.itg')) {
      undo.push(enableBountySort(table, ru));
    }
    const panel = root.querySelector('#b.stuffbox > #c');
    if (panel) {
      const groups = Array.from(panel.querySelectorAll<HTMLElement>(':scope > :is(#a,#g,#h)'));
      if (groups.length > 1) {
        const labels: Record<string,string> = ru
          ? {a:'Участие',g:'Награда',h:'Заявки'}
          : {a:'Participation',g:'Rewards',h:'Claims'};
        tabs(groups,groups.map(e=>labels[e.id]!),undo);
      }
    }
    const description = root.querySelector<HTMLElement>('#b.stuffbox #x');
    if (description && description.textContent.length > 550) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'ehx-description-toggle';
      function collapse(short: boolean) {
        description!.toggleAttribute('data-ehx-short',short);
        toggle.setAttribute('aria-expanded',String(!short));
        toggle.textContent = short ? (ru ? 'Читать полностью' : 'Read more') : (ru ? 'Свернуть' : 'Collapse');
      }
      collapse(true);
      toggle.onclick = () => collapse(!description.hasAttribute('data-ehx-short'));
      description.after(toggle);
      undo.push(()=>{toggle.remove();description.removeAttribute('data-ehx-short');});
    }
    if (description && loadEnhancerSettings().bountyTranslate) {
      const title = root.querySelector('#b.stuffbox > h1');
      if (title) undo.push(bountyTranslation(title, ru ? 'Название заказа' : 'Bounty title'));
      undo.push(bountyTranslation(description, ru ? 'Описание заказа' : 'Bounty description'));
    }
    // The bounty directory already has server-side pagination. Only split detail tables.
    for (const table of root.querySelectorAll<HTMLTableElement>('#b.stuffbox #c table')) {
      paginate(table,undo);
    }
    for (const pair of root.querySelectorAll('#t.stuffbox > .d1')) {
      for (const [image,body] of [['.d2','.d4'],['.d6','.d5']] as const) {
        const cover = pair.querySelector(image);
        const info = pair.querySelector(body);
        if (!cover || !info) continue;
        const marker = document.createComment('cover');
        cover.before(marker);
        const content = document.createElement('div');
        content.className = 'ehx-order-info';
        content.append(...info.childNodes);
        info.append(cover, content);
        undo.push(() => content.replaceWith(...content.childNodes));
        undo.push(()=>marker.replaceWith(cover));
      }
    }
  }
  return () => { while (undo.length) undo.pop()!(); };
}

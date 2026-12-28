import { loadEnhancerSettings } from '../enhancer/settings';
import { articleText, newsTranslation } from './newsTranslation';
import { resolveLang } from '@/i18n';

function category(item: Element) {
  const title = item.querySelector('.newstitle')?.textContent ?? '';
  if (/\b(lottery|awards?|contest|festival|event|yuletide|celebration|anniversary)\b/i.test(title)) return 'events';
  if (/\b(servers?|maintenance|outage|updates?|downtime|uploader|network|security|storage|migration|release)\b/i.test(title)) return 'site';
  return 'other';
}

function choices(items: [string, string][], name: string, onSelect: (key: string) => void) {
  const menu = document.createElement('nav');
  menu.className = 'ehx-news-choice';
  menu.setAttribute('aria-label', name);
  for (const [key, label] of items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.onclick = () => {
      for (const child of menu.children) child.setAttribute('aria-pressed', String(child === button));
      onSelect(key);
    };
    menu.append(button);
  }
  menu.querySelector('button')?.click();
  return menu;
}

function excerpt(body: Element, ru: boolean, undo: (() => void)[]) {
  // Superseded announcements must not look current in the plain-text excerpt.
  const text = articleText(body).replace(/\s+/g, ' ');
  if (text.length <= 480) return;
  const preview = document.createElement('div');
  preview.className = 'ehx-news-preview';
  preview.textContent = Array.from(text).slice(0, 420).join('').replace(/\s+\S*$/, '') + '…';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ehx-news-expand';
  function show(full: boolean) {
    body.toggleAttribute('data-ehx-news-hide', !full);
    preview.hidden = full;
    button.setAttribute('aria-expanded', String(full));
    button.textContent = full ? (ru ? 'Свернуть' : 'Show less') : (ru ? 'Читать полностью' : 'Show more');
  }
  button.onclick = () => {
    show(!preview.hidden);
    if (!preview.hidden && button.getBoundingClientRect().top < 0) preview.scrollIntoView({ block: 'center' });
  };
  body.after(preview, button);
  show(false);
  undo.push(() => {
    body.removeAttribute('data-ehx-news-hide');
    preview.remove();
    button.remove();
  });
}

function batchChanges(entries: Element[], ru: boolean, undo: (() => void)[]) {
  const size = 8;
  const grid = entries[0]!.parentElement!;
  grid.setAttribute('data-ehx-news-grid', '');
  if (entries.length <= size) {
    undo.push(() => grid.removeAttribute('data-ehx-news-grid'));
    return;
  }
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'ehx-news-more';
  entries.at(-1)!.after(more);
  let visible = 0;
  function showNext() {
    visible = Math.min(visible + size, entries.length);
    entries.forEach((entry, i) => entry.toggleAttribute('data-ehx-news-hide', i >= visible));
    more.hidden = visible === entries.length;
    more.textContent = (ru ? 'Показать ещё' : 'Load more') + ' · ' + visible + ' / ' + entries.length;
  }
  more.onclick = showNext;
  showNext();
  undo.push(() => {
    grid.removeAttribute('data-ehx-news-grid');
    more.remove();
    for (const entry of entries) entry.removeAttribute('data-ehx-news-hide');
  });
}

/** Group existing forum markup, retaining the native links, text nodes and their order. */
export function enhanceNews(root: ParentNode): () => void {
  const sidebar = root.querySelector('#newsinner td.nd:first-child');
  if (!sidebar || sidebar.hasAttribute('data-ehx-news')) return () => {};
  sidebar.setAttribute('data-ehx-news', '');
  const ru = resolveLang() === 'ru';
  const undo: (() => void)[] = [];
  const groups: HTMLElement[] = [];
  for (const section of sidebar.querySelectorAll('.nwo')) {
    const body = section.querySelector(':scope > .nwi, :scope > div:has(> b)');
    if (!body) continue;
    let group: HTMLElement | null = null;
    const changelog = /^\d{4}-\d{2}-\d{2}$/.test(body.querySelector('b')?.textContent.trim() ?? '');
    for (const node of [...body.childNodes]) {
      if (node instanceof HTMLElement && node.matches('b,strong')) {
        const span = node.querySelector('span');
        const warning = span?.dataset.ehxTone === 'bad' ||
          /^(red|rgb\(255, 0, 0\))$/i.test(span?.style.color ?? '');
        const date = /^\d{4}-\d{2}-\d{2}$/.test(node.textContent.trim());
        if (warning || date || !changelog) {
          group = document.createElement('section');
          group.className = warning ? 'ehx-news-warning' : date ? 'ehx-news-change' : 'ehx-news-status';
          node.before(group);
          groups.push(group);
        }
      }
      group?.append(node);
    }
  }
  const table = sidebar.closest('table');
  const feed = sidebar.nextElementSibling;
  const status = sidebar.querySelector('.ehx-news-status, .ehx-news-warning')?.closest('.nwo');
  const changes = sidebar.querySelector('.ehx-news-change')?.closest('.nwo');
  // Translating an article must also work if the status or changelog panel is missing.
  const translate = loadEnhancerSettings().newsTranslate;
  const posts = [...(feed?.querySelectorAll('.newstable') ?? [])].map(item => ({ item, type: category(item) }));
  for (const { item } of posts) {
    const body = item.querySelector('.newstext');
    if (body) {
      excerpt(body, ru, undo);
      if (translate) undo.push(newsTranslation(body));
    }
  }
  if (table && feed && status && changes && status !== changes && posts.length) {
    const archive = feed.querySelector('a[href*="showforum=2"]')?.parentElement;
    if (archive && !archive.closest('.newstable')) {
      archive.classList.add('ehx-news-archive');
      undo.push(() => archive.classList.remove('ehx-news-archive'));
      for (const child of archive.childNodes) {
        if (!(child instanceof Text) || !/^\s*[\[\]]\s*$/.test(child.data)) continue;
        const original = child.data;
        child.data = '';
        undo.push(() => { child.data = original; });
      }
    }
    const entries = [...changes.querySelectorAll('.ehx-news-change')];
    for (const entry of entries) {
      const copy = document.createElement('div');
      copy.className = 'ehx-news-copy';
      copy.append(...[...entry.childNodes].slice(1));
      entry.append(copy);
      excerpt(copy, ru, undo);
      if (translate) undo.push(newsTranslation(copy));
      undo.push(() => copy.replaceWith(...copy.childNodes));
    }
    batchChanges(entries, ru, undo);
    // The short feed already has per-article expansion. Only batch the archive.
    const grid = posts[0]!.item.parentElement!;
    grid.setAttribute('data-ehx-news-grid', '');
    undo.push(() => grid.removeAttribute('data-ehx-news-grid'));
    const filterPosts = (key: string) => {
      for (const { item, type } of posts) item.toggleAttribute('data-ehx-news-hide', key !== 'all' && type !== key);
    };
    const types: [string, string][] = [
      ['events', ru ? 'События' : 'Events'], ['site', ru ? 'Работа сайта' : 'Site updates'], ['other', ru ? 'Прочее' : 'Other'],
    ];
    const available = types.filter(([type]) => posts.some(post => post.type === type));
    if (available.length > 1) {
      const filters = choices([['all', ru ? 'Все' : 'All'], ...available], ru ? 'Категории' : 'Categories', filterPosts);
      feed.prepend(filters);
      undo.push(() => {
        filters.remove();
        for (const post of posts) post.item.removeAttribute('data-ehx-news-hide');
      });
    }
    const warning = status.querySelector('.ehx-news-warning');
    const notice = document.createElement('details');
    if (warning) {
      const marker = document.createComment('warning');
      warning.replaceWith(marker);
      const summary = document.createElement('summary');
      summary.textContent = ru ? 'Предупреждение сайта' : 'Site warning';
      notice.className = 'ehx-news-notice';
      notice.append(summary, warning);
      table.before(notice);
      undo.push(() => { marker.replaceWith(warning); notice.remove(); });
    }
    const panels = [status, changes].map(section => section.closest('details') ?? section);
    for (const panel of panels) {
      if (panel instanceof HTMLDetailsElement) {
        const open = panel.open;
        panel.open = true;
        undo.push(() => { panel.open = open; });
      }
    }
    const tabs = choices([
      ['feed', ru ? 'Новости' : 'News'], ['status', ru ? 'Состояние' : 'Status'],
      ['changes', ru ? 'Изменения' : 'Changelog'],
    ], ru ? 'Разделы новостей' : 'News sections', key => {
      sidebar.toggleAttribute('data-ehx-news-hide', key === 'feed');
      feed.toggleAttribute('data-ehx-news-hide', key !== 'feed');
      panels[0]!.toggleAttribute('data-ehx-news-hide', key !== 'status');
      panels[1]!.toggleAttribute('data-ehx-news-hide', key !== 'changes');
      notice.open = key === 'status';
    });
    table.setAttribute('data-ehx-news-tabs', '');
    (warning ? notice : table).before(tabs);
    undo.push(() => {
      tabs.remove();
      table.removeAttribute('data-ehx-news-tabs');
      for (const panel of [sidebar, feed, ...panels]) panel.removeAttribute('data-ehx-news-hide');
    });
  }
  return () => {
    for (const restore of undo) restore();
    for (const group of groups) group.replaceWith(...group.childNodes);
    sidebar.removeAttribute('data-ehx-news');
  };
}

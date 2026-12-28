import { builtinIcon } from '@/ui/kit';

const paths: Record<string, string> = {
  '/': 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  '/popular': 'M12 22C2 22 2 11 8 7q0 4 2 4 4-4 2-9 10 6 8 14-1 6-8 6Z',
  '/torrents.php': 'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
  '/favorites.php': 'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z',
  '/mytags': 'M3 3h9l10 10-9 9L3 12ZM8 7a1 1 0 1 0 0 2 1 1 0 1 0 0-2',
  '/home.php': 'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
  '/toplist.php': 'M3 21V10h6v11m0 0V3h6v18m0 0v-7h6v7H3',
  '/bounty.php': 'M6 3h12v5a6 6 0 1 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 2v6m-5 1h10',
  '/news.php': 'M5 3h16v16q0 2-2 2H5q-3 0-3-3V8h3Zm4 5h8M9 12h8m-8 4h5',
  upload: 'M12 16V3M7 8l5-5 5 5M3 16v5h18v-5',
  switch: 'M3 7h17l-4-4m5 14H4l4 4',
  forum: 'M3 4h18v13H9l-6 4ZM7 9h10M7 13h6',
  wiki: 'M12 6Q8 3 2 5v15q5-2 10 0 5-2 10 0V5q-6-2-10 1v14',
  game: 'M3 3l5 1 12 15M21 3l-5 1L4 19M3 14l6 6m6 0 6-6M3 21l3-3m12 0 3 3',
  tor: 'M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z',
};

function iconFor(link: HTMLAnchorElement) {
  const host = link.hostname;
  const key = host.includes('.onion') ? 'tor'
    : host.startsWith('forums.') ? 'forum'
    : host.includes('ehwiki') ? 'wiki'
    : host.includes('hentaiverse') ? 'game'
    : host.startsWith('upld.') || link.pathname.startsWith('/upld/') ? 'upload'
    : link.closest('[data-ehx-nav]') ? 'switch' : link.pathname;
  if (key === '/watched' || key === '/uconfig.php') {
    return builtinIcon(key === '/watched' ? 'eye' : 'settings', 'ehx-nav-icon');
  }
  const d = paths[key];
  if (!d) return null;
  return pathIcon(d, 'ehx-nav-icon');
}

export function pathIcon(d: string, className: string) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add(className);
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}

export function attachNavIcons() {
  const bar = document.getElementById('nb');
  if (!bar) return () => {};
  const undo: Array<() => void> = [];
  function decorate() {
    for (const link of bar!.querySelectorAll<HTMLAnchorElement>('a[href]')) {
      if (link.querySelector('.ehx-nav-icon')) continue;
      const icon = iconFor(link);
      if (!icon) continue;
      const title = link.getAttribute('title');
      const label = link.textContent?.trim() || title;
      if (!label) continue;
      const aria = link.getAttribute('aria-label');
      if (!title) link.title = label;
      if (!aria) link.setAttribute('aria-label', label);
      link.prepend(icon);
      undo.push(() => {
        icon.remove();
        if (!title) link.removeAttribute('title');
        if (!aria) link.removeAttribute('aria-label');
      });
    }
  }
  decorate();
  // The domain switch is mounted after the native navigation.
  const observer = new MutationObserver(decorate);
  observer.observe(bar, { childList:true });
  return () => { observer.disconnect(); undo.forEach(fn => fn()); };
}

import { isPortalUrl } from './portal';
import { attachNavIcons } from './navIcons';

const GALLERY_ROOT_EXACT = new Set([
  '/',
  '/doujinshi',
  '/manga',
  '/artistcg',
  '/gamecg',
  '/western',
  '/non-h',
  '/imageset',
  '/cosplay',
  '/asianporn',
  '/misc',
]);

const NAV_PREFIXES = [
  '/watched',
  '/popular',
  '/torrents.php',
  '/favorites.php',
  '/home.php',
  '/toplist.php',
  '/bounty.php',
  '/news.php',
  '/uconfig.php',
  '/upld/',
  '/mytags',
];

const HOME_SUBPATHS = [
  '/home.php',
  '/stats.php',
  '/hentaiathome.php',
  '/bitcoin.php',
  '/hathperks.php',
  '/exchange.php',
  '/logs.php',
];

function isGalleryListRootPath(pathname: string): boolean {
  const normalized = pathname.toLowerCase();
  if (GALLERY_ROOT_EXACT.has(normalized)) return true;
  if (normalized.startsWith('/tag/') || normalized.startsWith('/uploader/')) {
    return true;
  }
  return false;
}

function matchActiveNavHref(currentPath: string, linkPath: string): boolean {
  const cur = currentPath.toLowerCase();
  const target = linkPath.toLowerCase();

  if (isGalleryListRootPath(cur)) {
    return target === '/';
  }

  if (HOME_SUBPATHS.some((p) => cur.startsWith(p))) {
    return target === '/home.php';
  }

  for (const prefix of NAV_PREFIXES) {
    if (cur === prefix || cur.startsWith(`${prefix}/`)) {
      return target === prefix || target.startsWith(`${prefix}/`);
    }
  }

  return false;
}

function highlightActiveNav(): () => void {
  const restored: Array<{
    el: HTMLAnchorElement;
    prevActive: string | null;
    prevCurrent: string | null;
  }> = [];

  const links = document.querySelectorAll<HTMLAnchorElement>('#nb a[href]');
  const currentHost = window.location.hostname;
  const currentPath = window.location.pathname || '/';

  for (const link of links) {
    let parsed: URL;
    try {
      parsed = new URL(link.href, window.location.href);
    } catch {
      continue;
    }

    if (parsed.hostname !== currentHost) continue;
    if (!matchActiveNavHref(currentPath, parsed.pathname || '/')) continue;

    restored.push({
      el: link,
      prevActive: link.getAttribute('data-ehx-nav-active'),
      prevCurrent: link.getAttribute('aria-current'),
    });
    link.setAttribute('data-ehx-nav-active', '1');
    link.setAttribute('aria-current', 'page');
    break;
  }

  return () => {
    for (const item of restored) {
      if (item.prevActive === null) {
        item.el.removeAttribute('data-ehx-nav-active');
      } else {
        item.el.setAttribute('data-ehx-nav-active', item.prevActive);
      }
      if (item.prevCurrent === null) {
        item.el.removeAttribute('aria-current');
      } else {
        item.el.setAttribute('aria-current', item.prevCurrent);
      }
    }
  };
}

const DEFAULT_EX_ONION =
  'http://exhentai55ld2wyap5juskbm67czulomrouspdacjamjeloj7ugjbsad.onion';
const ONION_SESSION_KEY = 'ehx:onion-origin';

function moveTorMirrorToNav(): () => void {
  const nb = document.getElementById('nb');
  const heading = document.querySelector<HTMLElement>('h1.ih');
  const onionLink = heading?.querySelector<HTMLAnchorElement>('a[href*=".onion"]');

  let prevDisplay = '';
  let prevReplaced: string | null = null;
  let hidHeading = false;

  if (onionLink?.href) {
    try {
      const origin = new URL(onionLink.href).origin;
      sessionStorage.setItem(ONION_SESSION_KEY, origin);
    } catch {
      // Ignore invalid URL
    }
    if (heading) {
      prevDisplay = heading.style.display;
      prevReplaced = heading.getAttribute('data-ehx-replaced');
      heading.setAttribute('data-ehx-replaced', '1');
      heading.style.display = 'none';
      hidHeading = true;
    }
  }

  let wrap: HTMLDivElement | null = null;
  const isEx = location.hostname.endsWith('exhentai.org');
  if (nb && isEx && !nb.querySelector('[data-ehx-tor-btn="1"]')) {
    let onionOrigin = DEFAULT_EX_ONION;
    try {
      const saved = sessionStorage.getItem(ONION_SESSION_KEY);
      if (saved && saved.includes('.onion')) onionOrigin = saved;
    } catch {
      // Ignore storage errors
    }

    wrap = document.createElement('div');
    wrap.setAttribute('data-ehx-tor-btn', '1');
    wrap.setAttribute('data-ehx-nav-ext', '1');
    const a = document.createElement('a');
    a.href = `${onionOrigin}${location.pathname}${location.search}`;
    a.textContent = 'TOR mirror';
    a.title = 'ExHentai Onion / TOR Mirror';
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    wrap.appendChild(a);
    nb.appendChild(wrap);
  }

  return () => {
    wrap?.remove();
    if (hidHeading && heading) {
      if (prevReplaced === null) {
        heading.removeAttribute('data-ehx-replaced');
      } else {
        heading.setAttribute('data-ehx-replaced', prevReplaced);
      }
      heading.style.display = prevDisplay;
    }
  };
}

function hoistNewsNavBar(): () => void {
  const nb = document.getElementById('nb');
  const newsOuter = document.getElementById('newsouter');
  if (!nb || !newsOuter || !newsOuter.contains(nb) || !newsOuter.parentNode) {
    return () => {};
  }

  const origParent = nb.parentNode;
  const origNext = nb.nextSibling;
  newsOuter.parentNode.insertBefore(nb, newsOuter);

  return () => {
    if (!origParent) return;
    if (origNext && origNext.parentNode === origParent) {
      origParent.insertBefore(nb, origNext);
    } else {
      origParent.appendChild(nb);
    }
  };
}

function unifyNavBar(): () => void {
  const nb = document.getElementById('nb');
  if (!nb) return () => {};

  const added: HTMLElement[] = [];
  const host = location.hostname.toLowerCase();
  const isEh = host === 'e-hentai.org' || host === 'upld.e-hentai.org';
  const isEx = host === 'exhentai.org' || host === 'upld.exhentai.org';

  // The domain switch has the same path as the current page. It must not
  // suppress the corresponding local item when modules remount on popstate.
  const destinations = new Set(Array.from(
    nb.querySelectorAll<HTMLAnchorElement>('a[href]:not([data-ehx-nav] a)'),
    a => a.origin + a.pathname.replace(/\/+$/, ''),
  ));
  const hasHref = (url: string) => destinations.has(url.replace(/\/+$/, ''));

  const makeItem = (label: string, href: string, external: boolean) => {
    const wrap = document.createElement('div');
    wrap.setAttribute('data-ehx-unified-nav', '1');
    if (external) wrap.setAttribute('data-ehx-nav-ext', '1');
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    wrap.appendChild(a);
    added.push(wrap);
    return wrap;
  };

  if (isEh) {
    const favLink = nb.querySelector<HTMLAnchorElement>('a[href*="/favorites.php"]');
    let anchorAfter: Element | null = favLink?.closest('#nb > div') ?? null;
    if (!hasHref('https://e-hentai.org/uconfig.php')) {
      const item = makeItem('Settings', 'https://e-hentai.org/uconfig.php', false);
      if (anchorAfter && anchorAfter.parentNode === nb) {
        anchorAfter.after(item);
        anchorAfter = item;
      } else {
        nb.appendChild(item);
        anchorAfter = item;
      }
    }
    if (!hasHref('https://e-hentai.org/mytags')) {
      const item = makeItem('My Tags', 'https://e-hentai.org/mytags', false);
      if (anchorAfter && anchorAfter.parentNode === nb) {
        anchorAfter.after(item);
      } else {
        nb.appendChild(item);
      }
    }
  } else if (isEx) {
    const ehItems: Array<[string, string]> = [
      ['My Home', 'https://e-hentai.org/home.php'],
      ['Toplists', 'https://e-hentai.org/toplist.php'],
      ['Bounties', 'https://e-hentai.org/bounty.php'],
      ['News', 'https://e-hentai.org/news.php'],
      ['HentaiVerse', 'https://hentaiverse.org/'],
    ];
    for (const [label, href] of ehItems) {
      if (hasHref(href)) continue;
      nb.appendChild(makeItem(label, href, !isPortalUrl(new URL(href))));
    }
  }

  return () => {
    for (const node of added) node.remove();
  };
}

function organizeNavBar(): () => void {
  const nb = document.getElementById('nb');
  if (!nb) return () => {};

  const movedNodes: Array<{
    el: HTMLElement;
    parent: Node;
    next: ChildNode | null;
  }> = [];
  const markedExt: Array<{ el: HTMLElement; prev: string | null }> = [];
  const hiddenDupes: Array<{ el: HTMLElement; prev: string | null }> = [];
  const seenHrefs = new Set<string>();

  const markExt = (node: HTMLElement) => {
    markedExt.push({ el: node, prev: node.getAttribute('data-ehx-nav-ext') });
    node.setAttribute('data-ehx-nav-ext', '1');
  };

  // Mark external / full-reload links and deduplicate identical URLs
  const children = Array.from(nb.children).filter(
    (c): c is HTMLElement => c instanceof HTMLElement,
  );

  for (const child of children) {
    if (child.hasAttribute('data-ehx-nav-sep')) {
      child.remove();
      continue;
    }
    const link = child.querySelector<HTMLAnchorElement>('a[href]');
    if (!link) continue;
    const href = link.getAttribute('href') ?? '';

    try {
      const parsed = new URL(href, location.href);
      const norm = `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}${parsed.search}`.toLowerCase();

      // A domain switch is a separate command even when it points at
      // the same path as an in-page account tab.
      if (child.hasAttribute('data-ehx-nav') && ['e-hentai.org','exhentai.org'].includes(parsed.hostname)) {
        markExt(child);
        continue;
      }
      if (seenHrefs.has(norm)) {
        hiddenDupes.push({ el: child, prev: child.getAttribute('data-ehx-replaced') });
        child.setAttribute('data-ehx-replaced', '1');
        continue;
      }
      seenHrefs.add(norm);
      if (location.hostname.endsWith('exhentai.org') && isPortalUrl(parsed)) continue;
    } catch {
      // Ignore malformed URLs
    }

    const isUploads = /(?:^|\/\/)upld\./i.test(href) || href.includes('/upld/');
    const isExtHost =
      /^https?:/i.test(href) &&
      (() => {
        try {
          return new URL(href, location.href).hostname !== location.hostname;
        } catch {
          return false;
        }
      })();
    const isTor = child.hasAttribute('data-ehx-tor-btn');
    const isEnhNav = child.hasAttribute('data-ehx-nav');

    if (isUploads || isExtHost || isTor || isEnhNav) {
      markExt(child);
      if (child.parentNode === nb) {
        movedNodes.push({
          el: child,
          parent: nb,
          next: child.nextSibling,
        });
      }
    }
  }

  // Reorder: append external/reload items after all in-app items
  const extItems = Array.from(nb.children).filter(
    (c): c is HTMLElement =>
      c instanceof HTMLElement &&
      c.getAttribute('data-ehx-nav-ext') === '1' &&
      c.getAttribute('data-ehx-replaced') !== '1',
  );
  if (extItems.length === 0) {
    return () => {
      for (const d of hiddenDupes) {
        if (d.prev === null) d.el.removeAttribute('data-ehx-replaced');
        else d.el.setAttribute('data-ehx-replaced', d.prev);
      }
      for (const m of markedExt) {
        if (m.prev === null) m.el.removeAttribute('data-ehx-nav-ext');
        else m.el.setAttribute('data-ehx-nav-ext', m.prev);
      }
    };
  }

  const sep = document.createElement('div');
  sep.setAttribute('data-ehx-nav-sep', '1');
  sep.setAttribute('aria-hidden', 'true');
  if (children.some(el => !el.hasAttribute('data-ehx-nav-ext') &&
      !el.hasAttribute('data-ehx-replaced') && el.querySelector('a[href]'))) nb.appendChild(sep);
  for (const item of extItems) {
    nb.appendChild(item);
  }

  return () => {
    sep.remove();
    for (const d of hiddenDupes) {
      if (d.prev === null) d.el.removeAttribute('data-ehx-replaced');
      else d.el.setAttribute('data-ehx-replaced', d.prev);
    }
    for (let i = movedNodes.length - 1; i >= 0; i -= 1) {
      const m = movedNodes[i];
      if (!m) continue;
      if (m.next && m.next.parentNode === m.parent) {
        m.parent.insertBefore(m.el, m.next);
      } else {
        m.parent.appendChild(m.el);
      }
    }
    for (const m of markedExt) {
      if (m.prev === null) m.el.removeAttribute('data-ehx-nav-ext');
      else m.el.setAttribute('data-ehx-nav-ext', m.prev);
    }
  };
}

export function enhanceNavigation(): () => void {
  const undo = [hoistNewsNavBar(), unifyNavBar(), highlightActiveNav(), moveTorMirrorToNav(), organizeNavBar(), attachNavIcons()];
  return () => { for (const restore of undo.reverse()) restore(); };
}

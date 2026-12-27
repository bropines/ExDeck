import type { PageType } from '@/core/types';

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
  '/uconfig.php',
  '/upld/',
  '/mytags',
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

function stripStrayBrackets(): () => void {
  const originals = new Map<Text, string>();
  const containers = document.querySelectorAll<HTMLElement>(
    '#searchbox .nopm, #postnewcomment, .c4, #torrentsearch',
  );

  for (const container of containers) {
    for (let node = container.firstChild; node; node = node.nextSibling) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const textNode = node as Text;
      const raw = textNode.nodeValue;
      if (raw === null) continue;
      const trimmed = raw.trim();
      if (!trimmed.includes('[') && !trimmed.includes(']')) continue;
      if (originals.has(textNode)) continue;

      originals.set(textNode, raw);
      const cleaned = raw.replace(/[\[\]]/g, '');
      textNode.nodeValue = cleaned.trim() ? cleaned : '';
    }
  }

  return () => {
    for (const [textNode, originalValue] of originals) {
      textNode.nodeValue = originalValue;
    }
    originals.clear();
  };
}

interface UnwrapRecord {
  wrapper: HTMLElement;
  parent: Node;
  children: Node[];
  anchor: ChildNode | null;
}

function unwrapRecords(records: UnwrapRecord[]): void {
  for (let i = records.length - 1; i >= 0; i -= 1) {
    const rec = records[i];
    if (!rec || !rec.wrapper.isConnected) continue;
    const before = rec.wrapper.nextSibling;
    for (const child of rec.children) {
      rec.parent.insertBefore(child, before ?? rec.anchor);
    }
    rec.wrapper.remove();
  }
}

function groupUconfigSections(): () => void {
  const settingsForm = Array.from(
    document.querySelectorAll<HTMLElement>('#outer form'),
  ).find((f) => f.querySelector('h2') !== null);
  const root =
    settingsForm ??
    document.querySelector<HTMLElement>('#outer > div > form') ??
    document.querySelector<HTMLElement>('#outer');
  if (!root) return () => {};
  if (root.querySelector('.ehx-uconfig-group')) return () => {};

  const records: UnwrapRecord[] = [];
  const headings = Array.from(root.children).filter(
    (el): el is HTMLHeadingElement => el.tagName === 'H2',
  );

  for (const heading of headings) {
    if (!heading.parentNode || heading.parentNode !== root) continue;

    const groupNodes: ChildNode[] = [heading];
    let optOuterCount = 0;
    let cursor = heading.nextSibling;

    while (cursor) {
      if (cursor.nodeType === Node.ELEMENT_NODE) {
        const el = cursor as HTMLElement;
        if (el.classList.contains('optouter')) {
          groupNodes.push(el);
          optOuterCount += 1;
          cursor = cursor.nextSibling;
          continue;
        }
        break;
      }
      if (cursor.nodeType === Node.TEXT_NODE && !cursor.nodeValue?.trim()) {
        cursor = cursor.nextSibling;
        continue;
      }
      break;
    }

    if (groupNodes.length <= 1 && optOuterCount === 0) continue;

    const wrapper = document.createElement('section');
    wrapper.className = 'ehx-uconfig-group';

    const insertBeforeNode = heading;
    root.insertBefore(wrapper, insertBeforeNode);

    for (const node of groupNodes) {
      wrapper.appendChild(node);
    }

    const isWide =
      optOuterCount >= 2 ||
      wrapper.querySelector('#catset, textarea, table, .optrow') !== null;
    if (isWide) {
      wrapper.setAttribute('data-ehx-wide', '1');
    }

    records.push({
      wrapper,
      parent: root,
      children: groupNodes,
      anchor: wrapper.nextSibling,
    });
  }

  return () => unwrapRecords(records);
}

function wrapGalleryDetailColumns(): () => void {
  const gmid = document.getElementById('gmid');
  if (!gmid) return () => {};
  if (gmid.querySelector('.ehx-gm-cols')) return () => {};

  const gd3 = document.getElementById('gd3');
  const gd4 = document.getElementById('gd4');
  const gd5 = document.getElementById('gd5');

  if (
    !gd3 ||
    !gd4 ||
    !gd5 ||
    gd3.parentElement !== gmid ||
    gd4.parentElement !== gmid ||
    gd5.parentElement !== gmid
  ) {
    return () => {};
  }

  const wrapper = document.createElement('div');
  wrapper.className = 'ehx-gm-cols';

  const gd2 = document.getElementById('gd2');
  const insertAnchor =
    gd2 && gd2.parentElement === gmid ? gd2.nextSibling : gd3;
  gmid.insertBefore(wrapper, insertAnchor);

  const children: Node[] = [gd3, gd4, gd5];
  for (const child of children) {
    wrapper.appendChild(child);
  }

  const record: UnwrapRecord = {
    wrapper,
    parent: gmid,
    children,
    anchor: wrapper.nextSibling,
  };

  return () => unwrapRecords([record]);
}

export function enhanceSiteDom(page: PageType): () => void {
  const cleanups: Array<() => void> = [];

  cleanups.push(highlightActiveNav());
  cleanups.push(stripStrayBrackets());

  if (page === 'uconfig') {
    cleanups.push(groupUconfigSections());
  } else if (page === 'galleryDetail') {
    cleanups.push(wrapGalleryDetailColumns());
  }

  return () => {
    for (let i = cleanups.length - 1; i >= 0; i -= 1) {
      cleanups[i]?.();
    }
  };
}

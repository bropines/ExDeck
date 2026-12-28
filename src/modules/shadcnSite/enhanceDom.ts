import type { PageType } from '@/core/types';
import { enhanceReaderPage } from './readerPage';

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

function stripStrayBrackets(): () => void {
  const originals = new Map<Text, string>();
  const containers = document.querySelectorAll<HTMLElement>(
    '#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentform p, #lb > div, #m .h .r, #m table.mt td',
  );

  for (const container of containers) {
    for (let node = container.firstChild; node; node = node.nextSibling) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const textNode = node as Text;
      const raw = textNode.nodeValue;
      if (raw === null) continue;
      if (!raw.includes('[') && !raw.includes(']')) continue;
      if (originals.has(textNode)) continue;

      let cleaned = raw;
      if (/^[\s\[\]]+$/.test(raw)) {
        cleaned = '';
      } else {
        const nextEl = node.nextSibling instanceof Element ? node.nextSibling : null;
        const prevEl = node.previousSibling instanceof Element ? node.previousSibling : null;
        if (nextEl && (nextEl.tagName === 'A' || nextEl.querySelector('a'))) {
          cleaned = cleaned.replace(/\s*\[\s*$/, ' ');
        }
        if (prevEl && (prevEl.tagName === 'A' || prevEl.querySelector('a'))) {
          cleaned = cleaned.replace(/^\s*\]\s*/, ' ');
        }
      }

      if (cleaned !== raw) {
        originals.set(textNode, raw);
        textNode.nodeValue = cleaned;
      }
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
        if (el.tagName === 'A' && el.hasAttribute('name')) {
          groupNodes.push(el);
          cursor = cursor.nextSibling;
          continue;
        }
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

    records.push({
      wrapper,
      parent: root,
      children: groupNodes,
      anchor: wrapper.nextSibling,
    });
  }

  return () => unwrapRecords(records);
}

function normalizeFavoritesBar(): () => void {
  const saved: Array<{
    el: HTMLElement;
    width: string;
    float: string;
    padding: string;
    height: string;
  }> = [];

  const strip = (el: HTMLElement) => {
    saved.push({
      el,
      width: el.style.width,
      float: el.style.float,
      padding: el.style.padding,
      height: el.style.height,
    });
    el.style.width = '';
    el.style.float = '';
    el.style.padding = '';
    el.style.height = '';
  };

  const bar = document.querySelector<HTMLElement>('.ido > .nosel');
  if (bar) {
    strip(bar);
    const pills = bar.querySelectorAll<HTMLElement>('.fp, .fps');
    for (const pill of pills) {
      strip(pill);
      for (const child of Array.from(pill.children)) {
        if (child instanceof HTMLElement && !child.classList.contains('i')) {
          strip(child);
        }
      }
    }
  }

  return () => {
    for (let i = saved.length - 1; i >= 0; i -= 1) {
      const rec = saved[i];
      if (!rec) continue;
      rec.el.style.width = rec.width;
      rec.el.style.float = rec.float;
      rec.el.style.padding = rec.padding;
      rec.el.style.height = rec.height;
    }
  };
}

function enhanceCommentEditor(): () => void {
  const textarea = document.querySelector<HTMLTextAreaElement>(
    '#formdiv textarea[name="commenttext_new"], #formdiv textarea',
  );
  if (!textarea || !textarea.parentNode) return () => {};
  if (document.querySelector('.ehx-comment-toolbar')) return () => {};

  const toolbar = document.createElement('div');
  toolbar.className = 'ehx-comment-toolbar';

  const tools: Array<{ label: string; open: string; close: string; cls?: string; title: string }> = [
    { label: 'B', open: '[b]', close: '[/b]', cls: 'ehx-cmt-b', title: 'Bold' },
    { label: 'I', open: '[i]', close: '[/i]', cls: 'ehx-cmt-i', title: 'Italic' },
    { label: 'U', open: '[u]', close: '[/u]', cls: 'ehx-cmt-u', title: 'Underline' },
    { label: 'S', open: '[s]', close: '[/s]', cls: 'ehx-cmt-s', title: 'Strikethrough' },
    { label: 'Link', open: '[url=]', close: '[/url]', title: 'Link' },
    { label: 'Quote', open: '[quote]', close: '[/quote]', title: 'Quote' },
    { label: 'Spoiler', open: '[spoiler]', close: '[/spoiler]', title: 'Spoiler' },
    { label: 'Code', open: '[code]', close: '[/code]', title: 'Code' },
  ];

  for (let i = 0; i < tools.length; i += 1) {
    const tool = tools[i]!;
    if (i === 4) {
      const sep = document.createElement('span');
      sep.className = 'ehx-cmt-sep';
      toolbar.appendChild(sep);
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = tool.cls ? `ehx-cmt-btn ${tool.cls}` : 'ehx-cmt-btn';
    btn.textContent = tool.label;
    btn.title = tool.title;
    btn.addEventListener('click', () => {
      const start = textarea.selectionStart ?? textarea.value.length;
      const end = textarea.selectionEnd ?? textarea.value.length;
      const selected = textarea.value.slice(start, end);
      const inserted = `${tool.open}${selected}${tool.close}`;
      textarea.value =
        textarea.value.slice(0, start) + inserted + textarea.value.slice(end);
      const cursor =
        selected.length > 0
          ? start + inserted.length
          : start + tool.open.length;
      textarea.focus();
      textarea.setSelectionRange(cursor, cursor);
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
    });
    toolbar.appendChild(btn);
  }

  const footerMeta = document.createElement('span');
  footerMeta.className = 'ehx-cmt-footer-meta';
  const charCount = document.createElement('span');
  charCount.textContent = `${textarea.value.length} chars`;
  const hint = document.createElement('span');
  hint.className = 'ehx-cmt-hint';
  const kbdCtrl = document.createElement('kbd');
  kbdCtrl.textContent = 'Ctrl';
  const plus = document.createTextNode('+');
  const kbdEnter = document.createElement('kbd');
  kbdEnter.textContent = 'Enter';
  hint.append(kbdCtrl, plus, kbdEnter);
  footerMeta.append(charCount, hint);

  const footer = textarea.form?.querySelector<HTMLParagraphElement>('p');
  if (footer) {
    footer.insertBefore(footerMeta, footer.firstChild);
  }

  const onInput = () => {
    charCount.textContent = `${textarea.value.length} chars`;
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      textarea.form?.requestSubmit?.() ?? textarea.form?.submit();
    }
  };
  textarea.addEventListener('input', onInput);
  textarea.addEventListener('keydown', onKeyDown);

  textarea.parentNode.insertBefore(toolbar, textarea);

  return () => {
    textarea.removeEventListener('input', onInput);
    textarea.removeEventListener('keydown', onKeyDown);
    toolbar.remove();
    footerMeta.remove();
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

  const hasHref = (needle: string) =>
    Array.from(nb.querySelectorAll<HTMLAnchorElement>('a[href]')).some((a) =>
      (a.getAttribute('href') ?? '').toLowerCase().includes(needle),
    );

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
    if (!hasHref('/uconfig.php')) {
      const item = makeItem('Settings', 'https://e-hentai.org/uconfig.php', false);
      if (anchorAfter && anchorAfter.parentNode === nb) {
        anchorAfter.after(item);
        anchorAfter = item;
      } else {
        nb.appendChild(item);
        anchorAfter = item;
      }
    }
    if (!hasHref('/mytags')) {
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
      if (hasHref(href.replace(/^https?:\/\//i, '').toLowerCase())) continue;
      nb.appendChild(makeItem(label, href, true));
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
      if (seenHrefs.has(norm)) {
        hiddenDupes.push({ el: child, prev: child.getAttribute('data-ehx-replaced') });
        child.setAttribute('data-ehx-replaced', '1');
        continue;
      }
      seenHrefs.add(norm);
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
      if (isUploads && child.parentNode === nb) {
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
  nb.appendChild(sep);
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

const FS_UPLOAD_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';

function enhanceFileSearch(): () => void {
  const fsdiv = document.getElementById('fsdiv');
  if (!fsdiv) return () => {};

  let previewUrl: string | null = null;
  let activeCleanup: (() => void) | null = null;

  const revokePreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrl = null;
    }
  };

  const upgradeForm = () => {
    const form = fsdiv.querySelector<HTMLFormElement>('form');
    if (!form || form.hasAttribute('data-ehx-fs-enhanced')) return;
    const fileInput = form.querySelector<HTMLInputElement>('input[type="file"][name="sfile"]');
    const submitBtn = form.querySelector<HTMLInputElement>('input[type="submit"]');
    if (!fileInput || !submitBtn) return;

    form.setAttribute('data-ehx-fs-enhanced', '1');

    const hiddenNodes: Array<{ el: HTMLElement; prev: string | null }> = [];
    const movedNodes: Array<{ el: HTMLElement; parent: Node; next: ChildNode | null }> = [];

    const advBlock = form.querySelector<HTMLElement>('.searchadv');
    for (const child of Array.from(form.children)) {
      if (!(child instanceof HTMLElement)) continue;
      if (child === advBlock) continue;
      hiddenNodes.push({ el: child, prev: child.getAttribute('data-ehx-replaced') });
      child.setAttribute('data-ehx-replaced', '1');
    }

    const dropzone = document.createElement('div');
    dropzone.className = 'ehx-fs-dropzone';
    dropzone.tabIndex = 0;

    const iconBox = document.createElement('div');
    iconBox.className = 'ehx-fs-icon';
    iconBox.innerHTML = FS_UPLOAD_SVG;

    const copy = document.createElement('div');
    copy.className = 'ehx-fs-copy';
    const title = document.createElement('div');
    title.className = 'ehx-fs-title';
    title.textContent = 'Drop image, paste (Ctrl+V), or click to browse';
    const sub = document.createElement('div');
    sub.className = 'ehx-fs-sub';
    sub.textContent = 'Exact & similarity lookup across public galleries';
    copy.appendChild(title);
    copy.appendChild(sub);

    dropzone.appendChild(iconBox);
    dropzone.appendChild(copy);

    if (fileInput.parentNode) {
      movedNodes.push({ el: fileInput, parent: fileInput.parentNode, next: fileInput.nextSibling });
      fileInput.classList.add('ehx-fs-native-input');
      dropzone.appendChild(fileInput);
    }

    const side = document.createElement('div');
    side.className = 'ehx-fs-side';

    if (advBlock && advBlock.parentNode) {
      movedNodes.push({ el: advBlock, parent: advBlock.parentNode, next: advBlock.nextSibling });
      side.appendChild(advBlock);
    }
    if (submitBtn.parentNode) {
      movedNodes.push({ el: submitBtn, parent: submitBtn.parentNode, next: submitBtn.nextSibling });
      side.appendChild(submitBtn);
    }

    form.appendChild(dropzone);
    form.appendChild(side);

    const showFile = (file: File) => {
      try {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
      } catch {
        // Fallback when DataTransfer assignment is restricted
      }
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      title.textContent = `${file.name || 'clipboard-image'} (${sizeKb} KB)`;
      sub.textContent = 'Ready — click File Search or drop another image to replace';
      if (file.type.startsWith('image/')) {
        revokePreview();
        previewUrl = URL.createObjectURL(file);
        const img = document.createElement('img');
        img.src = previewUrl;
        img.alt = '';
        iconBox.textContent = '';
        iconBox.appendChild(img);
      }
    };

    const onFileChange = () => {
      const f = fileInput.files?.[0];
      if (f) showFile(f);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    };
    const onDragEnter = (e: DragEvent) => {
      e.preventDefault();
      dropzone.setAttribute('data-drag', '1');
    };
    const onDragOver = (e: DragEvent) => {
      e.preventDefault();
      dropzone.setAttribute('data-drag', '1');
    };
    const onDragLeave = (e: DragEvent) => {
      if (e.target === dropzone) dropzone.removeAttribute('data-drag');
    };
    const onDrop = (e: DragEvent) => {
      e.preventDefault();
      dropzone.removeAttribute('data-drag');
      const f = e.dataTransfer?.files?.[0];
      if (f) showFile(f);
    };
    const onPaste = (e: ClipboardEvent) => {
      if (fsdiv.offsetParent === null) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const f = item.getAsFile();
          if (f) {
            e.preventDefault();
            showFile(f);
            break;
          }
        }
      }
    };

    dropzone.addEventListener('keydown', onKeyDown);
    dropzone.addEventListener('dragenter', onDragEnter);
    dropzone.addEventListener('dragover', onDragOver);
    dropzone.addEventListener('dragleave', onDragLeave);
    dropzone.addEventListener('drop', onDrop);
    fileInput.addEventListener('change', onFileChange);
    document.addEventListener('paste', onPaste);

    activeCleanup = () => {
      revokePreview();
      dropzone.removeEventListener('keydown', onKeyDown);
      dropzone.removeEventListener('dragenter', onDragEnter);
      dropzone.removeEventListener('dragover', onDragOver);
      dropzone.removeEventListener('dragleave', onDragLeave);
      dropzone.removeEventListener('drop', onDrop);
      fileInput.removeEventListener('change', onFileChange);
      document.removeEventListener('paste', onPaste);
      fileInput.classList.remove('ehx-fs-native-input');
      for (let i = movedNodes.length - 1; i >= 0; i -= 1) {
        const m = movedNodes[i];
        if (!m) continue;
        if (m.next && m.next.parentNode === m.parent) m.parent.insertBefore(m.el, m.next);
        else m.parent.appendChild(m.el);
      }
      for (const h of hiddenNodes) {
        if (h.prev === null) h.el.removeAttribute('data-ehx-replaced');
        else h.el.setAttribute('data-ehx-replaced', h.prev);
      }
      dropzone.remove();
      side.remove();
      form.removeAttribute('data-ehx-fs-enhanced');
    };
  };

  upgradeForm();
  const observer = new MutationObserver(() => upgradeForm());
  observer.observe(fsdiv, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    activeCleanup?.();
    activeCleanup = null;
  };
}

export function enhanceSiteDom(page: PageType): () => void {
  const cleanups: Array<() => void> = [];

  cleanups.push(hoistNewsNavBar());
  cleanups.push(unifyNavBar());
  cleanups.push(highlightActiveNav());
  cleanups.push(stripStrayBrackets());
  cleanups.push(moveTorMirrorToNav());
  cleanups.push(organizeNavBar());

  if (page === 'galleryList') {
    cleanups.push(enhanceFileSearch());
  }

  if (page === 'uconfig') {
    cleanups.push(groupUconfigSections());
  }

  if (page === 'galleryDetail') {
    cleanups.push(enhanceCommentEditor());
  }

  if (page === 'favorites') {
    cleanups.push(normalizeFavoritesBar());
  }

  if (page === 'reader') {
    cleanups.push(enhanceReaderPage());
  }

  return () => {
    for (let i = cleanups.length - 1; i >= 0; i -= 1) {
      cleanups[i]?.();
    }
  };
}

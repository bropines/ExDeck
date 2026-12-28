import { t } from '@/i18n';
import { enhanceAccountPage } from './accountPages';
import { enhanceNativeBounty } from './nativeBounty';
import { enhanceCommentList } from './commentList';
import { enhanceCommentEditor } from './commentEditor';
import { enhanceUploads } from './uploads';
import { enhanceNavigation } from './navigation';
import { installPortal } from './portal';
import { moreNav,dateJump } from './moreNav';
import { mountCommentHistory } from './commentHistory';
import { mountEncounters } from './encounters';
import type { PageType } from '@/core/types';
import { enhanceReaderPage } from './readerPage';
import { mountBookmarkMarkers } from './bookmarkMarkers';
import { enhanceRangeBar } from './rangeBar';

function stripStrayBrackets(): () => void {
  const originals = new Map<Text, string>();
  const containers = document.querySelectorAll<HTMLElement>(
    '#searchbox form > div, #searchbox .nopm, .searchtext p, p.ip, #postnewcomment, .c4, #torrentform p, #lb > div, #m .h .r, #m table.mt td, #uploadform #d td.n, .ehx-content-warning > p:has(a)',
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
    title.textContent = t('fs.drop');
    const sub = document.createElement('div');
    sub.className = 'ehx-fs-sub';
    sub.textContent = t('fs.match');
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
      title.textContent = `${file.name || t('fs.clipboard')} (${sizeKb} ${t('fs.kb')})`;
      sub.textContent = t('fs.ready');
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

import {localBadges} from './libraryIndex';
export function enhanceSiteDom(page: PageType): () => void {
  const cleanups: Array<() => void> = [];

  cleanups.push(enhanceNavigation(), installPortal(), enhanceUploads());
  cleanups.push(moreNav(),dateJump());
  cleanups.push(enhanceRangeBar());
  if(document.querySelector('.itg'))cleanups.push(localBadges());
  cleanups.push(mountEncounters(page === 'galleryDetail'));
  cleanups.push(enhanceAccountPage(document, new URL(location.href)));
  if (location.pathname === '/bounty_post.php') cleanups.push(enhanceNativeBounty());
  if (page === 'galleryDetail') {
    const warning = document.querySelector('body > div:has(> h1):has(> p > a[href*="nw=session"])');
    if (warning) {
      warning.classList.add('ehx-content-warning');
      cleanups.push(() => warning.classList.remove('ehx-content-warning'));
    }
  }
  cleanups.push(stripStrayBrackets());
  for (const list of document.querySelectorAll('.itg')) cleanups.push(mountBookmarkMarkers(list));

  if (page === 'galleryList') {
    cleanups.push(enhanceFileSearch());
  }

  if (page === 'uconfig') {
    cleanups.push(groupUconfigSections());
  }

  if (page === 'galleryDetail') {
    cleanups.push(enhanceCommentEditor(), enhanceCommentList(), mountCommentHistory());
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

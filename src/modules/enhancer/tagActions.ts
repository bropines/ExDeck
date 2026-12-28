import { toggleBookmark } from '../tagSuggest/bookmarks';
import { gmCopy } from '@/core/gm';
import { isSoftNavEligible, softNavigate } from '@/core/nav';
import type { PageType } from '@/core/types';
import { t } from '@/i18n';
import { toast } from '@/ui/kit';

const COPY_BTN_ATTR = 'data-ehx-tag-copy';
const TAG_SEL = '.gt, .gtl, .gtw, .ehx-hero-tag';
const LIST_TAG_SEL = '.gt, .gtl, .gtw';

export interface ParsedTag {
  ns: string;
  name: string;
  raw: string;
}

export function extractTagFromElement(el: Element): ParsedTag | null {
  const title = el.getAttribute('title')?.trim() ?? '';
  if (title) {
    const colon = title.indexOf(':');
    if (colon > 0) {
      const ns = title.slice(0, colon).trim().toLowerCase();
      const name = title.slice(colon + 1).trim();
      if (name) return { ns, name, raw: `${ns}:${name}` };
    }
    return { ns: '', name: title, raw: title };
  }

  const id = el.getAttribute('id')?.trim() ?? '';
  if (id.startsWith('td_') || id.startsWith('ta_')) {
    const body = id.slice(3).replace(/_/g, ' ');
    const colon = body.indexOf(':');
    if (colon > 0) {
      const ns = body.slice(0, colon).trim().toLowerCase();
      const name = body.slice(colon + 1).trim();
      if (name) return { ns, name, raw: `${ns}:${name}` };
    }
    if (body) return { ns: '', name: body, raw: body };
  }

  const href = el.getAttribute('href') ?? '';
  const hrefMatch = href.match(/\/tag\/([^?#]+)/i);
  if (hrefMatch?.[1]) {
    let decoded = hrefMatch[1];
    try {
      decoded = decodeURIComponent(decoded.replace(/\+/g, ' '));
    } catch {
      decoded = decoded.replace(/\+/g, ' ');
    }
    const colon = decoded.indexOf(':');
    if (colon > 0) {
      const ns = decoded.slice(0, colon).trim().toLowerCase();
      const name = decoded.slice(colon + 1).trim();
      if (name) return { ns, name, raw: `${ns}:${name}` };
    }
    if (decoded.trim()) {
      return { ns: '', name: decoded.trim(), raw: decoded.trim() };
    }
  }

  const nsAttr = el.getAttribute('data-ehx-ns')?.trim().toLowerCase() ?? '';
  const cloneText = (el.textContent ?? '').replace(/[✓]/g, '').trim();
  if (cloneText) {
    return {
      ns: nsAttr,
      name: cloneText,
      raw: nsAttr ? `${nsAttr}:${cloneText}` : cloneText,
    };
  }

  return null;
}

export function formatTagCopyText(tag: Pick<ParsedTag, 'ns' | 'name'>): string {
  const name = tag.name.trim();
  const ns = tag.ns.trim();
  const needsQuotes = /\s/.test(name);
  const formattedName = needsQuotes ? `"${name}$"` : `${name}$`;
  return ns ? `${ns}:${formattedName}` : formattedName;
}

export function buildTagSearchUrl(
  tag: Pick<ParsedTag, 'ns' | 'name'>,
  origin: string,
): string {
  const raw = tag.ns ? `${tag.ns}:${tag.name}` : tag.name;
  const slug = encodeURIComponent(raw).replace(/%20/g, '+').replace(/%3A/gi, ':');
  return `${origin.replace(/\/+$/, '')}/tag/${slug}`;
}

export function setTagIcon(button: HTMLButtonElement, icon: 'copy'|'check'|'star' = 'copy'): void {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', '12');
  svg.setAttribute('height', '12');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.6');
  path.setAttribute('stroke-linejoin', 'round');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('d', icon === 'star' ? 'M8 1.2l2.1 4.3 4.8.7-3.5 3.4.8 4.8L8 12.1l-4.2 2.3.8-4.8-3.5-3.4 4.8-.7Z' : icon === 'check' ? 'M2 8l4 4 8-8' : 'M6 6h8v8H6z M3 10H2V2h8v1');
  svg.append(path);
  button.replaceChildren(svg);
}

function copyTagString(value: string, btn?: HTMLButtonElement): void {
  const done = () => {
    toast({
      title: `${t('tag.copied')}: ${value}`,
      variant: 'success',
      duration: 1600,
    });
    if (btn) {
      setTagIcon(btn,'check');
      btn.classList.add('ehx-tag-copy-btn--ok');
      setTimeout(() => {
        if (btn.isConnected) {
          setTagIcon(btn);
          btn.classList.remove('ehx-tag-copy-btn--ok');
        }
      }, 900);
    }
  };

  if (gmCopy(value)) {
    done();
    return;
  }
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(value).then(done, () => {});
  }
}

export function updateBookmarkButton(btn:HTMLButtonElement, saved:boolean) {
  btn.setAttribute('aria-pressed',String(saved));
  btn.title = (saved ? t('ts.unpin') : t('ts.pin')) + ': ' + btn.dataset.tag;
  btn.setAttribute('aria-label',btn.title);
}

export function appendTagActions(pill:HTMLElement, tag:Pick<ParsedTag,'ns'|'name'>) {
  const copyText = formatTagCopyText(tag);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ehx-tag-copy-btn';
  btn.setAttribute(COPY_BTN_ATTR, '1');
  btn.title = `${t('tag.copy')}: ${copyText}`;
  btn.setAttribute('aria-label', `${t('tag.copy')}: ${copyText}`);
  setTagIcon(btn);
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    copyTagString(copyText, btn);
  });


  const star = document.createElement('button');
  star.type = 'button';
  star.className = 'ehx-tag-bookmark-btn';
  star.dataset.tag = tag.ns ? tag.ns + ':' + tag.name : tag.name;
  updateBookmarkButton(star,pill.hasAttribute('data-ehx-bookmarked'));
  setTagIcon(star,'star');
  star.addEventListener('click', e=>{
    e.preventDefault();
    e.stopPropagation();
    updateBookmarkButton(star,toggleBookmark(tag.ns,tag.name));
  });
  pill.append(btn,star);
  return [btn,star];
}

export interface TagActionsHandle {
  apply: () => void;
  cleanup: () => void;
}

export function mountTagActions(page: PageType): TagActionsHandle {
  const isList = page === 'galleryList' || page === 'favorites';
  const isDetail = page === 'galleryDetail';
  if (!isList && !isDetail) {
    return { apply: () => {}, cleanup: () => {} };
  }

  const createdButtons: HTMLButtonElement[] = [];

  const apply = () => {
    if (!isList) return; // Gallery controls are built with each tag during render.
    for (const pill of document.querySelectorAll<HTMLElement>(LIST_TAG_SEL)) {
      if (pill.querySelector('[data-ehx-tag-copy]')) continue;
      const tag = extractTagFromElement(pill);
      if (tag) createdButtons.push(...appendTagActions(pill,tag));
    }
  };

  const onListTagClick = (e: MouseEvent) => {
    if (!isList || e.button !== 0 || e.altKey || e.shiftKey) return;
    const target = e.target as Element | null;
    if (!target || target.closest('button')) return;
    const pill = target.closest<HTMLElement>(LIST_TAG_SEL);
    if (!pill) return;
    // Skip native <a> tags inside gallery detail taglist if any
    const tag = extractTagFromElement(pill);
    if (!tag) return;

    const url = buildTagSearchUrl(tag, location.origin);
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.ctrlKey || e.metaKey) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (isSoftNavEligible(url)) {
      void softNavigate(url, { pushState: true });
      return;
    }
    location.href = url;
  };

  const onTagContextMenu = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const pill = target?.closest<HTMLElement>(TAG_SEL);
    if (!pill) return;
    const tag = extractTagFromElement(pill);
    if (!tag) return;
    e.preventDefault();
    e.stopPropagation();
    copyTagString(formatTagCopyText(tag));
  };

  if (isList) {
    document.addEventListener('click', onListTagClick, true);
  }
  document.addEventListener('contextmenu', onTagContextMenu, true);

  apply();

  return {
    apply,
    cleanup: () => {
      if (isList) {
        document.removeEventListener('click', onListTagClick, true);
      }
      document.removeEventListener('contextmenu', onTagContextMenu, true);
      for (const btn of createdButtons) {
        btn.remove();
      }
      createdButtons.length = 0;
    },
  };
}

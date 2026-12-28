import type { EhxModule } from '@/core/types';
import { onStoredChange } from '@/core/storage';
import { resolveLang, onLanguageChange } from '@/i18n';
import { SITE_LANGUAGE_KEY, SITE_LOCALE, siteLanguage } from './settings';
import { translateLabel } from './labels';
import { postLabel, postTargets } from './post';

// Keep the matching surface narrow. Gallery names, content, form values,
// usernames and tag namespaces are data, even when they match a label.
const labels = [
  '.ehx-fs-copy', '.searchadv', '#ujumpbox', '#djumpbox', '#chd p',
  '.ehx-hero-notice', '.ehx-hero-rating-val', '.c7', '#tagset_outer > div', '#usertags_mass > div',
  '.ehx-gallery-status td:last-child', '#u p', '#u h3', '#outer th', '#b.stuffbox td.l > p', '#hathstats td:first-child',
  '.ehx-ranking h3', '.ehx-ranking h2', '.ehx-ranking .tdo > a', '.ehx-select-label',
  '.ehx-select-opt-main', '.ehx-select-opt-hint', '.ehx-content-warning', '#postnewcomment a',
  '#chd p a', '#favact', '#gnd p', '#graphs th', '.logbox th', '.ehx-portal-form',
  '#nb a', '#lb a', '#searchbox', '.searchnav', '.searchtext', '.ido h1.ih',
  '.itg th', '.ido > .nosel > :not(.fp,.fps)', '#tagset_outer label', '#usertags_mass label',
  '#gdd .gdt1', '#gd5', '#favoritelink', '#tagmenu_act', '#formdiv label', '#i5', '#i6',
  '.ehx-hero-btn', '.ehx-hero-chip-k', '.ehx-hero-uploader-k', '.ehx-tag-pop-btn',
  '.ehx-gtoolbar', '.ehx-sp-btn', '.ehx-cmt-btn', '.ehx-cmt-toolbar', '.c3', '.c4', '.c5',
  '.ehx-portal-links a', '.ehx-portal-sections a', '.ehx-portal > header', '.ehx-portal-form label',
  '.ehx-home-metrics dt', '.homebox .c1', '.homebox .c2', '.ehx-gallery-status td:first-child',
  '#outer label', '#outer p', '#outer h1', '#outer h4', '#profile_outer', '#newsouter h2', '#hathstats th', 'table.mt th',
  '#m td:first-child', '#u h2', '.ehx-market', '.ehx-market-warning', '.ehx-empty',
  '.ehx-perk-status', '.ehx-home-section h2', '.ehx-home-section h3',
  ':is(.stuffbox,.ehx-portal,.homebox,#outer,#u,#m,.ehx-gallery-report) :is(h1,h2,h3,th,label,legend,summary)',
  'button', 'option[value]', '.ehx-select-trigger', '.ehx-select-option',
].join(',');
const excluded = [
  'script','style','svg','noscript','textarea','[contenteditable]','[translate=no]',
  '.ehx-scope','#ehx-root','.ehx-ts-chips','.gt','.gtl','.gtw','.gtc1','#taglist',
  '#gn','#gj','.glink','.ehx-hero-title','.ehx-hero-jp','.ehx-hero-chip-v',
  '.ehx-report-title','.c6','.ehx-cmt-preview','.c3 a[href*="showuser"]',
  '.fp','.fps','a[href*="/g/"]','a[href*="/uploader/"]',
  'option:not([value])','select[name*="folder" i]','select[name*="profile" i]','select[name*="tagset" i]',
].join(',');
const attrs = ['title', 'aria-label', 'placeholder'] as const;
const excludedControl = excluded.replace('textarea,','');
const controls = '.ehx-hero-stars,.ehx-hero-rating-badge,.c3 a[title],.c4 a[title],input,textarea,button,select,#nb a,.ehx-portal-action,.ehx-select-trigger';
const buttons = 'input[type=button],input:is([type=submit],[type=reset]):not([name]):not([onclick]), #searchbox input:is([type=submit],[type=button]):not([name])';
const targets = [labels,controls,postTargets].join(',');

export function localizePage(root: HTMLElement) {
  // Detached portal history fragments may return later. Weak references let
  // discarded pages be collected while preserving undo for live fragments.
  type Patch = { original: string | null; translated: string };
  const changes = new WeakMap<Node,Map<string,Patch>>();
  const touched = new Set<WeakRef<Node>>();
  function write(node: Node, attr: string, value: string | null) {
    if (value === null) return (node as Element).removeAttribute(attr);
    if (attr) (node as Element).setAttribute(attr, value);
    else node.nodeValue = value;
  }
  function patch(node: Node, attr = '', replacement?: string) {
    const source = attr ? (node as Element).getAttribute(attr) : node.nodeValue;
    let fields = changes.get(node);
    if ((!source && !replacement) || fields?.get(attr)?.translated === source) return;
    const translated = replacement ?? translateLabel(source!);
    if (source === translated) return;
    if (!fields) {
      fields = new Map();
      changes.set(node,fields);
      touched.add(new WeakRef(node));
    }
    fields.set(attr,{ original:source, translated });
    write(node,attr,translated);
  }
  function translateText(node: Node) {
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue?.trim()) return;
    const parent = node.parentElement;
    if (parent?.matches(postTargets)) {
      if (!parent.closest('[translate=no]')) {
        const translated = postLabel(node, node.nodeValue, '');
        if (translated != null) patch(node, '', translated);
      }
      return;
    }
    if (parent?.closest(labels) && !parent.closest(excluded)) patch(node);
  }
  function visit(el: Element) {
    if (el.matches(postTargets)) {
      el.childNodes.forEach(translateText);
      return;
    }
    // The site hides parts of words on narrow screens, e.g. Fav + orite + s.
    // Keep the mobile-visible text node and the original spans for restoration.
    if (el.matches('#nb a:has(.nbw)')) {
      const nodes = [...el.childNodes].flatMap(child =>
        child.nodeType === Node.TEXT_NODE ? [child] :
        child instanceof Element && child.matches('.nbw') ? [...child.childNodes] : []
      ).filter(child => child.nodeType === Node.TEXT_NODE);
      const full = nodes.map(n => n.nodeValue).join('');
      const translated = translateLabel(full);
      const main = nodes.find(n => n.parentElement === el && n.nodeValue?.trim());
      if (main && translated !== full) {
        for (const n of nodes) patch(n, '', n === main ? translated : '');
      }
    }
    if (el.matches('.ehx-ts-inline-input') || (el.matches(controls) && !el.closest(excludedControl))) {
      for (const attr of attrs) if (el.hasAttribute(attr)) patch(el,attr);
      if (el.matches(buttons)) patch(el,'value');
      // These captions double as server-side commands. Keep their submitted bytes intact.
      if (el instanceof HTMLInputElement && el.type === 'submit' && el.name) {
        const label = translateLabel(el.value);
        if (label !== el.value) {
          if (!el.hasAttribute('title')) patch(el, 'title', label);
          if (!el.hasAttribute('aria-label')) patch(el, 'aria-label', label);
        }
      }
    }
    if (!el.matches(labels) || el.closest(excluded)) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateText(walker.currentNode);
  }
  function scan(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) return translateText(node);
    if (!(node instanceof HTMLElement)) return;
    if (node.closest(labels) && !node.matches(labels)) {
      const walker = document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) translateText(walker.currentNode);
    }
    if (node.matches(targets)) visit(node);
    node.querySelectorAll(targets).forEach(visit);
  }
  scan(root);
  const observer = new MutationObserver(records => {
    const added = new Set<Node>();
    for (const record of records) {
      if (record.type === 'childList') for (const node of record.addedNodes) added.add(node);
      else if (record.type === 'attributes') visit(record.target as Element);
      else translateText(record.target);
    }
    for (const node of added) {
      if (root.contains(node) && !added.has(node.parentNode!)) scan(node);
    }
  });
  observer.observe(root, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:[...attrs,'value'] });
  return () => {
    observer.disconnect();
    for (const ref of touched) {
      const node = ref.deref();
      if (!node) continue;
      for (const [attr, {original,translated}] of changes.get(node)!) {
        const current = attr ? (node as Element).getAttribute(attr) : node.nodeValue;
        if (current === translated) write(node, attr, original);
      }
    }
    touched.clear();
  };
}

export const siteLocaleModule: EhxModule = {
  after:['ui.shadcn','gallery.tracker'], id: SITE_LOCALE, sites:['ehentai','exhentai'], pages:'any', defaultEnabled:true,
  name: () => resolveLang() === 'ru' ? 'Перевод интерфейса сайта' : 'Site interface translation',
  description: () => resolveLang() === 'ru'
    ? 'Локальный словарь для E-Hentai и ExHentai. Язык выбирается в общих настройках.'
    : 'Offline labels for E-Hentai and ExHentai. Choose the site language in General.',
  mount(ctx) {
    let undo: (() => void) | undefined;
    function refresh() {
      const active = siteLanguage() === 'ru' || resolveLang() === 'ru';
      if (active && !undo) undo = localizePage(document.body);
      if (!active && undo) { undo(); undo = undefined; }
    }
    refresh();
    ctx.onCleanup(onLanguageChange(refresh));
    ctx.onCleanup(onStoredChange(key => { if (key === SITE_LANGUAGE_KEY) refresh(); }));
    ctx.onCleanup(() => undo?.());
  },
};

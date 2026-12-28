import { setTagIcon } from '@/modules/enhancer/tagActions';
import { GALLERY_TAGS_CSS } from '@/modules/shadcnSite/styles/gallery';
import { TAG_BUTTONS_CSS, tagPaletteCss } from '@/modules/shadcnSite/styles/lists';
import type { TagSuggestSettings } from '@/modules/tagSuggest/api';
import { bookmarkMatcher, listBookmarks } from '@/modules/tagSuggest/bookmarks';
import { addKitStyles, el } from './kit';

const examples = [
  ['language','english','translated'],
  ['artist','paper crane','moonlight studio'],
  ['parody','original'],
  ['character','alice','white rabbit'],
  ['other','full color','digital','artbook','landscape','illustration'],
  ['temp','watercolor','sketch'],
];

export function galleryTagPreview(settings:TagSuggestSettings, ru:boolean) {
  const rows = Array.from(document.querySelectorAll('.ehx-hero-tags .ehx-hero-tagrow'), row => [
    row.querySelector('.ehx-hero-tagns')?.textContent?.trim() ?? '',
    ...Array.from(row.querySelectorAll('.ehx-hero-tag > a'), a=>a.textContent?.trim() ?? ''),
  ]).filter(row=>row.length>1);
  const title = rows.length ? (ru?'Превью этой галереи':'Current gallery preview')
    : (ru?'Превью на примере тегов':'Sample tag preview');
  const label = el('span',{className:'ehx-hub-label',textContent:title});
  const panel = el('div',{className:'ehx-hero-tags'});
  // The settings shadow root resets color-scheme. Match the site's light-dark() palette.
  const scheme = getComputedStyle(document.documentElement).colorScheme;
  panel.style.colorScheme = scheme === 'normal' ? 'dark' : scheme;
  panel.tabIndex = 0;
  panel.setAttribute('role','region');
  panel.setAttribute('aria-label',title);
  const root = el('div',{className:'ehx-hub-block'},[label,panel]);
  root.style.marginTop='12px';

  // Render only text and decorative icons. Native links and bookmark handlers
  // must never run from the settings preview.
  const stars: { button:HTMLButtonElement; ns:string; name:string }[] = [];
  for (const [ns='', ...names] of rows.length ? rows : examples) {
    const list = el('div',{className:'ehx-hero-taglist'});
    for (const name of names) {
      const pill = el('span',{className:'ehx-hero-tag'},[name]);
      pill.dataset.ehxNs = ns;
      for (const icon of ['copy','star'] as const) {
        const button = document.createElement('button');
        button.type = 'button';
        button.inert = true;
        button.className = icon === 'copy' ? 'ehx-tag-copy-btn' : 'ehx-tag-bookmark-btn';
        setTagIcon(button,icon);
        if (icon==='star') stars.push({button,ns,name});
        pill.append(button);
      }
      list.append(pill);
    }
    panel.append(el('div',{className:'ehx-hero-tagrow'},[
      el('span',{className:'ehx-hero-tagns',textContent:ns}),list,
    ]));
  }
  function refreshStars() {
    const matches=bookmarkMatcher(listBookmarks());
    for (const {button,ns,name} of stars) button.setAttribute('aria-pressed',String(matches(ns,name)));
  }
  function update(next:TagSuggestSettings) {
    panel.style.setProperty('--tag-size',12*next.galleryTagScale/100+'px');
    panel.style.setProperty('--tag-height',next.galleryTagHeight+'px');
    addKitStyles('ehx-gallery-preview', TAG_BUTTONS_CSS + GALLERY_TAGS_CSS + tagPaletteCss(next.colors));
  }
  update(settings);
  refreshStars();
  return {root,update,refreshStars};
}

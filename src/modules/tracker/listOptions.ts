import { readStored, writeStored } from '@/core/storage';
import { button, el, input, switchControl, toast } from '@/ui/kit';
import { parseKey } from './store';

export const LIST_OPTION_CSS = `
.ido > .nosel :is(.fp,.fps) > div[data-ehx-fav-alias] { font-size:0!important; }
.ido > .nosel :is(.fp,.fps) > div[data-ehx-fav-alias]::before {
  content:attr(data-ehx-fav-alias); font-size:12px;
}
@container (min-width: 514px) {
  .itg.gld > .gl1t.ehx-wide-cover { grid-column:span 2; }
  .itg.gld > .gl1t.ehx-wide-cover .gl3t a { display:block; width:100%; }
  .itg.gld > .gl1t.ehx-wide-cover .gl3t img { width:100%!important; height:auto!important; max-height:350px; object-fit:contain; }
}
.itg.gld:has(.ehx-wide-cover) { container-type:inline-size; }
`;

export function pickGallery(keys:string[],random=Math.random) {
  const valid=[...new Set(keys.map(k=>parseKey(k)?.key).filter(Boolean))];
  return valid[Math.floor(random()*valid.length)];
}

export function randomVisible(cards:HTMLElement[]) {
  return pickGallery(cards.filter(card=>!card.hidden&&!card.dataset.ehxFilterReason&&card.getClientRects().length&&
    getComputedStyle(card).visibility==='visible').map(card=>card.dataset.ehxKey??''));
}
export function favoriteNumber(handler:string,position:number) {
  const id=handler.match(/[?&]favcat=(\d)(?!\d)/i);
  if(id)return Number(id[1]);
  return position>=0&&position<=9?position:null;
}

export function listOptions(ru:boolean) {
  const text=(en:string,ruText:string)=>ru?ruText:en;
  const name='tracker.listOptions';
  const options=readStored(name,{wide:false,focus:false});
  const aliasesKey='tracker.categoryAliases';
  const aliases=readStored<string[]>(aliasesKey,[]);
  const categories=[...document.querySelectorAll<HTMLElement>('.ido > .nosel > :is(.fp,.fps):has(> .i)')].flatMap((pill,pos)=>{
    const label=pill.querySelector<HTMLElement>(':scope > div:nth-child(3)');
    const index=favoriteNumber(pill.getAttribute('onclick')||'',pos);
    return label && index!==null?[{index,label,original:label.textContent.trim(),aria:label.getAttribute('aria-label')}]:[];
  });
  const applyAliases=(reset=false)=>{
    for(const {index,label,aria} of categories){
      const alias=reset?'':aliases[index];
      if(alias){
        label.dataset.ehxFavAlias=alias;
        label.setAttribute('aria-label',alias);
      }else{
        delete label.dataset.ehxFavAlias;
        if(aria===null)label.removeAttribute('aria-label');else label.setAttribute('aria-label',aria);
      }
    }
  };
  applyAliases();

  function cover(card:HTMLElement) {
    if(!options.wide||!card.matches('.gl1t'))return;
    const image=card.querySelector<HTMLImageElement>('.gl3t img');
    card.classList.toggle('ehx-wide-cover',!!image && image.naturalWidth>image.naturalHeight && image.naturalHeight>0);
  }
  function loaded(e:Event) {
    if(!options.wide||!(e.target instanceof HTMLImageElement))return;
    const card=e.target.closest<HTMLElement>('.gl1t');
    if(card)cover(card);
  }
  document.addEventListener('load',loaded,true);
  const clear=()=>document.querySelectorAll('.ehx-wide-cover').forEach(c=>c.classList.remove('ehx-wide-cover'));
  const frame=requestAnimationFrame(()=>{
    if(!options.focus||document.activeElement!==document.body||!document.hasFocus()||window.scrollY>0||
      location.hash||!matchMedia('(min-width:761px) and (pointer:fine)').matches||document.querySelector('dialog[open]'))return;
    const search=document.querySelector<HTMLInputElement>('input[name="f_search"]');
    if(search?.getClientRects().length)search.focus({preventScroll:true});
  });
  function panel(content:HTMLElement,row:(...nodes:HTMLElement[])=>HTMLElement) {
    const toggle=(label:string,key:keyof typeof options)=>{
      const caption=el('span',{textContent:label});caption.style.flex='1';
      content.append(row(caption,switchControl({ariaLabel:label,checked:options[key],onChange:v=>{
        options[key]=v;writeStored(name,options);
        if(key==='wide'){
          if(v) document.querySelectorAll<HTMLElement>('.itg.gld > .gl1t').forEach(cover);
          else clear();
        }
      }})));
    };
    toggle(text('Landscape covers span two columns in thumbnail view','Широкие обложки в две колонки в режиме миниатюр'),'wide');
    toggle(text('Focus search on page load · desktop','Фокус на поиске при открытии страницы · ПК'),'focus');
    content.append(el('strong',{textContent:text('Local names for Favorites','Локальные названия категорий избранного')}));
    if(!categories.length){
      content.append(el('small',{textContent:text('Open this tab on the Favorites page to rename categories.','Откройте эту вкладку на странице избранного, чтобы переименовать категории.')}));
      return;
    }
    const fields=categories.map(({index,original})=>{
      const field=input({ariaLabel:original});
      field.maxLength=64;
      field.placeholder=original;
      field.value=aliases[index]||'';
      field.style.cssText='flex:1;min-width:120px';
      const label=el('span',{textContent:original});label.style.cssText='flex:1;overflow-wrap:anywhere';
      content.append(row(label,field));
      return {field,index};
    });
    content.append(row(button({label:text('Save aliases','Сохранить названия'),onClick:()=>{
      for(const {field,index} of fields)aliases[index]=field.value.trim();
      writeStored(aliasesKey,aliases);
      applyAliases();
      toast({title:text('Saved locally','Сохранено локально')});
    }}),button({label:text('Clear fields','Очистить поля'),variant:'outline',onClick:()=>fields.forEach(({field})=>field.value='')})));
  }
  return {panel,cover,dispose:()=>{
    cancelAnimationFrame(frame);document.removeEventListener('load',loaded,true);
    applyAliases(true);clear();
  }};
}

import type { EhxModule } from '@/core/types';
import { onStoredChange } from '@/core/storage';
import { isModuleEnabled } from '@/core/registry';
import { resolveLang } from '@/i18n';
import { ICONS } from '@/ui/icons';
import { closeCenter, openCenter } from './modal';
import { CENTER, centerName, centerSettings } from './settings';
import { stopFree } from './free';

const selector='.itg.gltm tr,.itg.gltc tr,.itg.glte tr,.itg.gld > .gl1t';
const styles=`
html body .itg .gldown:has(> .ehx-center-launch) {
  display:inline-flex!important;align-items:center;justify-content:center;
  width:auto!important;height:auto!important;border:none!important;background:transparent!important;
}
html body .itg .gldown:has(> .ehx-center-launch)::before,
html body .itg .gldown:has(> .ehx-center-launch) > :not(.ehx-center-launch,.ehx-list-fav){display:none!important}
html body .itg button.ehx-center-launch {
  display:inline-grid!important;place-items:center;vertical-align:middle;box-sizing:border-box;
  width:28px!important;min-width:28px!important;height:28px!important;padding:0!important;
  margin:2px!important;cursor:pointer;border:1px solid #289477!important;border-radius:7px!important;
  color:#90f4d0!important;background:#143b32!important;
}
html body .itg button.ehx-center-launch:hover {background:#17604e!important;color:white!important}
html body .itg .glname > .ehx-center-launch {float:right}
`;

export const downloadCenter:EhxModule={
  id:CENTER,name:centerName,defaultEnabled:true,sites:['ehentai','exhentai'],
  pages:['galleryList','favorites','galleryDetail'],
  description:()=>resolveLang()==='ru'?'Картинки, ZIP, архивы за GP и раздачи в одном окне.':'Images, ZIP, GP archives and torrents in one window.',
  mount(ctx){
    const style=document.createElement('style');
    style.textContent=styles;
    document.head.append(style);
    let opt=centerSettings();
    const label=centerName();
    const detail=ctx.page==='galleryDetail';
    const allowed=()=>detail?opt.gallery:ctx.page==='favorites'?opt.favorites:opt.cards;
    function bind(card:Element){
      if(card.querySelector('.ehx-center-launch'))return;
      const link=card.querySelector<HTMLAnchorElement>('a[href*="/g/"]');
      const slot=card.querySelector('.gldown,.gl3e .gldown') ??
        card.querySelector('.gl3e,.gl5t,td.glname,td.gl3m,td.gl3c') ?? card.querySelector('td:last-child') ?? card;
      if(!detail&&!link)return;
      const btn=document.createElement('button');
      btn.type='button';
      btn.title=label;
      btn.setAttribute('aria-label',label);
      btn.className='ehx-center-launch';
      btn.append(ICONS.download());
      if(detail){
        btn.classList.add('ehx-hero-btn','ehx-hero-btn--archive');
        btn.append(' '+label);
      }
      btn.onclick=event=>{
        event.preventDefault();event.stopPropagation();
        const match=(detail?location.pathname:link?.pathname)?.match(/^\/g\/(\d+)\/([a-f0-9]+)/i);
        if(match)openCenter([new URL('/g/'+match[1]+'/'+match[2]+'/',location.origin)],
          card.querySelector('.glink')?.textContent?.trim() || (detail?document.querySelector('#gn')?.textContent?.trim():''));
      };
      if(detail)card.prepend(btn);
      else if(slot.matches('.gldown,.gl3e,.gl5t'))slot.append(btn);
      else slot.prepend(btn);
    }
    function scan(){
      if(!allowed())return;
      if(detail){
        const host=document.querySelector('.ehx-hero-action-links')??document.querySelector('#gd5');
        if(host&&!document.querySelector('.ehx-center-launch'))bind(host);
      }else document.querySelectorAll(selector).forEach(bind);
    }
    const clear=()=>document.querySelectorAll('.ehx-center-launch').forEach(e=>e.remove());
    const observer=new MutationObserver(records=>{
      if(!allowed())return;
      for(const row of records)for(const node of row.addedNodes){
        if(!(node instanceof HTMLElement))continue;
        if(detail){
          if(node.matches('.ehx-hero-action-links')||node.querySelector('.ehx-hero-action-links'))scan();
        }else{
          if(node.matches(selector))bind(node);
          node.querySelectorAll(selector).forEach(bind);
        }
      }
    });
    scan();
    observer.observe(document.body,{childList:true,subtree:true});
    const off=onStoredChange(key=>{
      if(key!=='mod.'+CENTER+'.settings')return;
      const next=centerSettings();
      if(opt.folder&&!next.folder)stopFree('folder');
      if(opt.zip&&!next.zip)stopFree('zip');
      opt=next;closeCenter();clear();scan();
    });
    ctx.onCleanup(()=>{
      observer.disconnect();off();clear();style.remove();closeCenter();
      if(!isModuleEnabled(CENTER))stopFree();
    });
  }
};

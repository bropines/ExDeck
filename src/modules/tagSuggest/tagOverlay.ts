import type { ModuleContext } from '@/core/types';
import { resolveLang } from '@/i18n';
import { button, ensureKit, kitScope, el, getKitRoot } from '@/ui/kit';
import { extractTagFromElement } from '../enhancer/tagActions';
import { activeRules, readSets, tagKey, translation } from './localTags';
import { tagPanel } from './tagPanel';

const selector='.gt,.gtl,.gtw,.ehx-hero-tag';
function keyOf(tag:Element) {
  const name=tag.getAttribute('data-ehx-ns');
  if(name) return tagKey(name+':'+tag.textContent);
  return tagKey(extractTagFromElement(tag)?.raw || '');
}

export function mountLocalTags(ctx:ModuleContext, showShortcut:boolean) {
  ensureKit({mode:'adopted'});
  const ru=resolveLang()==='ru';
  const label=ru?'Наборы тегов':'Tag sets';
  let panel:ReturnType<typeof tagPanel>|undefined;
  const launch=button({label,size:'sm',variant:'outline',onClick:()=>{panel?.close();panel=tagPanel(refresh);}});
  const scope=kitScope([launch],{theme:'dark'});
  scope.style.cssText='display:inline-flex;max-width:100%;margin:2px 0;justify-content:center';
  const place=()=>{
    const root=document.querySelector('.ehx-hero-head-meta') || document.querySelector('#tagset_outer')
      || document.querySelector('#searchbox form') || document.querySelector<HTMLInputElement>('input[name="f_search"]')?.form;
    if(!showShortcut && root?.closest("#searchbox,form:has(input[name=f_search])")) return;
    if(root && root!==scope.parentElement) root.append(scope);
    else if(!root&&!scope.isConnected) document.querySelector('#taglist,#usertags_outer')?.before(scope);
  };
  place();
  let rules:ReturnType<typeof activeRules>;
  const marked=new Map<HTMLElement,[string,string]>();
  const tooltip=el('div',{hidden:true});
  tooltip.style.cssText='position:fixed;z-index:110;max-width:min(320px,90vw);pointer-events:none;overflow-wrap:anywhere;padding:7px 10px;border-radius:8px;background:var(--ehx-popover);color:var(--ehx-foreground);border:1px solid var(--ehx-border);font-size:13px';
  getKitRoot().append(tooltip);
  function hide(){tooltip.hidden=true;}
  function hover(e:Event) {
    hide();
    const tag=e.target instanceof Element?e.target.closest(selector):null;
    if(!tag) return;
    const key=keyOf(tag);
    const rule=rules.get(key);
    const text=translation(key);
    if (!text && !rule) return;
    tooltip.textContent=[text,rule?(ru?'Вес ':'Weight ')+rule.weight:''].filter(Boolean).join(' · ');
    tooltip.hidden=false;
    const r=tag.getBoundingClientRect();
    tooltip.style.left=Math.max(4,Math.min(innerWidth-tooltip.offsetWidth-8,r.left))+'px';
    tooltip.style.top=(r.bottom+tooltip.offsetHeight+6<innerHeight?r.bottom+5:Math.max(4,r.top-tooltip.offsetHeight-5))+'px';
  }
  function mark(tag:HTMLElement) {
    const rule=rules.get(keyOf(tag));
    if(!rule) return;
    if(!marked.has(tag)) marked.set(tag,[tag.style.getPropertyValue('box-shadow'),tag.style.getPropertyPriority('box-shadow')]);
    tag.style.setProperty('box-shadow','inset 0 0 0 1px '+rule.color+', inset 0 -3px '+rule.color,'important');
  }
  function clear(){
    for(const [tag,[value,priority]] of marked) tag.style.setProperty('box-shadow',value,priority);
    marked.clear();
  }
  function refresh(){
    clear();hide();
    const state=readSets();
    rules=activeRules(state);
    launch.title=state.active || label;
    if(rules.size) document.querySelectorAll<HTMLElement>(selector).forEach(mark);
  }
  refresh();
  const obs=new MutationObserver(records=>{
    if(!scope.isConnected || (ctx.page==='galleryDetail' && !scope.closest('.ehx-hero-head-meta')
      && document.querySelector('.ehx-hero-head-meta'))) place();
    if(!rules.size) return;
    for(const record of records) for(const node of record.addedNodes) if(node instanceof HTMLElement) {
      if(node.matches(selector)) mark(node);
      node.querySelectorAll<HTMLElement>(selector).forEach(mark);
    }
    for(const tag of marked.keys()) if(!tag.isConnected) marked.delete(tag);
  });
  obs.observe(document.body,{childList:true,subtree:true});
  document.addEventListener('pointerover',hover);
  document.addEventListener('pointerout',hide);
  document.addEventListener('focusin',hover);
  document.addEventListener('focusout',hide);
  window.addEventListener('scroll',hide,true);
  return ()=>{
    obs.disconnect();panel?.close();scope.remove();tooltip.remove();clear();
    document.removeEventListener('pointerover',hover);
    document.removeEventListener('pointerout',hide);
    document.removeEventListener('focusin',hover);
    document.removeEventListener('focusout',hide);
    window.removeEventListener('scroll',hide,true);
  };
}

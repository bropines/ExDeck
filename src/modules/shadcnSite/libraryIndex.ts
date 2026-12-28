import {endpoint} from '@/core/clients';
import {queuedRequest} from '@/core/queue';
import {readStored,writeStored} from '@/core/storage';
import {resolveLang} from '@/i18n';
import {button,el} from '@/ui/kit';
const KEY='library.sourceIndex';
type Index={origin:string;at:number;ids:string[]};
const load=()=>readStored<Index>(KEY,{origin:'',at:0,ids:[]});
export function sourceIds(raw:string){
  const rows:unknown=JSON.parse(raw);
  if(!Array.isArray(rows))throw Error();
  const ids=new Set<string>();
  for(const row of rows){
    if(!/^[a-f0-9]{40}$/i.test(row?.arcid))continue;
    for(const m of String(row.tags).matchAll(/(?:^|,)\s*source:\s*(?:https?:\/\/)?(?:exhentai|e-hentai)\.org\/g\/(\d+)\/[a-f0-9]+(?:\/|,|\s|$)/gi)) ids.add(m[1]!);
  }
  return [...ids];
}

export function libraryIndexPanel(){
  const ru=resolveLang()==='ru';
  const info=el('small');
  info.setAttribute('role','status');
  const refresh=()=>{
    const index=load();
    info.textContent=index.origin&&index.origin===endpoint('lrr')
      ?index.ids.length+' GID · '+new Date(index.at).toLocaleString()
      :ru?'Сохраните адрес LANraragi. Индекс хранит только ID галерей.':'Save LANraragi address first. Only gallery IDs are indexed.';
  };
  refresh();
  const update=button({label:ru?'Обновить индекс':'Refresh index',variant:'outline',size:'sm'});
  const clear=button({label:ru?'Очистить индекс':'Clear index',variant:'ghost',size:'sm'});
  const notify=()=>{refresh();window.dispatchEvent(new Event('ehx-library-refresh'))};
  clear.onclick=()=>{writeStored(KEY,{origin:'',at:0,ids:[]});notify()};
  update.onclick=async(e)=>{
    if(!e.isTrusted)return;
    const origin=endpoint('lrr');
    if(!origin)return refresh();
    update.disabled=clear.disabled=true;
    info.textContent='…';
    try{
      const res=await queuedRequest({url:origin+'/api/archives',redirect:'error',kind:'api',withCredentials:true});
      if(res.status!==200||endpoint('lrr')!==origin||new URL(res.finalUrl).origin!==origin)throw Error();
      const ids=sourceIds(res.text);
      writeStored(KEY,{origin,ids,at:Date.now()});notify();
    }catch{info.textContent=ru?'Проверьте адрес и вход':'Check address and login'}
    finally{update.disabled=clear.disabled=false}
  };
  const panel=el('div',{},[update,clear,info]);
  panel.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--ehx-border)';
  return panel;
}
export function localBadges(){
  let ids=new Set<string>();
  const marked=new Map<Element,HTMLElement>();
  function paint(){
    if(!ids.size)return;
    for(const [card,badge] of marked)if(!card.isConnected||!badge.isConnected)marked.delete(card);
    for(const card of document.querySelectorAll('.itg tr,.itg > .gl1t')){
      if(marked.has(card))continue;
      const gid=card.querySelector<HTMLAnchorElement>('a[href*="/g/"]')?.pathname.match(/^\/g\/(\d+)\//)?.[1];
      const title=card.querySelector('.glink');
      if(!gid||!ids.has(gid)||!title)continue;
      const badge=el('small',{textContent:'✓ LANraragi'});
      badge.style.cssText='display:inline-block;font-size:11px;padding:2px 6px;margin:2px 5px;border-radius:6px;color:var(--ehx-foreground);background:var(--ehx-secondary);border:1px solid var(--ehx-border)';
      title.after(badge);marked.set(card,badge);
    }
  }
  let frame=0;
  const observer=new MutationObserver(records=>{
    if(!frame&&records.some(r=>[...r.addedNodes].some(n=>n instanceof Element&&(n.matches('tr,.gl1t,.itg')||n.querySelector('.itg,tr,.gl1t')))))
      frame=requestAnimationFrame(()=>{frame=0;paint()});
  });
  const clean=()=>{observer.disconnect();cancelAnimationFrame(frame);frame=0;for(const badge of marked.values())badge.remove();marked.clear()};
  function refresh(){
    clean();
    const index=load();
    ids=new Set(index.origin&&index.origin===endpoint('lrr')?index.ids:[]);
    if(ids.size){paint();observer.observe(document.body,{subtree:true,childList:true})}
  }
  refresh();
  window.addEventListener('ehx-library-refresh',refresh);
  return ()=>{clean();window.removeEventListener('ehx-library-refresh',refresh)};
}

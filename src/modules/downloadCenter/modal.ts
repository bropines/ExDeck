import { extractGidToken, getCachedGData, fetchGDataBatch } from '@/core/api';
import { parseHtmlDoc, queuedRequest } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { button, dialog, el, addKitStyles } from '@/ui/kit';
import { buildTorrentsContent } from '../enhancer/popups';
import { mountFree } from './free';
import { mountPaid, queuePaid } from './paid';
import { mountExternal } from './external';
import { centerName, centerSettings, type Options } from './settings';

type Cleanup = () => void;
let closeCurrent:Cleanup | undefined;
export function closeCenter(){closeCurrent?.();}

function torrents(host:HTMLElement,url:URL,opt:Options,ru:boolean):Cleanup {
  const ref=extractGidToken(url.pathname)!;
  const controller=new AbortController();
  const endpoint=new URL('/gallerytorrents.php',url);
  endpoint.searchParams.set('gid',String(ref.gid));
  endpoint.searchParams.set('t',ref.token);
  async function load(){
    host.textContent=ru?'Проверяем раздачи…':'Checking torrents…';
    try {
      const res=await queuedRequest({url:endpoint.href,signal:controller.signal});
      if(controller.signal.aborted)return;
      const doc=parseHtmlDoc(res.text);
      if(res.status!==200 || !doc.querySelector('#torrentinfo'))throw Error();
      if(!doc.querySelector('#torrentinfo a[href*=".torrent"]')){
        host.textContent=ru?'На сайте нет раздач для этой галереи.':'No site torrents for this gallery.';
        return;
      }
      host.replaceChildren(buildTorrentsContent(doc,opt.magnet,endpoint.href,undefined,opt));
    } catch {
      if(controller.signal.aborted)return;
      host.textContent=ru?'Не удалось получить раздачи. ':'Could not load torrents. ';
      host.append(button({label:ru?'Повторить':'Retry',variant:'outline',size:'sm',onClick:()=>void load()}));
    }
  }
  void load();
  return ()=>controller.abort();
}

const styles=`
.__P__-dc {display:grid;grid-template-columns:minmax(0,1fr);gap:14px;font-size:13px;overflow-wrap:anywhere}
.__P__-dc [hidden]{display:none!important}
.__P__-dc-summary {display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:var(--__P__-secondary)}
.__P__-dc-summary img {width:52px;height:68px;object-fit:cover;border-radius:6px}
.__P__-dc-summary strong {display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;line-height:1.45}
.__P__-dc small {color:var(--__P__-muted-foreground);font-size:12px}
.__P__-dc-tabs {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr));gap:4px;padding:4px;border-radius:10px;background:var(--__P__-secondary)}
.__P__-dc-tabs button {height:auto;min-height:36px;padding:7px;white-space:normal;color:var(--__P__-muted-foreground)}
.__P__-dc-tabs button[aria-pressed=true]{color:var(--__P__-foreground);background:var(--__P__-background);box-shadow:0 1px 3px #0003}
.__P__-dc section {display:grid;grid-template-columns:minmax(0,1fr);gap:10px;min-width:0}
.__P__-dc select {min-width:0;max-width:100%;padding:8px;border:1px solid var(--__P__-border);background:var(--__P__-secondary);color:var(--__P__-foreground);border-radius:8px}
`;

export function openCenter(urls:URL[], hint=''){
  const opt=centerSettings();
  const ru=resolveLang()==='ru';
  const items=Array.from(new Map(urls.filter(u=>u.origin===location.origin && /^\/g\/\d+\/[a-f0-9]+\/?$/i.test(u.pathname))
    .map(u=>[u.pathname.split('/')[2],u])).values());
  const first=items[0];
  if(!first)return;
  closeCenter();
  addKitStyles('ehx-center',styles);
  const title=el('strong'),meta=el('small'),cover=el('img',{alt:'',hidden:true});
  const summary=el('div',{className:'ehx-dc-summary'},[cover,el('div',{},[title,meta])]);
  const tabs=el('div',{className:'ehx-dc-tabs'});
  const root=el('div',{className:'ehx-dc'},[summary,tabs]);
  const cleanups:Cleanup[]=[];
  let closed=false;
  const handle=dialog({title:centerName(),content:root,size:'lg',onClose:()=>{
    closed=true;
    if(closeCurrent===close)closeCurrent=undefined;
    for(const fn of cleanups)fn();
  }});
  const close=()=>handle.close();
  closeCurrent=close;
  const ref=extractGidToken(first.pathname)!;
  let cached=getCachedGData(ref.gid,ref.token);
  function paint(){
    if(items.length>1){
      title.textContent=(ru?'Выбрано галерей · ':'Selected galleries · ')+items.length;
      meta.textContent=ru?'Для папки и ZIP используется всё выделение. Для раздач выберите одну галерею.':'Folder and ZIP use the entire selection. Choose one gallery for torrents.';
      return;
    }
    title.textContent=cached?.title || hint || '#'+ref.gid;
    meta.textContent=['#'+ref.gid,cached?.filecount && cached.filecount+(ru?' стр.':' pages'),
      cached?.filesize && (cached.filesize/1048576).toFixed(1)+' MiB'].filter(Boolean).join(' · ');
    if(cached?.thumb?.startsWith('https://')){
      cover.src=cached.thumb;cover.hidden=false;cover.onerror=()=>{cover.hidden=true;};
    }
  }
  paint();
  if(!cached && items.length===1) void fetchGDataBatch([ref]).then(map=>{
    if(!closed){cached=map.get(ref.key)??null;paint();}
  }).catch(()=>{});
  const sections:HTMLElement[]=[];
  function tab(label:string,init:(host:HTMLElement)=>Cleanup){
    const host=el('section',{hidden:true});
    const btn=button({label,size:'sm',variant:'ghost'});
    btn.setAttribute('aria-pressed','false');
    let ready=false;
    btn.onclick=()=>{
      for(const section of sections)section.hidden=section!==host;
      for(const child of tabs.children)child.setAttribute('aria-pressed',String(child===btn));
      if(!ready){cleanups.push(init(host));ready=true;}
    };
    sections.push(host);tabs.append(btn);root.append(host);
  }
  function choose(host:HTMLElement,init:(body:HTMLElement,url:URL)=>Cleanup){
    const body=el('div');
    let dispose:Cleanup | undefined;
    function show(i:number){dispose?.();body.replaceChildren();dispose=init(body,items[i]!);}
    if(items.length>1){
      const select=el('select');
      select.setAttribute('aria-label',ru?'Галерея':'Gallery');
      for(const url of items){
        const id=extractGidToken(url.pathname)!;
        select.append(el('option',{textContent:'#'+id.gid+' '+(getCachedGData(id.gid,id.token)?.title??'')}));
      }
      select.onchange=()=>show(select.selectedIndex);
      host.append(select);
    }
    host.append(body);show(0);
    return ()=>dispose?.();
  }
  if(opt.folder||opt.zip)tab(ru?'Бесплатно':'Free',host=>mountFree(host,first,{...opt,urls:items,
    doc:items.length===1 && location.pathname===first.pathname?document:undefined}));
  if(opt.original||opt.resample)tab(ru?'Архивы · GP':'Archives · GP',host=>choose(host,(body,url)=>{
    const panel=el('div');
    let dispose=mountPaid(panel,url,opt);
    if(items.length>1){
      const actions=el('div');
      actions.style.cssText='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px';
      const count=el('small');
      for(const kind of ['original','resample'] as const)if(opt[kind])actions.append(button({
        label:(kind==='original'?(ru?'Оригиналы':'Originals'):(ru?'Сжатые':'Resampled'))+' × '+items.length+(ru?' в очередь':' to queue'),
        variant:'outline',size:'sm',onClick:()=>{
          const added=queuePaid(items,kind);
          count.textContent=(ru?'Добавлено · ':'Added · ')+added;
          dispose();dispose=mountPaid(panel,url,opt);
        }
      }));
      actions.append(count);body.append(actions);
    }
    body.append(panel);
    return ()=>dispose();
  }));
  if(opt.native)tab(ru?'Торренты':'Torrents',host=>choose(host,(body,url)=>torrents(body,url,opt,ru)));
  if(opt.nyaa||opt.sukebei)tab([opt.nyaa?'Nyaa':'',opt.sukebei?'Sukebei':''].filter(Boolean).join(' / '),
    host=>choose(host,(body,url)=>{
      const id=extractGidToken(url.pathname)!;
      const info=getCachedGData(id.gid,id.token);
      return mountExternal(body,url,{...opt,title:info?.title||(items.length===1?hint:''),japanese:info?.title_jpn||''});
    }));
  if(!sections.length){
    tabs.hidden=true;
    root.append(el('small',{textContent:ru?'Все способы отключены. Выберите способ в настройках центра загрузок.':'Enable a method in Download Center settings.'}));
  }
  handle.open();
  tabs.querySelector('button')?.click();
}

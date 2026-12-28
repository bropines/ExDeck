import { extractGidToken, FAVCAT_COLORS, postFavorite } from '@/core/api';
import { queuedRequest } from '@/core/queue';
import { isModuleEnabled } from '@/core/registry';
import { onStoredChange } from '@/core/storage';
import { resolveLang } from '@/i18n';
import { button, dialog, el, svgEl, type DialogHandle } from '@/ui/kit';
import { ENHANCER_MODULE_ID, loadEnhancerSettings } from './settings';

type Entry = NonNullable<ReturnType<typeof extractGidToken>>;
const l=(ru:string,en:string)=>resolveLang()==='ru'?ru:en;
const selector='.itg.gltm tr,.itg.gltc tr,.itg.glte tr,.itg.gld > .gl1t';
export const heartPath='M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z';
export const batchEnabled=()=>isModuleEnabled(ENHANCER_MODULE_ID)&&loadEnhancerSettings().batchFavorites;
let active:DialogHandle|undefined;

async function read(entry:Entry,signal:AbortSignal){
  const res=await queuedRequest({url:location.origin+'/gallerypopups.php?gid='+entry.gid+'&t='+entry.token+'&act=addfav',signal});
  signal.throwIfAborted();
  const doc=new DOMParser().parseFromString(res.text,'text/html');
  const apply=doc.querySelector<HTMLInputElement>('input[name=apply]')?.value;
  const note=doc.querySelector<HTMLTextAreaElement>('textarea[name=favnote]');
  const names=Array.from({length:10},(_,i)=>doc.querySelector('input[name=favcat][value="'+i+'"]')?.parentElement?.parentElement?.textContent?.trim()||'');
  const selected=doc.querySelector<HTMLInputElement>('input[name=favcat]:checked')?.value;
  if(res.status!==200||!note||names.some(n=>!n)||!['Add to Favorites','Apply Changes'].includes(apply??'')||
    (apply==='Apply Changes'&&!/^\d$/.test(selected??''))) throw Error('favorites');
  return {names,note:note.value,cat:apply==='Apply Changes'?Number(selected):-1};
}

function paint(btn:HTMLButtonElement,name:string){
  btn.title=name?l('Избранное · ','Favorites · ')+name:l('Добавить в избранное','Add to favorites');
  btn.setAttribute('aria-label',btn.title);
  btn.querySelector('svg')!.setAttribute('fill',name?'currentColor':'none');
}

// Only include the explicit selection, never unrelated checked rows.
export function favoritePayload(keys:string[],action:string){
  if(!/^(?:delete|fav[0-9])$/.test(action)||!keys.length||keys.some(k=>!/^([1-9]\d*)\.[a-f0-9]+$/i.test(k)))throw Error('selection');
  const data=new URLSearchParams({ddact:action});
  for(const id of new Set(keys.map(k=>k.split('.')[0]!))) data.append('modifygids[]',id);
  return data;
}
function submitMass(entries:Entry[],action:string){
  const native=document.querySelector<HTMLFormElement>('#favform');
  if(!native||native.method!=='post'||new URL(native.action).origin!==location.origin||
    !document.querySelector('#favsel option[value="'+action+'"]'))throw Error('form');
  const form=el('form',{method:'post',action:location.href});
  for(const [name,value] of favoritePayload(entries.map(e=>e.key),action)){
    form.append(el('input',{type:'hidden',name,value}));
  }
  document.body.append(form);
  try{form.submit();}finally{form.remove();}
}

export function openListFavorites(keys:string[],batch=true,done?:(key:string)=>void){
  const entries=[...new Set(keys)].map(key=>extractGidToken('/g/'+key.replace('.','/')+'/')).filter((e):e is Entry=>!!e);
  if(!entries.length||batch&&!batchEnabled())return;
  active?.close();
  const controller=new AbortController();
  const {signal}=controller;
  const mass=batch&&location.pathname==='/favorites.php';
  const status=el('div',{textContent:l('Загрузка…','Loading…')});
  status.setAttribute('role','status');
  const grid=el('div');
  grid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:12px';
  const content=el('div',{},[status,grid]);
  const handle=active=dialog({title:(mass?l('Переместить в','Move to'):l('Избранное','Favorites'))+' · '+entries.length,size:'sm',content,
    onClose:()=>{controller.abort();if(active===handle)active=undefined;}});
  handle.open();
  let busy=false;
  let completed=0,skipped=0;
  const summary=()=>l('Готово','Done')+' · '+completed+'/'+entries.length+(skipped?l(' · Уже в избранном: ',' · Already saved: ')+skipped:'');
  function fail(){
    if(!signal.aborted)status.textContent=summary()+l(' · Не удалось проверить изменения. Обновите страницу.',' · Could not verify changes. Refresh the page.');
  }
  async function load(){
    const first=mass?null:await read(entries[0]!,signal);
    if(signal.aborted)return;
    const names=first?.names??Array.from({length:10},(_,i)=>document.querySelector('#favsel option[value="fav'+i+'"]')?.textContent?.trim()||'');
    if(names.some(n=>!n))throw Error('categories');
    const note=el('textarea',{value:first?.note??'',placeholder:l('Заметка','Note')});
    note.style.cssText='box-sizing:border-box;width:100%;margin-top:12px;min-height:60px;padding:8px;color:inherit;background:var(--ehx-background);border:1px solid var(--ehx-border);border-radius:8px';
    if(!batch)content.append(note);
    status.textContent=mass?l('Выберите категорию для выделенных галерей','Choose a category for selected galleries'):
      batch?l('Уже сохранённые галереи будут пропущены. Закрытие остановит очередь.','Existing favorites will be skipped. Close to stop the queue.'):
      first&&first.cat>=0?l('Сейчас · ','Current · ')+names[first.cat]:l('Выберите категорию','Choose a category');
    async function apply(cat:number){
      if(busy||signal.aborted||(batch&&!batchEnabled()))return;
      const remove=cat===-1;
      const label=remove?l('Удалить из избранного','Remove from favorites'):(mass?l('Переместить в ','Move to '):l('Добавить в ','Add to '))+names[cat];
      if((batch||remove)&&!window.confirm(label+' · '+entries.length+'?'))return;
      busy=true;
      for(const b of content.querySelectorAll('button'))b.disabled=true;
      note.disabled=true;
      if(mass){submitMass(entries,remove?'delete':'fav'+cat);return;}
      for(const entry of entries){
        signal.throwIfAborted();
        const state=batch?await read(entry,signal):first!;
        if(batch&&state.cat>=0){skipped++;}
        else {
          signal.throwIfAborted();
          const response=await postFavorite({...entry,favcat:remove?'favdel':cat,favnote:remove||batch?'':note.value,editing:state.cat>=0});
          if(!response.ok)throw Error('update');
          const saved=await read(entry,signal);
          if(saved.cat!==cat||(!batch&&!remove&&saved.note.trim()!==note.value.trim()))throw Error('verify');
          state.cat=cat;
        }
        const name=names[state.cat]??'';
        for(const btn of document.querySelectorAll<HTMLButtonElement>('.ehx-list-fav[data-key="'+entry.key+'"]')){
          paint(btn,name);
          const posted=btn.closest(selector)?.querySelector<HTMLElement>('[id^=posted_]');
          if(posted){posted.title=name;posted.style.borderColor=FAVCAT_COLORS[state.cat]??'';posted.style.backgroundColor='';}
        }
        completed++;
        done?.(entry.key);
        status.textContent=summary();
      }
      if(!batch){
        if(location.pathname==='/favorites.php')location.reload();
        handle.close();
      }else grid.replaceChildren();
    }
    const click=(cat:number)=>(event:MouseEvent)=>{if(event.isTrusted)void apply(cat).catch(fail);};
    names.forEach((name,i)=>{
      const b=button({variant:'outline',size:'sm',onClick:click(i)});
      b.style.cssText='justify-content:flex-start;min-width:0';
      const dot=el('span');
      dot.style.cssText='width:10px;height:10px;flex:none;border-radius:50%;background:'+FAVCAT_COLORS[i];
      const text=el('span',{textContent:name});
      text.style.cssText='overflow:hidden;white-space:nowrap;text-overflow:ellipsis';
      b.title=name;b.append(dot,text);
      if(!batch&&first?.cat===i)b.style.borderColor='var(--ehx-primary)';
      grid.append(b);
    });
    if(mass||!batch&&first&&first.cat>=0){
      const del=button({label:l('Удалить из избранного','Remove from favorites'),variant:'destructive',size:'sm',onClick:click(-1)});
      del.style.marginTop='12px';content.append(del);
    }
  }
  void load().catch(fail);
}

export function mountListFavorites(){
  const style=el('style',{textContent:`
    html body .itg .gldown:has(> .ehx-list-fav){display:inline-flex!important;align-items:center;width:auto!important;height:auto!important;gap:4px}
    html body .itg button.ehx-list-fav{display:inline-grid!important;place-items:center;vertical-align:middle;box-sizing:border-box;width:28px!important;min-width:28px!important;height:28px!important;margin:2px!important;padding:0!important;border-radius:7px!important;color:#ffa5c3!important;border:1px solid #99536d!important;background:#422334!important;cursor:pointer}
    html body .itg button.ehx-list-fav:hover{background:#713752!important;color:white!important}
    html body .itg .glname > .ehx-list-fav{float:right}
  `});
  document.head.append(style);
  const clear=()=>document.querySelectorAll('.ehx-list-fav').forEach(e=>e.remove());
  function scan(){
    if(!loadEnhancerSettings().listFavorites)return;
    for(const card of document.querySelectorAll(selector)){
      if(card.querySelector('.ehx-list-fav'))continue;
      const entry=extractGidToken(card.querySelector<HTMLAnchorElement>('a[href*="/g/"]')?.href??'');
      if(!entry)continue;
      const btn=el('button',{type:'button',className:'ehx-list-fav'});
      btn.dataset.key=entry.key;
      btn.append(svgEl('svg',{viewBox:'0 0 24 24',width:16,height:16,stroke:'currentColor','stroke-width':2},[svgEl('path',{d:heartPath})]));
      paint(btn,card.querySelector<HTMLElement>('[id^=posted_]')?.title??'');
      btn.onclick=e=>{e.preventDefault();e.stopPropagation();openListFavorites([entry.key],false);};
      const down=card.querySelector('.gldown');
      if(down)down.append(btn);
      else (card.querySelector('.gl3e,.gl5t,td.glname,td.gl3m,td.gl3c')??card.querySelector('td:last-child')??card).append(btn);
    }
  }
  scan();
  window.addEventListener('ehx:page-appended',scan);
  const off=onStoredChange(key=>{
    if(key!=='mod.'+ENHANCER_MODULE_ID+'.settings')return;
    active?.close();clear();scan();window.dispatchEvent(new Event('ehx:tracker-changed'));
  });
  return ()=>{off();active?.close();clear();style.remove();window.removeEventListener('ehx:page-appended',scan);};
}

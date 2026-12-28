import { t } from '@/i18n';
import { readStored, writeStored } from '@/core/storage';
import { collectionsPanel, linkText, selection } from './collections';
import { listOptions, randomVisible } from './listOptions';
import { gmCopy } from '@/core/gm';
import { button, dialog, el, input, segmented, toast } from '@/ui/kit';
import { resolveLang } from '@/i18n';
import { listStoreEntries, parseKey } from './store';

type Search = { url:string; name:string; ids:number[] };
type Saved = {key:string;title:string};
export function searchAddress(url:URL) {
  const clean=new URL(url.pathname,url.origin);
  for(const [k,v] of url.searchParams)
    if (/^(?:f_[a-z0-9_]+|favcat|inline_set|advsearch)$/i.test(k) && v) clean.searchParams.set(k,v);
  clean.searchParams.sort();
  return clean.href;
}
const laterKey='reader.later';
const laterList=()=>readStored<Saved[]>(laterKey,[]).filter(s=>parseKey(s.key));
export function laterButton(key:string,title:string) {
  const ru=resolveLang()==='ru';
  const btn=button({label:'',size:'sm',variant:'outline',onClick:()=>{
    const list=laterList();
    const next=list.some(s=>s.key===key)?list.filter(s=>s.key!==key):[{key,title},...list];
    writeStored(laterKey,next);
    refresh();
    window.dispatchEvent(new Event('ehx:tracker-changed'));
  }});
  function refresh(){
    const saved=laterList().some(s=>s.key===key);
    btn.textContent=saved?(ru?'✓ На потом':'✓ Read later'):(ru?'+ На потом':'+ Read later');
    btn.setAttribute('aria-pressed',String(saved));
  }
  refresh();
  return btn;
}
export function localReason(limit:number,ai:string,torrents:string,pages:number,generated:boolean|null,available:boolean|null) {
  if(limit>0 && pages>limit) return 'maxPages';
  if((ai==='without' && generated) || (ai==='only' && generated===false)) return 'ai';
  if(torrents==='yes' && available===false || torrents==='no' && available) return 'torrents';
  return null;
}
export function createShelf(refresh:()=>void,selected:ReadonlySet<string>) {
  const ru=resolveLang()==='ru';
  const url=searchAddress(new URL(location.href));
  const searches=()=>readStored<Search[]>('tracker.searches',[]);
  let active=searches().find(s=>s.url===url);
  const known=new Set(active?.ids);
  let filters=readStored('tracker.localFilters',{limit:0,ai:'all',torrents:'all'});
  let current:ReturnType<typeof dialog>|undefined;
  const cards=()=>[...document.querySelectorAll<HTMLElement>('[data-ehx-tracked="1"]')];
  const ids=()=>cards().map(c=>Number(c.dataset.ehxKey?.split('.')[0])).filter(Number.isSafeInteger);
  const isNew=(gid:number)=>!!active && !known.has(gid);
  const view=listOptions(ru);
  function open(start='search'){
    const root=el('div',{className:'ehx-tr-shelf'}), content=el('div');
    root.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:10px;min-width:0';
    content.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:9px;max-height:clamp(120px,calc(92dvh - 255px),53dvh);overflow:auto;min-width:0';
    const row=(...nodes:HTMLElement[])=>{
      const r=el('div'); r.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:8px;background:var(--ehx-secondary);border-radius:8px';r.append(...nodes);return r;
    };
    const link=(name:string,href:string)=>{
      const a=el('a',{textContent:name});a.href=href;a.style.cssText='flex:1;min-width:100px;overflow-wrap:anywhere;color:var(--ehx-foreground)';a.onclick=()=>current?.close();return a;
    };
    function show(tab:string) {
      content.replaceChildren();
      content.scrollTop=0;
      if(tab==='collections'){
        collectionsPanel(content,ru,selection(cards(),selected),row,link);
      }else if(tab==='view'){
        view.panel(content,row);
      }else if(tab==='filters'){
        const limit=input({ariaLabel:t('tracker.maxPages'),type:'number'});limit.min='0';limit.max='99999';limit.value=String(filters.limit);limit.style.width='110px';
        const draft={...filters};
        const segment=(k:'ai'|'torrents',labels:string[])=>segmented({value:draft[k],options:(k==='ai'?['all','without','only']:['all','yes','no']).map((value,i)=>({value,label:labels[i]!})),onChange:v=>draft[k]=v});
        content.append(row(el('span',{textContent:ru?'Макс. страниц · 0 без лимита':'Max pages · 0 for unlimited'}),limit),
          row(el('strong',{textContent:t('tracker.ai')}),segment('ai',ru?['Все','Без ИИ','Только ИИ']:['All','Exclude','Only AI'])),
          row(el('strong',{textContent:t('enh.torrents')}),segment('torrents',ru?['Все','Есть','Нет']:['All','Yes','No'])),
          el('small',{textContent:ru?'По видимым тегам и данным карточек. Неизвестные значения остаются в выдаче.':'Uses visible tags and card data. Unknown values stay visible.'}),
          row(button({label:ru?'Применить':'Apply',onClick:()=>{
            filters={...draft,limit:Math.max(0,Math.min(99999,Math.floor(Number(limit.value)||0)))};
            writeStored('tracker.localFilters',filters);refresh();current?.close();
          }}),button({label:ru?'Сбросить':'Reset',variant:'outline',onClick:()=>{
            filters={limit:0,ai:'all',torrents:'all'};writeStored('tracker.localFilters',filters);refresh();show(tab);
          }})));
      }else if(tab==='search'){
        const name=input({ariaLabel:ru?'Название':'Name'});name.style.cssText='flex:1;min-width:120px';name.maxLength=90;
        name.value=active?.name??(new URL(url).searchParams.get('f_search')||location.pathname).slice(0,90);
        const save=()=>{
          active={url,name:name.value.trim()||location.pathname,ids:[...new Set([...ids(),...known])].slice(0,3000)};
          writeStored('tracker.searches',[active,...searches().filter(s=>s.url!==url)]);
          known.clear();active.ids.forEach(id=>known.add(id));refresh();show(tab);
        };
        const searchInfo=el('small',{textContent:(ru?'Открытая выдача · ':'Current results · ')+new URL(url).pathname+' '+(new URL(url).searchParams.get('f_search')??'')});
        searchInfo.style.overflowWrap='anywhere';
        content.append(searchInfo,row(name,button({label:active?(ru?'Отметить просмотренными':'Mark results seen'):(ru?'Сохранить поиск':'Save search'),onClick:save})),
          el('small',{textContent:ru?'Новые ID отмечаются при открытии поиска. Снимок хранит до 3000 ID. Фоновых запросов нет.':'New IDs are highlighted on return. Up to 3,000 IDs per search. No background requests.'}));
        for(const s of searches()){
          if(new URL(s.url).origin!==location.origin)continue;
          content.append(row(link(s.name+(s.url===url?' · '+ids().filter(isNew).length+(ru?' новых':' new'):''),s.url),button({label:'×',variant:'outline',size:'sm',onClick:()=>{
            writeStored('tracker.searches',searches().filter(x=>x.url!==s.url));if(s.url===url){active=undefined;known.clear();refresh()}show(tab);
          }})));
        }
      }else{
        const titles=readStored<Record<string,string>>('reader.titles',{});
        const later=tab==='later';
        const items:Saved[]=later?laterList():listStoreEntries('visited').filter(({record:r})=>r.lastPage&&(!r.totalPages||r.lastPage<r.totalPages)).map(({key,record:r})=>({key,title:(titles[key]||key)+' · '+r.lastPage+'/'+(r.totalPages||'?')}));
        if(!items.length)content.append(el('small',{textContent:ru?'Пока пусто':'Nothing here yet'}));
        let offset=0;
        const more=button({label:ru?'Ещё':'More',variant:'outline',onClick:render});
        function render(){
          more.remove();
          for(const {key,title} of items.slice(offset,offset+50)){
            const parsed=parseKey(key);if(!parsed)continue;
            const r=row(link(title,'/g/'+parsed.gid+'/'+parsed.token+'/'));
            if(later)r.append(button({label:'×',variant:'outline',size:'sm',onClick:()=>{writeStored(laterKey,laterList().filter(s=>s.key!==key));r.remove();refresh()}}));
            content.append(r);
          }
          offset+=50;if(offset<items.length)content.append(more);
        }
        render();
      }
    }
    const nav=segmented({value:start,options:['search','reading','later','collections','filters','view'].map((value,i)=>({value,label:(ru?['Поиски','Продолжить','На потом','Коллекции','Фильтры','Вид']:['Searches','Continue','Later','Collections','Filters','View'])[i]!})),onChange:show});
    nav.style.cssText+=';flex-wrap:wrap;max-width:100%';
    const random=button({label:ru?'Случайная из видимых':'Random visible gallery',size:'sm',variant:'outline',onClick:()=>{
      const key=randomVisible(cards());
      if(!key){toast({title:ru?'Нет видимых галерей':'No visible galleries'});return;}
      current?.close();
      location.assign('/g/'+key.replace('.','/')+'/');
    }});
    root.append(nav,content,random);show(start);
    current=dialog({title:ru?'Библиотека':'Library',size:'lg',content:root});current.open();
  }
  return {open,isNew,cover:view.cover,reason:(...args:[number,boolean|null,boolean|null])=>localReason(filters.limit,filters.ai,filters.torrents,...args),close:()=>{current?.close();view.dispose()},copy:(bbcode=false)=>{
    const entries=selection(cards(),selected);
    const value=linkText(entries,location.origin,bbcode);if(!value)return;
    if(!gmCopy(value))window.prompt(bbcode?'BBCode':'URLs',value);else toast({title:(ru?'Скопировано ссылок · ':'Links copied · ')+entries.length});
  }};
}

import { queuedRequest } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { addKitStyles, button, dialog, el, input } from '@/ui/kit';
import { endpoint } from '@/core/clients';
import { parseFavoritesPage, triggerFileDownload } from '../favExport/formatters';
import { laterButton } from '../tracker/shelf';
import { rankEdition,seriesName,type Work } from './editionRank';
import { titleVariants } from './catalogues';

export function nextEditionCursor(raw:string|null,origin:string){
  if(!raw)return '';
  try{
    const url=new URL(raw,origin);
    const cursor=url.searchParams.get('next')||'';
    return url.origin===origin&&url.pathname==='/'&&/^\d{1,16}$/.test(cursor)?cursor:'';
  }catch{return ''}
}

export function pandaUrl(query:string,json=false){
  const u=new URL('https://panda.chaika.moe/search/');
  u.searchParams.set('title',query.trim());
  u.searchParams.set('view','extended');
  if(json)u.searchParams.set('json','');
  return u.href;
}

export function pandaRows(raw:string, gid:string){
  return archiveRows(JSON.parse(raw).archives,gid);
}
function archiveRows(entries:unknown,gid:string){
  if(!Array.isArray(entries))throw Error();
  return entries.filter(a=>a&&Number.isSafeInteger(a.id)&&a.id>0&&typeof a.title==='string').map(a=>({
    href:'https://panda.chaika.moe/archive/'+a.id+'/',title:String(a.title),
    exact:/^https:\/\/(?:e-hentai|exhentai)\.org\/g\/(\d+)\//.exec(a.link)?.[1]===gid,
    pages:Number(a.filecount)||0,
  })).sort((a,b)=>Number(b.exact)-Number(a.exact));
}
export function localMatches(raw:string,gid:string,token:string) {
  const rows:unknown=JSON.parse(raw);
  if(!Array.isArray(rows))throw Error();
  return rows.flatMap(r=>{
    if(!r||typeof r.arcid!=='string'||!/^[a-f0-9]{40}$/i.test(r.arcid))return [];
    const sources=String(r.tags??'').matchAll(/(?:^|,)\s*source:\s*(?:https?:\/\/)?(?:exhentai|e-hentai)\.org\/g\/(\d+)\/([a-f\d]+)/gi);
    for(const [,id,key] of sources)if(id===gid)return [{id:r.arcid as string,title:String(r.title||r.filename||r.arcid),exact:key?.toLowerCase()===token.toLowerCase()}];
    return [];
  });
}
export {seriesName};
function link(text:string,href:string){
  const a=el('a',{textContent:text});a.href=href;a.target='_blank';a.rel='noopener noreferrer';
  a.style.cssText='display:block;color:var(--ehx-foreground);text-underline-offset:3px;overflow-wrap:anywhere';
  return a;
}
let localCache:{origin:string;raw:string;at:number}|undefined;
export function mountEditions(parent:HTMLElement,title:string,japanese:string){
  const [,gid,token]=location.pathname.match(/^\/g\/(\d+)\/([a-f0-9]+)/i)??[];
  if(!gid||!token)return ()=>{};
  const ru=resolveLang()==='ru';
  const label=ru?'Издания и экспорт':'Editions & export';
  const btn=button({label,size:'sm',variant:'outline'});
  parent.append(laterButton(gid+'.'+token,title),btn);
  let popup:ReturnType<typeof dialog>|undefined;
  btn.onclick=()=>{
    const root=el('div'),choices=el('div'),actions=el('div'),list=el('div'),files=el('div');
    addKitStyles('editions',`
      .ehx-editions a {text-decoration:none!important;line-height:1.45}
      .ehx-editions a:hover {color:var(--ehx-primary)!important;text-decoration:underline!important}
      .ehx-editions a:focus-visible {outline-offset:-2px}
      .ehx-editions a+a {border-top:1px solid var(--ehx-border);padding-top:8px}
      .ehx-editions strong{overflow-wrap:anywhere}
      .ehx-editions small{line-height:1.5}
      .ehx-editions:empty {display:none}
      @media(max-width:600px),(max-height:740px) {
        .ehx-editions {max-height:none!important;overflow:visible!important}
        .ehx-edition-actions button {flex:1 1 auto;min-height:36px;height:auto;white-space:normal}
        .ehx-edition-actions button span {white-space:normal}
      }`);
    list.className='ehx-editions';
    actions.className='ehx-edition-actions';
    root.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:10px';
    for(const r of [choices,actions,files]) r.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-items:center';
    list.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:8px;max-height:40dvh;overflow:auto';
    const q=input({ariaLabel:label,autocomplete:'off'});q.maxLength=250;q.style.width='100%';
    const {jp,short,circle,artist}=titleVariants(title,japanese);
    const magazine=(japanese+' '+title).match(/(?:COMIC|コミック)\s*[^()[\]【】]{2,45}/i)?.[0].trim();
    q.value=seriesName(short).slice(0,250);
    const status=el('small',{textContent:ru?'Поиск только по нажатию. Panda получит текст запроса.':'Search on demand. Panda receives the search text.'});
    status.setAttribute('role','status');
    let active:AbortController|undefined;
    function cancel(){active?.abort();active=undefined}
    const more=button({label:ru?'Показать ещё':'Load more',variant:'outline',size:'sm'});
    more.style.display='none';
    const seen=new Set<string>(),groups=new Map<string,HTMLElement>(),visited=new Set<string>();
    let count=0;
    const pending=new Map<string,string>();
    const originals:Work={titles:[title,japanese],tags:{},pages:Number(document.querySelector('#gdd')?.textContent.match(/(\d+) pages?/i)?.[1])||null};
    const stop=button({label:ru?'Стоп':'Stop',size:'sm',variant:'outline',onClick:()=>{cancel();more.disabled=false;stop.style.display='none';status.textContent=(ru?'Остановлено · ':'Stopped · ')+count;}});
    stop.style.display='none';
    function reset(){
      cancel();list.replaceChildren();status.textContent='';
      more.style.display='none';more.onclick=null;
      stop.style.display='none';pending.clear();seen.clear();groups.clear();visited.clear();count=0;
    }
    q.oninput=reset;
    const terms=new Set<string>();
    for(const [name,value] of [[ru?'Серия':'Series',seriesName(short)],['EN',short],['日本語',jp],[ru?'Автор':'Artist',artist||circle],[ru?'Журнал':'Magazine',magazine]]){
      if(!value||!name||terms.has(value))continue;
      terms.add(value);
      choices.append(button({label:name,size:'sm',variant:'secondary',onClick:()=>{reset();q.value=value.slice(0,250);q.select()}}));
    }
    const lrr=endpoint('lrr');
    async function run(source:'site'|'panda'|'local',cursor='',queries?:string[]){
      const term=queries?.[0]??q.value.trim().slice(0,250);
      if(!term&&source!=='local')return;
      if(!cursor&&!queries)reset();
      stop.style.display='';
      more.disabled=true;
      const controller=active=new AbortController();
      const signal=controller.signal;
      const base=source==='local'?lrr+'/api/archives':source==='panda'?pandaUrl(term,true):location.origin+'/?f_search='+encodeURIComponent(term);
      const url=base+(cursor?(source==='panda'?'&page=':'&next=')+cursor:'');
      status.textContent=ru?'Поиск…':'Searching…';
      if(!cursor&&!queries&&source!=='local') list.append(link(ru?'Открыть поиск ↗':'Open search ↗',source==='site'?url:pandaUrl(term)));
      try{
        let text='';
        if(source==='local'&&localCache?.origin===lrr&&Date.now()-localCache.at<120000)text=localCache.raw;
        else{
          const res=await queuedRequest({url,signal,redirect:'error',anonymous:source==='panda',kind:'page'});
          if(signal.aborted)return;
          if(res.status!==200||new URL(res.finalUrl).origin!==new URL(url).origin)throw Error();
          text=res.text;
          if(source==='local'&&text.length<16_000_000)localCache={origin:lrr,raw:text,at:Date.now()};
        }
        let next='';
        if(source==='local'){
          for(const row of localMatches(text,gid!,token!)){
            list.append(link((row.exact?'✓ GID + token':'GID')+' · '+row.title,lrr+'/reader?id='+row.id));count++;
          }
        }else if(source==='panda'){
          const page=JSON.parse(text);
          if(page.has_next===true&&page.number===Number(cursor||1))next=String(page.number+1);
          for(const r of archiveRows(page.archives,gid!)){
            if(seen.has(r.href))continue;
            seen.add(r.href);
            list.append(link((r.exact?'✓ GID · ':'')+r.title+(r.pages?' · '+r.pages+' p.':''),r.href));count++;
          }
        }else{
          const doc=document.implementation.createHTMLDocument('');
          const template=doc.createElement('template');template.innerHTML=text;doc.body.append(template.content);
          if(!doc.querySelector('.itg')&&!/No hits found/i.test(doc.body.textContent))throw Error();
          next=nextEditionCursor(doc.querySelector('#unext[href],#dnext[href]')?.getAttribute('href')??null,location.origin);
          seen.add(gid!);
          for(const item of parseFavoritesPage(doc,new Map(),location.origin)){
            if(seen.has(String(item.gid)))continue;
            seen.add(String(item.gid));
            const rank=rankEdition(originals,{titles:[item.title],tags:item.tags,pages:item.pages},ru);
            const lang=rank.label+' · '+(item.tags.language?.join(', ')||item.title.match(/\[(English|Chinese|Russian|Japanese|Spanish|Korean)\]/i)?.[1]||(ru?'Другие':'Other'));
            let group=groups.get(lang);
            if(!group){
              group=el('div');group.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:8px;padding:12px;background:var(--ehx-secondary);border-radius:8px';
              group.append(el('strong',{textContent:lang}));groups.set(lang,group);list.append(group);
            }
            const result=link([item.title,item.pages?item.pages+' p.':'',item.uploader].filter(Boolean).join(' · '),item.url);
            result.dataset.rank=String(rank.score);
            if(rank.reasons.length){
              const why=el('small',{textContent:rank.reasons.join(' · ')});
              why.style.cssText='display:block;color:var(--ehx-muted-foreground)';
              result.append(why);
            }
            group.insertBefore(result,[...group.querySelectorAll('a')].find(a=>Number(a.dataset.rank)<rank.score)??null);
            group.style.order=String(-Number(group.querySelector('a')?.dataset.rank));
            count++;
          }
        }
        if(queries){
          visited.add(term+'\n'+cursor);
          pending.delete(term);
          if(next&&!visited.has(term+'\n'+next))pending.set(term,next);
          if(queries.length>1)return void run('site','',queries.slice(1));
          more.style.display=pending.size?'':'none';
          more.onclick=()=>{
            const entry=pending.entries().next().value;
            if(entry)void run('site',entry[1],[entry[0]]);
          };
        }else{
        visited.add(cursor);
        more.style.display=next&&!visited.has(next)?'':'none';
        more.onclick=()=>void run(source,next);
        }
        status.textContent=(source==='local'?'LANraragi · GID':ru?'Возможные совпадения':'Possible matches')+' · '+count;
      }catch{if(!signal.aborted)status.textContent=ru?'Не удалось получить выдачу. Проверьте доступ.':'Search unavailable. Check access.'}
      finally{if(active===controller){more.disabled=false;stop.style.display='none'}}
    }
    actions.append(button({label:ru?'Другие издания':'Find editions',size:'sm',onClick:()=>void run('site')}),
      button({label:'Panda Backup',size:'sm',variant:'outline',onClick:()=>void run('panda')}));
    const combined=[...new Set([short,jp,seriesName(short),seriesName(jp)].map(s=>s.trim().slice(0,250)).filter(s=>s.length>=2))];
    if(combined.length>1){
      const combinedBtn=button({label:(ru?'Сверить издания':'Compare editions')+' · '+combined.length,size:'sm',variant:'outline',onClick:()=>{reset();q.value=combined[0]!;void run('site','',combined)}});
      combinedBtn.title=combined.join('\n');
      actions.append(combinedBtn);
    }
    actions.append(stop);
    if(lrr)actions.append(button({label:'LANraragi · GID',size:'sm',variant:'outline',onClick:()=>void run('local')}));
    q.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)void run('site')};
    const tags=[...document.querySelectorAll('#taglist tr')].flatMap(row=>{
      const ns=row.querySelector('td.tc')?.textContent.trim().replace(/:$/,'')||'other';
      return [...row.querySelectorAll('a[id^="ta_"]')].map(a=>ns+':'+a.textContent.trim());
    });
    for(const key of tags){
      const i=key.indexOf(':');
      if(i>0)(originals.tags[key.slice(0,i)]??=[]).push(key.slice(i+1));
    }
    const author=tags.filter(v=>v.startsWith('artist:')).map(v=>v.slice(7)).join(', ');
    const url=location.origin+location.pathname;
    const details={title,author,artist:author,description:[japanese,url].filter(Boolean).join('\n'),genre:tags,status:'0'};
    const md=[title,japanese,author,...tags].filter(Boolean).map(t=>t.replace(/([\\#*_<>\x60[\]!|])/g,'\\$1'));
    files.append(el('small',{textContent:ru?'Метаданные':'Metadata'}),
      button({label:'details.json',size:'sm',variant:'outline',onClick:()=>triggerFileDownload('details.json',JSON.stringify(details,null,2),'application/json')}),
      button({label:'Markdown',size:'sm',variant:'outline',onClick:()=>triggerFileDownload(gid+'.md','# '+md.join('\n\n')+'\n\n'+url+'\n','text/markdown')}));
    root.append(q,choices,actions,status,list,more,files);
    popup=dialog({title:label,content:root,onClose:cancel,size:'lg'});popup.open();
  };
  return ()=>popup?.close();
}

import { readStored, writeStored } from '@/core/storage';
import { resolveLang } from '@/i18n';
import { button, el, input } from '@/ui/kit';

type Snapshot=Record<string,number>;
export function commentStamp(s:string){
  let h=0;
  for(let i=0;i<s.length;i++)h=(Math.imul(31,h)+s.charCodeAt(i))|0;
  return h;
}

export function mountCommentHistory(){
  const list=document.querySelector<HTMLElement>('#cdiv');
  const gid=location.pathname.split('/')[2];
  if(!list||!gid||!list.querySelector('.c1'))return ()=>{};
  const ru=resolveLang()==='ru';
  const store='reader.commentStamps';
  const previous=readStored<Record<string,Snapshot>>(store,{})[gid];
  const toolbar=el('div',{className:'ehx-comment-filters'});
  const author=input({ariaLabel:ru?'Автор':'Author',placeholder:ru?'Автор':'Author'});
  const min=input({type:'number',ariaLabel:ru?'Мин. оценка':'Min score',placeholder:ru?'Мин. оценка':'Min score'});
  const rows=new Map<HTMLElement,{author:string;label:HTMLElement|null;score:HTMLElement|null}>();
  const fresh:HTMLElement[]=[];
  const totals=el('small');
  let cursor=0;
  const next=button({label:ru?'К новым':'Next update',variant:'outline',size:'sm',onClick:()=>{
    const available=fresh.filter(r=>r.isConnected&&r.getClientRects().length);
    available[cursor++%available.length]?.scrollIntoView({block:'center'});
  }});
  function filter(){
    let shown=0,updates=0;
    for(const [row,m] of rows){
      const value=m.score?.textContent.trim();
      const hide=!!(author.value.trim()&&!m.author.includes(author.value.toLowerCase().trim()) || min.value&&value&&Number(value)<Number(min.value));
      row.classList.toggle('ehx-cmt-filtered',hide);
      if(!hide&&row.isConnected){shown++;if(m.label)updates++}
    }
    cursor=0;totals.textContent=shown+' / '+rows.size;
    next.disabled=!updates;
    next.textContent=(ru?'К новым':'Next update')+' · '+updates;
  }
  author.oninput=min.oninput=filter;
  toolbar.append(author,min,button({label:ru?'Без минусов':'Score ≥ 0',size:'sm',variant:'outline',onClick:()=>{min.value='0';filter()}}),
    button({label:ru?'Все':'All',size:'sm',variant:'outline',onClick:()=>{author.value=min.value='';filter()}}),next,totals);
  list.before(toolbar);
  function scan(){
    const delta:Snapshot={};
    for(const row of list!.querySelectorAll<HTMLElement>('.c1')){
      if(rows.has(row))continue;
      const body=row.querySelector('.c6');
      if(!body)continue;
      const name=row.querySelector('.c3 a')?.textContent.trim().toLowerCase()??'';
      const id=body.id|| (row.querySelector('a[name="ulcomment"]')?'uploader':'');
      let label=null;
      if(id){
        const stamp=commentStamp(body.textContent.trim());
        delta[id]=stamp;
        if(previous&&previous[id]!==stamp){
          const changed=previous[id]!==undefined;
          label=el('strong',{className:'ehx-cmt-update',textContent:changed?(ru?'Изменён':'Edited'):(ru?'Новый':'New')});
          row.querySelector('.c3')?.prepend(label);
          fresh.push(row);
        }
      }
      rows.set(row,{author:name,label,score:row.querySelector('[id^="comment_score_"]')});
    }
    if(Object.keys(delta).length){
      const map=readStored<Record<string,Snapshot>>(store,{});
      const snapshot=Object.fromEntries(Object.entries({...map[gid!],...delta}).slice(-500));
      delete map[gid!];
      writeStored(store,Object.fromEntries([...Object.entries(map).slice(-199),[gid!,snapshot]]));
    }
    filter();
  }
  scan();
  const observer=new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes].some(n=>n instanceof Element&&(n.matches('.c1,.c6')||n.querySelector('.c1')))))scan();
  });
  observer.observe(list,{childList:true,subtree:true});
  return ()=>{observer.disconnect();toolbar.remove();for(const [r,m] of rows){r.classList.remove('ehx-cmt-filtered');m.label?.remove()}};
}

import { readStored, writeStored } from '@/core/storage';
import { resolveLang } from '@/i18n';

export function karmaAddress(profile:string) {
  try {
    const url=new URL(profile,'https://forums.e-hentai.org/');
    const id=url.searchParams.get('showuser');
    if(url.hostname==='forums.e-hentai.org' && /^https?:$/.test(url.protocol) &&
      id && /^[1-9]\d{0,14}$/.test(id))return 'https://e-hentai.org/dmspublic/karma.php?u='+id;
  } catch { /* malformed profile */ }
  return '';
}

export function karmaLink(profile:string, ru:boolean) {
  const href=karmaAddress(profile);
  if(!href)return null;
  const link=document.createElement('a');
  link.href=href;
  link.rel='noopener noreferrer';
  link.target='_blank';
  link.textContent=ru?'Карма ↗':'Karma ↗';
  link.style.cssText='display:inline-block;margin:2px 6px;padding:3px 7px;border-radius:6px;border:1px solid currentColor;font-size:12px;white-space:nowrap';
  return link;
}

// Ambiguous times are deliberately skipped. Never fetch posts or timer images.
export function auctionDeadline(text:string){
  const found=[...text.matchAll(/\b(20\d\d)-(\d\d)-(\d\d)[ T](\d\d):(\d\d)(?::(\d\d))?\s*(Z|(?:GMT|UTC)(?:[+-]\d{1,2}(?::?\d\d)?)?|[+-]\d\d:?\d\d)(?![+\-\w:])/gi)];
  if(found.length!==1)return null;
  const [,y,m,d,h,i,s='00',zone]=found[0]!;
  const iso=y+'-'+m+'-'+d+'T'+h+':'+i+':'+s;
  const utc=Date.parse(iso+'Z');
  if(!Number.isFinite(utc)||new Date(utc).toISOString().slice(0,19)!==iso)return null;
  const offset=/([+-])(\d{1,2})(?::?(\d\d))?$/.exec(zone!);
  if(!offset)return utc;
  const mins=Number(offset[3]??0), amount=Number(offset[2])*60+mins;
  if(mins>=60||amount>840)return null;
  return utc-(offset[1]==='-'?-1:1)*amount*60000;
}

export function topicAllowed(title:string,allow:string[],hide:string[]) {
  const matches=(value:string)=>title.toLowerCase().includes(value.toLowerCase());
  return (!allow.length||allow.some(matches))&&!hide.some(matches);
}

export function mountForum(){
  const ru=resolveLang()==='ru';
  const t=(en:string,local:string)=>ru?local:en;
  const noop=()=>{};
  const profile=document.querySelector('#profilename');
  if(profile){
    const link=karmaLink(location.href,ru);
    if(link)profile.append(link);
    return ()=>link?.remove();
  }
  const topics=[...document.querySelectorAll<HTMLAnchorElement>('a[id^="tid-link-"]')].flatMap(a=>{
    const row=a.closest('tr');
    if(!row||row.hidden)return [];
    return [{row,a,title:a.textContent.trim(),pinned:/\bpinned\s*:/i.test(a.closest('td')?.textContent??'')}];
  });
  const posts=[...document.querySelectorAll<HTMLElement>('.postcolor')];
  const anchor=topics[0]?.row.closest('table')??posts[0]?.closest('table')??posts[0];
  if(!anchor)return noop;
  const panel=document.createElement('section');
  panel.className='ehx-forum-tools';
  panel.style.cssText='margin:10px auto;padding:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;border:1px solid #44444c;border-radius:9px;color:#fafafa;background:#202025;font:13px/1.5 system-ui;text-align:left;color-scheme:dark;box-sizing:border-box;max-width:100%;overflow-wrap:anywhere';
  const styles=document.createElement('style');
  styles.textContent=`
    .ehx-forum-tools input::placeholder { color:#b6b6bf!important;opacity:1!important; }
    .ehx-forum-tools input[type=checkbox] { width:16px;height:16px;accent-color:#88b9ff; }
    .ehx-forum-tools :is(button,input):focus-visible { outline:2px solid #88b9ff!important;outline-offset:1px; }
    .ehx-forum-tools button:hover { border-color:#88b9ff!important; }
    @media(max-width:480px) {
      .ehx-forum-tools input[type=search] { flex-basis:100%!important;min-height:36px;font-size:16px!important; }
      .ehx-forum-tools button { min-height:36px;white-space:normal; }
    }`;
  panel.append(styles);
  const title=document.createElement('strong');
  title.textContent='ExDeck';
  const info=document.createElement('output');
  info.setAttribute('aria-live','polite');
  panel.append(title);
  const controlStyle='min-width:0;max-width:100%;margin:0;padding:6px 10px;border:1px solid #51515a;border-radius:6px;background:#111114;color:#fafafa;font:inherit;box-sizing:border-box';
  function field(placeholder:string,initial=''){
    const f=document.createElement('input');
    f.type='search'; f.placeholder=placeholder;f.setAttribute('aria-label',placeholder);f.value=initial;
    f.style.cssText=controlStyle+';flex:1 1 190px';
    f.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};
    panel.append(f);
    return f;
  }
  const cleanup:(()=>void)[]=[];
  if(topics.length){
    const key='forum.filters';
    const prefs=readStored(key,{allow:'',hide:'',fold:false});
    const allow=field(t('Include · comma separated','Показать · через запятую'),prefs.allow);
    const hide=field(t('Hide · comma separated','Скрыть · через запятую'),prefs.hide);
    const pinned=topics.filter(row=>row.pinned).length;
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.style.cssText=controlStyle+';cursor:pointer;background:#32323b';
    if(pinned)panel.append(toggle);
    const words=(s:string)=>s.split(',').map(v=>v.trim()).filter(Boolean);
    const render=()=>{
      let count=0;
      const include=words(allow.value),exclude=words(hide.value);
      toggle.textContent=(prefs.fold?t('Show pinned','Показать закреплённые'):t('Fold pinned','Свернуть закреплённые'))+' · '+pinned;
      toggle.setAttribute('aria-expanded',String(!prefs.fold));
      for(const entry of topics){
        entry.row.hidden=(prefs.fold&&entry.pinned)||!topicAllowed(entry.title,include,exclude);
        if(!entry.row.hidden)count++;
      }
      info.textContent=count+' / '+topics.length;
    };
    const persist=()=>writeStored(key,{allow:allow.value,hide:hide.value,fold:prefs.fold});
    toggle.onclick=()=>{prefs.fold=!prefs.fold;render();persist()};
    allow.oninput=hide.oninput=render;allow.onchange=hide.onchange=persist;
    render();
    cleanup.push(()=>topics.forEach(({row})=>row.hidden=false));
  }
  panel.append(info);
  if(posts.length&&!topics.length){
    const links=posts.flatMap(post=>[...post.querySelectorAll<HTMLAnchorElement>('a[href]')])
      .filter(link=>/^https?:\/\/e-hentai\.org\/g\/\d+\/[a-f0-9]+\/?(?:[?#]|$)/i.test(link.href))
      .map(link=>({link,original:link.href,ex:link.href.replace(/^https?:\/\/e-hentai\.org/i,'https://exhentai.org')}));
    if(links.length){
      const label=document.createElement('label');
      label.style.cssText='display:flex;align-items:center;gap:6px;color:inherit';
      const switcher=document.createElement('input');
      switcher.type='checkbox';
      switcher.checked=readStored('forum.exLinks',false);
      const apply=()=>{
        for(const {link,original,ex} of links)link.href=switcher.checked?ex:original;
      };
      switcher.onchange=()=>{writeStored('forum.exLinks',switcher.checked);apply()};
      label.append(switcher,t('Open galleries on ExHentai','Открывать галереи на ExHentai'));
      panel.append(label);
      apply();
      cleanup.push(()=>{for(const {link,original,ex} of links)if(link.href===ex)link.href=original});
    }
    const search=field(t('Find lines in these posts','Поиск по сообщениям'));
    const matches=document.createElement('div');
    matches.style.cssText='flex-basis:100%;max-height:230px;overflow:auto';
    matches.hidden=true;
    const lines=posts.flatMap((post,index)=>post.innerText.split('\n').map(line=>({post,index,line:line.trim()})));
    search.oninput=()=>{
      const q=search.value.trim().toLowerCase();
      matches.replaceChildren();
      const hits=q?lines.filter(({line})=>line.toLowerCase().includes(q)):[];
      for(const {post,index,line} of hits.slice(0,100)){
        const jump=document.createElement('button');
        jump.type='button';
        jump.style.cssText=controlStyle+';display:block;width:100%;text-align:left;overflow-wrap:anywhere;white-space:normal;cursor:pointer;margin-top:3px';
        const start=Math.max(0,line.toLowerCase().indexOf(q)-60);
        jump.textContent='#'+(index+1)+' · '+(start?'…':'')+line.slice(start,start+220)+(line.length>start+220?'…':'');
        jump.onclick=()=>post.scrollIntoView({block:'center'});
        matches.append(jump);
      }
      matches.hidden=!hits.length;
      info.textContent=q?Math.min(hits.length,100)+' / '+hits.length:'';
    };
    panel.append(matches);
  }
  const timers:{label:HTMLElement;end:number}[]=[];
  function countdown(source:string,target:Element){
    if(!/\b(?:auction|bidding|ends?|deadline)\b/i.test(source))return;
    const end=auctionDeadline(source);
    if(!end)return;
    const label=document.createElement('span');
    label.style.cssText='display:inline-block;background:#26262e;color:#ffe098;margin:3px;padding:4px 8px;border-radius:6px;font:12px system-ui';
    label.title=new Date(end).toLocaleString();
    target.after(label);
    timers.push({label,end});
  }
  for(const entry of topics)countdown(entry.a.closest('td')?.textContent??entry.title,entry.a);
  if(posts[0]&&/auction|bidding/i.test(document.title)){
    const lines=posts[0].innerText.split('\n').filter(s=>/\b(?:ends?|deadline)\b/i.test(s));
    if(lines.length===1)countdown(lines[0]!,title);
  }
  if(timers.length){
    const update=()=>timers.forEach(({label,end})=>{
      const mins=Math.ceil((end-Date.now())/60000);
      label.textContent=mins<=0?t('Ended','Завершено'):
        Math.floor(mins/1440)+t('d ','д ')+Math.floor(mins%1440/60)+t('h ','ч ')+mins%60+t('m','мин');
    });
    update();
    const timer=window.setInterval(update,30000);
    cleanup.push(()=>{clearInterval(timer);timers.forEach(({label})=>label.remove())});
  }
  anchor.before(panel);
  return ()=>{panel.remove();cleanup.forEach(fn=>fn())};
}

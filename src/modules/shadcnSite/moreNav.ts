import { pathIcon } from './navIcons';
import { NAV_EDITOR } from './styles/navEditor';
import { draggableNav, MOBILE_NAV, navId, ordered, readOrder, reorder, saveOrder, type Device } from './navOrder';
export { dateJump } from './calendar';
import { readStored,writeStored } from '@/core/storage';
import { resolveLang } from '@/i18n';
import { addKitStyles,segmented,button,dialog,el,input } from '@/ui/kit';

// Both the site and the enhancer supply external links. The enhancer may
// mount before or after the theme, including on history navigation.
export function externalRank(host:string){
  if(host.startsWith('upld.'))return 0;
  if(host==='e-hentai.org'||host==='exhentai.org')return 1;
  if(host.startsWith('forums.'))return 2;
  if(host.includes('ehwiki'))return 3;
  if(host.includes('hentaiverse'))return 4;
  if(host.endsWith('.onion'))return 6;
  return 5;
}

export function moreNav(){
  const nb=document.querySelector<HTMLElement>('#nb');
  if(!nb)return ()=>{};
  const ru=resolveLang()==='ru';
  const items=()=>[...nb.querySelectorAll<HTMLAnchorElement>(':scope > div:not([data-ehx-replaced]) > a[href]')].filter(a=>/^https?:/.test(a.protocol));
  const key=(a:HTMLAnchorElement)=>a.hostname.endsWith('.onion')?'nav:tor':
    a.parentElement?.hasAttribute('data-ehx-nav') && ['e-hentai.org','exhentai.org'].includes(a.hostname)
      ? 'nav:switch' : a.hostname+a.pathname+a.search;
  const label=(a:HTMLAnchorElement)=>a.textContent.trim()||a.title||a.hostname;
  const hidden=new Set(readStored<string[]>('nav.more',[]));
  const links=readStored<{label:string;href:string}[]>('nav.links',[]).filter(l=>/^https:\/\//.test(l.href));
  const trigger=button({label:'•••',variant:'outline',size:'sm'});
  trigger.title=ru?'Ещё · Настроить меню':'More · Customize navigation';
  trigger.setAttribute('aria-label',trigger.title);
  const wrap=el('div',{},[trigger]);nb.append(wrap);
  let popup:ReturnType<typeof dialog>|undefined;
  const media=matchMedia(MOBILE_NAV);
  const device=():Device=>media.matches?'mobile':'desktop';
  const sep=nb.querySelector<HTMLElement>('[data-ehx-nav-sep]');
  const initial=[...nb.childNodes].filter(n=>n!==wrap);
  const original=new Map(items().map((a,i)=>[a,i]));
  function sorted(profile:Device){
    const base=items().sort((a,b)=>{
      const rank=(a:HTMLAnchorElement)=>a.parentElement?.hasAttribute('data-ehx-nav-ext')? 1000+externalRank(a.hostname):original.get(a)??999;
      return rank(a)-rank(b);
    });
    return ordered(base,readOrder(profile),navId);
  }
  function apply(){
    if(!nb)return;
    const anchors=sorted(device());
    if(wrap!==nb.lastElementChild)nb.append(wrap);
    const nodes=anchors.map(a=>a.parentElement!);
    const first=nodes.findIndex(n=>n.hasAttribute('data-ehx-nav-ext'));
    if(sep){
      const grouped=first>0&&nodes.slice(first).every(n=>n.hasAttribute('data-ehx-nav-ext'));
      sep.classList.toggle('ehx-in-more',!grouped);
      nodes.splice(grouped?first:0,0,sep);
    }
    let next:HTMLElement=wrap;
    for(const node of nodes.reverse()){
      if(node.nextElementSibling!==next)nb.insertBefore(node,next);
      next=node;
    }
    for(const a of anchors){
      const k=key(a);
      const old=a.hostname+a.pathname+a.search;
      if(k!==old && hidden.delete(old)){
        hidden.add(k);
        writeStored('nav.more',[...hidden]);
      }
      a.parentElement?.classList.toggle('ehx-in-more',hidden.has(k));
    }
  }
  function change(profile:Device,from:string,to:string){
    saveOrder(profile,reorder(readOrder(profile),sorted(profile).map(navId),from,to));
    apply();
  }
  apply();
  const observer=new MutationObserver(apply);
  observer.observe(nb,{childList:true});
  media.addEventListener('change',apply);
  const stopDrag=draggableNav(nb,'#nb > div > a[href]',(a,b)=>change(device(),navId(a as HTMLAnchorElement),navId(b as HTMLAnchorElement)),true);
  trigger.onclick=()=>{
    addKitStyles('nav-editor',NAV_EDITOR);
    let profile=device();
    const root=el('div',{className:'ehx-nav-editor'}),menu=el('div',{className:'ehx-nav-shortcuts'});
    const grid=el('div',{className:'ehx-nav-grid'});
    const top=el('div',{className:'ehx-nav-tools'});
    const picker=segmented({value:profile,options:[{label:ru?'ПК':'Desktop',value:'desktop'},{label:ru?'Телефон':'Mobile',value:'mobile'}],
      onChange:v=>{profile=v as Device;render()}});
    top.append(picker,button({label:ru?'Сбросить порядок':'Reset order',variant:'ghost',size:'sm',onClick:()=>{saveOrder(profile,[]);apply();render()}}));
    const note=el('small',{textContent:ru?'Перетащите за ручку. Глаз переносит ссылку в «Ещё» на обоих устройствах.':'Drag the handle to reorder. The eye moves a link to More on both devices.'});
    const fields=el('div',{className:'ehx-nav-add'}),name=input({ariaLabel:ru?'Название':'Name',placeholder:ru?'Название':'Label'}),url=input({ariaLabel:ru?'HTTPS-ссылка':'HTTPS URL',placeholder:'https://…'});
    const error=el('small');
    name.maxLength=40;
    fields.append(name,url,button({label:ru?'Добавить':'Add',size:'sm',onClick:()=>{
      try{
        const u=new URL(url.value);
        if(u.protocol!=='https:'||u.username||u.password||!name.value.trim())throw Error();
        links.push({label:name.value.trim(),href:u.href});writeStored('nav.links',links);name.value=url.value=error.textContent='';render();
      }catch{error.textContent=ru?'Укажите название и HTTPS-адрес':'Enter a label and HTTPS address'}
    }}));
    const drag=draggableNav(grid,'.ehx-nav-tile',(a,b)=>{
      change(profile,a.dataset.id!,b.dataset.id!);
      render();
      [...grid.querySelectorAll<HTMLElement>('[data-id]')].find(n=>n.dataset.id===a.dataset.id)?.querySelector('button')?.focus({preventScroll:true});
    });
    function render(){
      const scroll=grid.scrollTop;
      menu.replaceChildren();grid.replaceChildren();
      for(const a of sorted(profile)){
        const k=key(a),off=hidden.has(k);
        if(off)menu.append(button({label:label(a),variant:'secondary',size:'sm',onClick:()=>{popup?.close();a.click()}}));
        const tile=el('div',{className:'ehx-nav-tile'});
        tile.dataset.id=navId(a);
        tile.classList.toggle('is-muted',off);
        const grip=el('button',{type:'button'});
        grip.dataset.handle='';
        grip.title=label(a)+' · Alt + ← / →';
        grip.setAttribute('aria-label',grip.title);
        grip.append(pathIcon('M9 5h.1M15 5h.1M9 12h.1M15 12h.1M9 19h.1M15 19h.1','ehx-grip'));
        const eye=el('button',{type:'button'});
        eye.title=(off?(ru?'В шапку':'Show in header'):(ru?'В «Ещё»':'Move to More'))+' · '+label(a);
        eye.setAttribute('aria-label',eye.title);
        eye.setAttribute('aria-pressed',String(!off));
        eye.append(pathIcon(off?'M3 3l18 18M2 12q2 4 6 6m8-1q4-1 6-5Q17 4 10 6':'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0','ehx-eye'));
        eye.onclick=()=>{if(off)hidden.delete(k);else hidden.add(k);writeStored('nav.more',[...hidden]);apply();render()};
        tile.append(grip,el('span',{textContent:label(a)}),eye);grid.append(tile);
      }
      grid.scrollTop=scroll;
      links.forEach((v,i)=>{
        const link=el('a',{textContent:v.label+' ↗'});link.href=v.href;link.rel='noopener noreferrer';link.target='_blank';
        const del=button({label:'×',size:'sm',variant:'ghost',onClick:()=>{links.splice(i,1);writeStored('nav.links',links);render()}});
        del.setAttribute('aria-label',(ru?'Удалить ':'Remove ')+v.label);
        menu.append(el('span',{},[link,del]));
      });
    }
    render();
    root.append(menu,top,note,grid,el('strong',{textContent:ru?'Своя ссылка':'Custom link'}),fields,error);
    popup=dialog({title:ru?'Ещё · Настройка шапки':'More · Customize header',content:root,onClose:drag});popup.open();
  };
  return ()=>{
    observer.disconnect();media.removeEventListener('change',apply);stopDrag();popup?.close();wrap.remove();
    items().forEach(a=>a.parentElement?.classList.remove('ehx-in-more'));
    sep?.classList.remove('ehx-in-more');
    for(const node of initial)if(node.parentNode===nb)nb.append(node);
  };
}

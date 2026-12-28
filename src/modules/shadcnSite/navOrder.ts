import { readStored, writeStored } from '@/core/storage';

export const MOBILE_NAV='(max-width: 760px)';
export type Device='desktop'|'mobile';
export function navId(a:HTMLAnchorElement){
  if(a.hostname.endsWith('.onion'))return 'tor';
  if(a.closest('[data-ehx-nav]')&&['e-hentai.org','exhentai.org'].includes(a.hostname))return 'switch';
  if(a.hostname.startsWith('upld.')||a.pathname.startsWith('/upld/'))return 'uploads';
  if(['e-hentai.org','exhentai.org'].includes(a.hostname))return a.pathname.replace(/\/$/,'')||'/';
  return a.hostname;
}
export function ordered<T>(items:T[],keys:string[],id:(item:T)=>string){
  const rank=new Map(keys.map((k,i)=>[k,i]));
  return [...items].sort((a,b)=>(rank.get(id(a))??Infinity)-(rank.get(id(b))??Infinity));
}
// Keep unavailable items (e.g. TOR on EH) in the saved profile.
export function reorder(saved:string[],visible:string[],from:string,to:string){
  const all=[...new Set([...saved,...visible])];
  if(!visible.includes(from)||!visible.includes(to)||from===to)return all;
  const dest=all.indexOf(to);
  all.splice(all.indexOf(from),1);
  all.splice(dest,0,from);
  return all;
}
export const readOrder=(device:Device)=>readStored<string[]>('nav.order.'+device,[]);
export const saveOrder=(device:Device,items:string[])=>writeStored('nav.order.'+device,items);

// On touch screens reserve a short hold for dragging so ordinary swipes scroll the bar.
export function draggableNav(root:HTMLElement,selector:string,move:(a:HTMLElement,b:HTMLElement)=>void,bar=false){
  const control=new AbortController();
  const {signal}=control;
  let source:HTMLElement|undefined, target:HTMLElement|undefined;
  let x=0,y=0,timer=0,frame=0,step=0,active=false,touch=false,ignore=0;
  const find=(node:EventTarget|null)=>node instanceof Element?node.closest<HTMLElement>(selector):null;
  const clear=()=>{
    clearTimeout(timer);
    cancelAnimationFrame(frame);frame=0;step=0;
    source?.classList.remove('ehx-grabbing');
    target?.classList.remove('ehx-drop');
    source=target=undefined;active=false;
  };
  function start(){
    if(!source)return;
    active=true;
    source.classList.add('ehx-grabbing');
  }
  function down(node:EventTarget|null,px:number,py:number,isTouch:boolean){
    clear();ignore=0;
    const item=find(node);
    if(!item||!root.contains(item))return;
    if(!bar&&!(node instanceof Element&&node.closest('[data-handle]')))return;
    source=item;touch=isTouch;x=px;y=py;
    if(touch&&bar)timer=window.setTimeout(start,360);
  }
  function hit(px:number,py:number){
    const tree=root.getRootNode();
    const item=find((tree instanceof ShadowRoot?tree:document).elementFromPoint(px,py));
    if(item&&root.contains(item)&&item!==target){
      target?.classList.remove('ehx-drop');
      target=item;
      if(item!==source)item.classList.add('ehx-drop');
    }
  }
  function scroll(){
    frame=0;if(!active||!step)return;
    const before=bar?root.scrollLeft:root.scrollTop;
    if(bar)root.scrollLeft+=step;else root.scrollTop+=step;
    hit(x,y);
    if(before!==(bar?root.scrollLeft:root.scrollTop))frame=requestAnimationFrame(scroll);
  }
  function drag(px:number,py:number,e:Event){
    if(!source)return;
    if(!active){
      if(Math.hypot(px-x,py-y)<6)return;
      if(touch&&bar)return clear();
      start();
    }
    if(e.cancelable)e.preventDefault();
    x=px;y=py;hit(x,y);
    const box=root.getBoundingClientRect();
    step=(bar?x-box.left:y-box.top)<24?-6:(bar?box.right-x:box.bottom-y)<24?6:0;
    if(step&&!frame)frame=requestAnimationFrame(scroll);
  }
  function finish(e:Event){
    const a=source,b=target,commit=active;
    clear();
    if(!commit)return;
    if(e.cancelable)e.preventDefault();
    ignore=performance.now()+450;
    if(a&&b&&a!==b&&root.contains(a)&&root.contains(b))move(a,b);
  }
  root.addEventListener('dragstart',e=>{if(source)e.preventDefault()},{signal});
  root.addEventListener('contextmenu',e=>{if(active)e.preventDefault()},{signal});
  root.addEventListener('mousedown',e=>{if(!e.button&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&performance.now()>ignore)down(e.target,e.clientX,e.clientY,false)},{signal});
  window.addEventListener('mousemove',e=>{if(source&&!touch)drag(e.clientX,e.clientY,e)},{signal});
  window.addEventListener('mouseup',e=>{if(source&&!touch)finish(e)},{signal});
  root.addEventListener('touchstart',e=>{
    if(e.touches.length!==1)return clear();
    const p=e.touches[0]!;down(e.target,p.clientX,p.clientY,true);
  },{signal,passive:true});
  root.addEventListener('touchmove',e=>{if(source&&touch&&e.touches[0])drag(e.touches[0].clientX,e.touches[0].clientY,e)},{signal,passive:false});
  root.addEventListener('touchend',finish,{signal,passive:false});
  root.addEventListener('touchcancel',clear,{signal});
  window.addEventListener('blur',clear,{signal});
  window.addEventListener('click',e=>{
    if(performance.now()<ignore&&e.detail&&e.composedPath().includes(root)){e.preventDefault();e.stopImmediatePropagation();ignore=0;}
  },{capture:true,signal});
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape')clear();
    const item=find(e.target);
    if(!item||!e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    const all=[...root.querySelectorAll<HTMLElement>(selector)].filter(el=>el.offsetWidth);
    const next=all[all.indexOf(item)+(e.key==='ArrowRight'?1:-1)];
    if(next){e.preventDefault();move(item,next);item.focus()}
  },{signal});
  return ()=>{clear();control.abort()};
}

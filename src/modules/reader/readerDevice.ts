import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { READER_MODULE_ID, type ReaderViewMode } from './settings';
import { el, select, switchControl, toast } from '@/ui/kit';

type Profile = ReaderViewMode | 'default';
export type DeviceSettings = {
  portrait: Profile; landscape: Profile; awake: boolean; loupe: boolean; filename: boolean;
};

export function deviceSettings(): DeviceSettings {
  const saved = readModuleSetting<Partial<DeviceSettings>>(READER_MODULE_ID, 'device', {}) || {};
  const mode = (v?:Profile) => v && ['single','double','scroll-v','scroll-h'].includes(v) ? v : 'default';
  return { portrait:mode(saved.portrait), landscape:mode(saved.landscape),
    awake:saved.awake === true, loupe:saved.loupe === true, filename:saved.filename !== false };
}

export const orientationKey = ():'portrait'|'landscape' => matchMedia('(orientation: portrait)').matches ? 'portrait' : 'landscape';

export function devicePanel(prefs:DeviceSettings, ru:boolean, update:()=>void) {
  const area = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = ru ? 'Экран и ориентация' : 'Display & orientation';
  summary.style.cursor = 'pointer';
  area.append(summary);
  const commit = () => { writeModuleSetting(READER_MODULE_ID, 'device', prefs); update(); };
  const row = (label:string,control:HTMLElement) => {
    const line = el('div',{className:'ehx-lens-row--check'},[el('span',{textContent:label}),control]);
    line.style.marginTop='8px';
    area.append(line);
  };
  for (const key of ['portrait','landscape'] as const) {
    const label = key === 'portrait' ? ru ? 'Портрет' : 'Portrait' : ru ? 'Альбом' : 'Landscape';
    row(label, select({ariaLabel:label,value:prefs[key],options:[
      {value:'default',label:ru?'Общий режим':'Default'},
      {value:'single',label:ru?'Одна страница':'Single'},
      {value:'double',label:ru?'Разворот':'Double'},
      {value:'scroll-v',label:ru?'Лента ↓':'Strip ↓'},
      {value:'scroll-h',label:ru?'Лента →':'Strip →'},
    ],onChange:v=>{ prefs[key]=v as Profile; commit(); }}));
  }
  for(const [key,label] of [
    ['filename',ru?'Имена файлов':'File names'],
    ['loupe',ru?'Лупа при удержании':'Hold to magnify'],
    ['awake',ru?'Не гасить экран':'Keep screen awake'],
  ] as const) {
    if(key==='awake' && !navigator.wakeLock) continue;
    row(label,switchControl({ariaLabel:label,checked:prefs[key],onChange:v=>{ prefs[key]=v; commit(); }}));
  }
  return area;
}

export function wakeManager(prefs:DeviceSettings, ru:boolean, signal:AbortSignal) {
  let lock: WakeLockSentinel | undefined;
  let pending = false;
  const wanted = () => !signal.aborted && prefs.awake && !document.hidden;
  async function refresh() {
    if(!wanted()) {
      const current=lock;
      lock=undefined;
      if(current) await current.release().catch(()=>{});
      return;
    }
    if(!navigator.wakeLock || pending || (lock && !lock.released)) return;
    pending=true;
    try {
      lock = await navigator.wakeLock.request('screen');
      if(!wanted()) await lock.release();
    } catch {
      if(wanted()) toast({title:ru?'Система не разрешила удержание экрана':'Screen wake lock unavailable'});
    } finally { pending=false; }
  }
  document.addEventListener('visibilitychange',refresh,{signal});
  signal.addEventListener('abort',refresh,{once:true});
  void refresh();
  return refresh;
}

// Read only from the displayed canvas or strip image, including a translated page.
export function holdLoupe(root:HTMLElement, zoom:HTMLCanvasElement|undefined, prefs:DeviceSettings, signal:AbortSignal) {
  const lens=document.createElement('canvas');
  lens.width=lens.height=360;
  lens.style.cssText='position:fixed;pointer-events:none;width:180px;height:180px;z-index:30;border-radius:50%;border:2px solid white;box-shadow:0 6px 24px #0009;background:#111';
  const ctx=lens.getContext('2d');
  if(!ctx) return;
  let timer:ReturnType<typeof setTimeout>|undefined;
  let id:number|undefined;
  let src:HTMLImageElement|HTMLCanvasElement|undefined;
  let x=0,y=0;
  function clear(){
    clearTimeout(timer);
    id=undefined;
    src=undefined;
    lens.remove();
  }
  function draw(){
    if(!src || !ctx || !src.isConnected) return clear();
    const rect=src.getBoundingClientRect();
    if(!rect.width || !rect.height) return clear();
    const sx=(src instanceof HTMLImageElement ? src.naturalWidth : src.width)/rect.width;
    const sy=(src instanceof HTMLImageElement ? src.naturalHeight : src.height)/rect.height;
    if(!sx || !sy) return clear();
    lens.style.left=Math.max(2,Math.min(innerWidth-186,x-90))+'px';
    lens.style.top=Math.max(2,Math.min(innerHeight-186,y>208?y-202:y+22))+'px';
    ctx.clearRect(0,0,360,360);
    ctx.drawImage(src,(x-rect.left-45)*sx,(y-rect.top-45)*sy,90*sx,90*sy,0,0,360,360);
  }
  root.addEventListener('pointerdown',e=>{
    clear();
    if(!prefs.loupe || !e.isPrimary || e.button!==0) return;
    const el=e.composedPath()[0];
    if(el instanceof HTMLImageElement && el.closest('.ehx-lb-slot')) src=el;
    else if(zoom && (el===zoom || el===zoom.parentElement)) src=zoom;
    else return;
    id=e.pointerId; x=e.clientX;y=e.clientY;
    timer=setTimeout(()=>{
      if(!src || signal.aborted) return;
      if(zoom && src===zoom) {
        zoom.parentElement?.dispatchEvent(new PointerEvent('pointercancel',{pointerId:id,bubbles:false}));
      }
      root.append(lens); draw();
    },420);
  },{signal,capture:true});
  window.addEventListener('pointermove',e=>{
    if(e.pointerId!==id) return;
    if(!lens.isConnected) {
      if(Math.hypot(x-e.clientX,y-e.clientY)>7) clear();
      return;
    }
    x=e.clientX;y=e.clientY; draw();
  },{signal,capture:true});
  for(const name of ['pointerup','pointercancel','blur','wheel'] as const)
    window.addEventListener(name,clear,{signal,passive:true});
  signal.addEventListener('abort',clear,{once:true});
}

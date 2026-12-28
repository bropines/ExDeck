import { isRateLimited } from '@/core/queue';
import { button, el, input, select } from '@/ui/kit';
import { activeBlob, fetchImageAsBlob, makePageCacheKey } from './cache';
import { archiveFilename, buildArchive, comicInfo, MAX_ARCHIVE_PAGES, pageRange } from './archive';
import type { GalleryResolver } from './resolver';

export async function archivePage(resolver:GalleryResolver,number:number,signal:AbortSignal,onMore?:()=>void) {
  if(isRateLimited()) throw Error('rate');
  while(number>(resolver.pages.at(-1)?.page ?? 0)) {
    signal.throwIfAborted();
    if(!await resolver.loadMoreThumbPagesIfNeeded(resolver.pages.length-1)) throw Error('pages');
    onMore?.();
  }
  signal.throwIfAborted();
  const idx=resolver.pages.findIndex(p=>p.page===number);
  if(idx<0) throw Error('missing');
  const entry=await resolver.resolvePage(idx,{signal});
  signal.throwIfAborted();
  const cached=activeBlob(makePageCacheKey(entry.gid,entry.page,entry.imgkey));
  if(cached) return cached;
  if(!entry.resolvedSrc || entry.resolvedSrc.startsWith('blob:')) throw Error('missing');
  return fetchImageAsBlob(entry.resolvedSrc,signal);
}

export function saveArchive(archive:Blob,name:string){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(archive);
  a.download=name;
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  a.click();
}

export function archivePanel(resolver:GalleryResolver, rtl:boolean, ru:boolean, onMore:()=>void) {
  const panel=document.createElement('details');
  const summary=document.createElement('summary');
  summary.textContent=ru?'Сохранить ZIP / CBZ':'Save ZIP / CBZ';
  summary.style.cursor='pointer';
  const first=resolver.pages[0]?.page ?? 1;
  const last=resolver.getTotalPages();
  const field=input({ariaLabel:ru?'Страницы':'Pages',autocomplete:'off'});
  field.value=first === last ? String(first) : first+'-'+Math.min(last,first+MAX_ARCHIVE_PAGES-1);
  field.maxLength=1000;
  field.style.cssText='width:100%;min-width:0';
  const format=select({ariaLabel:ru?'Формат':'Format',value:'cbz',options:[{label:'CBZ',value:'cbz'},{label:'ZIP',value:'zip'}]});
  const message=el('small');
  message.setAttribute('role','status');
  const label=ru?'Скачать':'Download';
  const start=button({label,size:'sm'});
  const controls=el('div',{},[format,start]);
  controls.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px';
  const note=el('small',{className:'ehx-reading-hint',textContent:
    (ru?'Картинки как в ридере, без перевода. Расходует лимит просмотра. Закрытие панели остановит очередь.'
      :'Reader images without translation. Uses viewing quota. Closing this panel stops the queue.')+
    ' '+first+'–'+last+' · '+MAX_ARCHIVE_PAGES+(ru?' стр.':' pages')+' · 192 MiB · ComicInfo.xml'});
  const meta=el('details');
  const defaultTitle=document.querySelector('#gn, #i1 h1')?.textContent?.trim() || 'Gallery '+resolver.gid;
  const xml=el('pre');
  xml.style.cssText='max-height:150px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;padding:8px;background:var(--ehx-background);border-radius:6px';
  const edit=(name:string,initial='')=>{
    const ctrl=input({ariaLabel:name,autocomplete:'off'});
    ctrl.maxLength=1024;ctrl.placeholder=name;ctrl.value=initial;
    ctrl.style.cssText='width:100%;margin-top:5px';
    return ctrl;
  };
  const titleField=edit(ru?'Название':'Title',defaultTitle);
  const series=edit(ru?'Серия':'Series'),writer=edit(ru?'Автор':'Writer'),description=edit(ru?'Описание':'Summary');
  const values=()=>({series:series.value,writer:writer.value,summary:description.value});
  const editors=[titleField,series,writer,description];
  meta.append(el('summary',{textContent:'ComicInfo.xml'}),...editors,xml);
  const preview=()=>{
    if(!meta.open)return;
    try{xml.textContent=comicInfo(titleField.value.trim()||defaultTitle,pageRange(field.value,first,last),rtl,values()).replaceAll('><','>\n<')}
    catch{xml.textContent=ru?'Проверьте диапазон страниц':'Check page range'}
  };
  meta.ontoggle=preview;
  meta.oninput=field.oninput=preview;
  const content=el('div',{},[note,el('small',{textContent:ru?'Страницы, например 1-10, !3, 12':'Pages, e.g. 1-10, !3, 12'}),field,meta,controls,message]);
  content.style.cssText='display:grid;gap:7px;margin-top:8px';
  panel.append(summary,content);
  let current:AbortController|undefined;
  const cancel=()=>current?.abort();
  panel.addEventListener('toggle',()=>{if(!panel.open) cancel();});
  start.onclick=async()=>{
    if(current) return cancel();
    const controller=current=new AbortController();
    const signal=controller.signal;
    let page=first;

    try {
      const pages=pageRange(field.value,first,last);
      start.textContent=ru?'Отменить':'Cancel';
      field.disabled=format.disabled=true;
      for(const editor of editors)editor.disabled=true;
      const title=titleField.value.trim()||defaultTitle;
      const archive=await buildArchive(title,pages,rtl,number=>archivePage(resolver,number,signal,onMore),signal,(i,n,bytes)=>{
        page=n;
        message.textContent=(i+1)+' / '+pages.length+' · #'+n+' · '+(bytes/1048576).toFixed(1)+' MiB';
      },values());
      signal.throwIfAborted();
      saveArchive(archive,archiveFilename(title)+' ['+pages[0]+'-'+pages.at(-1)+'].'+format.value);
      message.textContent=(ru?'Готово':'Ready')+' · '+(archive.size/1048576).toFixed(1)+' MiB';
    } catch(e) {
      const code=e instanceof Error?e.message:'';
      message.textContent=signal.aborted ? ru?'Остановлено':'Stopped'
        : code==='range' ? ru?'Проверьте диапазон страниц':'Check page range'
        : code==='size' ? ru?'Больше 192 МиБ, выберите меньше страниц':'Over 192 MiB. Select fewer pages.'
        : isRateLimited() ? ru?'Лимит просмотра, попробуйте позже':'Rate limit reached. Try later.'
        : (ru?'Не удалось получить страницу ':'Failed to load page ')+page;
    } finally {
      current=undefined;
      start.textContent=label;
      field.disabled=format.disabled=false;
      for(const editor of editors)editor.disabled=false;
    }
  };
  return {panel,cancel};
}

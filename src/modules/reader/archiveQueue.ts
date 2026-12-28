import { isRateLimited, queuedRequest } from '@/core/queue';
import { readStored, writeStored } from '@/core/storage';
import { resolveLang } from '@/i18n';
import { parseKey } from '@/modules/tracker/store';
import { button, dialog, el, select } from '@/ui/kit';
import { archiveFilename, buildArchive, MAX_ARCHIVE_PAGES } from './archive';
import { archivePage, saveArchive } from './archivePanel';
import { extractNextThumbPageUrl, extractThumbEntriesFromDoc, extractTotalPagesFromDoc } from './parser';
import { createGalleryResolver } from './resolver';
import { loadReaderSettings } from './settings';

export function queueKeys(values:unknown) {
  if(!Array.isArray(values))return [];
  const keys=new Set<string>();
  for(const raw of values) {
    const parsed=typeof raw==='string'&&parseKey(raw);
    if(parsed&&Number.isSafeInteger(parsed.gid)&&parsed.token.length<=64)keys.add(parsed.key);
  }
  return [...keys];
}

async function prepare(key:string,signal:AbortSignal){
  const {gid,token}=parseKey(key)!;
  const url=location.origin+'/g/'+gid+'/'+token+'/';
  const response=await queuedRequest({url,kind:'page',signal,redirect:'error'});
  signal.throwIfAborted();
  if(response.status!==200||new URL(response.finalUrl||url).href!==url)throw Error('gallery');
  const doc=document.implementation.createHTMLDocument('');
  const template=doc.createElement('template');
  template.innerHTML=response.text;
  doc.body.append(template.content);
  const pages=extractThumbEntriesFromDoc(doc,url);
  const totalPages=extractTotalPagesFromDoc(doc);
  if(!totalPages||pages[0]?.page!==1||pages.length>totalPages)throw Error('gallery');
  if(totalPages>MAX_ARCHIVE_PAGES)throw Error('range');
  const title=doc.querySelector('#gn')?.textContent?.trim()||'Gallery '+gid;
  const resolver=createGalleryResolver({gid,token,pages,totalPages,cacheImages:false,archiveSignal:signal,
    nextThumbPageUrl:extractNextThumbPageUrl(doc,url)});
  return {title,resolver,pages:Array.from({length:totalPages},(_,i)=>i+1)};
}

export function archiveQueueButton(selectedKeys:()=>Set<string>){
  const ru=resolveLang()==='ru';
  const t=(en:string,local:string)=>ru?local:en;
  const key='reader.archiveQueue.'+location.hostname;
  const read=()=>queueKeys(readStored(key,[]));
  const trigger=button({label:t('Archive queue','Очередь архивов'),variant:'outline',size:'sm'});
  let popup:ReturnType<typeof dialog>|undefined;
  trigger.onclick=()=>{
    if(popup)return;
    const root=el('div'),list=el('div'),actions=el('div'),status=el('small');
    root.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:10px';
    actions.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap';
    list.style.cssText='max-height:35dvh;overflow:auto;display:grid;gap:5px';
    status.setAttribute('role','status');
    const format=select({ariaLabel:t('Format','Формат'),value:'cbz',options:[{label:'CBZ',value:'cbz'},{label:'ZIP',value:'zip'}]});
    const add=button({label:t('Add selection','Добавить выбранные')+' ('+selectedKeys().size+')',variant:'outline',size:'sm'});
    const start=button({label:t('Start','Начать'),size:'sm'});
    const stop=button({label:t('Stop','Стоп'),size:'sm',variant:'outline'});
    let current:AbortController|undefined;
    let resume:(()=>void)|undefined;
    const unpause=()=>{resume?.();resume=undefined};
    const cancel=()=>{current?.abort();unpause()};
    stop.onclick=cancel;
    const wait=async(signal:AbortSignal)=>{
      signal.throwIfAborted();
      while(paused&&!signal.aborted)await new Promise<void>(resolve=>{resume=resolve});
      signal.throwIfAborted();
      if(isRateLimited())throw Error('rate');
    };
    let paused=false;
    const remove=(id:string)=>writeStored(key,read().filter(k=>k!==id));
    const refresh=()=>{
      list.replaceChildren();
      const keys=read();
      start.textContent=current?paused?t('Resume','Продолжить'):t('Pause','Пауза'):t('Start','Начать');
      start.disabled=!current&&!keys.length;
      stop.disabled=!current;
      format.disabled=!!current;
      add.disabled=!!current||!selectedKeys().size;
      if(!keys.length)list.append(el('small',{textContent:t('No pending galleries','Нет галерей в очереди')}));
      for(const id of keys){
        const {gid,token}=parseKey(id)!;
        const row=el('div'),link=el('a',{textContent:t('Gallery #','Галерея №')+gid});
        link.href='/g/'+gid+'/'+token+'/';link.target='_blank';link.rel='noopener noreferrer';
        row.style.cssText='display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--ehx-secondary);border-radius:8px';
        const del=button({label:t('Remove','Убрать'),variant:'ghost',size:'sm',onClick:()=>{remove(id);refresh()}});
        del.disabled=!!current;
        row.append(link,del);list.append(row);
      }
    };
    add.onclick=()=>{writeStored(key,queueKeys([...read(),...selectedKeys()]));refresh()};
    start.onclick=async()=>{
      if(current){paused=!paused;if(!paused)unpause();refresh();return}
      const {signal}=current=new AbortController();
      const jobs=read();
      const {rtl}=loadReaderSettings();
      paused=false;refresh();
      try{
        for(const [index,id] of jobs.entries()){
          await wait(signal);
          const prefix=(index+1)+' / '+jobs.length+' · #'+parseKey(id)!.gid+' · ';
          status.textContent=prefix+t('Preparing…','Подготовка…');
          const {title,resolver,pages}=await prepare(id,signal);
          const archive=await buildArchive(title,pages,rtl,async number=>{
            await wait(signal);
            return archivePage(resolver,number,signal);
          },signal,(_i,page,size)=>{status.textContent=prefix+page+' / '+pages.length+' · '+(size/1048576).toFixed(1)+' MiB'});
          await wait(signal);
          saveArchive(archive,archiveFilename(title)+' ['+resolver.gid+'].'+format.value);
          remove(id);refresh();
        }
        status.textContent=t('Sent to the browser. Check Downloads.','Передано браузеру. Проверьте загрузки.');
      }catch(error){
        const code=error instanceof Error?error.message:'';
        status.textContent=signal.aborted?t('Stopped','Остановлено'):
          isRateLimited()?t('Viewing quota reached','Лимит просмотра'):
          code==='range'||code==='size'?t('Gallery too large. Export ranges in reader.','Слишком большая галерея. Скачайте по частям в ридере.'):
          t('Failed. Retry or remove the first gallery.','Ошибка. Повторите или уберите первую галерею.');
      }finally{current=undefined;refresh()}
    };
    actions.append(add,format,start,stop);
    root.append(el('small',{textContent:t(
      'Add galleries, then start. Uses viewing quota. Up to 250 pages and 192 MiB each. Allow multiple downloads. Pause after current page. Closing stops export, pending galleries restart from page 1.',
      'Добавьте галереи и нажмите «Начать». Расходует лимит просмотра. До 250 страниц и 192 МиБ на архив. Разрешите несколько загрузок. Пауза после текущей страницы. Закрытие остановит экспорт. Неготовые архивы начнутся заново.')}),actions,list,status);
    refresh();
    popup=dialog({title:t('Archive queue','Очередь архивов'),content:root,onClose:()=>{cancel();popup=undefined}});
    popup.open();
  };
  return {button:trigger,cancel:()=>popup?.close()};
}

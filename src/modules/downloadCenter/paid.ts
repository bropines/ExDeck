import { extractGidToken, fetchGDataBatch } from '@/core/api';
import { isRateLimited, parseHtmlDoc, queuedRequest } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { parseKey } from '@/modules/tracker/store';
import { button, el } from '@/ui/kit';
import { queuePaid, readArchiveJobs, removeArchiveJob, type ArchiveKind } from './paidQueue';

export { queuePaid } from './paidQueue';

type Options = Record<ArchiveKind,boolean>;
type Offer = {kind:ArchiveKind; price:string; size:string; fields:URLSearchParams};

export function archivePrice(text:string) {
  const value = text.trim().replace(/\s+/g,' ');
  if (/^free!?$/i.test(value)) return '0 GP';
  return /^(?:\d+|\d{1,3}(?:,\d{3})+) GP$/i.test(value) ? value : null;
}

// Each POST form has a separate quote in its parent. The adjacent H@H table
// has different products and must never be treated as an archive offer.
export function archiveOffers(doc:Document, url:string):Offer[] {
  const offers:Offer[] = [];
  for (const form of doc.querySelectorAll<HTMLFormElement>('#db form[method="post" i]')) {
    const submit = form.querySelector<HTMLInputElement>('input[type=submit][name=dlcheck]:enabled');
    const type = form.querySelector<HTMLInputElement>('input[type=hidden][name=dltype]');
    if (!submit || !type?.value || !form.parentElement) continue;
    const action = form.getAttribute('action');
    if (action && new URL(action,url).href !== url) continue;
    const label = /^Download (Original|Resample[ds]?) Archive$/i.exec(submit.value.trim());
    if (!label || form.parentElement.querySelectorAll('form').length !== 1) continue;
    const kind = label[1]!.toLowerCase() === 'original' ? 'original' : 'resample';
    const values = [...form.parentElement.querySelectorAll('strong')].map(e=>e.textContent.trim());
    const price = values.map(archivePrice).find(Boolean);
    if (!price) continue;
    const size = values.find(v=>/^[\d,.]+\s*[KMGT]?i?B$/i.test(v)) ?? '';
    const fields = new URLSearchParams();
    for (const input of form.querySelectorAll<HTMLInputElement>('input[type=hidden][name]:enabled')) {
      fields.append(input.name,input.value);
    }
    fields.set(submit.name,submit.value);
    offers.push({kind,price,size,fields});
  }
  return offers;
}

function handOff(action:URL, offer:Offer) {
  // Let the site own preparation, retries and final delivery. Never automatically
  // replay a paid POST or assume that a successful request is a saved file.
  const form = document.createElement('form');
  form.hidden = true;
  form.method = 'post';
  form.target = '_blank';
  form.rel = 'noopener';
  form.action = action.href;
  for (const [name,value] of offer.fields) {
    const field = document.createElement('input');
    field.type = 'hidden';
    field.name = name;
    field.value = value;
    form.append(field);
  }
  document.body.append(form);
  try { HTMLFormElement.prototype.submit.call(form); }
  finally { form.remove(); }
}

export function mountPaid(host:HTMLElement,url:URL,options:Options):()=>void {
  const ru=resolveLang()==='ru';
  const t=(en:string,local:string)=>ru?local:en;
  const label=(kind:ArchiveKind)=>kind==='original'
    ? t('Original archive','Оригинальный архив') : t('Resampled archive','Сжатый архив');
  const root=el('div'), cards=el('div'), queue=el('div');
  for (const block of [root,cards,queue]) block.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:8px;overflow-wrap:anywhere';
  root.append(cards,queue);
  host.append(root);
  let running:AbortController|undefined;
  const row=(...children:HTMLElement[])=>{
    const item=el('div',{},children);
    item.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;background:var(--ehx-secondary);border-radius:8px';
    return item;
  };
  const name=(textContent:string)=>{
    const title=el('strong',{textContent});
    title.style.cssText='flex:1 1 152px;min-width:0;font-size:13px';
    return title;
  };
  function review() {
    const jobs=readArchiveJobs().filter(job=>options[job.kind]);
    queue.replaceChildren();
    if (!jobs.length) return;
    const list=el('div');
    list.style.cssText='display:grid;gap:4px;max-height:24dvh;overflow:auto';
    for (const job of jobs) {
      const {gid,token}=parseKey(job.key)!;
      const item=new URL('/g/'+gid+'/'+token+'/',location.origin);
      list.append(row(name('#'+gid+' · '+label(job.kind)),
        button({size:'sm',variant:'outline',label:t('Check price','Проверить цену'),onClick:()=>{void load(item,job.kind);}}),
        button({size:'sm',variant:'ghost',label:t('Remove','Убрать'),onClick:()=>{removeArchiveJob(job);review();}})));
    }
    queue.append(el('small',{textContent:t('Awaiting confirmation','Ожидают подтверждения')+' · '+jobs.length}),list);
  }
  async function load(item:URL,mode?:ArchiveKind) {
    running?.abort();
    const {signal}=running=new AbortController();
    cards.replaceChildren(el('small',{textContent:t('Checking prices…','Проверяем цены…')}));
    try {
      const ref=extractGidToken(item.pathname);
      if (!ref || item.origin!==location.origin || !['https://e-hentai.org','https://exhentai.org'].includes(item.origin)) throw Error();
      const meta=(await fetchGDataBatch([ref])).get(ref.key);
      if (signal.aborted) return;
      const endpoint=new URL('/archiver.php',item.origin);
      endpoint.searchParams.set('gid',String(ref.gid));
      endpoint.searchParams.set('token',ref.token);
      if (meta?.archiver_key) endpoint.searchParams.set('or',meta.archiver_key);
      const page=await queuedRequest({url:endpoint.href,signal,redirect:'error',priority:10});
      if (signal.aborted) return;
      if (page.status!==200 || new URL(page.finalUrl).href!==endpoint.href) throw Error();
      const doc=parseHtmlDoc(page.text);
      const title=doc.querySelector('#db h1')?.textContent.trim() || meta?.title || '';
      const offers=archiveOffers(doc,endpoint.href);
      const checkedAt=Date.now();
      cards.replaceChildren();
      if (mode) cards.append(name('#'+ref.gid+' · '+title),button({size:'sm',variant:'outline',
        label:t('Back to current gallery','К текущей галерее'),onClick:()=>{void load(url);}}));
      for (const kind of ['original','resample'] as const) {
        if (!options[kind] || (mode && mode!==kind)) continue;
        const offer=offers.find(choice=>choice.kind===kind);
        const heading=name(label(kind));
        if (!offer) {
          cards.append(row(heading,el('small',{textContent:t('No quote available','Цена недоступна')})));
          continue;
        }
        const details=el('span',{textContent:[offer.size,offer.price].filter(Boolean).join(' · ')});
        const add=button({size:'sm',variant:'outline',label:t('Queue','В очередь'),onClick:()=>{
          queuePaid([item],kind);
          review();
        }});
        const submit=button({size:'sm',label:t('Download ↗','Скачать ↗'),onClick:event=>{
          if (!event.isTrusted || signal.aborted || submit.disabled) return;
          if (Date.now()-checkedAt>60000) {void load(item,mode);return;}
          const prompt=['#'+ref.gid+' · '+title,label(kind),t('Confirm charge','Подтвердите списание')+' '+offer.price].join('\n\n');
          if (!window.confirm(prompt)) return;
          if (Date.now()-checkedAt>60000) {void load(item,mode);return;}
          submit.disabled=true;
          handOff(endpoint,offer);
          removeArchiveJob({key:ref.key,kind});
          review();
          submit.textContent=t('Sent to site','Отправлено на сайт');
        }});
        cards.append(row(heading,details,...(mode?[]:[add]),submit));
      }
      cards.append(el('small',{textContent:t(
        'Each archive requires confirmation. The site prepares it in a new tab. Queuing costs nothing.',
        'Добавление в очередь бесплатно. Подтвердите каждый архив отдельно. Сайт подготовит файл в новой вкладке.')}));
      cards.append(button({size:'sm',variant:'ghost',label:t('Open site archiver ↗','Открыть архиватор сайта ↗'),href:endpoint.href,target:'_blank'}));
    } catch {
      if (signal.aborted) return;
      cards.replaceChildren(el('small',{textContent:isRateLimited()?t('Request limit reached','Лимит запросов'):
        t('Could not load archive prices','Не удалось получить цены архивов')}),
        button({size:'sm',variant:'outline',label:t('Retry','Повторить'),onClick:()=>{void load(item,mode);}}));
      if (mode) cards.append(button({size:'sm',variant:'ghost',label:t('Back','Назад'),onClick:()=>{void load(url);}}));
    }
  }
  if (options.original||options.resample) { review();void load(url); }
  return ()=>{running?.abort();root.remove();};
}

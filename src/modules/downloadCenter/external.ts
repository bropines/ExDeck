import { extractGidToken, fetchGDataBatch, getCachedGData } from '@/core/api';
import { gmCopy } from '@/core/gm';
import { queuedRequest, RateLimitError } from '@/core/queue';
import { resolveLang, t } from '@/i18n';
import { addClientAction } from '@/ui/clients';
import { button, el, input, toast } from '@/ui/kit';
import { feedUrl, galleryTorrents, matchRank, readFeed, type FeedHost, type RankedItem } from '../shadcnSite/catalogues';
import { addCandidate, informationKey, safeSearchTerm, searchPlan } from './externalMatch';

type Options = {
  nyaa:boolean; sukebei:boolean; qbit:boolean; magnet:boolean; file:boolean;
  stopExact:boolean; cache:boolean; verify:boolean; title?:string; japanese?:string;
};

type Feed = ReturnType<typeof readFeed>;
const feeds = new Map<string,{time:number; value:Feed}>();
const details = new Map<string,{time:number; value:string|null}>();

// Anonymous, sequential and bounded. No stored search history across tabs.
async function lookup<T>(cache:Map<string,{time:number; value:T}>, url:string, signal:AbortSignal,
  enabled:boolean, parse:(text:string)=>T) {
  signal.throwIfAborted();
  const old = enabled && cache.get(url);
  if (old && Date.now()-old.time < 300_000) return old.value;
  const response = await queuedRequest({url, signal, anonymous:true, redirect:'error', timeout:15000});
  signal.throwIfAborted();
  if (response.status !== 200 || new URL(response.finalUrl).origin !== new URL(url).origin ||
      response.text.length > 2_000_000) throw Error('Tracker unavailable');
  const value = parse(response.text);
  if (enabled) {
    cache.set(url,{time:Date.now(),value});
    if (cache.size > 48) cache.delete(cache.keys().next().value!);
  }
  return value;
}

function link(textContent:string, href:string) {
  const a = el('a',{textContent});
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.style.cssText = 'color:var(--ehx-foreground);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere';
  return a;
}

export function mountExternal(host:HTMLElement,url:URL,options:Options):()=>void {
  const gallery = extractGidToken(url.pathname);
  const sources:FeedHost[] = [];
  if (options.sukebei) sources.push('sukebei.nyaa.si');
  if (options.nyaa) sources.push('nyaa.si');
  if (!gallery || !sources.length) return ()=>{};
  if (!options.cache) {feeds.clear();details.clear();}
  const ru = resolveLang()==='ru';
  const l = (en:string,rus:string)=>ru ? rus : en;
  const panel = el('div');
  panel.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:10px';
  const line = () => {
    const row = el('div');
    row.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap';
    return row;
  };
  const names = sources.map(s=>s==='nyaa.si'?'Nyaa':'Sukebei').join(' + ');
  const status = el('small',{textContent:l('Search sends title variants to ','Варианты названия будут отправлены на ')+names});
  status.setAttribute('role','status');
  const list = el('div');
  list.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:6px;max-height:42dvh;overflow:auto';
  const controls = line();
  const placeholder = l('Custom query (optional)','Свой запрос (необязательно)');
  const query = input({ariaLabel:placeholder, placeholder,autocomplete:'off'});
  query.style.cssText = 'flex:1 1 190px;min-width:0;max-width:100%';
  query.maxLength = 400;
  const found = new Map<string,RankedItem>();
  let active:AbortController|undefined;
  const search = button({label:l('Search ','Искать · ')+names,size:'sm',onClick:()=>void run()});
  const stop = button({label:l('Stop','Стоп'),size:'sm',variant:'secondary',onClick:()=>{
    active?.abort();
    status.textContent=l('Stopped','Остановлено');
  }});
  function busy(value:boolean) {
    stop.style.display=value?'':'none';
    search.style.display=value?'none':'';
    query.disabled=value;
  }
  query.onkeydown = e=>{
    if (e.key==='Enter' && !e.isComposing) {e.preventDefault();void run();}
  };
  busy(false);
  controls.append(query,search,stop);
  panel.append(controls,status,list);
  host.append(panel);

  let visible=20;
  function render() {
    list.replaceChildren();
    const sorted=[...found.values()].sort((a,b)=>b.rank-a.rank || b.seeds-a.seeds);
    for (const item of sorted.slice(0,visible)) {
      const row = el('div');
      row.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding:12px;background:var(--ehx-secondary);border-radius:8px;min-width:0';
      const badge = el('strong',{textContent:item.rank===3?l('Gallery link matched','Совпала ссылка галереи'):
        item.rank===2?l('Infohash matched','Совпал infohash'):
        item.rank===1.5?l('Likely · title, creator and size','Вероятно · название, автор и размер'):item.rank===1?l('Title matched','Совпало название'):
        item.rank<0?l('Different gallery','Другая галерея'):l('Unconfirmed','Без подтверждения')});
      badge.style.color=item.rank>=2?'var(--ehx-status-good)':item.rank>=1?'var(--ehx-status-warn)':'var(--ehx-muted-foreground)';
      const date=Date.parse(item.date ?? '');
      const footer = line();
      const meta = el('div');
      meta.style.cssText='display:grid;gap:3px;flex:1 1 max-content;min-width:0;overflow-wrap:anywhere';
      const actions = line();
      actions.style.cssText+=';margin-inline-start:auto;justify-content:flex-end;max-width:100%';
      meta.append(badge,el('small',{textContent:[new URL(item.url).hostname,item.size,
        '↑ '+item.seeds,'↓ '+item.leeches,Number.isFinite(date)?new Date(date).toLocaleDateString(ru?'ru':'en'):''].filter(Boolean).join(' · ')}));
      if (options.file && item.torrent) actions.append(button({
        label:'.torrent',size:'sm',variant:'outline',
        onClick:()=>{window.open(item.torrent,'_blank','noopener,noreferrer');},
      }));
      if (options.magnet && item.magnet) actions.append(button({
        label:l('Copy Magnet','Копировать Magnet'),size:'sm',variant:'outline',onClick:async()=>{
          try {
            if (!gmCopy(item.magnet)) await navigator.clipboard.writeText(item.magnet);
            toast({title:t('common.copied'),variant:'success',duration:1500});
          } catch {toast({title:t('ts.copyFailed'),variant:'destructive'});}
        },
      }));
      if (options.qbit) addClientAction(actions,item.hash,item.title);
      footer.append(meta);
      if (actions.childElementCount) footer.append(actions);
      row.append(link(item.title,item.url),footer);
      list.append(row);
    }
    if (sorted.length>visible) list.append(button({label:l('Show more','Показать ещё'),size:'sm',
      variant:'secondary',onClick:()=>{visible+=20;render();}}));
  }

  async function run() {
    if (active || !gallery) return;
    const controller = active = new AbortController();
    const signal = controller.signal;
    busy(true);
    found.clear();
    visible=20;
    render();
    status.textContent=l('Preparing search…','Подготовка поиска…');
    try {
      const manual=query.value.trim();
      let info=getCachedGData(gallery.gid,gallery.token);
      if (!info && !manual) {
        info=(await fetchGDataBatch([gallery])).get(gallery.key) ?? null;
      }
      signal.throwIfAborted();
      const hints=galleryTorrents(String(gallery.gid));
      const plan=searchPlan(info?.title || options.title || '',info?.title_jpn || options.japanese || '',hints);
      const terms=(manual ? [manual] : plan.terms).filter(term=>safeSearchTerm(term,gallery.token));
      if (!terms.length) {
        status.textContent=l('Enter a title, not a URL','Введите название без ссылки');return;
      }
      const failed:string[]=[];
      const checked=new Map<string,string|null>();
      let stopped=false;
      trackers: for (const source of sources) {
        let budget=options.verify?3:0;
        try {
          for (const [i,term] of terms.entries()) {
            status.textContent=source+' · '+(i+1)+'/'+terms.length+' · '+term;
            const batch=await lookup(feeds,feedUrl(source,term),signal,options.cache,text=>readFeed(text,source));
            const sorted=[...batch].sort((a,b)=>matchRank(b,hints,plan.names)-matchRank(a,hints,plan.names));
            let exact=false;
            for (const item of sorted) {
              signal.throwIfAborted();
              const rank=matchRank(item,hints,plan.names);
              if (!exact && rank!==2 && budget && !checked.has(item.url) && (item===sorted[0] || rank===1)) {
                budget--;
                try {
                  checked.set(item.url,await lookup(details,item.url,signal,options.cache,informationKey));
                } catch (error) {
                  if (signal.aborted || error instanceof RateLimitError) throw error;
                  checked.set(item.url,null);
                }
              }
              const linked=checked.get(item.url);
              const result=addCandidate(found,item,hints,plan.names,gallery.key,linked,info ?? undefined);
              if (result>=2) exact=true;
            }
            render();
            if (options.stopExact && exact) {stopped=true;break trackers;}
          }
        } catch (error) {
          if (signal.aborted || error instanceof RateLimitError) throw error;
          failed.push(source);
        }
      }
      const confirmed=[...found.values()].filter(item=>item.rank>=2).length;
      status.textContent=(stopped?l('Exact match · ','Точное совпадение · '):'')+l('Results','Раздачи')+' · '+found.size+'   '+l('Confirmed','Подтверждено')+' · '+confirmed+
        (failed.length ? l(' · Unavailable: ',' · Недоступно: ')+failed.join(', '):'');
    } catch (error) {
      if (!signal.aborted) status.textContent=error instanceof RateLimitError
        ? l('Rate limit reached. Retry later.','Достигнут лимит запросов. Повторите позже.')
        : l('Search unavailable','Поиск недоступен');
    } finally {active=undefined;busy(false);}
  }
  return ()=>{ active?.abort();panel.remove(); };
}

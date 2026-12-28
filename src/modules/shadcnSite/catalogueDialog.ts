import { productIds } from '@/core/clients';
import { addLibraryAction } from '@/ui/clients';
import { queuedRequest, RateLimitError } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { nhDialog } from './nhDialog';
import { button, dialog, el, input, segmented, switchControl } from '@/ui/kit';
import { feedUrl, readFeed, savedCatalogues, titleVariants, galleryTorrents, searchSeries, uniqueTerms, type TorrentHint, type FeedHost } from './catalogues';

function link(text:string, href:string) {
  const a = el('a',{textContent:text});
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.style.cssText = 'color:var(--ehx-foreground);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere';
  return a;
}

export function catalogueDialog(title:string, japanese:string, torrent?:TorrentHint) {
  const ru = resolveLang() === 'ru';
  const heading = ru ? 'Поиск по названию' : 'Find by title';
  const query = input({ariaLabel:heading, autocomplete:'off'});
  const hints = torrent ? [torrent] : galleryTorrents(location.pathname.split('/')[2] ?? '');
  const {jp,short,artist,circle,keywords,archive} = titleVariants(title, japanese, hints[0]?.name);
  query.value = jp || short;
  query.maxLength = 400;
  query.style.width = '100%';
  const stack = el('div');
  stack.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:12px';
  const row = () => {
    const r = el('div');
    r.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:8px';
    return r;
  };
  const variants = row();
  const actions = row();
  const others = row();
  const status = el('small');
  status.setAttribute('role','status');
  const results = el('div');
  results.style.cssText = 'display:grid;gap:6px;max-height:42dvh;overflow:auto';
  let host:FeedHost = torrent || /doujinshi|manga|artist cg|game cg/i.test(document.querySelector('#gdc')?.textContent ?? '')
    ? 'sukebei.nyaa.si' : 'nyaa.si';
  let active:AbortController | undefined;
  let automatic = true;
  const run = button({label:ru ? 'Найти раздачи' : 'Find torrents',size:'sm',onClick:() => void search()});
  const stop = button({label:ru ? 'Стоп' : 'Stop',size:'sm',variant:'secondary',onClick:() => {
    cancel();
    status.textContent = (ru ? 'Остановлено · Раздачи ' : 'Stopped · Torrents ') + results.childElementCount;
  }});
  function cancel() {
    active?.abort();
    active = undefined;
    stop.style.display = 'none';
    run.style.display = '';
  }
  const custom = savedCatalogues();
  const site = link('', '#');
  const options = new Map<string,HTMLButtonElement>();
  function reset() {
    cancel();
    results.replaceChildren();
    status.textContent = automatic
      ? ru ? 'Переберу варианты на выбранном сайте до совпадения.' : 'Try variants on the selected site until a match is found.'
      : ru ? 'Поиск только по введённому запросу.' : 'Search only the current query.';
    const q = query.value.trim();
    run.disabled = !q;
    for (const [term,btn] of options) {
      btn.setAttribute('aria-pressed',String(term===q));
      btn.style.boxShadow = term===q ? 'inset 0 0 0 1px var(--ehx-foreground)' : '';
    }
    site.textContent = host + ' ↗';
    site.href = feedUrl(host,q,false);
    site.hidden = !q;
    others.replaceChildren();
    if (!q) return;
    others.append(site,button({label:ru ? 'Найти в nhentai' : 'Search nhentai',variant:'secondary',size:'sm',
      onClick:() => void nhDialog(q,ru)}),link('nhentai ↗','https://nhentai.net/search/?q='+encodeURIComponent(q)));
    addLibraryAction(others,q);
    for (const {label,build} of custom) others.append(link(label+' ↗',build(q)));
  }
  const titles = [[ru ? 'Японское' : 'Japanese',jp],[ru ? 'Кратко' : 'Short',short],
    [ru ? 'Фрагменты' : 'Keywords',keywords],[ru ? 'Автор' : 'Artist',artist],
    [ru ? 'Круг' : 'Circle',circle],[ru ? 'Архив' : 'Archive',archive],
    [ru ? 'Полное' : 'Full title',title],[ru ? 'Оригинал' : 'Original',japanese]];
  const comments = [...document.querySelectorAll('#cdiv .c6')].map(node=>node.textContent).join(' ');
  for (const id of productIds([title,japanese,archive,comments].join(' '))) titles.push([id,id]);
  for (const [label, value] of titles) {
    if (!value || options.has(value)) continue;
    const btn = button({label,variant:'secondary',size:'sm',onClick:() => {
      query.value = value; reset(); query.select();
    }});
    btn.title = value;
    options.set(value,btn);
    variants.append(btn);
  }
  async function search() {
    const q = query.value.trim();
    if (!q || active) return;
    const controller = active = new AbortController();
    const {signal} = controller;
    const source = host;
    const terms = uniqueTerms(automatic ? [q,jp,short,archive,japanese,title,keywords,artist,circle] : [q]);
    run.style.display = 'none';
    stop.style.display = '';
    results.replaceChildren();
    try {
      await searchSeries(terms,hints,[jp,short],signal,async term => {
        const response = await queuedRequest({url:feedUrl(source,term),kind:'page',anonymous:true,redirect:'error',timeout:15000,signal});
        if (signal.aborted) return [];
        if (response.status !== 200 || new URL(response.finalUrl).origin !== 'https://'+source) throw Error('Unavailable');
        return readFeed(response.text,source);
      }, (term,step,items,done) => {
      const progress = step + '/' + terms.length + ' · ' + (options.get(term)?.textContent || (ru ? 'Свой запрос' : 'Custom'));
      const count = (ru ? 'Раздачи' : 'Torrents') + ' · ' + items.length;
      const matched = (items[0]?.rank ?? 0) >= (hints.length ? 2 : 1);
      status.textContent = progress + ' · ' + count + (!done ? ' …' : matched ? '' :
        ru ? ' · Совпадение не подтверждено' : ' · No confirmed match');
      results.replaceChildren();
      for (const item of items) {
        const card = el('div');
        card.style.cssText = 'display:grid;gap:7px;padding:12px;border-radius:8px;background:var(--ehx-secondary)';
        const meta = row();
        if (item.rank) {
          const label = item.rank===2 ? (ru ? 'Совпал infohash' : 'Exact infohash') : (ru ? 'Совпало название' : 'Title match');
          const badge = el('strong',{textContent:label});
          badge.style.cssText = 'font-size:12px;padding:3px 6px;border-radius:5px;background:var(--ehx-background)';
          meta.append(badge);
        }
        meta.append(el('small',{textContent:item.size+'   ↑ '+item.seeds+'   ↓ '+item.leeches}));
        if (item.torrent) meta.append(link('.torrent',item.torrent));
        if (item.magnet) meta.append(link('Magnet',item.magnet));
        card.append(link(item.title,item.url),meta);
        results.append(card);
      }
      });
    } catch (error) {
      if (!signal.aborted) status.textContent = error instanceof RateLimitError
        ? ru ? 'Достигнут лимит запросов. Повторите позже.' : 'Rate limit reached. Try again later.'
        : ru ? 'RSS недоступен. Можно открыть поиск на сайте.' : 'RSS unavailable. Open the search on the site instead.';
    } finally { if (active === controller) cancel(); }
  }
  query.oninput = reset;
  query.onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); void search(); }
  };
  actions.append(segmented({
    value:host, options:[{value:'nyaa.si',label:'Nyaa'},{value:'sukebei.nyaa.si',label:'Sukebei'}],
    onChange:value => { host = value === 'nyaa.si' ? value : 'sukebei.nyaa.si'; reset(); },
  }),run,stop);
  const autoLabel = ru ? 'Автопоиск' : 'Auto search';
  actions.append(switchControl({ariaLabel:autoLabel,checked:true,onChange:checked => {automatic=checked;reset();}}),
    el('small',{textContent:autoLabel}));
  stack.append(query,variants,actions,others,status,results);
  reset();
  const handle = dialog({title:heading, size:'lg',content:stack,onClose:cancel});
  handle.open();
  return handle;
}

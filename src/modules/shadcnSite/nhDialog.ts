import { queuedRequest, RateLimitError } from '@/core/queue';
import { button, dialog, el } from '@/ui/kit';
import { nhSearchUrl, parseNhSearch } from './nhSearch';

export async function nhDialog(query:string, ru:boolean) {
  const controller = new AbortController();
  const request = {anonymous:true, redirect:'error', signal:controller.signal, kind:'page'} as const;
  const url = nhSearchUrl(query);
  const link = (text:string, href:string) => {
    const a = el('a',{textContent:text});
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.cssText = 'color:var(--ehx-foreground);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere';
    return a;
  };
  const stack = el('div');
  stack.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:10px';
  const status = el('small',{textContent:ru ? 'Поиск…' : 'Searching…'});
  status.setAttribute('role','status');
  const list = el('div');
  list.style.cssText = 'display:grid;gap:8px;max-height:52dvh;overflow:auto';
  stack.append(link(query+' ↗',url),status,list);
  const blobs = new Set<string>();
  dialog({title:'nhentai',size:'lg',content:stack,onClose:() => {
    controller.abort();
    for (const src of blobs) URL.revokeObjectURL(src);
    blobs.clear();
  }}).open();

  try {
    const response = await queuedRequest({...request,url});
    if (controller.signal.aborted) return;
    if (response.status !== 200 || new URL(response.finalUrl).origin !== 'https://nhentai.net') throw Error();
    const cards = parseNhSearch(response.text);
    status.textContent = cards.length ? (ru ? 'На первой странице · ' : 'First page · ')+cards.length
      : ru ? 'Ничего не найдено' : 'No results';
    for (const card of cards) {
      const row = el('div');
      row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px;border-radius:8px;background:var(--ehx-secondary)';
      row.append(link(card.title,card.href));
      if (card.cover) {
        const show = button({label:ru ? 'Обложка' : 'Cover',variant:'outline',size:'sm',onClick:async () => {
          show.disabled = true;
          try {
            const {status,finalUrl,blob} = await queuedRequest({...request,url:card.cover,responseType:'blob'});
            if (controller.signal.aborted) return;
            if (status !== 200 || finalUrl !== card.cover || !blob || blob.size > 2_000_000 ||
                !/^image\/(?:jpeg|png|webp|avif)$/i.test(blob.type)) throw Error();
            const img = el('img');
            img.alt = card.title;
            img.style.cssText = 'width:80px;height:110px;object-fit:contain;flex:none;border-radius:5px';
            const src = URL.createObjectURL(blob);
            blobs.add(src);
            img.src = src;
            await img.decode();
            if (!controller.signal.aborted) show.replaceWith(img);
          } catch {
            show.textContent = ru ? 'Недоступна' : 'Unavailable';
          }
        }});
        show.style.flex = 'none';
        row.prepend(show);
      }
      list.append(row);
    }
  } catch (error) {
    if (!controller.signal.aborted) status.textContent = error instanceof RateLimitError
      ? ru ? 'Лимит запросов. Повторите позже.' : 'Rate limit reached. Try later.'
      : ru ? 'Поиск недоступен. Откройте ссылку выше в браузере.' : 'Search unavailable. Open the link above in your browser.';
  }
}

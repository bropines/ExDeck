import { archiveHits, endpoint, stoppedTorrent } from '@/core/clients';
import { queuedRequest } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { button, el, dialog, toast } from '@/ui/kit';

export function addClientAction(actions: HTMLElement, hash: string, title: string) {
  const origin = endpoint('qb');
  if (!origin || !/^[a-f0-9]{40}$/i.test(hash)) return;
  const ru = resolveLang() === 'ru';
  const btn = button({label:'qBittorrent', variant:'outline', size:'sm'});
  btn.addEventListener('click', async event => {
    if (!event.isTrusted || btn.hasAttribute('disabled') ||
        !window.confirm((ru ? 'Добавить на паузе в ' : 'Add stopped magnet to ') + origin + '?\n' + title.slice(0,180) + '\n' + hash)) return;
    btn.setAttribute('disabled', '');
    try {
      const res = await queuedRequest({url:origin + '/api/v2/torrents/add', method:'POST',
        redirect:'error', kind:'api', data:stoppedTorrent(hash), withCredentials:true});
      if (res.status !== 200 || res.text.trim() !== 'Ok.') throw Error();
      toast({title:ru ? 'qBittorrent принял запрос' : 'qBittorrent accepted the request'});
    } catch {
      toast({title:ru ? 'Проверьте вход в Web UI и состояние задачи' : 'Check Web UI login and torrent status',variant:'destructive'});
      btn.removeAttribute('disabled');
    }
  });
  actions.append(btn);
}

export function addLibraryAction(actions: HTMLElement, query:string) {
  const origin = endpoint('lrr');
  if (!origin) return;
  const ru = resolveLang() === 'ru';
  const btn = button({label:'LANraragi', variant:'outline',size:'sm'});
  btn.addEventListener('click', async event => {
    if (!event.isTrusted) return;
    const controller = new AbortController();
    const content = el('div',{textContent:ru ? 'Поиск…' : 'Searching…'});
    content.style.cssText = 'display:grid;gap:12px;overflow-wrap:anywhere';
    dialog({title:'LANraragi',content,onClose:()=>controller.abort()}).open();
    try {
      const res = await queuedRequest({url:origin + '/api/search?filter=' + encodeURIComponent(query),
        kind:'api', redirect:'error', withCredentials:true, signal:controller.signal});
      if (res.status !== 200) throw Error();
      const hits = archiveHits(res.text);
      content.textContent = hits.length ? '' : ru ? 'Ничего не найдено' : 'No results';
      for (const hit of hits) {
        const a = el('a',{textContent:hit.title || hit.id});
        a.href = origin + '/reader?id=' + hit.id;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        content.append(a);
      }
    } catch { content.textContent = ru ? 'Проверьте адрес и вход в LANraragi' : 'Check LANraragi address and login'; }
  });
  actions.append(btn);
}

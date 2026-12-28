import { gmGetValue, gmSetValue } from '@/core/gm';
import { queuedRequest } from '@/core/queue';
import { resolveLang } from '@/i18n';

const KEY = 'ehx.hv.encounter';
const CHECK = 'ehx.hv.nextCheck';
const CHANGE = 'ehx:encounter';
const WINDOW = 30 * 60_000;
const NEWS = 'https://e-hentai.org/news.php';
type Encounter = { href: string; expires: number; dismissed?: boolean };

function isDismissed(href:string){
  const saved=gmGetValue<Encounter|null>(KEY,null);
  return saved?.href===href && saved.dismissed && saved.expires>Date.now();
}

function addClose(pane:Element,href:string){
  const close=document.createElement('button');
  close.type='button';
  close.className='ehx-encounter-close';
  close.title=resolveLang()==='ru'?'Скрыть это событие':'Dismiss this encounter';
  close.setAttribute('aria-label',close.title);
  close.textContent='×';
  const update=()=>pane.classList.toggle('ehx-dismissed',!!isDismissed(href));
  close.onclick=e=>{
    e.stopPropagation();
    pane.classList.add('ehx-dismissed');
    const saved=gmGetValue<Encounter|null>(KEY,null);
    if(saved?.href!==href)return;
    gmSetValue(KEY,{...saved,dismissed:true});
    window.dispatchEvent(new Event(CHANGE));
  };
  pane.append(close);
  update();
  window.addEventListener('focus',update);
  return ()=>{window.removeEventListener('focus',update);close.remove();pane.classList.remove('ehx-dismissed')};
}

export function battleUrl(raw: string): string {
  try {
    const url = new URL(raw, 'https://e-hentai.org/');
    if (url.origin === 'https://hentaiverse.org' && !url.username && !url.password)
      return url.href;
  } catch { /* malformed event */ }
  return '';
}

function remember(pane: Element) {
  const href = battleUrl(pane.querySelector('a[href]')?.getAttribute('href') ?? '');
  if (!href || isDismissed(href)) return href;
  const expires = Date.now() + WINDOW;
  gmSetValue(KEY, { href, expires });
  gmSetValue(CHECK, expires);
  window.dispatchEvent(new Event(CHANGE));
  return href;
}

export function captureEncounter(html: string) {
  if (!html.includes('eventpane')) return;
  const template = document.createElement('template');
  template.innerHTML = html;
  const pane = template.content.querySelector('#eventpane');
  if (pane) remember(pane);
}

function consume(href: string) {
  if (gmGetValue<Encounter | null>(KEY, null)?.href !== href) return;
  gmSetValue(KEY, null);
  window.dispatchEvent(new Event(CHANGE));
}

export function mountEncounters(gallery: boolean) {
  const noop = () => {};
  if (!['exhentai.org','e-hentai.org'].includes(location.hostname)) return noop;
  const native = document.querySelector('body > #eventpane');
  if (native) {
    const href = remember(native);
    const link = native.querySelector('a');
    if (!href || !link) return noop;
    const removeClose=addClose(native,href);
    const used = (e: Event) => { if ((e as MouseEvent).button !== 2) consume(href); };
    link.addEventListener('click', used);
    link.addEventListener('auxclick', used);
    return () => {
      removeClose();
      link.removeEventListener('click', used);
      link.removeEventListener('auxclick', used);
    };
  }
  if (location.hostname !== 'exhentai.org') return noop;
  let removeClose=noop;
  let banner: HTMLElement | undefined;
  let timer: number | undefined;
  function place() {
    if (!banner?.isConnected) return;
    const anchor = document.querySelector('dialog.ehx-portal[open] > header') ?? document.querySelector('body > #nb');
    if (anchor && banner.previousElementSibling !== anchor) anchor.after(banner);
  }
  function sync() {
    const saved = gmGetValue<Encounter | null>(KEY, null);
    if (saved && !saved.dismissed && saved.expires > Date.now() && banner?.isConnected &&
      banner.querySelector('a')?.href === saved.href) return;
    clearTimeout(timer);
    removeClose();
    banner?.remove();
    if (!saved || saved.dismissed) return;
    const left = saved.expires - Date.now();
    const href = battleUrl(saved.href);
    if (!href || !(left > 0 && left <= WINDOW)) {
      gmSetValue(KEY, null);
      return;
    }
    const nav = document.querySelector('body > #nb');
    if (!nav || document.querySelector('#eventpane')) return;
    const ru = resolveLang() === 'ru';
    banner = document.createElement('div');
    banner.id = 'eventpane';
    banner.setAttribute('role','status');
    const title = document.createElement('div');
    title.textContent = ru ? 'Вы встретили монстра!' : 'You have encountered a monster!';
    const action = document.createElement('div');
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = ru ? 'В бой в HentaiVerse ↗' : 'Fight in the HentaiVerse ↗';
    link.addEventListener('click', () => consume(href));
    link.addEventListener('auxclick', e => { if (e.button === 1) consume(href); });
    action.append(link);
    banner.append(title, action);
    removeClose=addClose(banner,href);
    nav.after(banner);
    place();
    timer = window.setTimeout(sync, left);
  }
  let firstView = true;
  function visible() {
    if (document.hidden) return;
    sync();
    // Only check on a gallery visit. Merely receiving an event uses a daily slot.
    if (!gallery || !firstView) return;
    firstView = false;
    if (banner?.isConnected || gmGetValue(CHECK, 0) > Date.now()) return;
    gmSetValue(CHECK, Date.now() + 5 * 60_000);
    void queuedRequest({ url:NEWS, priority:1, timeout:12000, redirect:'error' })
      .then(res => {
        if (res.status === 200 && (!res.finalUrl || res.finalUrl === NEWS)) captureEncounter(res.text);
      }).catch(noop);
  }
  window.addEventListener(CHANGE, sync);
  document.addEventListener('toggle', place, true);
  window.addEventListener('focus', sync);
  document.addEventListener('visibilitychange', visible);
  visible();
  return () => {
    window.removeEventListener(CHANGE, sync);
    document.removeEventListener('toggle', place, true);
    window.removeEventListener('focus', sync);
    document.removeEventListener('visibilitychange', visible);
    clearTimeout(timer);
    removeClose();
    banner?.remove();
  };
}

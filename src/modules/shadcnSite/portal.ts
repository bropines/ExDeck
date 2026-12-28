import { enhanceAccountPage } from './accountPages';
import { pathIcon } from './navIcons';
import { captureEncounter } from './encounters';
import { buildBountyPost } from './bountyPost';
import { queuedRequest } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { buildPortalForm, type PortalFormRequest } from './portalForms';

const pages = new Set(['home', 'stats', 'hentaiathome', 'bitcoin', 'hathperks',
  'exchange', 'logs', 'bounty', 'toplist', 'news'].map(name => '/' + name + '.php'));

export function isPortalUrl(url: URL): boolean {
  if (url.username || url.password) return false;
  if (url.origin === 'https://upld.e-hentai.org') return url.pathname === '/bounty_post.php' && !url.search;
  if (url.searchParams.has('act')) return url.origin === 'https://e-hentai.org' &&
    url.pathname === '/bounty.php' && /^\?act=(tops|topt|tope)$/.test(url.search);
  return url.origin === 'https://e-hentai.org' && !url.username && !url.password &&
    pages.has(url.pathname) && [...url.searchParams.keys()].every(key =>
      /^(tl|p|page|start|end|t|type|period|bid|gid|uid|u|coin|filter|search|f_search|s|sort|order|date|year|month)$/.test(key));
}

// Parse in an inert template. Rebuild only presentation nodes, never adopt remote DOM.
const tags = new Set('div span p h1 h2 h3 h4 h5 h6 table thead tbody tr th td tfoot caption ul ol li b strong em i u s del strike small pre code br hr a blockquote label'.split(' '));
const skip = new Set('title meta base script style link iframe object embed svg math template noscript input button textarea select'.split(' '));

type Request = Omit<PortalFormRequest, 'data'> & {data?: string | FormData};
export function readPortal(html: string, base: URL, submit?: (request: Request) => void): DocumentFragment {
  const template = document.createElement('template');
  template.innerHTML = html;
  const result = document.createDocumentFragment();
  function copy(node: Node, parent: ParentNode): void {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest('#lb') && /^[\s\[\]]+$/.test(node.textContent ?? '')) return;
      parent.append(node.textContent ?? '');
      return;
    }
    if (!(node instanceof Element) || skip.has(node.localName) ||
        node.matches('#nb,#eventpane:has(a[href*="hentaiverse.org" i]),.dp,ins,[hidden],.ehx-auth')) return;
    if (base.pathname === '/news.php' && node.id === 'botm') return;
    if (node.localName === 'form' && submit) {
      const controls = base.pathname === '/bounty_post.php'
        ? buildBountyPost(node, data => submit({url:base,method:'POST',data,title:'Post Bounty'}))
        : buildPortalForm(node, base, submit);
      if (controls) {
        parent.append(controls);
        return;
      }
    }
    if (node.matches('a[onclick*="create_new_wallet"]')) return;
    if (node.matches('#graphs img')) {
      const bar = document.createElement('span');
      const height = Number.parseFloat((node as HTMLElement).style.height);
      bar.className = 'ehx-chart-bar';
      bar.dataset.series = node.getAttribute('src')?.endsWith('/h.png') ? 'h' : 'v';
      bar.style.setProperty('--bar-height', Math.max(0, Math.min(202, height || 0)) + 'px');
      parent.append(bar);
      return;
    }
    const out = document.createElement(tags.has(node.localName) ? node.localName : 'div');
    if (base.pathname === '/bounty.php' && /^(s|b|t|b1|b2|d|x|c|a|g|h)$/.test(node.id)) out.id = node.id;
    if (base.pathname === '/news.php' && node instanceof HTMLSpanElement && node.style.color === 'rgb(255, 0, 0)') out.dataset.ehxTone = 'bad';
    if (node.id === 'lb') out.className = 'ehx-portal-links';
    if (base.pathname === '/stats.php' && node.matches('h1#gn')) out.className = 'ehx-report-title';
    for (const cls of node.classList) {
      if (/^(ptds|ptdd|std[bkv]|infot[av]?|dc|tdo|pso|tun|ttl|nd|ndinfo|nwo|nwi|nwu|dwarning|dinfo|sc[rbgo])$/.test(cls)) out.classList.add(cls);
      if (/^(stuffbox|outer|homebox|c[12]|logbox|news\w*|it[gd]|gl\w+|ptt|ptb|b[lr]|ido|d[0-9])$/.test(cls)) out.classList.add(cls);
    }
    if (/^(nt|dlvl|s|torrentinfo|wouter|aouter|cwallet|fpm|txouter)$/.test(node.id)) out.id = node.id;
    if (base.pathname === '/hathperks.php' && node.localName === 'td') {
      const purchase = node.querySelector('input[name="purchase"]');
      if (purchase) out.dataset.ehxPerk = purchase.matches(':disabled') ? 'disabled' : 'enabled';
    }
    if (node.matches('#coinselector [data-selected]')) out.setAttribute('data-selected','1');
    if (node.matches('span[style]')) {
      const color = (node as HTMLElement).style.color;
      if (color === 'red' || color === 'green') out.dataset.ehxTone = color === 'red' ? 'bad' : 'good';
    }
    if (/^(newsouter|newsinner|sdon|aas_slottype|hathstats|graphs|historytable|hct|tdon|coinselector|douter|bal|currate|adon|rateinfo)$/.test(node.id)) out.id = node.id;
    for (const attr of ['rowspan','colspan']) {
      const value = node.getAttribute(attr);
      if (value && /^\d{1,2}$/.test(value)) out.setAttribute(attr, value);
    }
    if (out instanceof HTMLAnchorElement && node.hasAttribute('href')) {
      try {
        const url = new URL(node.getAttribute('href')!, base);
        if (url.pathname === '/exchange.php' && ['gp','hath'].includes(url.searchParams.get('type') ?? '')) {
          url.search = '?t=' + url.searchParams.get('type');
        }
        if (url.protocol === 'https:' && !url.username && !url.password) {
          if (url.origin === base.origin && (['/mytags', '/uconfig.php', '/torrents.php'].includes(url.pathname) || /^\/g\/\d+\/[a-z0-9]+\/?$/i.test(url.pathname))) url.hostname = 'exhentai.org';
          out.href = url.href;
          if (node.closest('#lb') && url.hostname === 'exhentai.org' && /^\/(mytags\/?|uconfig\.php)$/.test(url.pathname)) {
            out.classList.add('ehx-new-tab');
            out.title = resolveLang() === 'ru' ? 'Открыть в новой вкладке ExHentai' : 'Open in a new ExHentai tab';
            out.setAttribute('aria-label', node.textContent.trim() + ' — ' + out.title);
          }
          if (url.href === base.href || (node.closest('#lb') && url.pathname === base.pathname &&
            !url.search && !base.searchParams.has('act'))) out.setAttribute('aria-current', 'page');
          out.target = '_blank';
          out.rel = 'noopener noreferrer';
        }
      } catch { /* Leave label as plain text. */ }
    }
    if (node.localName === 'img') {
      const alt = node.getAttribute('alt')?.trim();
      if (alt) parent.append(alt);
      return;
    }
    for (const child of node.childNodes) copy(child, out);
    parent.append(out);
  }
  if (!template.content.querySelector('#nb,.stuffbox,.logbox,#newsouter')) throw Error('Unexpected page');
  for (const node of template.content.childNodes) copy(node, result);
  for (const cell of result.querySelectorAll('table:is(.ptt,.ptb) td')) {
    const link = cell.querySelector('a');
    const text = cell.textContent.trim();
    if (cell.classList.contains('ptds')) (link ?? cell).setAttribute('aria-current','page');
    if (text !== '<' && text !== '>') continue;
    const next = text === '>';
    const target = link ?? cell;
    target.textContent = next ? '→' : '←';
    target.setAttribute('aria-label', resolveLang() === 'ru'
      ? next ? 'Следующая страница' : 'Предыдущая страница'
      : next ? 'Next page' : 'Previous page');
  }
  if (base.pathname === '/bitcoin.php') {
    const create = result.querySelector('.stuffbox > .ehx-portal-form');
    const wallet = result.querySelector('#cwallet');
    if (wallet && create) wallet.append(create);
  }
  return result;
}

export function installPortal(): () => void {
  const nav = document.getElementById('nb');
  if (!nav || !['exhentai.org','upld.exhentai.org'].includes(location.hostname)) return () => {};
  const ru = resolveLang() === 'ru';
  const dialog = document.createElement('dialog');
  dialog.className = 'ehx-portal';
  dialog.setAttribute('aria-label', 'E-Hentai');
  const bar = document.createElement('header');
  const back = document.createElement('button');
  const close = document.createElement('button');
  const refresh = document.createElement('button');
  const original = document.createElement('a');
  const label = document.createElement('strong');
  const content = document.createElement('section');
  content.setAttribute('aria-live','polite');
  back.textContent = ru ? '← Назад' : '← Back';
  for (const [control, title, path] of [
    [refresh, ru ? 'Обновить' : 'Refresh', 'M20 11a8 8 0 1 0-2 6M20 4v7h-7'],
    [original, ru ? 'Открыть оригинал в новой вкладке' : 'Open original in a new tab', 'M14 4h6v6M20 4 10 14M10 5H5v14h14v-5'],
    [close, ru ? 'Закрыть' : 'Close', 'M6 6l12 12M18 6 6 18'],
  ] as const) {
    control.title = title;
    control.setAttribute('aria-label', title);
    control.className = 'ehx-portal-action';
    control.append(pathIcon(path, 'ehx-action-icon'));
  }
  original.target = '_blank';
  original.rel = 'noopener noreferrer';
  bar.append(back,label,refresh,original,close);
  const sections = document.createElement('nav');
  sections.className = 'ehx-portal-sections';
  for (const [path, name] of [
    ['home', ru ? 'Кабинет' : 'My Home'], ['toplist', ru ? 'Рейтинги' : 'Toplists'],
    ['bounty', ru ? 'Заказы' : 'Bounties'], ['news', ru ? 'Новости' : 'News'],
  ] as const) {
    const link = document.createElement('a');
    link.href = 'https://e-hentai.org/' + path + '.php';
    link.textContent = name;
    sections.append(link);
  }
  dialog.append(bar,sections,content);
  const stack: {url: URL; title: string; scroll: number; body: DocumentFragment}[] = [];
  function centerSubpage() {
    const strip = content.querySelector<HTMLElement>('.ehx-portal-links');
    const active = strip?.querySelector('a[aria-current="page"]');
    if (!strip || !active || strip.scrollWidth <= strip.clientWidth) return;
    const rect = active.getBoundingClientRect();
    strip.scrollLeft += rect.left - strip.getBoundingClientRect().left + (rect.width - strip.clientWidth) / 2;
  }
  let version = 0;
  let current = new URL('https://e-hentai.org/home.php');
  refresh.onclick = () => void load(current, label.textContent ?? '', undefined, true);
  function reset() {
    refresh.disabled = false;
    version++;
    stack.length = 0;
    content.replaceChildren();
    dialog.remove();
  }
  dialog.onclose = reset;
  close.onclick = () => dialog.close();
  function show(url: URL, title: string) {
    current = url;
    const section = url.pathname === '/bounty_post.php' ? '/bounty.php'
      : ['/news.php','/toplist.php','/bounty.php'].includes(url.pathname) ? url.pathname : '/home.php';
    dialog.dataset.page = url.pathname.slice(1,-4);
    for (const link of sections.querySelectorAll('a')) {
      if (link.pathname === section) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    original.href = url.href;
    label.textContent = url.pathname === '/bounty.php' && url.searchParams.has('p')
      ? (ru ? 'Заказы' : 'Bounties') : title;
    back.hidden = !stack.length;
    content.scrollTop = 0;
  }
  back.onclick = () => {
    const prev = stack.pop();
    if (!prev) return;
    version++;
    refresh.disabled = false;
    content.replaceChildren(prev.body);
    show(prev.url,prev.title);
    centerSubpage();
    content.scrollTop = prev.scroll;
  };
  async function load(url: URL, title: string, post?: string | FormData, replace = false) {
    if (!isPortalUrl(url)) return;
    const id = ++version;
    const scrollBefore = replace ? content.scrollTop : 0;
    if (post !== undefined) stack.length = 0;
    if (dialog.open && !replace && !refresh.disabled) {
      const body = document.createDocumentFragment();
      const scroll = content.scrollTop;
      body.append(...content.childNodes);
      stack.push({url:current,title:label.textContent ?? '',body,scroll});
      if (stack.length > 10) stack.shift();
    } else if (!dialog.open) {
      document.body.append(dialog);
      dialog.showModal();
    }
    content.textContent = ru ? 'Загрузка…' : 'Loading…';
    show(url,title);
    refresh.disabled = true;
    try {
      const response = await queuedRequest({
        url:url.href,kind:'page',priority:15,timeout:20000,
        ...(post === undefined ? {} : {
          method:'POST' as const, data:post, redirect:'error' as const,
          ...(typeof post === 'string' ? {headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8'}} : {}),
        }),
      });
      const final = new URL(response.finalUrl || url.href);
      if (response.status !== 200 || !isPortalUrl(final)) throw Error('Unavailable');
      if (final.pathname === '/news.php') captureEncounter(response.text);
      if (id !== version) return;
      show(final,title);
      const body = readPortal(response.text, final, request => {
        if (!dialog.open || refresh.disabled || current.href !== final.href) return;
        const write = request.method === 'POST';
        if (write && (request.url.origin !== final.origin || request.url.pathname !== final.pathname || request.url.search !== final.search || !request.data)) return;
        void load(request.url,title,write ? request.data : undefined,write);
      });
      enhanceAccountPage(body, final);
      content.replaceChildren(body);
      centerSubpage();
      content.scrollTop = scrollBefore;
    } catch {
      if (id !== version) return;
      if (post !== undefined) content.textContent = ru
        ? 'Нет подтверждения от сервера. Обновите страницу и проверьте результат перед повторной отправкой.'
        : 'No confirmation from the server. Refresh and verify the result before submitting again.';
      else content.textContent = ru
        ? 'Страница недоступна. Откройте оригинал и проверьте вход на E-Hentai.'
        : 'Page unavailable. Open the original and check your E-Hentai login.';
    } finally {
      if (id === version) refresh.disabled = false;
    }
  }
  function click(event: MouseEvent) {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
    if (!link || link === original || link.matches('.ehx-perk-status a') || !isPortalUrl(new URL(link.href))) return;
    event.preventDefault();
    if (link.closest('.ptds,.ptdd') || refresh.disabled) return;
    const title = link.closest('.ptt,.ptb') ? label.textContent : link.textContent?.trim();
    void load(new URL(link.href),title || 'E-Hentai');
  }
  nav.addEventListener('click',click);
  sections.addEventListener('click',click);
  content.addEventListener('click',click);
  return () => {
    nav.removeEventListener('click',click);
    sections.removeEventListener('click',click);
    content.removeEventListener('click',click);
    reset();
  };
}

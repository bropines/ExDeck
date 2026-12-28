import { resolveLang } from '@/i18n';
import { linkTitle, renderPreview } from './commentPreview';

type Mode = 'write' | 'split' | 'preview';
type Format = 'b' | 'i' | 'u' | 's' | 'url';

function box(cls: string, label = '') {
  const el = document.createElement('div');
  el.className = 'ehx-cmt-' + cls;
  el.textContent = label;
  return el;
}

function button(name: string, label: string, action: () => void, title = label) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'ehx-cmt-btn ehx-cmt-' + name;
  el.textContent = label;
  el.title = title;
  el.setAttribute('aria-label', title);
  el.onclick = action;
  return el;
}

export function enhanceCommentEditor(
  textarea = document.querySelector<HTMLTextAreaElement>('#formdiv textarea[name="commenttext_new"], #formdiv textarea'),
): () => void {
  if (!textarea?.parentNode || textarea.readOnly || textarea.disabled ||
      textarea.closest('.ehx-cmt-editor')) return () => {};
  const field = textarea;
  const ru = resolveLang() === 'ru';
  const comment = !!field.closest('#formdiv');
  const root = box('editor');
  const header = box('header');
  const modes = box('modes');
  const tools = box('tools');
  const panes = box('panes');
  const preview = box('preview');
  const meta = box('meta');
  const count = box('count');
  const status = box('status');
  status.setAttribute('role','status');
  const linkBar = box('address');
  const address = document.createElement('input');
  address.type = 'text';
  address.placeholder = 'https://';
  address.autocomplete = 'off';
  address.setAttribute('aria-label', ru ? 'Адрес ссылки' : 'Link address');
  linkBar.hidden = true;
  preview.tabIndex = 0;
  preview.setAttribute('role','region');
  preview.setAttribute('aria-label', ru ? 'Предпросмотр' : 'Preview');
  modes.setAttribute('role','group');
  modes.setAttribute('aria-label', ru ? 'Режим редактора' : 'Editor mode');
  let mode: Mode = 'write';
  const modeButtons = new Map<Mode, HTMLButtonElement>();
  const formats = new Map<Format, HTMLButtonElement>();
  const local = ru ? 'Локальный просмотр · На сайте оформление может отличаться' :
    'Local preview · Formatting may differ on the site';
  const help = comment ? (ru ? 'Ctrl+Enter для отправки' : 'Ctrl+Enter to post') : 'BBCode';
  const sync = () => {
    const value = field.value;
    const length = value.length;
    const words = value.replace(/\[\/?(?:b|i|u|s|url)(?:=[^\]\n]+)?\]/gi,' ').match(/\S+/g)?.length ?? 0;
    count.textContent = words + (ru ? ' сл.  ·  ' : words === 1 ? ' word  ·  ' : ' words  ·  ') + length +
      (field.maxLength >= 0 ? ' / ' + field.maxLength : ru ? ' симв.' : ' chars');
    status.textContent = mode === 'write' ? help : local;
    if (mode === 'write') return;
    if (value.trim()) {
      renderPreview(value, preview);
    } else {
      const empty = box('empty');
      empty.append(box('empty-title', ru ? 'Здесь появится комментарий' : 'Your preview will appear here'),
        button('start', ru ? 'Начать писать' : 'Start writing', write));
      preview.replaceChildren(empty);
    }
  };
  function closeLink() {
    address.value = '';
    address.removeAttribute('aria-invalid');
    linkBar.hidden = true;
  }
  function change(next: Mode) {
    closeLink();
    mode = next;
    root.dataset.mode = mode;
    for (const [key, b] of modeButtons) b.setAttribute('aria-pressed',String(key === mode));
    tools.hidden = mode === 'preview';
    preview.hidden = mode === 'write';
    sync();
  }
  function write() {
    change('write');
    field.focus({preventScroll:true});
  }
  for (const [key, label] of [
    ['write', ru ? 'Текст' : 'Write'], ['split', ru ? 'Рядом' : 'Split'],
    ['preview', ru ? 'Просмотр' : 'Preview'],
  ] as const) {
    const b = button(key === 'preview' ? 'toggle' : key, label, () => {
      change(key);
      if (key !== 'preview') field.focus({preventScroll:true});
    });
    modeButtons.set(key, b);
    modes.append(b);
  }

  function marks(tag: Format) {
    const start = field.selectionStart;
    const left = field.value.slice(0,start);
    const open = tag === 'url' ? left.match(/\[url(?:=[^\]\r\n]+)?\]$/i)?.[0] : '[' + tag + ']';
    return open && left.endsWith(open) && field.value.startsWith('[/' + tag + ']',field.selectionEnd) ? open : '';
  }
  function highlight() {
    for (const [tag, b] of formats) b.setAttribute('aria-pressed', String(!!marks(tag)));
  }
  function apply(tag: Format, url?: string) {
    if (field.disabled || field.readOnly || mode === 'preview') return;
    const { selectionStart: start, selectionEnd: end, value } = field;
    const selected = value.slice(start,end);
    const previous = marks(tag);
    if (!previous && tag === 'url' && !url && !/^https?:\/\/[^\s\[\]]+$/i.test(selected)) {
      linkBar.hidden = false;
      status.textContent = ru ? 'BBCode только для галерей и форума. Остальные адреса вставляются текстом.' : 'BBCode for galleries and forums only. Other addresses are inserted as text.';
      address.focus();
      return;
    }
    const plain = tag === 'url' && !previous && !linkTitle(url || selected);
    const open = plain ? '' : url && selected ? '[url=' + url + ']' : '[' + tag + ']';
    const close = plain ? '' : '[/' + tag + ']';
    const inner = plain && url && selected ? selected + ' ' + url : selected || url || '';
    const next = previous ? selected : open + inner + close;
    const from = start - previous.length;
    const to = previous ? end + close.length : end;
    if (field.maxLength >= 0 && value.length - (to - from) + next.length > field.maxLength) {
      status.textContent = ru ? 'Превышен лимит символов' : 'Character limit exceeded';
      return;
    }
    closeLink();
    field.focus({preventScroll:true});
    field.setSelectionRange(from,to);
    // Keep formatting in the browser's undo stack where insertText is available.
    if (!next || !document.execCommand?.('insertText',false,next)) {
      field.setRangeText(next,from,to,'end');
      field.dispatchEvent(new Event('input',{bubbles:true}));
    }
    const pos = previous ? from : start + open.length;
    field.setSelectionRange(pos,pos + inner.length);
    highlight();
  }
  function insertLink() {
    const target = address.value.trim();
    if (/^https?:\/\/[^\s\[\]]+$/i.test(target) && URL.canParse(target) && !new URL(target).username && !new URL(target).password) {
      apply('url',target);
      return;
    }
    address.setAttribute('aria-invalid','true');
    status.textContent = ru ? 'Нужен адрес http:// или https://' : 'Enter an http:// or https:// address';
    address.focus();
  }
  function cancelLink() { closeLink(); sync(); field.focus(); }
  linkBar.append(address,button('insert',ru ? 'Вставить' : 'Insert',insertLink),
    button('cancel',ru ? 'Отмена' : 'Cancel',cancelLink));
  address.onkeydown = e => {
    if (e.key !== 'Enter' && e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === 'Enter') insertLink(); else cancelLink();
  };
  const labels: [Format,string,string?][] = [
    ['b','B',ru ? 'Жирный' : 'Bold'], ['i','I',ru ? 'Курсив' : 'Italic'],
    ['u','U',ru ? 'Подчеркнуть' : 'Underline'], ['s','S',ru ? 'Зачеркнуть' : 'Strike'],
    ['url',ru ? 'Ссылка' : 'Link'],
  ];
  for (const [tag,label,title] of labels) {
    const shortcut = tag === 'url' ? 'K' : ['b','i','u'].includes(tag) ? label : '';
    const b = button(tag,label,()=>apply(tag),(title ?? label) + (shortcut ? ' · Ctrl+' + shortcut : ''));
    formats.set(tag,b);
    tools.append(b);
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey || !(event.ctrlKey || event.metaKey)) return;
    const tag = new Map<string,Format>([['KeyB','b'],['KeyI','i'],['KeyU','u'],['KeyK','url']]).get(event.code);
    if (tag) {
      event.preventDefault();
      if (!event.repeat) apply(tag);
    } else if (comment && event.key === 'Enter' && event.isTrusted) {
      event.preventDefault();
      const form = field.form;
      if (!form || event.repeat || !field.value.trim()) return;
      const send = form.querySelector<HTMLInputElement | HTMLButtonElement>('input[type="submit"],button[type="submit"]');
      if (send && !send.disabled) form.requestSubmit(send);
      else if (!send) form.requestSubmit();
    }
  };
  field.before(root);
  header.append(modes,tools);
  panes.append(field,preview);
  meta.append(status,count);
  root.append(header,linkBar,panes,meta);
  const onReset = () => queueMicrotask(sync);
  field.form?.addEventListener('reset',onReset);
  field.addEventListener('keydown',onKey);
  field.addEventListener('input',sync);
  field.addEventListener('selectionchange',highlight);
  field.addEventListener('ehx:write',write);
  field.addEventListener('focus',closeLink);
  change(mode);
  return () => {
    field.form?.removeEventListener('reset',onReset);
    field.removeEventListener('keydown',onKey);
    field.removeEventListener('input',sync);
    field.removeEventListener('selectionchange',highlight);
    field.removeEventListener('ehx:write',write);
    field.removeEventListener('focus',closeLink);
    root.replaceWith(field);
  };
}

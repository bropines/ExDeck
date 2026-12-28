import { resolveLang } from '@/i18n';
import { enhanceCommentEditor } from './commentEditor';
import { uploadQueue } from './uploadQueue';

function status(className: string) {
  const node = document.createElement('span');
  node.className = className;
  node.setAttribute('role', 'status');
  return node;
}

function manageSearch(root: HTMLElement, ru: boolean): () => void {
  const rows = [...root.querySelectorAll<HTMLTableRowElement>('table.mt tr:has(> .gtc1)')].map(row => ({
    row,
    title: row.querySelector('.gtc1')!.textContent.toLowerCase(),
    checkbox: row.querySelector<HTMLInputElement>('input[type="checkbox"]'),
  }));
  if (!rows.length) return () => {};
  const bar = document.createElement('div');
  bar.className = 'ehx-upload-search';
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = ru ? 'Поиск по названиям на странице' : 'Find a title on this page';
  input.setAttribute('aria-label', input.placeholder);
  const count = status('ehx-upload-count');
  const filter = () => {
    const text = input.value.trim().toLowerCase();
    let matches = 0;
    let selected = 0;
    for (const { row, title, checkbox } of rows) {
      const checked = checkbox?.checked;
      const hit = title.includes(text);
      if (checked) selected++;
      if (hit) matches++;
      // Never silently hide a checked item that bulk actions will affect.
      row.toggleAttribute('data-ehx-upload-filtered', !hit && !checked);
    }
    const label = matches + ' / ' + rows.length +
      (selected ? (ru ? ' · выбрано ' : ' · selected ') + selected : '');
    if (count.textContent !== label) count.textContent = label;
  };
  // Folder actions toggle groups programmatically without firing change.
  const onClick = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('tr.gtr')) filter();
  };
  input.addEventListener('input', filter);
  root.addEventListener('change', filter);
  root.addEventListener('click', onClick);
  bar.append(input, count);
  root.prepend(bar);
  filter();
  return () => {
    root.removeEventListener('change', filter);
    root.removeEventListener('click', onClick);
    bar.remove();
    for (const { row } of rows) row.removeAttribute('data-ehx-upload-filtered');
  };
}

function galleryStatus(form: HTMLFormElement, ru: boolean) {
  const data = form.querySelector<HTMLTableCellElement>('#m td#d');
  const comment = form.querySelector<HTMLTableCellElement>('#ulcomment')?.closest('td');
  const consent = form.querySelector<HTMLTableCellElement>('td#s');
  const row = data?.parentElement;
  const panel = data?.closest('#m');
  if (!row || !panel || !data || !comment || !consent || row.children.length !== 1 ||
      data.rowSpan !== 2 || comment.rowSpan !== 2 || comment.parentElement?.nextElementSibling !== row ||
      consent.parentElement?.previousElementSibling !== row) return () => {};
  const marker = document.createComment('gallery status');
  const details = document.createElement('details');
  details.className = 'ehx-gallery-status';
  details.open = window.matchMedia('(min-width: 1100px)').matches || new URLSearchParams(location.search).get('act') !== 'new';
  const summary = document.createElement('summary');
  summary.textContent = ru ? 'Состояние галереи' : 'Gallery status';
  const table = document.createElement('table');
  const spans = [comment.getAttribute('rowspan'),data.getAttribute('rowspan'),consent.getAttribute('colspan')];
  row.before(marker);
  comment.rowSpan = data.rowSpan = 1;
  consent.colSpan = 2;
  table.createTBody().append(row);
  details.append(summary,table);
  panel.before(details);
  return () => {
    marker.replaceWith(row);
    [comment,data,consent].forEach((cell,i) => {
      const attr = i === 2 ? 'colspan' : 'rowspan';
      if (spans[i] == null) cell.removeAttribute(attr);
      else cell.setAttribute(attr,spans[i]!);
    });
    details.remove();
  };
}

function uploadRequirements(upload: HTMLInputElement, ru: boolean) {
  const form = upload.form;
  const title = form?.querySelector<HTMLInputElement>('#gname_en');
  const terms = form?.querySelector<HTMLInputElement>('#tos');
  const heading = form?.querySelector('#u > h2');
  if (!form || !title || !terms || !heading) return () => {};
  const help = document.createElement('div');
  help.className = 'ehx-upload-requirements';
  const label = status('ehx-upload-message');
  const jump = (field: HTMLInputElement, text: string) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.onclick = () => {
      field.closest('label')?.scrollIntoView({block:'center'});
      if (field === title) field.scrollIntoView({block:'center'});
      field.focus({preventScroll:true});
    };
    return button;
  };
  const name = jump(title,ru ? 'Указать название' : 'Enter gallery title');
  const tos = jump(terms,ru ? 'Перейти к условиям' : 'Review terms');
  const update = () => {
    help.hidden = !upload.disabled;
    name.hidden = !!title.value;
    tos.hidden = terms.checked;
    label.textContent = name.hidden && tos.hidden ? upload.title :
      ru ? 'Для выбора файлов заполните название и подтвердите условия.' :
        'To choose files, enter a title and accept the Terms of Service.';
    if (!label.textContent) help.hidden = true;
  };
  help.append(label,name,tos);
  heading.after(help);
  const observer = new MutationObserver(update);
  observer.observe(upload,{attributes:true,attributeFilter:['disabled','title']});
  title.addEventListener('input',update);
  terms.addEventListener('change',update);
  update();
  return () => {
    observer.disconnect();
    title.removeEventListener('input',update);
    terms.removeEventListener('change',update);
    help.remove();
  };
}

function fileSummary(upload: HTMLInputElement, ru: boolean) {
  const summary = status('ehx-upload-summary');
  const update = () => {
    const files = upload.files;
    if (!files?.length) {
      summary.textContent = '';
      return;
    }
    let bytes = 0;
    for (const file of files) bytes += file.size;
    summary.textContent = (ru ? 'Файлов — ' : 'Files — ') +
      files.length + ' · ' + (bytes / 1048576).toFixed(2) + (ru ? ' МиБ' : ' MiB');
  };
  const onReset = () => queueMicrotask(update);
  const form = upload.form;
  upload.after(summary);
  upload.addEventListener('change', update);
  form?.addEventListener('reset', onReset);
  update();
  return () => {
    upload.removeEventListener('change', update);
    form?.removeEventListener('reset', onReset);
    summary.remove();
  };
}

export function enhanceUploads(): () => void {
  const noop = () => {};
  if (!['upld.e-hentai.org', 'upld.exhentai.org'].includes(location.hostname)) return noop;
  const route = location.pathname.match(/^\/(?:upld\/)?(manage|managefolders|managegallery)\/?$/)?.[1];
  const body = document.body;
  if (!route || !body || body.hasAttribute('data-ehx-upload')) return noop;
  body.dataset.ehxUpload = route;
  const ru = resolveLang() === 'ru';
  const cleanups: (() => void)[] = [];
  for (const link of body.querySelectorAll<HTMLAnchorElement>('#lb a[href]')) {
    if (link.pathname !== location.pathname || link.search !== location.search) continue;
    link.setAttribute('data-ehx-upload-current', '');
    cleanups.push(() => link.removeAttribute('data-ehx-upload-current'));
  }
  const manager = document.getElementById('m');
  if (route === 'manage' && manager) cleanups.push(manageSearch(manager, ru));
  if (route === 'managegallery') {
    cleanups.push(enhanceCommentEditor(document.querySelector<HTMLTextAreaElement>('#uploadform #ulcomment')));
    const form = document.querySelector<HTMLFormElement>('form#uploadform');
    if (form) cleanups.push(galleryStatus(form, ru));
    const upload = form?.querySelector<HTMLInputElement>('input[type="file"]#uploadfiles');
    if (upload?.form) cleanups.push(uploadRequirements(upload, ru), fileSummary(upload, ru), uploadQueue(upload, ru));
  }
  return () => {
    for (const cleanup of cleanups) cleanup();
    body.removeAttribute('data-ehx-upload');
  };
}

import { isRateLimited } from '@/core/queue';
import { resolveLang } from '@/i18n';
import { button, el, input, select } from '@/ui/kit';
import { saveArchive } from '../reader/archivePanel';
import { downloadFolder } from '../reader/folderDownload';
import { exportZipParts, freePages, freeSource, freeTarget, readSheet, type FreeTarget } from '../reader/freeExport';
import { loadReaderSettings } from '../reader/settings';

type Format = 'folder' | 'zip';
type Options = { folder: boolean; zip: boolean; urls?: URL[]; doc?: Document };
interface Job extends FreeTarget {
  format: Format;
  range: string;
  sent: number;
  sheet?: ReturnType<typeof readSheet>;
}
type Picker = Window & {
  showDirectoryPicker?(options: { id: string; mode: 'readwrite' }): Promise<FileSystemDirectoryHandle>;
};

// One serial queue for every Download Center opened in this tab. The only
// reference to a writable folder is local to run(), never in saved settings.
const jobs: Job[] = [];
const subscribers = new Set<() => void>();
const update = () => subscribers.forEach(fn => fn());
let current: AbortController | undefined;
let wake: (() => void) | undefined;
let paused = false;
let status = '';
let fraction = 0;
const t = (en: string, ru: string) => resolveLang() === 'ru' ? ru : en;
export const pendingFree = () => jobs.length;

function pause(value: boolean) {
  paused = value;
  if (!value) {
    wake?.();
    wake = undefined;
  }
  update();
}

export function stopFree(format?:Format) {
  if (format && !jobs.some(job=>job.format===format)) return;
  current?.abort();
  for(let i=jobs.length-1;i>=0;i--) if(!format || jobs[i]!.format===format) jobs.splice(i,1);
  status = '';
  fraction = 0;
  pause(false);
}

function report(text: string, progress = 0) {
  status = text;
  fraction = progress;
  update();
}

async function run() {
  if (current || !jobs.length) return;
  const { signal } = current = new AbortController();
  const wait = async () => {
    while (paused && !signal.aborted) await new Promise<void>(resolve => { wake = resolve; });
    signal.throwIfAborted();
    if (isRateLimited()) throw Error('rate');
  };
  let zipCount = 0;
  // Jobs added after Start wait for a new explicit start. In particular, they
  // cannot silently inherit a folder permission granted for another batch.
  const batch = [...jobs];
  try {
    let parent: FileSystemDirectoryHandle | undefined;
    if (batch.some(job => job.format === 'folder')) {
      const picker = window as Picker;
      if (!picker.showDirectoryPicker) throw Error('picker');
      report(t('Choose a parent folder', 'Выберите папку для галерей'));
      parent = await picker.showDirectoryPicker({ id: 'exdeck-images', mode: 'readwrite' });
    }
    for (const [index, job] of batch.entries()) {
      await wait();
      const prefix = (index + 1) + '/' + batch.length + ' · #' + job.gid + ' · ';
      report(prefix + t('Preparing…', 'Подготовка…'));
      const source = await freeSource(job, signal, job.sheet);
      await wait();
      const pages = freePages(job.range, source.total);
      const show = (done: number, bytes: number, extra = '') => {
        report(prefix + done + '/' + pages.length + ' · ' + (bytes / 1048576).toFixed(1) + ' MiB' + extra, done / pages.length);
      };
      if (job.format === 'folder') {
        await downloadFolder(source, parent!, pages, false, signal, state => {
          show(state.done, state.bytes, ' · ' + t('Reused ', 'На диске ') + state.reused);
        }, wait);
      } else {
        const offset = job.sent;
        await exportZipParts(source, pages.slice(offset), loadReaderSettings().rtl, signal, wait,
          (done, bytes) => show(done + offset, bytes), (archive, name, count) => {
            saveArchive(archive, name);
            job.sent += count;
            zipCount++;
          });
      }
      signal.throwIfAborted();
      jobs.shift();
    }
    report(t('Completed', 'Готово') + ' · ' + batch.length +
      (zipCount ? ' · ZIP × ' + zipCount + t(' sent to browser. Check Downloads.', ' передано браузеру. Проверьте загрузки.') : ''), 1);
  } catch (error) {
    if (signal.aborted) return;
    const { message, name } = error as Error;
    const reason = name === 'AbortError' ? t('Cancelled', 'Отменено')
      : message === 'picker' ? t('Folder access requires desktop Chrome or Edge.', 'Для выбора папки нужен настольный Chrome или Edge.')
      : name === 'NotAllowedError' ? t('Folder access denied.', 'Нет доступа к папке.')
      : message === 'conflict' ? t('File conflict. Choose another folder.', 'Конфликт имён. Выберите другую папку.')
      : message === 'range' ? t('Remove this job and correct its page range.', 'Уберите задачу и исправьте диапазон страниц.')
      : message === 'gallery' ? t('Gallery unavailable. Check access.', 'Галерея недоступна. Проверьте доступ.')
      : message === 'size' ? t('Image too large for ZIP.', 'Файл слишком большой для ZIP.')
      : message === 'rate' || isRateLimited() ? t('Viewing limit reached. Try later.', 'Лимит просмотра. Повторите позже.')
      : t('Could not save. Check the connection and disk space.', 'Не удалось сохранить. Проверьте соединение и место на диске.');
    report('#' + jobs[0]?.gid + ' · ' + reason, fraction);
  } finally {
    current = undefined;
    pause(false);
  }
}

export function mountFree(host: HTMLElement, url: URL | URL[], options: Options): () => void {
  const urls = options.urls?.length ? options.urls : Array.isArray(url) ? url : [url];
  const targets = new Map<string, FreeTarget>();
  for (const entry of urls) {
    try {
      const target = freeTarget(entry);
      targets.set(target.url, target);
    } catch { /* never follow arbitrary links from a listing */ }
  }
  const folder = options.folder && typeof (window as Picker).showDirectoryPicker === 'function';
  const formats = [];
  if (folder) formats.push({ value: 'folder', label: t('Images to folder', 'Картинки в папку') });
  if (options.zip) formats.push({ value: 'zip', label: t('Build ZIP locally', 'Собрать ZIP на устройстве') });
  const root = el('div');
  root.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:10px;line-height:1.5;overflow-wrap:anywhere';
  host.append(root);
  if (options.folder && !folder) root.append(el('small', { textContent: t(
    'Saving to a folder requires desktop Chrome or Edge.', 'Для загрузки в папку нужен настольный Chrome или Edge.') }));
  if (!formats.length || !targets.size) return () => root.remove();
  const format = select({ ariaLabel: t('Format', 'Формат'), options: formats, value: formats[0]!.value });
  const field = input({ ariaLabel: t('Pages', 'Страницы'), autocomplete: 'off' });
  field.placeholder = t('All pages or 1-30, !5, 42', 'Все страницы или 1-30, !5, 42');
  field.maxLength = 1000;
  const first = targets.values().next().value;
  const sheet = targets.size === 1 && first && options.doc ? readSheet(first, options.doc) : undefined;
  const row = (...children: HTMLElement[]) => {
    const line = el('div', {}, children);
    line.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0';
    return line;
  };
  format.style.cssText = field.style.cssText = 'flex:1 1 190px;min-width:0;max-width:100%';
  const note = el('small');
  format.onchange = () => {
    note.textContent = t('Reader size. Uses viewing quota. ', 'Размер как в ридере. Расходует лимит просмотра. ') +
      (format.value === 'folder'
        ? t('Choose the same folder to skip saved pages.', 'Выберите ту же папку, чтобы пропустить сохранённые страницы.')
        : t('Up to 250 pages or 192 MiB per ZIP. Allow multiple downloads.', 'До 250 страниц или 192 МиБ на ZIP. Разрешите несколько загрузок.'));
  };
  format.dispatchEvent(new Event('change'));
  const add = button({ label: t('Add to queue', 'В очередь') + ' · ' + targets.size, size: 'sm', variant: 'outline' });
  const start = button({ label: '', size: 'sm' });
  const clear = button({ label: t('Clear queue', 'Очистить очередь'), size: 'sm', variant: 'ghost' });
  const list = el('div');
  list.style.cssText = 'display:grid;gap:5px;max-height:24dvh;overflow:auto';
  const meter = el('progress');
  meter.style.cssText = 'width:100%;height:8px;accent-color:var(--ehx-primary)';
  meter.setAttribute('aria-label', t('Progress', 'Прогресс'));
  const message = el('small');
  message.setAttribute('role','status');
  const pending = el('small');
  const validation = el('small');
  validation.setAttribute('role', 'alert');
  validation.hidden = true;
  field.oninput = () => { validation.hidden = true; };
  const enqueue = () => {
    const range = field.value.trim();
    if (range) {
      try { freePages(range, sheet?.totalPages ?? 100000); }
      catch {
        validation.textContent = t('Check the page range, e.g. 1-10, !3, 12', 'Проверьте диапазон, например 1-10, !3, 12');
        validation.hidden = false;
        field.focus();
        return;
      }
    }
    for (const target of targets.values()) {
      if (jobs.some(job => job.url === target.url && job.format === format.value && job.range === range)) continue;
      jobs.push({ ...target, sheet, format: format.value as Format, range, sent: 0 });
    }
    if (!current) report('');
    else update();
  };
  add.onclick = enqueue;
  start.onclick = () => {
    if (current) return pause(!paused);
    if (!jobs.length) enqueue();
    void run();
  };
  clear.onclick = () => stopFree();
  let lastList = '';
  function render() {
    start.textContent = current ? paused ? t('Resume', 'Продолжить') : t('Pause', 'Пауза')
      : jobs.length ? t('Start queue', 'Запустить очередь') + ' · ' + jobs.length
      : t('Download', 'Скачать') + (targets.size > 1 ? ' · ' + targets.size : '');
    clear.style.display = jobs.length ? '' : 'none';
    clear.textContent = current ? t('Stop and clear', 'Остановить и очистить') : t('Clear queue', 'Очистить очередь');
    message.textContent = (paused ? t('Paused · ', 'Пауза · ') : '') + status;
    message.hidden = !message.textContent;
    meter.value = fraction;
    meter.hidden = !status;
    pending.textContent = current ? t('Keep this tab open. Later additions require another Start.', 'Не закрывайте вкладку. Добавленные сейчас задачи запустите отдельно.') : '';
    pending.hidden = !current;
    list.style.display = jobs.length ? 'grid' : 'none';
    const key = String(!!current) + jobs.map(job => job.url + job.format + job.range).join('|');
    if (key === lastList) return;
    lastList = key;
    list.replaceChildren();
    for (const job of jobs) {
      const label = el('span', { textContent: '#' + job.gid + ' · ' + (job.format === 'zip' ? 'ZIP' : t('Folder','Папка')) + ' · ' + (job.range || t('All pages', 'Все страницы')) });
      label.style.cssText = 'flex:1;min-width:0';
      const item = row(label);
      if (!current) item.append(button({
        label: t('Remove', 'Убрать'), size: 'sm', variant: 'ghost',
        onClick: () => { jobs.splice(jobs.indexOf(job),1); report(''); },
      }));
      item.style.cssText += ';background:var(--ehx-secondary);padding:5px 10px;border-radius:8px';
      list.append(item);
    }
  }
  if (sheet) root.append(el('small', { textContent: t('Pages', 'Страницы') + ' · 1–' + sheet.totalPages }));
  root.append(row(format, field), validation, note, row(start, add, clear), meter, message, pending, list);
  subscribers.add(render);
  render();
  return () => { subscribers.delete(render); root.remove(); };
}

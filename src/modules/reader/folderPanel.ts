import { isRateLimited } from '@/core/queue';
import { readStored, writeStored } from '@/core/storage';
import { resolveLang } from '@/i18n';
import { button, dialog, el, input, select } from '@/ui/kit';
import { pageRange } from './archive';
import { downloadFolder, folderName } from './folderDownload';
import type { GallerySource } from './gallerySource';

type PickerWindow = Window & {
  showDirectoryPicker?(options: { id: string; mode: 'readwrite' }): Promise<FileSystemDirectoryHandle>;
};

let active: ReturnType<typeof dialog> | undefined;
export const isFolderPanelOpen = () => !!active;
export const closeFolderPanel = () => active?.close();

export function openFolderPanel(source: GallerySource): void {
  if (active) return;
  const ru = resolveLang() === 'ru';
  const t = (en: string, local: string) => ru ? local : en;
  const picker = window as PickerWindow;
  const supported = typeof picker.showDirectoryPicker === 'function';
  const key = 'reader.folder.pending.' + source.gid;
  const pending = readStored<{ range: string; original: boolean } | null>(key, null);
  const full = source.total === 1 ? '1' : '1-' + source.total;
  const pages = t('Pages', 'Страницы');
  const field = input({ ariaLabel: pages, autocomplete: 'off' });
  field.maxLength = 1000;
  field.value = typeof pending?.range === 'string' ? pending.range : full;
  const quality = t('Image size', 'Размер изображений');
  const format = select({
    ariaLabel: quality, value: pending?.original === true ? 'original' : 'reader',
    options: [
      { value: 'reader', label: t('As displayed in reader', 'Как в ридере') },
      { value: 'original', label: t('Originals only', 'Только оригиналы') },
    ],
  });
  const label = (name: string, control: HTMLElement) => {
    const row = el('label', {}, [name, control]);
    row.style.cssText = 'display:grid;min-width:0;gap:4px;font-weight:600';
    control.style.cssText = 'width:100%;min-width:0;font-weight:400';
    return row;
  };
  const all = button({ label: t('All', 'Все'), size: 'sm', variant: 'outline' });
  const fields = el('div', {}, [label(pages + ' · ' + full, field), all, label(quality, format)]);
  fields.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:8px';
  (fields.lastElementChild as HTMLElement).style.gridColumn = '1 / -1';
  const destination = el('div');
  destination.style.cssText = 'padding:10px 12px;border-radius:8px;background:var(--ehx-secondary);overflow-wrap:anywhere';
  const note = el('small');
  const status = el('div');
  status.setAttribute('role', 'status');
  const stats = el('small');
  const meter = el('progress');
  meter.setAttribute('aria-label', t('Saved images', 'Сохранённые изображения'));
  meter.style.cssText = 'width:100%;height:8px;accent-color:var(--ehx-primary)';
  meter.value = 0;
  const root = el('div', {}, [
    fields, destination, note, meter, stats, status,
  ]);
  root.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr);gap:10px;line-height:1.5';
  const choose = t('Choose folder & save', 'Выбрать папку и сохранить');
  const pause = t('Pause', 'Пауза'), resume = t('Resume', 'Продолжить');
  const start = button({ label: choose });
  const change = button({ label: t('Change folder', 'Сменить папку'), variant: 'outline' });
  let current: AbortController | undefined;
  let parent: FileSystemDirectoryHandle | undefined;
  let unpause: (() => void) | undefined;
  let paused = false;
  let selection: number[] = [];
  const original = () => format.value === 'original';
  const refresh = () => {
    field.disabled = format.disabled = all.disabled = !!current;
    start.disabled = !supported || !selection.length;
    start.textContent = current ? paused ? resume : pause : parent ? t('Retry', 'Повторить') : choose;
    change.style.display = current || !parent ? 'none' : '';
  };
  const update = () => {
    parent = undefined;
    meter.value = 0;
    try { selection = pageRange(field.value, 1, source.total, Math.min(100000, source.total)); }
    catch { selection = []; }
    meter.max = selection.length || 1;
    stats.textContent = selection.length ? '0 / ' + selection.length : '';
    status.textContent = !supported ? t(
      'Folder access requires a desktop browser such as Chrome or Edge.',
      'Для выбора папки нужен настольный браузер, например Chrome или Edge.',
    ) : !selection.length ? t('Check page range, e.g. 1-10, !3, 12', 'Проверьте диапазон, например 1-10, !3, 12')
      : pending ? t('Choose the same folder to resume.', 'Для продолжения выберите ту же папку.') : '';
    destination.textContent = folderName(source, original()) + ' / 001…';
    note.textContent = (original()
      ? t('Originals may use more quota or require points. ', 'Оригиналы могут расходовать больше лимита или требовать баллы. ')
      : t('Uses viewing quota. ', 'Расходует лимит просмотра. ')) + t(
      'Existing numbered images are skipped. Closing stops the queue. Select the same folder to resume.',
      'Готовые пронумерованные изображения пропускаются. Закрытие остановит очередь. Для продолжения выберите ту же папку.',
    );
    refresh();
  };
  all.onclick = () => { field.value = full; update(); };
  field.oninput = format.onchange = update;
  change.onclick = () => { parent = undefined; start.click(); };
  const wake = () => { paused = false; unpause?.(); unpause = undefined; };
  const stop = () => { current?.abort(); wake(); };
  start.onclick = async () => {
    if (current) {
      if (paused) wake();
      else paused = true;
      status.textContent = paused ? t('Pausing after this page…', 'Пауза после текущей страницы…') : '';
      refresh();
      return;
    }
    if (!picker.showDirectoryPicker || !selection.length) return;
    const { signal } = current = new AbortController();
    let page = 0;
    refresh();
    try {
      parent ??= await picker.showDirectoryPicker({ id: 'exdeck-images', mode: 'readwrite' });
      signal.throwIfAborted();
      writeStored(key, { range: field.value, original: original() });
      status.textContent = t('Checking folder…', 'Проверка папки…');
      await downloadFolder(source, parent, selection, original(), signal, state => {
        page = state.page;
        meter.value = state.done;
        stats.textContent = state.done + ' / ' + selection.length + ' · ' + (state.bytes / 1048576).toFixed(1) +
          ' MiB · ' + t('Existing ', 'Уже на диске ') + state.reused;
        if (!paused) status.textContent = t('Page ', 'Страница ') + page;
      }, async () => {
        while (paused && !signal.aborted) {
          status.textContent = t('Paused', 'На паузе');
          await new Promise<void>(resolve => { unpause = resolve; });
        }
      });
      signal.throwIfAborted();
      writeStored(key, null);
      status.textContent = t('Saved', 'Сохранено') + ' · ' + parent.name;
      parent = undefined;
    } catch (error) {
      if (signal.aborted) return;
      const { name, message } = error as Error;
      const reason = name === 'AbortError' ? t('Cancelled', 'Отменено')
        : message === 'conflict' ? t('File conflict. Move the existing file or choose another folder.', 'Конфликт имён. Переместите существующий файл или выберите другую папку.')
        : message === 'originalUnavailable' ? t('Original unavailable. Try reader size.', 'Оригинал недоступен. Выберите размер из ридера.')
        : isRateLimited() ? t('Viewing limit reached. Retry later.', 'Лимит просмотра. Повторите позже.')
        : name === 'NotAllowedError' || name === 'SecurityError' ? t('Folder access denied.', 'Нет доступа к папке.')
        : t('Could not save. Check the connection and free space, then retry.', 'Ошибка сохранения. Проверьте соединение и место на диске, затем повторите.');
      status.textContent = (page ? '#' + page + ' · ' : '') + reason;
    } finally {
      current = undefined;
      wake();
      refresh();
    }
  };
  update();
  active = dialog({
    title: t('Save images to folder', 'Сохранить картинки в папку'),
    content: root, footer: [change, start], closeOnOverlay: false,
    onClose: () => { stop(); active = undefined; },
  });
  active.open();
}

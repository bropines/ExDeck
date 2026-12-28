import { resolveLang } from '@/i18n';
import type { chapterLinks } from './chapters';
import { button, dismissable, el, setActionState, slider, switchControl } from '@/ui/kit';
import { actions, bindingAllowed, DEFAULT_SHORTCUTS, keyName, type ReaderAction } from './readingControls';
import { saveReaderSettings, type ReaderSettings } from './settings';

export function readingPanel(options: {
  root: HTMLElement;
  trigger: HTMLButtonElement;
  settings: ReaderSettings;
  start: () => void;
  chapters: ReturnType<typeof chapterLinks>;
  jump: (idx:number) => void;
  extras?: HTMLElement[];
  onClose: () => void;
}) {
  const { root, trigger, settings, start } = options;
  const ru = resolveLang() === 'ru';
  const names: Record<ReaderAction, string> = ru ? {
    left: 'Листать влево', right: 'Листать вправо', next: 'Следующая страница',
    autoScroll: 'Автопрокрутка', vertical: 'Вертикальная лента', horizontal: 'Горизонтальная лента',
    double: 'Разворот', translate: 'Перевод',
  } : {
    left: 'Page left', right: 'Page right', next: 'Next page',
    autoScroll: 'Auto-scroll', vertical: 'Vertical strip', horizontal: 'Horizontal strip',
    double: 'Two pages', translate: 'Translate',
  };
  const panel = el('div', { className: 'ehx-lens-panel ehx-reading-panel' });
  const title = ru ? 'Управление чтением' : 'Reading controls';
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', title);
  const closeButton = button({
    icon: 'x', ariaLabel: ru ? 'Закрыть' : 'Close', size: 'icon', variant: 'ghost',
    className: 'ehx-lens-panel-btn', onClick: () => close(),
  });
  const speed = ru ? 'Скорость прокрутки' : 'Scroll speed';
  const long = ru ? 'Длинные страницы в ленте' : 'Auto-detect long pages';
  const row = (text: string, control: HTMLElement) => el('div', {
    className: 'ehx-lens-row--check',
  }, [el('span', { textContent: text }), control]);
  const hint = el('div', { className: 'ehx-reading-hint' });
  hint.setAttribute('aria-live', 'polite');
  let editing: ReaderAction | undefined;
  const buttons = new Map<ReaderAction, HTMLButtonElement>();
  const refresh = (error?: string) => {
    hint.textContent = error || (editing
      ? ru ? 'Нажмите клавишу. Delete убирает привязку.' : 'Press a key. Delete clears the binding.'
      : ru ? 'Нажмите кнопку справа, чтобы сменить клавишу.' : 'Click a key to change its binding.');
    buttons.forEach((b, action) => {
      b.textContent = action === editing ? '…' : keyName(settings.shortcuts[action]);
      b.setAttribute('aria-label', names[action] + ' · ' + b.textContent);
      setActionState(b, action === editing);
    });
  };
  const save = () => {
    saveReaderSettings({ shortcuts: settings.shortcuts });
    editing = undefined;
    refresh();
  };
  panel.append(
    el('div', { className:'ehx-lens-panel-header' }, [el('strong', { textContent:title }), closeButton]),
    el('strong', { textContent:speed }),
    slider({
      min:10, max:300, step:5, value:settings.scrollSpeed, ariaLabel:speed,
      showValue:v => v + (ru ? ' пкс/с' : ' px/s'),
      onChange:v => { settings.scrollSpeed = v; saveReaderSettings({ scrollSpeed:v }); },
    }),
    button({
      label: ru ? 'Запустить автопрокрутку' : 'Start auto-scroll',
      onClick: () => { close(); start(); },
    }),
    el('div', { className:'ehx-reading-hint', textContent:ru
      ? 'Касание или колесо останавливают ленту.' : 'Tap the page or use the wheel to stop.' }),
    row(long, switchControl({
      ariaLabel:long, checked:settings.autoLongPages,
      onChange:checked => { settings.autoLongPages = checked; saveReaderSettings({ autoLongPages:checked }); },
    })),
    el('div', { className:'ehx-lens-panel-header' }, [
      el('strong', { textContent:ru ? 'Горячие клавиши' : 'Keyboard shortcuts' }),
      button({ label:ru ? 'Сбросить' : 'Reset', size:'sm', variant:'secondary',
        onClick:() => { settings.shortcuts = { ...DEFAULT_SHORTCUTS }; save(); } }),
    ]),
    hint,
  );
  if(options.extras) panel.firstElementChild?.after(...options.extras);
  if (options.chapters.length) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = (ru ? 'Страницы из комментариев' : 'Pages from comments') + ' · ' + options.chapters.length;
    summary.style.cursor = 'pointer';
    const rows = el('div');
    rows.style.cssText = 'display:grid;gap:4px;max-height:180px;overflow:auto;padding:6px 0';
    for (const {index, page, text, path} of options.chapters) {
      const link = document.createElement('a');
      link.href = path;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.style.cssText = 'display:block;padding:6px;overflow-wrap:anywhere;border-radius:6px;color:inherit;background:var(--ehx-secondary)';
      link.textContent = '#' + page + (text ? ' · ' + text : '') + (index === undefined ? ' ↗' : '');
      if (index !== undefined) link.onclick = e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        close();
        options.jump(index);
      };
      rows.append(link);
    }
    details.append(summary, rows);
    panel.firstElementChild?.after(details);
  }
  for (const action of actions) {
    if (action === 'translate' && !settings.lensEnabled) continue;
    const key = button({
      size:'sm', variant:'secondary', className:'ehx-key-binding',
      onClick:() => { editing = action === editing ? undefined : action; refresh(); },
    });
    buttons.set(action, key);
    panel.append(row(names[action], key));
  }
  refresh();
  root.append(panel);
  const release = dismissable(panel, { ignore:[trigger], onDismiss:reason => close(reason === 'escape') });
  closeButton.focus({ preventScroll:true });
  function close(focus = true) {
    release();
    panel.remove();
    options.onClose();
    if (focus && trigger.isConnected) trigger.focus({ preventScroll:true });
  }
  function handleKey(event: KeyboardEvent) {
    if (!editing || event.key === 'Tab' || event.ctrlKey || event.altKey || event.metaKey) return;
    event.preventDefault();
    if (event.repeat || event.isComposing) return;
    const code = ['Delete','Backspace'].includes(event.code) ? '' : event.code;
    if (code && !bindingAllowed(code)) {
      refresh(ru ? 'Выберите другую букву, стрелку или цифру 2–9.' : 'Try another letter, arrow or digit 2–9.');
      return;
    }
    const conflict = actions.find(a => a !== editing && code && settings.shortcuts[a] === code);
    if (conflict) {
      refresh((ru ? 'Занято · ' : 'Already assigned · ') + names[conflict]);
      return;
    }
    settings.shortcuts = { ...settings.shortcuts, [editing]:code };
    save();
  }
  return { handleKey, close };
}

import { button, el, input, select } from '@/ui/kit';
import { libraryRows, queryLibrary, readLibrary, type LibraryItem, type LibraryRow } from './library';

// Files stay in memory while this dialog is open. They never enter settings or the export stream.
export function favoriteLibrary(ru: boolean) {
  const panel = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = ru ? 'Локальная библиотека' : 'Local library';
  summary.style.cursor = 'pointer';
  let current: LibraryItem[] | undefined;
  let previous: LibraryItem[] | undefined;
  let rows: LibraryRow[] = [];
  const controls = () => el('div', { className:'ehx-favexp-controls' });
  const files = controls();
  const filters = controls();
  const source = el('div');
  const error = el('div');
  error.setAttribute('role','alert');
  const count = el('div');
  count.setAttribute('aria-live','polite');
  const list = el('div');
  list.style.cssText = 'max-height:260px;overflow:auto;overflow-wrap:anywhere';
  const query = input({ ariaLabel:ru ? 'Поиск в библиотеке' : 'Search library',
    placeholder:ru ? 'Название, автор, тег, заметка' : 'Title, uploader, tag, note', autocomplete:'off' });
  query.style.cssText = 'min-width:120px;flex:1 1 190px';
  const labels = {
    added:ru ? 'Новые' : 'New', changed:ru ? 'Изменены' : 'Changed',
    missing:ru ? 'Только в прошлом файле' : 'Previous only', same:'',
  };
  const filter = select({ariaLabel:ru ? 'Отбор' : 'Filter', value:'', options:[
    { value:'', label:ru ? 'Все записи' : 'All entries' },
    { value:'versions', label:ru ? 'Возможные версии' : 'Possible versions' },
    ...(['added','changed','missing'] as const).map(value => ({ value, label:labels[value] })),
  ], onChange:value => {
    if (value === 'versions') sort.value = 'title';
    render();
  }});
  const sort = select({ ariaLabel:ru ? 'Сортировка' : 'Sort', value:'favorited', options:[
    {value:'favorited', label:ru ? 'По добавлению' : 'Favorited'},
    {value:'uploaded', label:ru ? 'По публикации' : 'Uploaded'},
    {value:'rating', label:ru ? 'По рейтингу' : 'Rating'},
    {value:'title', label:ru ? 'По названию' : 'Title'},
  ], onChange:() => render() });
  filter.style.width = sort.style.width = 'auto';
  query.oninput = () => render();
  filters.append(query,filter,sort);

  function render() {
    list.replaceChildren();
    list.scrollTop = 0;
    count.textContent = '';
    filters.style.display = current ? '' : 'none';
    if (!current) return;
    if (!previous && filter.value && filter.value !== 'versions') {
      count.textContent = ru ? 'Выберите прошлый JSON для сравнения.' : 'Choose a previous JSON to compare.';
      return;
    }
    const matches = queryLibrary(rows, query.value, filter.value, sort.value);
    count.textContent = matches.length + ' / ' + rows.length;
    let shown = 0;
    const more = button({label:ru ? 'Ещё' : 'Show more', size:'sm', variant:'outline'});
    function draw() {
      more.remove();
      for (const { item, change, version } of matches.slice(shown, shown + 40)) {
        const row = el('div');
        row.style.cssText = 'padding:8px 4px;border-top:1px solid var(--ehx-border)';
        const link = document.createElement('a');
        link.href = '/g/' + item.gid + '/' + item.token + '/';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.style.color = 'var(--ehx-foreground)';
        link.textContent = item.title || '#' + item.gid;
        const info = el('div',{ textContent:[labels[change], version && (ru ? 'Похожее название' : 'Similar title'),
          item.uploader, item.pages != null && item.pages + (ru ? ' стр.' : ' pp.'),
          item.rating != null && '★ ' + item.rating, item.dateUploaded, item.dateFavorited && '♥ ' + item.dateFavorited]
          .filter(Boolean).join(' · ') });
        info.style.cssText = 'font-size:12px;color:var(--ehx-muted-foreground)';
        row.append(link, info);
        list.append(row);
        shown++;
      }
      if (shown < matches.length) list.append(more);
    }
    more.onclick = draw;
    draw();
  }

  let name = '';
  let previousName = '';
  function refresh() {
    if (!panel.open) {
      rows = [];
      list.replaceChildren();
      return;
    }
    source.textContent = [name, previousName].filter(Boolean).join(' ↔ ');
    rows = current ? libraryRows(current, previous) : [];
    render();
  }
  panel.ontoggle = refresh;
  let revision = 0;
  function choose(compare: boolean) {
    const pick = document.createElement('input');
    pick.type = 'file';
    pick.accept = '.json,application/json';
    pick.onchange = async () => {
      const file = pick.files?.[0];
      if (!file) return;
      const request = ++revision;
      error.textContent = '';
      try {
        if (file.size > 64 * 1024 * 1024) throw Error('Large file');
        const text = await file.text();
        if (request !== revision) return;
        const data = readLibrary(text);
        if (compare) {
          previous = data;
          previousName = file.name;
        } else {
          current = data;
          name = file.name;
        }
        refresh();
      } catch {
        if (request === revision) error.textContent = ru ? 'Нужен JSON избранного ExDeck до 64 МБ.' : 'Choose an ExDeck favorites JSON up to 64 MB.';
      }
    };
    pick.click();
  }
  const open = button({label:ru ? 'Открыть JSON' : 'Open JSON',size:'sm',variant:'secondary'});
  const compare = button({label:ru ? 'Сравнить с прошлым JSON' : 'Compare with previous JSON',size:'sm',variant:'outline'});
  const reset = button({label:ru ? 'Сбросить' : 'Reset',size:'sm',variant:'outline'});
  open.onclick = () => choose(false);
  compare.onclick = () => choose(true);
  let live: LibraryItem[] | undefined;
  function useExport(items?: LibraryItem[]) {
    revision++;
    live = current = items;
    name = items ? (ru ? 'Текущая выгрузка' : 'Current export') : '';
    refresh();
  }
  reset.onclick = () => {
    previous = undefined;
    previousName = query.value = filter.value = error.textContent = '';
    sort.value = 'favorited';
    useExport(live);
  };
  files.append(open,compare,reset);
  const body = el('div',{className:'ehx-favexp-stack'},[
    el('small',{textContent:ru ? 'Откройте выгрузку или запустите экспорт. Сравнивайте выборки с одинаковыми фильтрами. Файлы остаются в памяти до закрытия окна.' :
      'Open a file or run an export. Compare exports with the same filters. Files stay in memory until the dialog closes.'}),
    files,source,error,filters,count,list,
  ]);
  body.style.cssText = 'padding:10px 0;gap:6px;overflow-wrap:anywhere';
  panel.append(summary,body);
  render();
  return {panel,useExport};
}

import {
  defaults, planBatches, uploadGallery, readCheckpoint, selectionSignature, compareUploaded, compareUploads,
  type BatchOptions, type UploadOrder,
} from './uploadPlan';

const key = 'exdeck.upload.queue.v1';
const mb = (files: File[]) => (files.reduce((sum,file)=>sum+file.size,0)/1_000_000).toFixed(2) + ' MB';

export function uploadQueue(upload: HTMLInputElement, ru: boolean) {
  const panel = upload.closest('#u');
  const start = panel?.querySelector<HTMLInputElement>('#uploadbutton');
  const title = upload.form?.querySelector<HTMLInputElement>('#gname_en');
  if (!panel || !start || !title || typeof DataTransfer !== 'function') return () => {};
  const t = (en: string, local: string) => ru ? local : en;
  const query = new URLSearchParams(location.search);
  const gallery = uploadGallery(query);
  function savedPoint() {
    try { return gallery ? readCheckpoint(sessionStorage.getItem(key),gallery) : null; }
    catch { return null; }
  }
  let pending = savedPoint();
  let selected: File[] = [];
  let batches: File[][] = [];
  let current = 0;
  let active = false;
  let paused = false;
  let updating = false;
  let revision = 0;
  let signature = '';
  let stored = false;
  const container = document.createElement('details');
  container.className = 'ehx-batches';
  const heading = document.createElement('summary');
  const message = document.createElement('div');
  message.setAttribute('role','status');
  const fields = document.createElement('div');
  const actions = document.createElement('div');
  fields.className = actions.className = 'ehx-batches-row';
  const preview = document.createElement('ol');
  function button(en: string, local: string, click: () => void) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t(en,local);
    b.onclick = click;
    return b;
  }
  const order = document.createElement('select');
  // Keep the planner outside native form validation and implicit submit.
  order.setAttribute('form','ehx-local-batches');
  for (const [value,label] of [
    ['original',t('As selected','Как выбрано')],['name',t('Name 1 → 10','Имя 1 → 10')],
    ['reverse',t('Name 10 → 1','Имя 10 → 1')],['modified',t('Oldest first','Сначала старые')],
    ['series',t('Series • page','Серия • страница')],['dated',t('Date • series • page','Дата • серия • страница')],
  ] as const) order.add(new Option(label,value));
  order.setAttribute('aria-label',t('File order','Порядок файлов'));
  order.onchange = () => { if (!updating) rebuild(); };
  fields.append(order);
  function number(name: string, max: number) {
    const field = document.createElement('input');
    field.type = 'number';
    field.setAttribute('form','ehx-local-batches');
    field.onkeydown = event => { if (event.key === 'Enter') event.preventDefault(); };
    field.min = '1';
    field.max = String(max);
    field.oninput = rebuild;
    const label = document.createElement('label');
    label.append(name,field);
    fields.append(label);
    return field;
  }
  const count = number(t('Files per batch','Файлов в пакете'),2000);
  const size = number(t('MB per batch','МБ в пакете'),500);
  function setOptions(opts: BatchOptions) {
    order.value = opts.order;
    count.value = String(opts.count);
    size.value = String(opts.mb);
  }
  function canRestore() {
    const opts = options();
    return !!pending && pending.order === opts.order && pending.count === opts.count &&
      pending.mb === opts.mb && signature === pending.signature && !!batches[pending.batch];
  }
  setOptions(pending || defaults);
  const options = () => ({order:order.value as UploadOrder, count:count.valueAsNumber, mb:size.valueAsNumber});
  function assign(files: File[]) {
    const buffer = new DataTransfer();
    files.forEach(file => buffer.items.add(file));
    upload.files = buffer.files;
    updating = true;
    try { upload.dispatchEvent(new Event('change',{bubbles:true})); }
    finally { updating = false; }
  }
  function forget() {
    try { sessionStorage.removeItem(key); } catch { /* storage disabled */ }
    stored = false;
    pending = null;
  }
  function save() {
    stored = false;
    if (!gallery || !signature) return;
    try {
      sessionStorage.setItem(key,JSON.stringify({...options(),batch:current,gallery,signature,created:Date.now()}));
      stored = true;
    } catch { /* queue works in this document */ }
  }
  function stage(files = batches[current]) {
    if (!files?.length || upload.disabled) return;
    if (pending && !confirm(t('Discard the saved checkpoint and start again?', 'Удалить сохранённую позицию и начать сначала?'))) return;
    if (pending) forget();
    assign(files);
    active = true;
    paused = false;
    save();
    render();
  }
  const prepare = button('Prepare first batch','Подготовить первый пакет',()=>stage());
  const pause = button('Pause','Пауза',() => {
    if (paused) return stage();
    assign([]);
    paused = true;
    render();
  });
  const done = button('Confirm uploaded','Подтвердить загрузку',() => {
    if (!confirm(t('Verified every file in this batch on the site? Skip it and continue?',
      'Проверили каждый файл пакета на сайте? Отметить пакет загруженным и продолжить?'))) return;
    assign([]);
    current++;
    if (current >= batches.length) {
      forget();
      change();
      return;
    }
    paused = true;
    save();
    render();
  });
  const restore = button('Restore position','Восстановить позицию',() => {
    if (!pending || !canRestore() ||
        !confirm(t('Verify the gallery and uploaded files on the site. Restore paused at batch ',
          'Сверьте галерею и загруженные файлы на сайте. Восстановить на паузе с пакета ') + (pending.batch+1) + '?')) return;
    current = pending.batch;
    active = paused = true;
    pending = null;
    assign([]);
    save();
    render();
  });
  const discard = button('Clear queue','Очистить очередь',() => {
    if (!confirm(t('Clear the selection and checkpoint? Uploaded files will stay on the site.',
      'Очистить выбор файлов и сохранённую позицию? Загруженные файлы останутся на сайте.'))) return;
    forget();
    assign([]);
    change();
  });
  const cells=()=>[...document.querySelectorAll<HTMLElement>('#reorderform div[id^="cell_"]')];
  const remoteNames=()=>cells().map(cell=>cell.querySelector('.n')?.textContent.trim()??'');
  const comparison=document.createElement('div');
  comparison.setAttribute('role','status');
  const recheck=button('Check names','Сверить имена',()=>render());
  const missing=button('Prepare unmatched','Подготовить без совпавших',()=>{
    const names=remoteNames();
    const flags=compareUploaded(batches.flat().map(f=>f.name),names);
    const offset=batches.slice(0,current).flat().length;
    const group=batches[current]??[];
    const next=group.filter((_,i)=>flags[offset+i]!=='match');
    if(!next.length||next.length===group.length)return render();
    if(confirm(t('Skip files with matching names in this batch? Contents were not checked. Files to prepare: ',
      'Пропустить совпавшие имена в этом пакете? Содержимое не проверено. Файлов к подготовке — ')+next.length+' / '+group.length))stage(next);
  });
  actions.append(prepare,restore,pause,recheck,missing,done,discard);
  container.append(heading,fields,preview,comparison,message,actions);
  panel.append(container);

  // Only populate the site's own numeric fields. The user reviews and
  // submits the reorder form, including any page changes, separately.
  const sort=document.createElement('details');
  const remoteForm=document.querySelector<HTMLFormElement>('#reorderform');
  if(remoteForm && cells().length>1){
    const summary=document.createElement('summary');
    summary.textContent=t('Reorder uploaded files','Сортировка загруженных файлов');
    const candidates=document.createElement('ol');
    candidates.style.cssText='max-height:14rem;overflow:auto;text-align:left;overflow-wrap:anywhere';
    const toolbar=document.createElement('div');
    toolbar.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:10px 0';
    const info=document.createElement('p');
    const arrange=(mode:UploadOrder)=>{
      const entries=cells().map(cell=>({
        name:cell.querySelector('.n')?.textContent.trim(),
        field:cell.querySelector<HTMLInputElement>('input[id^="pagesel_"]'),
      }));
      candidates.replaceChildren();
      apply.disabled=true;
      if(entries.length<2||entries.some(e=>!e.name||!e.field||e.field.disabled||e.field.readOnly||
        !['text','number'].includes(e.field.type)||!/^\d+$/.test(e.field.value))){
        info.textContent=t('Could not verify the page order fields.','Не удалось проверить поля порядка страниц.');
        return;
      }
      const original=entries.map(e=>e.field!.value);
      if(new Set(original.map(Number)).size!==entries.length || original.some(v=>Number(v)<1||Number(v)>entries.length)){
        info.textContent=t('Incomplete page list.','Неполный список страниц.');return;
      }
      const sorted=[...entries].sort((a,b)=>compareUploads(a.name!,b.name!,mode));
      for(const entry of sorted){
        const li=document.createElement('li');
        li.textContent=entry.name!;
        candidates.append(li);
      }
      info.textContent=t('Preview only. Save the new order on the site after reviewing it.',
        'Предпросмотр. Проверьте и сохраните новый порядок на сайте.');
      apply.disabled=false;
      apply.onclick=()=>{
        const now=cells();
        if(now.length!==entries.length||entries.some((e,i)=>!now[i]?.contains(e.field!)||
          now[i]?.querySelector('.n')?.textContent.trim()!==e.name||e.field!.value!==original[i]))return arrange(mode);
        sorted.forEach((entry,i)=>{entry.field!.value=String(i+1)});
        apply.disabled=true;
        info.textContent=t('Order filled. Review and save on the site.','Порядок заполнен. Проверьте и сохраните на сайте.');
      };
    };
    const apply=button('Fill order','Заполнить порядок',()=>{});
    apply.disabled=true;
    for(const mode of ['name','reverse','series','dated'] as const){
      const label=[...order.options].find(o=>o.value===mode)!.text;
      toolbar.append(button(label,label,()=>arrange(mode)));
    }
    toolbar.append(apply);
    sort.className='ehx-upload-reorder';
    sort.append(summary,toolbar,info,candidates);
    remoteForm.before(sort);
  }

  function render(error = '') {
    container.hidden = !selected.length && !pending;
    container.toggleAttribute('data-batch-active',active);
    heading.textContent = t('Upload queue','Очередь загрузки') +
      (selected.length ? ' · ' + selected.length + ' · ' + mb(selected) + ' · ' +
        t('Batches ', 'Пакетов ') + batches.length : '');
    count.disabled = size.disabled = active;
    if (order.disabled !== active || order.nextElementSibling?.querySelector('.ehx-select-label')?.textContent !== order.selectedOptions[0]?.text) {
      order.disabled = active;
      // Keep the theme's select trigger in sync when a checkpoint restores the order.
      updating = true;
      try { order.dispatchEvent(new Event('change')); }
      finally { updating = false; }
    }
    fields.hidden = !selected.length;
    prepare.hidden = active || !selected.length;
    prepare.disabled = !batches.length || upload.disabled;
    restore.hidden = !pending || active;
    restore.disabled = !canRestore() || upload.disabled;
    pause.hidden = done.hidden = !active;
    pause.disabled = done.disabled = upload.disabled;
    pause.textContent = paused ? t('Prepare current batch','Подготовить текущий пакет') : t('Pause queue','Приостановить очередь');
    preview.replaceChildren();
    const server=remoteNames();
    const flags=server.length?compareUploaded(batches.flat().map(f=>f.name),server):[];
    // Keep an unconfirmed checkpoint separate from the "prepare first"
    // action, but always compare the server list against the saved batch.
    const shown=canRestore() ? pending!.batch : current;
    const from=batches.slice(0,shown).flat().length;
    const len=batches[shown]?.length??0;
    const matches=flags.slice(from,from+len).filter(flag=>flag==='match').length;
    comparison.hidden=!len||(!server.length&&!active&&!pending);
    const uncertain=flags.slice(from,from+len).filter(flag=>flag==='ambiguous').length;
    comparison.textContent=server.length
      ? t('≈ Names matched ','≈ Совпадения имён ')+matches+' / '+len+
        (uncertain?t(' · ? ambiguous ',' · ? неоднозначно ')+uncertain:'')+
        t(' · Contents not checked.',' · Содержимое не проверено.')
      : t('No server file list visible. Verify manually.','Список файлов сайта недоступен. Проверьте вручную.');
    recheck.hidden=!active;
    missing.hidden=!active||!paused||matches===0||matches===len;
    missing.disabled=upload.disabled;
    let index = 0;
    batches.forEach((batch,i) => {
      const row = document.createElement('li');
      const detail = document.createElement('details');
      detail.open = i === shown && batches.length <= 20;
      const title = document.createElement('summary');
      title.textContent = (i < current ? '✓ ' : i === shown ? '→ ' : '') +
        (i+1) + ' · ' + (index+1) + '–' + (index+batch.length) + ' · ' + mb(batch);
      const list = document.createElement('ol');
      list.start = index + 1;
      for (const file of batch) {
        const name = document.createElement('li');
        const flag=flags[index+list.childElementCount];
        name.textContent = (flag==='match'?'≈ ':flag==='ambiguous'?'? ':'')+file.name + ' · ' + mb([file]);
        list.append(name);
      }
      index += batch.length;
      detail.append(title,list);
      row.append(detail);
      preview.append(row);
    });
    if (error) message.textContent = error;
    else if (active) {
      message.textContent = t('Batch ','Пакет ') + (current+1) + ' / ' + batches.length + ' · ' +
        (paused ? t('Paused. Check the site before preparing or confirming this batch.',
          'Пауза. Сверьте файлы на сайте перед подготовкой или подтверждением пакета.') :
          (upload.files?.length && upload.files.length<len
            ? t('Prepared unmatched files — ','Подготовлены файлы без совпадений — ')+upload.files.length+' / '+len+'. '
            : '')+
          t('Use Start Upload to send this batch. Pause only affects future uploads.',
            'Отправьте этот пакет через Start Upload. Пауза действует только на следующие отправки.')) +
        (stored ? t(' After reloading, reselect the same files.', ' После обновления выберите те же файлы.') :
          t(' Position is not saved.', ' Позиция не сохранена.'));
    } else if (pending) {
      message.textContent = t('Saved batch ','Сохранён пакет ') + (pending.batch+1) +
        (restore.disabled ? t('. Reselect the same files with the same gallery title and settings.',
          '. Выберите те же файлы с прежним названием галереи и параметрами.') :
          t('. File metadata matches. Confirm the position manually.', '. Метаданные совпали. Подтвердите позицию вручную.'));
    } else message.textContent = t('Preview only. Start Upload sends all selected files until you prepare a batch.',
      'Предпросмотр. До подготовки пакета Start Upload отправляет все выбранные файлы.');
  }
  function signSelection() {
    const seq=++revision;
    signature = '';
    if (!gallery || !selected.length || !batches.length) return;
    void selectionSignature(batches.flat(),title!.value).then(value => {
      if (revision !== seq) return;
      signature = value;
      if (active) save();
      if (pending || active) render();
    }).catch(() => { /* no storage recovery */ });
  }
  function rebuild() {
    if (active) return;
    revision++;
    signature = '';
    try {
      batches = planBatches(selected,options());
    } catch (e) {
      batches = [];
      const reason = e instanceof Error ? e.message : '';
      render(reason === 'limits' ? t('Use 1–2,000 files and 1–500 MB.', 'Укажите 1–2000 файлов и 1–500 МБ.') :
        reason === 'gallery' ? t('Selection exceeds 2,000 files or 10 GB.', 'Выбрано более 2000 файлов или 10 ГБ.') :
        t('Empty file or file larger than the batch limit.', 'Есть пустой файл или файл крупнее пакета.'));
      return;
    }
    render();
    signSelection();
  }
  function change() {
    if (updating) return;
    pending = savedPoint();
    selected = [...(upload.files || [])];
    current = 0;
    active = paused = false;
    if (pending) setOptions(pending);
    rebuild();
    container.open = !!pending || batches.length > 1 || (!!selected.length && !batches.length);
  }
  const onReset = () => queueMicrotask(() => { if (container.isConnected) change(); });
  const onTitle = () => {
    if (!selected.length) return;
    if (!active) return rebuild();
    if (stored) forget();
    signSelection();
    render();
  };
  const disabledObserver = new MutationObserver(() => { if (active) render(); else rebuild(); });
  disabledObserver.observe(upload,{attributes:true,attributeFilter:['disabled']});
  const guard = (event: Event) => {
    if (paused || (!active && selected.length && (pending || batches.length > 1 || !batches.length) &&
        !confirm(t('Send ALL selected files at once, outside the queue?', 'Отправить ВСЕ выбранные файлы сразу вне очереди?')))) {
      event.preventDefault();
      event.stopImmediatePropagation();
      container.open = true;
    }
  };
  start.addEventListener('click',guard,true);
  upload.addEventListener('change',change);
  upload.form?.addEventListener('reset',onReset);
  title.addEventListener('change',onTitle);
  change();
  return () => {
    revision++;
    disabledObserver.disconnect();
    start.removeEventListener('click',guard,true);
    upload.removeEventListener('change',change);
    upload.form?.removeEventListener('reset',onReset);
    title.removeEventListener('change',onTitle);
    container.remove();
    sort.remove();
  };
}

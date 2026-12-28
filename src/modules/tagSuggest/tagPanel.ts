import { gmCopy } from '@/core/gm';
import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { resolveLang } from '@/i18n';
import { button, dialog, el, input, select, segmented, toast } from '@/ui/kit';
import { colorPicker } from '@/ui/colorPicker';
import { extractTagFromElement } from '../enhancer/tagActions';
import { TAG_SUGGEST_MODULE_ID } from './api';
import {
  BASIC_RU, compareTags, dictionary, dictionaryEntries, galleryTags, readSets,
  saveDictionary, saveSets, tagKey, translation, type Rule, type Snapshot,
} from './localTags';

function row(...children:HTMLElement[]) {
  const box=el('div',{},children);
  box.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-width:0';
  return box;
}

const accent='#60a5fa';
function collectNative() {
  const rules = new Map<string,Rule>();
  const fallback=document.querySelector<HTMLInputElement>('#tagset_color')?.value || accent;
  for (const tr of document.querySelectorAll('#usertags_outer > div')) {
    const link=tr.querySelector('a[href*="/tag/"]');
    const label=tr.querySelector('.gt,.gtl,.gtw,[id^="taglabel_"]');
    const key=tagKey((link && extractTagFromElement(link)?.raw) || label?.getAttribute('title') || label?.textContent || '');
    const weight=Number(tr.querySelector<HTMLInputElement>('input[id^="tagweight_"]')?.value);
    const color=tr.querySelector<HTMLInputElement>('input[id^="tagcolor_"]')?.value || fallback;
    if (key && Number.isFinite(weight)) rules.set(key,{key,weight,color:/^#[0-9a-f]{6}$/i.test(color)?color:accent});
  }
  return [...rules.values()];
}

export function tagPanel(refresh:()=>void) {
  const ru=resolveLang()==='ru';
  const l=(en:string,rus:string)=>ru?rus:en;
  const btn=(label:string,onClick:()=>void)=>button({size:'sm',variant:'secondary',label,onClick});
  const hint=(textContent:string)=>el('small',{textContent});
  const stack=el('div');
  stack.style.cssText='display:grid;gap:10px;grid-template-columns:minmax(0,1fr);overflow-wrap:anywhere';
  const state=readSets();
  const current=galleryTags();
  const title=l('Local tag tools','Локальные теги');
  let closed=false;
  const html=document.documentElement;
  const previousGutter=html.style.scrollbarGutter;
  const reserve=innerWidth>html.clientWidth && getComputedStyle(html).scrollbarGutter==='auto';
  const handle=dialog({title,content:stack,size:'lg',onClose:()=>{
    closed=true;
    if(reserve) html.style.scrollbarGutter=previousGutter;
  }});
  const status=hint('');
  status.setAttribute('role','status');
  const body=el('div');
  body.style.cssText=stack.style.cssText;
  const list=el('div');
  list.style.cssText='display:grid;gap:6px;max-height:34dvh;overflow:auto;min-width:0';
  function reset() { status.textContent=''; list.replaceChildren(); body.replaceChildren(); }
  function persist() { saveSets(state); refresh(); showSets(); }
  function showSets() {
    reset();
    const active=state.sets.find(s=>s.name===state.active);
    const selector=select({ariaLabel:title,value:state.active,
      options:[{value:'',label:l('Off','Выключено')},...state.sets.map(s=>({value:s.name,label:s.name+' · '+s.rules.length}))],
      onChange:v=>{state.active=v;persist();}});
    selector.style.cssText='max-width:100%;flex:1 1 160px';
    const top=row(selector);
    if(active) top.append(btn(l('Delete set','Удалить набор'),()=>{
      if (!confirm(l('Delete local set ','Удалить локальный набор «')+active.name+(ru?'»?':'?'))) return;
      state.sets=state.sets.filter(s=>s!==active);state.active='';persist();
    }));
    const name=input({ariaLabel:title,placeholder:l('New set name','Имя набора')});
    name.maxLength=48;name.style.cssText='min-width:100px;flex:1 1 155px';
    function create(rules:Rule[]) {
      const n=name.value.trim();
      if (!n || state.sets.some(s=>s.name.toLowerCase()===n.toLowerCase())) {
        status.textContent=l('Enter a unique name','Введите уникальное имя');return;
      }
      state.sets.push({name:n,rules});state.active=n;persist();
    }
    const add=row(name,btn(l('Create','Создать'),()=>create([])));
    if (document.querySelector('#usertags_outer')) add.append(btn(l('Copy site tags','Из My Tags'),()=>{
      const rules=collectNative();
      if (!rules.length) {status.textContent=l('No visible weighted tags','Нет видимых тегов с весами');return;}
      create(rules);
    }));
    body.append(hint(l('Local only. Weights sort suggestions and favorite notes. On My Tags, copy visible rules into a named set.',
      'Выберите набор для подсветки тегов. Чем выше вес, тем выше тег в подсказках и заметках избранного. Наборы хранятся локально и не меняют подписки сайта.')),top,add);
    if (!active) return;
    const tag=input({ariaLabel:l('Tag','Тег'),placeholder:'language:russian'});
    tag.style.cssText='min-width:120px;flex:1 1 180px';
    const weight=input({ariaLabel:l('Weight','Вес')});
    weight.type='number';weight.value='10';weight.style.width='82px';
    let color=accent;
    const picker=colorPicker(l('Color','Цвет'),accent,accent,v=>{color=v;});
    picker.trigger.style.flex='0 1 130px';
    const save=btn(l('Add / update','Записать'),()=>{
      const key=tagKey(tag.value);
      if (!key || !Number.isInteger(weight.valueAsNumber) || Math.abs(weight.valueAsNumber)>9999) {
        status.textContent=l('Use namespace:tag and an integer from −9999 to 9999','Укажите группу:тег и целый вес от −9999 до 9999');return;
      }
      active!.rules=[...active!.rules.filter(r=>r.key!==key),{key,weight:weight.valueAsNumber,color}];persist();
    });
    const edit=(key:string,w:number,c:string)=>{tag.value=key;weight.value=String(w);picker.setValue(c);color=c;tag.focus();};
    body.append(row(tag,hint(l('Weight','Вес')),weight,picker.trigger,save));
    if (current.length) {
      const fromGallery=select({ariaLabel:l('Gallery tags','Теги галереи'),value:'',
        options:[{value:'',label:l('Pick from this gallery','Выбрать из галереи')},...current.map(k=>({label:k,value:k}))],
        onChange:key=>{const r=active.rules.find(r=>r.key===key);if(key) edit(key,r?.weight??10,r?.color??accent);}});
      fromGallery.style.maxWidth='100%';
      body.append(fromGallery);
    }
    const filter=input({ariaLabel:l('Filter','Отбор'),placeholder:l('Filter by tag or translation','Тег или перевод')});
    function render() {
      list.replaceChildren();
      for (const r of [...active!.rules].sort((a,b)=>b.weight-a.weight).filter(r=>
        (r.key+' '+translation(r.key)).toLowerCase().includes(filter.value.toLowerCase())).slice(0,100)) {
        const open=btn(r.key,()=>edit(r.key,r.weight,r.color));
        open.style.cssText='flex:1;min-width:0;border-left:4px solid '+r.color+';white-space:normal;height:auto;min-height:30px';
        const remove=btn('×',()=>{active!.rules=active!.rules.filter(x=>x!==r);persist();});
        remove.setAttribute('aria-label',l('Remove ','Убрать ')+r.key);
        list.append(row(open,hint(String(r.weight)),remove));
      }
    }
    filter.oninput=render;render();
    if (active.rules.length) body.append(filter,list);
  }
  function showDictionary() {
    reset();
    const file=el('input',{type:'file'});file.accept='.json,application/json';file.hidden=true;
    const search=input({ariaLabel:'RU',placeholder:l('Tag or translation','Тег или перевод')});
    const entries=Object.entries({...BASIC_RU,...dictionary()});
    const render=()=>{
      list.replaceChildren();
      const matches=entries.filter(([k,v])=>(k+' '+v).toLowerCase().includes(search.value.toLowerCase()));
      list.append(hint(Math.min(100,matches.length)+' / '+matches.length));
      for (const [k,v] of matches.slice(0,100)) list.append(row(el('strong',{textContent:k}),hint(v)));
    };
    search.oninput=render;render();
    file.onchange=async()=>{
      const f=file.files?.[0];file.value='';
      if (!f) return;
      try {
        if(f.size>2*1024*1024) throw Error();
        const data=dictionaryEntries(JSON.parse(await f.text()));
        if(closed || !file.isConnected) return;
        if(!confirm(l('Replace custom dictionary? Entries: ','Заменить пользовательский словарь? Записей: ')+Object.keys(data).length)) return;
        saveDictionary(data);refresh();showDictionary();
      } catch {status.textContent=l('Invalid JSON or over 2 MB / 20,000 entries','Неверный JSON либо превышен лимит 2 МБ / 20 000 записей');}
    };
    const tools=row(btn(l('Import JSON','Импорт JSON'),()=>file.click()),file);
    if(Object.keys(dictionary()).length) tools.append(btn(l('Reset','Сбросить'),()=>{
      if(confirm(l('Remove imported entries?','Удалить импортированные переводы?'))) {saveDictionary({});refresh();showDictionary();}
    }));
    body.append(hint(l('Type Russian in gallery search. Custom JSON overrides built-in translations.',
      'Введите перевод в поиске галерей. Словарь JSON дополняет встроенные переводы.')),el('code',{textContent:'{"language:russian":"русский"}'}),tools,search,list);
  }
  function showCompare() {
    reset();
    const source=readModuleSetting<Snapshot|null>(TAG_SUGGEST_MODULE_ID,'comparison',null);
    const here={gid:location.pathname.split('/')[2]??'',title:document.querySelector('#gn')?.textContent.trim() || document.title,tags:current};
    const save=(value:Snapshot|null)=>{writeModuleSetting(TAG_SUGGEST_MODULE_ID,'comparison',value);showCompare();};
    const actions=row(btn(l('Use this gallery as source','Запомнить эту галерею'),()=>save(here)));
    if(source) actions.append(btn(l('Clear source','Очистить источник'),()=>save(null)));
    body.append(actions);
    if (!source || source.gid===here.gid) {
      body.append(hint(source?l('Saved. Open another gallery and select Compare.','Сохранено. Откройте другую галерею и выберите «Сравнить».'):
        l('Save this tag list locally, then open the other gallery.','Запомните теги локально и откройте вторую галерею.')));return;
    }
    body.append(hint(source.title+' → '+here.title));
    const diff=compareTags(source.tags,current);
    const chosen=new Set<string>();
    const copy=btn(l('Copy selected','Копировать выбор'),async()=>{
      const value=[...chosen].join(', ');
      try {
        if (!gmCopy(value)) await navigator.clipboard.writeText(value);
        toast({title:l('Copied','Скопировано')});
      } catch {status.textContent=l('Clipboard unavailable','Буфер обмена недоступен');}
    });
    const count=hint('');
    const update=()=>{count.textContent=String(chosen.size);copy.disabled=!chosen.size;};
    update();
    body.append(row(copy,count),list);
    for(const [label,keys] of [[l('Only in source','Только в источнике'),diff.missing],[l('Only here','Только здесь'),diff.extra],[l('Both','Общие'),diff.common]] as const) {
      list.append(el('strong',{textContent:label+' · '+keys.length}));
      for(const key of keys) {
        const cb=el('input',{type:'checkbox'});
        cb.onchange=()=>{if(cb.checked) chosen.add(key);else chosen.delete(key);update();};
        const line=el('label',{},[cb,' '+key]);line.style.cursor='pointer';list.append(line);
      }
    }
  }
  const options=[{label:l('Sets','Наборы'),value:'sets'},{label:l('Dictionary','Словарь'),value:'dict'}];
  if(current.length) options.push({label:l('Compare','Сравнить'),value:'compare'});
  const tabs=segmented({options,value:'sets',onChange:v=>v==='sets'?showSets():v==='dict'?showDictionary():showCompare()});
  tabs.style.cssText+=';max-width:100%;width:100%;height:auto!important;display:grid!important;grid-template-columns:repeat('+options.length+',minmax(0,1fr));box-sizing:border-box';
  for(const tab of tabs.querySelectorAll<HTMLElement>('.ehx-ui-seg__item')){
    tab.style.cssText+=';min-width:0;padding:5px 2px;font-size:12px;min-height:36px;height:auto;white-space:normal';
  }
  stack.append(tabs,body,status);
  showSets();
  if(reserve) html.style.scrollbarGutter="stable";
  handle.open();return handle;
}

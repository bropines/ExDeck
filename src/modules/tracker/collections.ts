import { readStored, writeStored } from '@/core/storage';
import { button, el, input, toast } from '@/ui/kit';
import { parseKey } from './store';

type Entry = {key:string; title:string};
type Collection = {id:string; name:string; items:Entry[]};
const storageKey='tracker.collections';
const read=()=>readStored<Collection[]>(storageKey,[]);

export function mergeCollections(previous:Entry[], additions:Entry[]) {
  const unique=new Map<string,Entry>();
  for (const item of [...previous,...additions]) {
    const key=parseKey(item.key)?.key;
    if (key && !unique.has(key)) unique.set(key,{key,title:item.title.trim()||key});
  }
  return [...unique.values()];
}

export function selection(cards:HTMLElement[], selected:ReadonlySet<string>) {
  return mergeCollections([],cards.flatMap(card=>{
    const key=card.dataset.ehxKey;
    if (!key || !selected.has(key)) return [];
    return [{key,title:card.querySelector('.glink')?.textContent || key}];
  }));
}

export function linkText(entries:Entry[],origin:string,bbcode:boolean) {
  return entries.map(({key,title})=>{
    const href=origin+'/g/'+key.replace('.','/')+'/';
    const label=title.replaceAll('[','［').replaceAll(']','］').replace(/\s+/g,' ');
    return bbcode?'[url='+href+']'+label+'[/url]':href;
  }).join('\n');
}

export function collectionsPanel(content:HTMLElement, ru:boolean, selected:Entry[],
  row:(...children:HTMLElement[])=>HTMLElement, link:(name:string,href:string)=>HTMLElement) {
  const text=(en:string,ruText:string)=>ru?ruText:en;
  let active='';
  const action=(label:string,onClick:()=>void)=>button({label,variant:'outline',size:'sm',onClick});
  function render() {
    content.replaceChildren();
    content.scrollTop=0;
    const set=read();
    const current=set.find(c=>c.id===active);
    const title=input({ariaLabel:text('Collection name','Название коллекции')});
    title.placeholder=text('Collection name','Название коллекции');
    title.maxLength=80;
    title.style.cssText='flex:1;min-width:120px';
    title.value=current?.name??'';
    function save(){
      const name=title.value.trim();
      if(!name){title.focus();return;}
      const groups=read();
      if(groups.some(c=>c.id!==active && c.name.toLowerCase()===name.toLowerCase())){
        toast({title:text('Name already in use','Это имя уже занято')});title.select();return;
      }
      if(!current) {
        active=crypto.randomUUID();
        groups.unshift({id:active,name,items:selected});
      } else {
        const target=groups.find(c=>c.id===active);
        if(target) target.name=name;
      }
      writeStored(storageKey,groups);
      render();
    }
    title.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)save()};
    if(!current) {
      content.append(el('small',{textContent:text('Local only. Select galleries in the list to add them.','Только на этом устройстве. Для добавления отметьте галереи в выдаче.')}),
        row(title,button({label:text('Create','Создать')+(selected.length?' · +'+selected.length:''),onClick:save})));
      for(const group of set) {
        const open=action(group.name+' · '+group.items.length,()=>{active=group.id;render()});
        open.style.cssText='flex:1;max-width:100%;height:auto;min-height:32px;overflow-wrap:anywhere;white-space:normal';
        const line=row(open);
        if(selected.length){
          const added=mergeCollections(group.items,selected).length-group.items.length;
          const add=button({label:added?text('Add','Добавить')+' · '+added:text('Added','Добавлено'),size:'sm',onClick:()=>{
            const groups=read(),target=groups.find(g=>g.id===group.id);
            if(target) {
              target.items=mergeCollections(target.items,selected);
              writeStored(storageKey,groups);
            }
            render();
          }});
          add.disabled=!added;
          line.append(add);
        }
        content.append(line);
      }
      return;
    }
    content.append(row(action(text('← All','← Все'),()=>{active='';render()}),title,
      action(text('Rename','Переименовать'),save),
      action(text('Delete','Удалить'),()=>{
        if(!confirm(text('Delete local collection','Удалить локальную коллекцию')+' «'+current.name+'»?'))return;
        writeStored(storageKey,read().filter(c=>c.id!==active));
        active='';render();
      })));
    const filter=input({ariaLabel:text('Find by title','Найти по названию')});
    filter.placeholder=text('Find by title','Найти по названию');
    const results=el('div');
    results.style.cssText='display:grid;gap:7px;min-width:0';
    function filterItems(){
      const query=filter.value.trim().toLowerCase();
      const items=current!.items.filter(item=>item.title.toLowerCase().includes(query));
      results.replaceChildren();
      if(!items.length)results.append(el('small',{textContent:text('No galleries','Галерей нет')}));
      let count=0;
      const more=action(text('More','Ещё'),next);
      function next(){
        more.remove();
        for(const item of items.slice(count,count+50)){
          const key=parseKey(item.key);if(!key)continue;
          const remove=action('×',()=>{
            const groups=read(),target=groups.find(c=>c.id===active);if(!target)return;
            target.items=target.items.filter(s=>s.key!==item.key);
            writeStored(storageKey,groups);
            current!.items=target.items;
            filterItems();
          });
          remove.setAttribute('aria-label',text('Remove from collection','Убрать из коллекции')+' · '+item.title);
          results.append(row(link(item.title,'/g/'+key.gid+'/'+key.token+'/'),remove));
        }
        count+=50;
        if(count<items.length)results.append(more);
      }
      next();
    }
    filter.oninput=filterItems;
    content.append(filter,results);
    filterItems();
  }
  render();
}

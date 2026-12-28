import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { isModuleEnabled } from '@/core/registry';
import { resolveLang } from '@/i18n';
import { card, el, settingRow, switchControl } from '@/ui/kit';

export const CENTER = 'gallery.downloadCenter';
export const centerName = () => resolveLang()==='ru' ? 'Центр загрузок' : 'Download Center';
export const defaults = {
  cards:true, favorites:true, gallery:true, history:true, batch:true,
  folder:true, zip:true, original:true, resample:true,
  native:true, file:true, magnet:true, qbit:true,
  nyaa:true, sukebei:true, stopExact:true, verify:true, cache:true,
};
export type Options = typeof defaults;
export function centerSettings() {
  const saved = readModuleSetting<Partial<Options>>(CENTER,'settings',{});
  const options = {...defaults};
  for (const k of Object.keys(defaults) as (keyof Options)[]) {
    if (typeof saved?.[k] === 'boolean') options[k] = saved[k];
  }
  return options;
}
export function centerEnabled(key:keyof Options) {
  return isModuleEnabled(CENTER) && centerSettings()[key];
}

const labels:Record<keyof Options,[string,string]> = {
  cards:['Карточки в выдаче','Search results'], favorites:['Избранное','Favorites'],
  gallery:['Страница галереи','Gallery page'], history:['История трекера','Tracker history'],
  batch:['Групповая загрузка выделенного','Batch download selection'],
  folder:['Картинки в папку','Images to folder'], zip:['Сборка ZIP в браузере','Build ZIP in browser'],
  original:['Оригинальный архив сайта','Original site archive'], resample:['Сжатый архив сайта','Resampled site archive'],
  native:['Торренты галереи','Gallery torrents'], file:['Ссылки .torrent','.torrent links'],
  magnet:['Копирование Magnet','Copy magnet'], qbit:['Отправка в qBittorrent','Send to qBittorrent'],
  nyaa:['Поиск на Nyaa','Search Nyaa'], sukebei:['Поиск на Sukebei','Search Sukebei'],
  stopExact:['Остановить поиск при точном совпадении','Stop search on an exact match'],
  verify:['Проверять ссылки в Information','Verify Information links'], cache:['Кеш результатов поиска','Cache search results'],
};
export function centerPanel(){
  const ru=resolveLang()==='ru';
  const group=(title:string,keys:(keyof Options)[])=>card({title,content:[
    el('div',{className:'ehx-hub-stack'},keys.map(key=>settingRow({
      label:labels[key][ru?0:1],control:switchControl({checked:centerSettings()[key],
        onChange:value=>writeModuleSetting(CENTER,'settings',{...centerSettings(),[key]:value})})
    })))
  ]});
  return el('div',{className:'ehx-hub-stack'},[
    group(ru?'Где показывать кнопку':'Show button in',['cards','favorites','gallery','history','batch']),
    group(ru?'Способы загрузки':'Download methods',['folder','zip','original','resample']),
    group(ru?'Торренты':'Torrents',['native','file','magnet','qbit']),
    group(ru?'Внешний поиск по кнопке':'External search on demand',['nyaa','sukebei','verify','stopExact','cache']),
    el('small',{textContent:ru?'Настройки действуют внутри центра загрузок. При внешнем поиске выбранный трекер получает поисковый запрос.':'These settings apply inside Download Center. External searches send your query to the selected tracker.'}),
  ]);
}

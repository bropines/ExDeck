import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { TAG_SUGGEST_MODULE_ID, loadTagSuggestSettings } from './api';

export const BASIC_RU: Record<string,string> = {
  'language:russian':'русский', 'language:english':'английский', 'language:japanese':'японский',
  'language:chinese':'китайский','language:french':'французский','language:german':'немецкий',
  'language:korean':'корейский','language:spanish':'испанский','language:italian':'итальянский',
  'language:portuguese':'португальский','language:polish':'польский','language:ukrainian':'украинский',
  'language:translated':'перевод','language:rewrite':'переписанный текст','language:other':'другой язык',
  'other:full color':'полноцветный','other:multi-work series':'серия работ','other:anthology':'антология',
  'other:compilation':'сборник','other:incomplete':'незавершённое','other:uncensored':'без цензуры',
  'other:censored':'с цензурой','other:mosaic censorship':'мозаичная цензура','other:story arc':'сюжетная арка',
  'other:original':'оригинал','other:non-h imageset':'неэротическая подборка','other:variant set':'набор вариантов',
  'other:watermarked':'водяной знак','other:animated':'анимация','other:3d':'трёхмерная графика',
  'other:ai generated':'создано нейросетью','other:artbook':'артбук','other:comic':'комикс',
  'other:webtoon':'вебтун','other:scanmark':'метка сканировщика','other:rough translation':'черновой перевод',
  'other:low resolution':'низкое разрешение','other:sample':'образец','other:colorized':'раскрашено',
  'other:extraneous ads':'посторонняя реклама','other:missing pages':'пропущены страницы',
  'other:out of order':'нарушен порядок страниц','other:poor grammar':'ошибки в тексте',
  'other:already uploaded':'уже загружено','other:ongoing':'продолжается',
  'female:glasses':'очки','male:glasses':'очки','female:elf':'эльфийка','male:elf':'эльф',
  'female:witch':'ведьма','female:maid':'горничная','female:princess':'принцесса',
  'female:catgirl':'девушка-кошка','female:fox girl':'девушка-лиса','female:wings':'крылья',
  'female:angel':'ангел','female:armor':'доспехи','male:armor':'доспехи',
  'female:kimono':'кимоно','female:swimsuit':'купальник','female:ponytail':'конский хвост',
  'female:dark skin':'смуглая кожа','male:dark skin':'смуглая кожа','male:beard':'борода',
};

export type Rule = { key:string; weight:number; color:string };
export type TagSet = { name:string; rules:Rule[] };
export type SetState = { active:string; sets:TagSet[] };
export type Snapshot = { gid:string; title:string; tags:string[] };

export function tagKey(value:string) {
  const clean = value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
  const [ns, name, extra] = clean.split(':');
  if (!ns || !name?.trim() || extra !== undefined || !/^[a-z][a-z0-9_-]{0,30}$/.test(ns)
    || /[",$\u0000-\u001f]/.test(name) || name.length>150) return '';
  return ns+':'+name.trim();
}

export function dictionaryEntries(data:unknown) {
  if (!data || typeof data!=='object' || Array.isArray(data)) throw Error('dictionary');
  const list = Object.entries(data);
  if (!list.length || list.length>20000) throw Error('size');
  const result:Record<string,string> = {};
  for (const [tag, value] of list) {
    const key = tagKey(tag);
    if (!key || key in result || typeof value !== 'string' || !value.trim() || value.length>160) throw Error('entry');
    result[key]=value.trim();
  }
  return result;
}

let custom:Record<string,string> | undefined;
export function dictionary() {
  if (!custom) {
    try { custom=dictionaryEntries(readModuleSetting(TAG_SUGGEST_MODULE_ID,'dictionary',{})); }
    catch { custom={}; }
  }
  return custom;
}
export function saveDictionary(entries:Record<string,string>) {
  writeModuleSetting(TAG_SUGGEST_MODULE_ID,'dictionary',entries);
  custom=entries;
}
export function translation(key:string) { return dictionary()[key] ?? BASIC_RU[key] ?? ''; }

export function readSets():SetState {
  return readModuleSetting<SetState>(TAG_SUGGEST_MODULE_ID,'localSets',{active:'',sets:[]});
}
export function saveSets(state:SetState) { writeModuleSetting(TAG_SUGGEST_MODULE_ID,'localSets',state); }
export function activeRules(state=readSets()) {
  if (!loadTagSuggestSettings().localTagsEnabled) return new Map<string,Rule>();
  return new Map(state.sets.find(s=>s.name===state.active)?.rules.map(rule=>[rule.key,rule]));
}

export function findTranslations(term:string, ns:string, rules:Map<string,Rule>, entries={...BASIC_RU,...dictionary()}) {
  const q = term.trim().toLowerCase().replaceAll('ё','е');
  return Object.entries(entries).filter(([key,value])=>
    (!ns || key.startsWith(ns+':')) && value.toLowerCase().replaceAll('ё','е').includes(q))
    .sort(([a],[b])=>(rules.get(b)?.weight ?? 0)-(rules.get(a)?.weight ?? 0))
    .slice(0,30).map(([key])=>({ns:key.split(':')[0]!,tn:key.slice(key.indexOf(':')+1)}));
}

export function compareTags(source:string[], destination:string[]) {
  const a=new Set(source), b=new Set(destination);
  return { missing:[...a].filter(k=>!b.has(k)), extra:[...b].filter(k=>!a.has(k)), common:[...a].filter(k=>b.has(k)) };
}

export function appendTags(note:string,tags:string[],rules:Map<string,Rule>,limit=200) {
  let value=note.trimEnd();
  const seen=new Set(value.toLowerCase().split(/,\s*/));
  const pending=[...new Set(tags)].filter(tag=>!seen.has(tag))
    .sort((a,b)=>(rules.get(b)?.weight ?? 0)-(rules.get(a)?.weight ?? 0));
  let skipped=0;
  for (const tag of pending) {
    const next=value ? value+', '+tag : tag;
    if (next.length<=limit) value=next;
    else skipped++;
  }
  return {value,skipped};
}

export function galleryTags() {
  const result = new Set<string>();
  for (const row of document.querySelectorAll('#taglist tr')) {
    const ns = row.querySelector('td.tc')?.textContent.trim().replace(/:$/,'');
    if (!ns) continue;
    for (const link of row.querySelectorAll('td:not(.tc) a[id^="ta_"], td:not(.tc) a[href*="/tag/"]')) {
      const key=tagKey(ns+':'+link.textContent);
      if (key) result.add(key);
    }
  }
  return [...result];
}

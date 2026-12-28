import {searchTerms} from './catalogues';

export type Work = { titles:string[]; tags:Record<string,string[]>; pages:number|null };
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
const part=/\s*(?:(?:chapter|vol(?:ume)?|ch|part|episode)\.?\s*(\d+).*|第?(\d+)[話巻章].*|[\s#]+(\d+)(?:-\d+)?)$/i;
export function seriesName(title:string){
  return title.normalize('NFKC').replace(part,'').trim()||title;
}
function names(work:Work){
  return work.titles.filter(Boolean).map(title=>{
    const clean=searchTerms(title.normalize('NFKC'));
    const match=part.exec(clean);
    return {name:norm(clean),series:norm(seriesName(clean)),number:match?.slice(1).find(Boolean)};
  });
}
function grams(s:string){
  const letters=Array.from(s);
  return new Set(letters.slice(1).map((b,i)=>letters[i]+b));
}
function similarity(a:string,b:string){
  if(Math.min(a.length,b.length)<5)return 0;
  const x=grams(a),y=grams(b);
  return 2*[...x].filter(g=>y.has(g)).length/(x.size+y.size);
}
export function rankEdition(original:Work,other:Work,ru=false){
  const reasons:string[]=[];
  const pairs=names(original).flatMap(a=>names(other).map(b=>({a,b})));
  const exact=pairs.some(({a,b})=>a.name.length>=2&&a.name===b.name);
  const related=pairs.find(({a,b})=>a.series.length>=2&&a.series===b.series&&a.number!==b.number);
  const similar=pairs.some(({a,b})=>similarity(a.name,b.name)>=.74);
  let score=0;
  if(exact){score=60;reasons.push(ru?'Название':'Title')}
  else if(related){score=35;reasons.push((ru?'Серия':'Series')+(related.b.number?' #'+related.b.number:''))}
  else if(similar){score=30;reasons.push(ru?'Похожее название':'Similar title')}
  for(const [ns,label,points] of [['artist','Автор',18],['group','Круг',12],['parody','Фэндом',5]] as const){
    const tags=original.tags[ns]?.map(norm).filter(Boolean);
    if(tags?.length&&other.tags[ns]?.some(t=>tags.includes(norm(t)))){
      score+=points;reasons.push(ru?label:ns);
    }
  }
  if(original.pages&&other.pages&&Math.abs(original.pages-other.pages)<=Math.min(3,original.pages*.1)){
    score+=6;reasons.push(ru?'Объём':'Pages');
  }
  const differentLanguage=original.tags.language?.length&&other.tags.language?.some(l=>!original.tags.language!.map(norm).includes(norm(l))&&norm(l)!=='translated');
  const label=related&&!exact?(ru?'Та же серия':'Same series')
    :score>=54&&(exact||similar)&&differentLanguage?(ru?'Возможный перевод':'Possible translation')
    :exact||similar?(ru?'Похожее издание':'Related edition'):(ru?'Другие результаты':'Other results');
  return {score,label,reasons};
}

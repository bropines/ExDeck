import { matchRank, titleVariants, uniqueTerms, type RankedItem, type TorrentHint } from '../shadcnSite/catalogues';

export function informationKey(html:string):string | null {
  // Read only the Information row. Links in descriptions or comments can refer
  // to entirely different volumes. Don't mount HTML or trigger embedded media.
  const row = /<div\b[^>]*>\s*Information:\s*<\/div>\s*<div\b[^>]*>([\s\S]{1,2048}?)<\/div>/i.exec(html)?.[1];
  if (!row) return null;
  const href = /<a\b[^>]*?\shref=["']([^"']+)["']/i.exec(row)?.[1] ?? row.trim();
  try {
    const url = new URL(href);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port ||
        !['e-hentai.org','exhentai.org'].includes(url.hostname)) return null;
    const parts = /^\/g\/([1-9]\d*)\/([a-f0-9]+)\/?$/i.exec(url.pathname);
    return parts ? parts[1]+'.'+parts[2]!.toLowerCase() : null;
  } catch { return null; }
}

export function safeSearchTerm(term:string, token:string) {
  const text=term.normalize('NFKC').trim().toLowerCase();
  return !!text && text.length<=400 && !text.includes(token.toLowerCase()) &&
    !/https?:\/\/|\/g\/\d+\/|(?:exhentai|e-hentai)\.org|(?:^|\s)\d+\.[a-f0-9]{10}(?:\s|$)/i.test(text);
}

export function searchPlan(title:string, japanese:string, hints:TorrentHint[]) {
  const {jp,short,archive,keywords,artist,circle} = titleVariants(title,japanese,hints[0]?.name);
  const names = uniqueTerms([jp,short,archive]);
  // Never send gallery links or tokens as search terms.
  const terms = uniqueTerms([jp,short,archive,keywords,circle,artist,title,japanese])
    .filter(term=>term.length>=2 && term.length<=400 && !/https?:\/\/|\/g\/\d+\//i.test(term));
  return {terms,names};
}

export function candidateKey(item:Pick<RankedItem,'hash'|'url'>) {
  return /^[a-f0-9]{40}$/i.test(item.hash) ? item.hash.toLowerCase() : item.url;
}

export function addCandidate(found:Map<string,RankedItem>, item:Omit<RankedItem,'rank'>,
  hints:TorrentHint[], names:string[], galleryKey:string, linked?:string|null,
  meta?:{title:string;title_jpn:string;filesize:number}) {
  const identity = candidateKey(item);
  const prior = found.get(identity);
  let rank = matchRank(item,hints,names);
  if (linked === galleryKey) rank = 3;
  else if (linked && rank !== 2) rank = -1;
  else if (rank===1 && meta && meta.filesize>0) {
    const size=/^([0-9.]+)\s*([KMG])iB$/i.exec(item.size);
    const bytes=size ? Number(size[1])*1024**('KMG'.indexOf(size[2]!.toUpperCase())+1) : 0;
    const creator=titleVariants(item.title,'');
    const norm=(value:string)=>value.normalize('NFKC').trim().toLowerCase();
    if (Math.abs(bytes/meta.filesize-1)<=0.05 && [meta.title,meta.title_jpn].some(title=>{
      const source=titleVariants(title,'');
      return ['artist','circle'].some(k=>{
        const key=k as 'artist'|'circle';
        return norm(source[key]) && norm(source[key])===norm(creator[key]);
      });
    })) rank=1.5;
  }
  if (!prior || rank > prior.rank || (rank === prior.rank && item.seeds > prior.seeds)) {
    found.set(identity,{...item,rank,torrent:item.torrent || prior?.torrent || ''});
  }
  return rank;
}

import { readModuleSetting } from '@/core/storage';

export const nyaaHosts = ['nyaa.si','sukebei.nyaa.si'] as const;
export type FeedHost = typeof nyaaHosts[number];

export function searchTerms(title: string) {
  const cleaned = title.replace(/\.(?:zip|rar|7z|cbz|cbr)$/i,'').replace(/^(?:\s*\([^()]{1,60}\)\s*)?(?:\s*\[[^\]]+\]\s*)?/, '')
    .replace(/\s*\(オリジナル\)(?=\s*(?:\[|$))/g,'')
    .replace(/(?:\s*\[[^\]]+\])+\s*$/, '').trim();
  return cleaned || title.trim();
}

export type TorrentHint = { name:string; hash:string };
const recent = new Map<string,TorrentHint[]>();
export function rememberTorrent(key:string, hint:TorrentHint) {
  const items = recent.get(key) ?? [];
  if (!items.some(i=>i.hash===hint.hash)) items.push(hint);
  recent.set(key,items);
  if (recent.size > 12) recent.delete(recent.keys().next().value!);
}
export function galleryTorrents(key:string) { return recent.get(key) ?? []; }

export function titleVariants(title:string, japanese:string, filename = '') {
  const local = japanese || filename;
  const jp = local ? searchTerms(local) : '';
  const short = searchTerms(title);
  const group = (local || title).match(/\[([^\]]+)\]/)?.[1] ?? '';
  const artist = group.match(/[(（]([^()（）]+)[)）]/)?.[1] ?? '';
  const circle = group.replace(/[(（].*$/,'').trim();
  const parts = (jp || short).match(/[\p{Script=Han}]{2,}|[\p{Script=Katakana}ー]{3,}|[A-Za-z0-9]{4,}/gu) ?? [];
  const keywords = [...new Set(parts)].sort((a,b)=>b.length-a.length).slice(0,2).join(' ');
  const archive = filename.replace(/\.(?:zip|rar|7z|cbz|cbr)$/i,'');
  return {jp,short,artist,circle,keywords,archive};
}

export function matchRank(item:{title:string; hash:string}, hints:TorrentHint[], names:string[]) {
  if (item.hash && hints.some(h=>h.hash.toLowerCase()===item.hash.toLowerCase())) return 2;
  const clean = (s:string) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const text = clean(searchTerms(item.title));
  return names.some(n => {
    const key = clean(n);
    return key.length >= 5 && (text === key || text === key + 'オリジナル');
  }) ? 1 : 0;
}

export function feedUrl(host: FeedHost, query: string, rss = true) {
  const url = new URL('https://' + host + '/');
  if (rss) url.searchParams.set('page','rss');
  url.searchParams.set('q',query.trim());
  return url.href;
}

export function catalogueTemplates(raw: string) {
  const lines = raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (lines.length > 10) throw Error('Too many catalogues');
  return lines.map(line => {
    const url = new URL(line);
    if (line.length > 1024 || url.protocol !== 'https:' || url.username || url.password ||
      line.split('{q}').length !== 2 || ![...url.searchParams.values()].includes('{q}')) throw Error('Invalid template');
    return { label:url.hostname, build:(query:string) => line.replace('{q}', encodeURIComponent(query)) };
  });
}

export function savedCatalogues() {
  try { return catalogueTemplates(readModuleSetting('ui.shadcn','catalogues','')); }
  catch { return []; }
}

export function torrentId(raw: string, host: FeedHost) {
  try {
    const url = new URL(raw);
    if (url.origin !== 'https://' + host || url.username || url.password) return null;
    return /^\/view\/([1-9]\d{0,14})\/?$/.exec(url.pathname)?.[1] ?? null;
  } catch { return null; }
}

export function readFeed(xml: string, host: FeedHost) {
  if (xml.length > 2_000_000 || /<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error('Unexpected XML');
  const doc = new DOMParser().parseFromString(xml,'application/xml');
  if (doc.querySelector('parsererror') || !doc.querySelector('rss > channel')) throw Error('Not RSS');
  const results = [];
  for (const item of doc.querySelectorAll('rss > channel > item')) {
    const value = (key:string) => item.getElementsByTagNameNS('*',key)[0]?.textContent.trim() ?? '';
    const id = torrentId(value('guid'),host);
    const title = value('title').slice(0,350);
    if (!id || !title) continue;
    const root = 'https://' + host;
    const hash = value('infoHash') || value('link').match(/^magnet:.*?urn:btih:([a-f0-9]{40})(?:&|$)/i)?.[1] || '';
    const count = (key:string) => /^\d{1,10}$/.test(value(key)) ? Number(value(key)) : 0;
    results.push({title, hash, url:root+'/view/'+id, size:value('size').slice(0,25),
      ...(value('pubDate') ? {date:value('pubDate').slice(0,60)} : {}),
      torrent:value('link') === root+'/download/'+id+'.torrent' ? value('link') : '',
      magnet:/^[a-f0-9]{40}$/i.test(hash) ? 'magnet:?xt=urn:btih:'+hash+'&dn='+encodeURIComponent(title) : '',
      seeds:count('seeders'), leeches:count('leechers')});
    if (results.length === 75) break;
  }
  return results.sort((a,b) => b.seeds-a.seeds);
}

type FeedItem = ReturnType<typeof readFeed>[number];
export type RankedItem = FeedItem & { rank:number };

export function uniqueTerms(values:string[]) {
  const seen = new Set<string>();
  return values.map(value => value.trim()).filter(value => {
    const key = value.normalize('NFKC').toLowerCase().replace(/\s+/g,' ');
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function searchSeries(
  terms:string[], hints:TorrentHint[], names:string[], signal:AbortSignal,
  fetchItems:(term:string) => Promise<FeedItem[]>,
  progress:(term:string, step:number, items:RankedItem[], done:boolean) => void,
) {
  const found = new Map<string,RankedItem>();
  let items:RankedItem[] = [];
  for (const [index, term] of terms.entries()) {
    if (signal.aborted) return;
    progress(term,index+1,items,false);
    const batch = await fetchItems(term);
    if (signal.aborted) return;
    for (const item of batch) {
      const key = /^[a-f0-9]{40}$/i.test(item.hash) ? item.hash.toLowerCase() : item.url;
      const rank = matchRank(item,hints,names);
      const old = found.get(key);
      if (!old || rank > old.rank || (rank === old.rank && item.seeds > old.seeds)) {
        found.set(key,{...item,rank,torrent:item.torrent || old?.torrent || ''});
      } else if (!old.torrent && item.torrent) old.torrent = item.torrent;
    }
    items = [...found.values()].sort((a,b) => b.rank-a.rank || b.seeds-a.seeds);
    const threshold = hints.length ? 2 : 1;
    if (index + 1 === terms.length || (items[0]?.rank ?? 0) >= threshold) {
      progress(term,index+1,items,true);
      return;
    }
  }
}

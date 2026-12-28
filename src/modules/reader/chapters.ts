import { parseReaderPageUrl, type ReaderPageEntry } from './parser';

type Link = { href: string; label: string };
export function chapterLinks(links: Link[], pages: ReaderPageEntry[], total: number) {
  const gid = pages[0]?.gid;
  const positions = new Map(pages.map((p,i) => [p.page,i]));
  const seen = new Set<number>();
  const result = [];
  for (const {href,label} of links) {
    let url: URL;
    try { url = new URL(href); } catch { continue; }
    if (!['https://exhentai.org','https://e-hentai.org'].includes(url.origin) ||
        url.username || url.password || !/^\/s\/[a-f0-9]+\/\d+-\d+\/?$/i.test(url.pathname)) continue;
    const ref = parseReaderPageUrl(url.pathname);
    if (!ref || ref.gid !== gid || ref.page > total || seen.has(ref.page)) continue;
    const index = positions.get(ref.page);
    if (index !== undefined && pages[index]?.imgkey.toLowerCase() !== ref.imgkey) continue;
    const text = label.replace(/https?:\/\/\S+/gi,'').replace(/\s+/g,' ').trim().slice(0,100);
    result.push({page:ref.page, path:url.pathname, text, index});
    seen.add(ref.page);
  }
  return result.sort((a,b) => a.page - b.page);
}

export function textChapters(comments:string[],pages:ReaderPageEntry[],total:number) {
  const available=new Map(pages.map((entry,i)=>[entry.page,{entry,i}]));
  let best:ReturnType<typeof chapterLinks>=[];
  for(const comment of comments) {
    const group:typeof best=[];
    for(const line of comment.slice(0,20000).split(/\r?\n/)) {
      const match=/^\s*(?:p(?:age)?\.?\s*|#)?(\d{1,5})(?:\s*[:.：–—-]\s*|\s+)(\S.{0,99})$/i.exec(line);
      if(!match) continue;
      const page=Number(match[1]);
      const text=match[2]!.trim();
      const item=available.get(page);
      if(!item || page>total || page<=(group.at(-1)?.page??0) || !/\p{L}/u.test(text) || /https?:\/\//i.test(text)) continue;
      group.push({page,index:item.i,text,path:'/s/'+item.entry.imgkey+'/'+item.entry.gid+'-'+page});
    }
    if(group.length>=2 && group.length>best.length) best=group;
  }
  return best;
}

export function commentChapters(pages: ReaderPageEntry[], total: number) {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#cdiv .c6 a[href*="/s/"]'), a => {
    const label = a.textContent.trim();
    const adjacent = a.nextSibling?.nodeType === Node.TEXT_NODE ? a.nextSibling.textContent : '';
    return {href:a.href, label:/^https?:/i.test(label) ? adjacent ?? '' : label};
  });
  const chapters=chapterLinks(links, pages, total);
  if(chapters.length) return chapters;
  const comments=Array.from(document.querySelectorAll<HTMLElement>('#cdiv .c6'),el=>el.innerText);
  return textChapters(comments,pages,total);
}

import { Zip, ZipPassThrough, strToU8 } from 'fflate';

export const MAX_ARCHIVE_PAGES = 250;
export const MAX_ARCHIVE_BYTES = 192 * 1024 * 1024;

export function pageRange(raw:string,min:number,max:number,limit=MAX_ARCHIVE_PAGES):number[] {
  const include = new Set<number>();
  const exclude = new Set<number>();
  if(raw.length > 1000) throw Error('range');
  for(const token of raw.split(',')) {
    const m=/^\s*(!?)(\d{1,6})(?:\s*[-–~]\s*(\d{1,6}))?\s*$/.exec(token);
    if(!m) throw Error('range');
    const start=Number(m[2]), end=Number(m[3] || start);
    if(start<min || end>max || start>end || end-start>=limit) throw Error('range');
    const out=m[1] ? exclude : include;
    for(let n=start;n<=end;n++) out.add(n);
    if(out.size>limit) throw Error('range');
  }
  for(const n of exclude) include.delete(n);
  if(!include.size) throw Error('range');
  return [...include].sort((a,b)=>a-b);
}

export function archiveFilename(title:string) {
  return title.replace(/[\\/:*?"<>|\x00-\x1f\u202a-\u202e\u2066-\u2069]/g,'_').trim()
    .slice(0,125).replace(/[. ]+$/,'') || 'Gallery';
}

export interface ComicFields { series:string; writer:string; summary:string }
function xmlText(value:string){
  return value.replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,'')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

export function comicInfo(title:string, pages:number[], rtl:boolean, fields?:ComicFields) {
  const clean=xmlText(title);
  const optional=fields?[['Series',fields.series],['Writer',fields.writer],['Summary',fields.summary]]
    .map(([tag,text])=>text?.trim()?'<'+tag+'>'+xmlText(text.trim())+'</'+tag+'>':'').join(''):'';
  return '<?xml version="1.0" encoding="utf-8"?><ComicInfo><Title>'+clean+'</Title>'+optional+'<PageCount>'+
    pages.length+'</PageCount><Manga>'+(rtl?'YesAndRightToLeft':'Yes')+'</Manga><Pages>'+
    pages.map((p,i)=>'<Page Image="'+i+'" Bookmark="'+p+'"/>').join('')+'</Pages></ComicInfo>';
}

export function imageExtension(bytes:Uint8Array) {
  const starts=(...prefix:number[])=>prefix.every((v,i)=>bytes[i]===v);
  const ascii = (i:number) => String.fromCharCode(...bytes.subarray(i,i+4));
  if(starts(255,216,255)) return 'jpg';
  if(starts(137,80,78,71,13,10,26,10)) return 'png';
  if(ascii(0)==='GIF8') return 'gif';
  if(ascii(0)==='RIFF' && ascii(8)==='WEBP') return 'webp';
  if(ascii(4)==='ftyp' && /^avi[fs]$/.test(ascii(8))) return 'avif';
  if(starts(66,77)) return 'bmp';
  throw Error('image');
}

// Pass image bytes through unchanged. Flush one page at a time instead of
// holding a second full gallery in memory for compression.
export async function buildArchive(title:string, pages:number[], rtl:boolean,
  read:(page:number)=>Promise<Blob>, signal:AbortSignal,
  progress:(i:number,page:number,bytes:number)=>void,fields?:ComicFields) {
  if(!pages.length || pages.length>MAX_ARCHIVE_PAGES) throw Error('range');
  const chunks: Blob[] = [];
  let size=0;
  let done=false;
  const zip = new Zip((error,data,final)=>{
    if(error) throw error;
    chunks.push(new Blob([data as Uint8Array<ArrayBuffer>]));
    done=final;
  });
  const put=(name:string,bytes:Uint8Array)=>{
    const file = new ZipPassThrough(name);
    zip.add(file);
    file.push(bytes,true);
  };
  try {
    for(const [i,page] of pages.entries()) {
      signal.throwIfAborted();
      progress(i,page,size);
      const blob=await read(page);
      signal.throwIfAborted();
      size+=blob.size;
      if(size>MAX_ARCHIVE_BYTES) throw Error('size');
      const bytes=new Uint8Array(await blob.arrayBuffer());
      signal.throwIfAborted();
      put(String(page).padStart(6,'0')+'.'+imageExtension(bytes),bytes);
    }
    put('ComicInfo.xml',strToU8(comicInfo(title,pages,rtl,fields)));
    zip.end();
    if(!done) throw Error('incomplete');
    return new Blob(chunks,{type:'application/zip'});
  } finally { zip.terminate(); }
}

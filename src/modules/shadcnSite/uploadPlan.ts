export type UploadOrder = 'original' | 'name' | 'reverse' | 'modified' | 'series' | 'dated';
export type BatchOptions = { order: UploadOrder; count: number; mb: number };
export type Checkpoint = BatchOptions & { batch: number; signature: string; created: number; gallery: string };
type FileInfo = Pick<File, 'name' | 'lastModified' | 'size'>;
const byName = new Intl.Collator('en',{numeric:true, sensitivity:'variant'}).compare;
export const defaults: BatchOptions = { order:'original', count:100, mb:250 };

export function validOptions(input: BatchOptions) {
  return ['original','name','reverse','modified','series','dated'].includes(input.order)
    && Number.isInteger(input.count) && input.count >= 1 && input.count <= 2000
    && Number.isInteger(input.mb) && input.mb >= 1 && input.mb <= 500;
}

export function uploadGallery(query:URLSearchParams){
  const id=query.get('ulgid')||query.get('gid');
  return id ? (/^\d+$/.test(id)?id:'') : query.get('act')==='new'?'new':'';
}

export function readCheckpoint(text: string | null, gallery: string, now = Date.now()): Checkpoint | null {
  try {
    const data: Checkpoint = JSON.parse(text || 'null');
    if (!data || !validOptions(data) || typeof data.gallery !== 'string' ||
      (data.gallery !== gallery && !(data.gallery === 'new' && /^\d+$/.test(gallery))) ||
      !Number.isSafeInteger(data.created) || data.created > now || now - data.created >= 86_400_000 ||
      !Number.isInteger(data.batch) || data.batch < 0 || data.batch >= 2000 ||
      typeof data.signature !== 'string' || !/^[a-f0-9]{64}$/.test(data.signature)) return null;
    return data;
  } catch { return null; }
}

function parts(name:string) {
  const stem=name.replace(/\.[^.]+$/,'');
  const date=/^(\d{4})[-_]?(\d{1,2})[-_]?(\d{1,2})[-_]/.exec(stem);
  const rest=stem.slice(date?.[0].length??0);
  const number=/(?:[-_ ]p?)(\d+)$/i.exec(rest);
  return {
    day:date?Number(date[1]+date[2]!.padStart(2,'0')+date[3]!.padStart(2,'0')):0,
    series:rest.slice(0,number?.index), page:number?.[1]??'0',
  };
}
export function compareUploads(a:string,b:string,order:UploadOrder){
  if(order==='reverse')return byName(b,a);
  if(order==='series'||order==='dated'){
    const x=parts(a),y=parts(b);
    return (order==='dated'?x.day-y.day:0)||byName(x.series,y.series)||byName(x.page,y.page)||byName(a,b);
  }
  return byName(a,b);
}

// The site may truncate names and unpack ZIPs. Never infer acceptance from
// position, a partial name, duplicate names or an archive's contents.
export function compareUploaded(local:string[],remote:string[]){
  const counts=(names:string[])=>{
    const map=new Map<string,number>();
    for(const name of names)map.set(name,(map.get(name)??0)+1);
    return map;
  };
  // Uploader sanitizes hyphens on disk. Two names with the same spelling
  // after sanitization are ambiguous, even if one originally matched exactly.
  const key=(name:string)=>name.replaceAll('-','_');
  const source=counts(local.map(key)), target=counts(remote.map(key));
  return local.map(original=>{
    const name=key(original);
    if(!name||/\.zip$/i.test(name)||source.get(name)!==1||(target.get(name)??0)>1)return 'ambiguous';
    return target.has(name)?'match':'unseen';
  });
}

export function planBatches<T extends FileInfo>(files: readonly T[], options: BatchOptions) {
  if (!validOptions(options)) throw Error('limits');
  if (files.length > 2000 || files.reduce((total,file)=>total+file.size,0) > 10_000_000_000) {
    throw Error('gallery');
  }
  const sorted = [...files];
  if (options.order !== 'original') {
    sorted.sort((a,b) => {
      if (options.order === 'modified') return a.lastModified - b.lastModified || byName(a.name,b.name);
      return compareUploads(a.name,b.name,options.order);
    });
  }
  const batches: T[][] = [];
  let bytes = 0;
  const maxBytes = options.mb * 1_000_000;
  for (const file of sorted) {
    if (file.size > maxBytes || file.size <= 0) throw Error('single');
    let batch = batches.at(-1);
    if (!batch || batch.length >= options.count || bytes + file.size > maxBytes) {
      batch = [];
      batches.push(batch);
      bytes = 0;
    }
    batch.push(file);
    bytes += file.size;
  }
  return batches;
}

// Store only a digest of the ordered selection. No paths, file contents or names in storage.
// This identifies a reselected manifest, never attests to server-side upload success.
export async function selectionSignature(files: readonly FileInfo[], title: string) {
  const keys = files.map(file => [file.name,file.size,file.lastModified]);
  const data = new TextEncoder().encode(JSON.stringify([title.trim(),keys]));
  const bytes = await crypto.subtle.digest('SHA-256',data);
  return [...new Uint8Array(bytes)].map(n => n.toString(16).padStart(2,'0')).join('');
}

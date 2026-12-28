import {serviceOrigin} from '@/core/clients';
import {gmCopy} from '@/core/gm';
import {queuedRequest} from '@/core/queue';
import {readStored,writeStored} from '@/core/storage';
import {button,dialog,el,input} from '@/ui/kit';
import {fetchImageAsBlob} from './reader/cache';

type PageImage={url:string;name?:string;blob?:Blob};
export function loopback(raw:string){
  const origin=serviceOrigin(raw);
  if(!origin||!['localhost','127.0.0.1','[::1]'].includes(new URL(origin).hostname))throw Error();
  return origin;
}
export function imageUrl(raw:string){
  const url=new URL(raw);
  if(!/^https?:$/.test(url.protocol)||url.username||url.password||
    !/(^|\.)(hath\.network|ehgt\.org|e-hentai\.org|exhentai\.org)$/i.test(url.hostname))throw Error();
  return url.href;
}
function encode(blob:Blob){
  return new Promise<string>((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(String(reader.result));
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
export function imageClients(current:()=>PageImage|undefined,ru:boolean){
  const trigger=button({label:'Eagle · aria2',size:'sm',variant:'outline'});
  trigger.onclick=()=>{
    const page=current();
    const status=el('small');
    status.setAttribute('role','status');
    const eagle=input({ariaLabel:'Eagle'});
    const aria=input({ariaLabel:'aria2'});
    const secretLabel=ru?'Секрет RPC':'RPC secret';
    const token=input({type:'password',ariaLabel:secretLabel,placeholder:secretLabel,autocomplete:'off'});
    eagle.value=readStored('clients.eagle','http://127.0.0.1:41595');
    aria.value=readStored('clients.aria2','http://127.0.0.1:6800');
    const l=(en:string,r:string)=>ru?r:en;
    const add=button({label:l('Send image to Eagle','Отправить в Eagle'),size:'sm'});
    const send=button({label:l('Download with aria2','Скачать через aria2'),size:'sm'});
    const poll=button({label:l('Check status','Проверить статус'),size:'sm',variant:'outline'});
    const copy=button({label:l('Copy temporary link','Копировать временную ссылку'),size:'sm',variant:'outline'});
    poll.disabled=true;
    const root=el('div',{},[el('strong',{textContent:page?.name||l('Current page','Текущая страница')}),
      el('small',{textContent:l('Local apps only. Eagle receives image data. aria2 gets the temporary image URL. RPC secret stays in this dialog.',
        'Только локальные приложения. Eagle получит изображение, aria2 — временную ссылку. Ключ RPC остаётся в этом окне.')}),copy,
      el('strong',{textContent:'Eagle'}),eagle,add,el('strong',{textContent:'aria2 RPC'}),aria,token,send,poll,status]);
    root.style.cssText='display:grid;grid-template-columns:minmax(0,1fr);gap:8px;overflow-wrap:anywhere';
    let job='',server='';
    const control=new AbortController();
    const {signal}=control;
    async function post(url:string,body:object){
      const res=await queuedRequest({url,kind:'api',method:'POST',data:JSON.stringify(body),headers:{'Content-Type':'application/json'},redirect:'error',anonymous:true,signal});
      if(res.status!==200||new URL(res.finalUrl).origin!==new URL(url).origin)throw Error();
      return JSON.parse(res.text);
    }
    const fail=l('Check address, service and page availability.','Проверьте адрес, приложение и доступность страницы.');
    function task(btn:HTMLButtonElement,action:()=>Promise<string>){
      btn.onclick=async e=>{
        if(!e.isTrusted||btn.disabled)return;
        btn.disabled=true;status.textContent='…';
        try{status.textContent=await action()}catch{status.textContent=fail}
        finally{btn.disabled=false}
      };
    }
    task(copy,async()=>{
      const url=imageUrl(page!.url);
      if(!gmCopy(url))await navigator.clipboard.writeText(url);
      return l('Copied','Скопировано');
    });
    task(add,async()=>{
      const origin=loopback(eagle.value);
      const blob=page!.blob??await fetchImageAsBlob(imageUrl(page!.url),signal);
      if(!/^image\/(?:png|jpeg|gif|webp|avif)$/i.test(blob.type)||blob.size>50*1024*1024)throw Error();
      const res=await post(origin+'/api/item/addFromURL',{url:await encode(blob),name:page!.name||'ExDeck '+Date.now()});
      if(res.status!=='success')throw Error();
      writeStored('clients.eagle',origin);
      return l('Added to Eagle','Добавлено в Eagle');
    });
    async function rpc(origin:string,method:string,args:unknown[]){
      const params=token.value?['token:'+token.value,...args]:args;
      const res=await post(origin+'/jsonrpc',{jsonrpc:'2.0',id:'exdeck',method:'aria2.'+method,params});
      if(res.error||res.id!=='exdeck')throw Error();
      return res.result;
    }
    task(send,async()=>{
      const origin=loopback(aria.value);
      const id=await rpc(origin,'addUri',[[imageUrl(page!.url)]]);
      if(typeof id!=='string'||!/^[0-9a-f]{16}$/i.test(id))throw Error();
      server=origin;job=id;poll.disabled=false;
      writeStored('clients.aria2',origin);
      return l('Queued','В очереди')+' · '+job;
    });
    task(poll,async()=>{
      if(loopback(aria.value)!==server)throw Error();
      const result=await rpc(server,'tellStatus',[job,['status','completedLength','totalLength']]);
      return result.status+' · '+Number(result.completedLength)+' / '+Number(result.totalLength)+' B';
    });
    let available=false;
    try{if(page)available=!!imageUrl(page.url)}catch{/* A cached blob may no longer have its original URL. */}
    if(!available){
      copy.disabled=send.disabled=true;
      add.disabled=!page?.blob;
      status.textContent=page?.blob?l('Cached image. Only Eagle can use it without a temporary URL.','Картинка из кеша. Без временной ссылки доступен только Eagle.')
        :l('Open a loaded image first','Сначала откройте загруженную страницу');
    }
    dialog({title:'Eagle · aria2',content:root,onClose:()=>{control.abort();token.value=''}}).open();
  };
  return trigger;
}

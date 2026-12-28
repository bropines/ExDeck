import { resolveLang } from '@/i18n';
import { button, dialog, el, select } from '@/ui/kit';
import { pathIcon } from './navIcons';

export function dayKey(date:Date){
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
export function monthGrid(year:number,month:number){
  const offset=(new Date(year,month,1).getDay()+6)%7;
  return Array.from({length:42},(_,i)=>new Date(year,month,i+1-offset));
}
export function dateJump(){
  const ru=resolveLang()==='ru', locale=ru?'ru-RU':'en-GB';
  const controls:HTMLElement[]=[];
  const listeners=new AbortController();
  let popup:ReturnType<typeof dialog>|undefined;
  const title=ru?'Перейти к дате':'Jump to date';
  for(const a of document.querySelectorAll<HTMLElement>('#ujumpbox,#djumpbox')){
    const field=el('button',{type:'button',className:'ehx-jump-date'});
    const caption=el('span',{textContent:ru?'Календарь':'Calendar'});
    field.title=title;field.setAttribute('aria-label',title);
    field.append(pathIcon('M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2m-8 3h2','ehx-action-icon'),caption);
    let selected=new URL(location.href).searchParams.get('seek')||'';
    const choose=(date:Date)=>{
      selected=dayKey(date);caption.textContent=date.toLocaleDateString(locale);
      popup?.close();
      let tries=0;
      const fill=()=>{
        if(!a.isConnected||!field.isConnected)return;
        const jump=a.querySelector<HTMLInputElement>('input[name="jump"]');
        if(!jump){if(++tries<15)requestAnimationFrame(fill);return;}
        jump.value=selected;
        jump.dispatchEvent(new Event('change',{bubbles:true}));
        jump.focus();
      };
      a.querySelector('a')?.click();
      requestAnimationFrame(fill);
    };
    field.onclick=()=>{
      const today=new Date();
      const last=today.getFullYear();
      const current=a.querySelector<HTMLInputElement>('input[name="jump"]')?.value||selected;
      const date=/^\d{4}-\d{2}-\d{2}$/.test(current)?new Date(current+'T12:00:00'):today;
      let year=date.getFullYear()>=2000&&date<=today?date.getFullYear():last;
      let month=date.getFullYear()===year?date.getMonth():today.getMonth();
      const root=el('div'),tools=el('div'),grid=el('div'),quick=el('div');
      root.style.cssText='max-width:380px;margin:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:12px';
      tools.style.cssText='display:grid;grid-template-columns:auto minmax(0,1fr) 80px auto;gap:5px;align-items:center';
      grid.style.cssText='display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;padding:7px;background:var(--ehx-secondary);border-radius:10px';
      quick.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px';
      function render(){
        const move=(d:number)=>{
          const target=new Date(year,month+d,1);year=target.getFullYear();month=target.getMonth();render();
        };
        const prev=button({label:'‹',ariaLabel:ru?'Предыдущий месяц':'Previous month',size:'sm',variant:'outline',onClick:()=>move(-1)});
        const next=button({label:'›',ariaLabel:ru?'Следующий месяц':'Next month',size:'sm',variant:'outline',onClick:()=>move(1)});
        prev.disabled=year===2000&&!month;
        next.disabled=year===last&&month>=today.getMonth();
        const months=select({ariaLabel:ru?'Месяц':'Month',value:String(month),options:Array.from({length:year===last?today.getMonth()+1:12},(_,i)=>({value:String(i),label:new Date(2020,i,1).toLocaleDateString(locale,{month:'short'})})),onChange:v=>{month=Number(v);render()}});
        const years=select({ariaLabel:ru?'Год':'Year',value:String(year),options:Array.from({length:last-1999},(_,i)=>({value:String(last-i),label:String(last-i)})),onChange:v=>{year=Number(v);if(year===last)month=Math.min(month,today.getMonth());render()}});
        for(const s of [months,years])s.style.cssText='min-width:0;width:100%';
        tools.replaceChildren(prev,months,years,next);
        grid.replaceChildren();
        for(const label of (ru?'Пн Вт Ср Чт Пт Сб Вс':'Mo Tu We Th Fr Sa Su').split(' ')){
          const day=el('small',{textContent:label});day.style.cssText='text-align:center;padding:5px 0;color:var(--ehx-muted-foreground)';grid.append(day);
        }
        for(const d of monthGrid(year,month)){
          const key=dayKey(d);
          const btn=button({label:String(d.getDate()),ariaLabel:key,size:'sm',variant:key===current?'default':'ghost',onClick:()=>choose(d)});
          btn.style.cssText='padding:0;min-width:0;width:100%;height:clamp(28px,5dvh,38px);font-variant-numeric:tabular-nums';
          if(d.getMonth()!==month)btn.style.opacity='.45';
          if(key===dayKey(today))btn.style.boxShadow='inset 0 0 0 1px var(--ehx-primary)';
          btn.disabled=d>today||d.getFullYear()<2000;
          grid.append(btn);
        }
      }
      for(const days of [0,7,30,365]){
        const d=new Date(today);d.setDate(today.getDate()-days);
        quick.append(button({label:days?'−'+days+(ru?' дн.':'d'):ru?'Сегодня':'Today',variant:'outline',size:'sm',onClick:()=>choose(d)}));
      }
      render();root.append(tools,grid,quick);
      popup=dialog({title,content:root});popup.open();
    };
    a.addEventListener('click',event=>{
      if(event.target instanceof Element&&event.target.closest('.jumpdate')){
        event.preventDefault();event.stopImmediatePropagation();field.click();
      }
    },{capture:true,signal:listeners.signal});
    a.parentElement?.append(field);controls.push(field);
  }
  return ()=>{listeners.abort();popup?.close();controls.forEach(c=>c.remove())};
}

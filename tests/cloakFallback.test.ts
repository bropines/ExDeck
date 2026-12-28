import {test,expect} from 'bun:test';
import {cloakPage,revealPage,resetCloakState} from '../src/modules/shadcnSite/cloak';

test('cloak deadline reveals a tab even when its pending animation frame never runs',()=>{
  const keys=['document','requestAnimationFrame','cancelAnimationFrame','setTimeout','clearTimeout'];
  const original=Object.getOwnPropertyDescriptors(globalThis);
  const attrs=new Set<string>();
  const root={hasAttribute:(k:string)=>attrs.has(k),setAttribute:(k:string)=>attrs.add(k),removeAttribute:(k:string)=>attrs.delete(k)};
  let expire: (()=>void)|undefined;
  const cancelled:number[]=[];
  try {
    Object.assign(globalThis,{
      document:{documentElement:root,hidden:false,getElementById:()=>({remove(){}})},
      requestAnimationFrame:()=>123,cancelAnimationFrame:(id:number)=>cancelled.push(id),
      setTimeout:(cb:()=>void,delay:number)=>{if(delay===4500)expire=cb;return 5},
      clearTimeout:()=>{},
    });
    cloakPage();
    revealPage();
    expect(attrs.has('data-ehx-cloak')).toBe(true);
    expire!();
    expect(attrs.has('data-ehx-ready')).toBe(true);
    expect(attrs.has('data-ehx-cloak')).toBe(false);
    expect(cancelled).toEqual([123]);
  } finally {
    resetCloakState();
    for(const k of keys)if(original[k])Object.defineProperty(globalThis,k,original[k]!);else Reflect.deleteProperty(globalThis,k);
  }
});

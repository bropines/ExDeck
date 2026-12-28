import { expect, test } from 'bun:test';
import { archiveOffers, archivePrice } from '../src/modules/downloadCenter/paid';
import { archiveJobs } from '../src/modules/downloadCenter/paidQueue';

test('review queue deduplicates per gallery and format without preserving stale consent', () => {
  const first = {key:'12.abcdef', kind:'original'} as const;
  const second = {key:'12.abcdef', kind:'resample'} as const;
  expect(archiveJobs([{...first, approved:true, price:123}, first, second,
    {key:'1.foo',kind:'original'}, {...first,kind:'other'}, null])).toEqual([first,second]);
});

test('archive price requires an explicit quote, including free downloads', () => {
  expect(archivePrice('2,576\u00a0GP')).toBe('2,576 GP');
  expect(archivePrice('Free!')).toBe('0 GP');
  for (const text of ['2 Credits','122.8 MiB','-100 GP','N/A','2,34 GP','']) {
    expect(archivePrice(text)).toBeNull();
  }
});

test('archive buttons use their own site quotes and preserve POST values', () => {
  const form = (type:string, label:string, price:string, size:string, action='') => {
    const hidden = {name:'dltype',value:type};
    return {
      getAttribute:()=>action,
      querySelector:(selector:string)=>selector.includes('dlcheck') ?
        {name:'dlcheck',value:label} : hidden,
      querySelectorAll:()=>[hidden],
      parentElement:{
        querySelectorAll:(selector:string)=>selector==='form' ? [{}] :
          [price,size].map(textContent=>({textContent})),
      },
    };
  };
  const doc = {querySelectorAll:()=>[
    form('org','Download Original Archive','2,576 GP','122.8 MiB'),
    form('res','Download Resample Archive','134 GP','6.39 MiB'),
    form('hath','H@H Downloader','134 GP','6.39 MiB'),
    form('org','Download Original Archive','Unknown','122.8 MiB'),
    form('org','Download Original Archive','100 GP','122.8 MiB','https://invalid.example/'),
  ]} as unknown as Document;
  const offers=archiveOffers(doc,'https://e-hentai.org/archiver.php?gid=12');
  expect(offers.map(({kind,price,size,fields})=>[kind,price,size,fields.toString()])).toEqual([
    ['original','2,576 GP','122.8 MiB','dltype=org&dlcheck=Download+Original+Archive'],
    ['resample','134 GP','6.39 MiB','dltype=res&dlcheck=Download+Resample+Archive'],
  ]);
});

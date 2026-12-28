import {test,expect} from 'bun:test';
import {pandaRows,pandaUrl,localMatches,seriesName} from '../src/modules/shadcnSite/editions';
import {searchAddress,localReason} from '../src/modules/tracker/shelf';
import {commentStamp} from '../src/modules/shadcnSite/commentHistory';

test('Panda requests send title only and results use numeric archive IDs',()=>{
  const url=new URL(pandaUrl('A & B',true));
  expect(url.searchParams.get('title')).toBe('A & B');
  expect(url.searchParams.has('json')).toBe(true);
  const hits=pandaRows(JSON.stringify({archives:[
    {title:'no',id:'evil'},{title:'similar',id:10,url:'https://other.invalid'},
    {title:'match',id:9,link:'https://e-hentai.org/g/123/abc123/'}
  ]}),'123');
  expect(hits.map(h=>h.exact)).toEqual([true,false]);
  expect(hits[1]?.href).toBe('https://panda.chaika.moe/archive/10/');
});
test('LANraragi distinguishes source from title',()=>{
  const arcid='a'.repeat(40);
  expect(localMatches(JSON.stringify([{arcid,tags:'source:exhentai.org/g/45/ab5/'},{arcid,title:'45'}]),'45','ab5')).toEqual([{id:arcid,title:arcid,exact:true}]);
  expect(seriesName('Example Vol. 12')).toBe('Example');
  expect(seriesName('作品 第3話')).toBe('作品');
});
test('search subscriptions retain filters and discard transient parameters',()=>{
  expect(searchAddress(new URL('https://exhentai.org/?next=10&f_search=ABC&f_cats=4&token=bad'))).toBe('https://exhentai.org/?f_cats=4&f_search=ABC');
  expect(localReason(10,'only','yes',0,null,null)).toBeNull();
  expect(localReason(10,'only','yes',11,null,null)).toBe('maxPages');
  expect(localReason(0,'without','all',0,true,null)).toBe('ai');
  expect(localReason(0,'all','yes',0,null,false)).toBe('torrents');
  expect(commentStamp('changed')).not.toBe(commentStamp('original'));
});

test('Panda retains the full 100-archive page including late GID matches',()=>{
  const archives=Array.from({length:100},(_,i)=>({id:i+1,title:'Archive '+i,link:'https://exhentai.org/g/'+i+'/abc/'}));
  const rows=pandaRows(JSON.stringify({archives}),'99');
  expect(rows).toHaveLength(100);
  expect(rows[0]?.exact).toBe(true);
});

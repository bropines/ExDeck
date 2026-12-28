import { expect, test } from 'bun:test';
import { catalogueTemplates, feedUrl, searchTerms, torrentId, titleVariants, matchRank } from '../src/modules/shadcnSite/catalogues';

test('a Japanese archive supplies title, artist and circle separately', () => {
  const v = titleVariants('[Circle (Author)] Test story','', '(同人誌) [サークル (作者)] テスト物語 (オリジナル) [DL版].zip');
  expect([v.jp,v.artist,v.circle,v.short]).toEqual(['テスト物語','作者','サークル','Test story']);
  expect(v.archive.endsWith('.zip')).toBe(false);
  expect(titleVariants('', '[単独] 作品名').circle).toBe('単独');
});

test('exact torrent matches outrank names and names outrank other works by the same author', () => {
  const hints = [{name:'a.zip',hash:'a'.repeat(40)}];
  const names = ['Test story'];
  expect(matchRank({title:'Different file name',hash:'A'.repeat(40)},hints,names)).toBe(2);
  expect(matchRank({title:'[Author] Test Story.zip',hash:'b'.repeat(40)},hints,names)).toBe(1);
  expect(matchRank({title:'[Author] Another book',hash:''},hints,names)).toBe(0);
});

test('one search term cannot inject extra feed parameters', () => {
  const q = '日本語 & page=1+#';
  const url = new URL(feedUrl('nyaa.si',q));
  expect([...url.searchParams]).toEqual([['page','rss'],['q',q]]);
  expect(searchTerms('(C90) [Circle] Test [English] [Digital]')).toBe('Test');
  expect(searchTerms('[Title]')).toBe('[Title]');
});
test('catalogue templates only accept HTTPS with a query placeholder', () => {
  const templates = catalogueTemplates('https://example.org/find?title={q}&type=1');
  expect(new URL(templates[0]!.build('a&b')).searchParams.get('title')).toBe('a&b');
  for (const bad of ['javascript:alert(1)','http://example.org/?q={q}','https://x:y@example.org/?q={q}',
    'https://{q}.org/', 'https://example.org/?q={q}&x={q}']) expect(() => catalogueTemplates(bad)).toThrow();
});
test('Nyaa result links must match the selected site and a numeric ID', () => {
  expect(torrentId('https://nyaa.si/view/123','nyaa.si')).toBe('123');
  for (const bad of ['https://nyaa.si/view/x','https://nyaa.si.example/view/1','https://nyaa.si@other.org/view/1',
    'https://sukebei.nyaa.si/view/123','javascript:alert(1)']) expect(torrentId(bad,'nyaa.si')).toBeNull();
});

import { searchSeries, uniqueTerms } from '../src/modules/shadcnSite/catalogues';

const hit = (hash:string, title:string, seeds=1, url='https://nyaa.si/view/1') =>
  ({hash,title,seeds,url,leeches:0,size:'',torrent:'',magnet:''});

test('serial search prefers exact hashes, merges duplicates and skips remaining variants', async () => {
  const calls:string[] = [];
  const hash = 'a'.repeat(40);
  const variants = uniqueTerms([' A ', 'a', '  ', 'B', 'C']);
  expect(variants).toEqual(['A','B','C']);
  const controller = new AbortController();
  let final:string[] = [];
  let running = 0;
  await searchSeries(variants,[{hash,name:'Example'}],['Example'],controller.signal,async term => {
    expect(++running).toBe(1);
    calls.push(term);
    await Promise.resolve();
    running--;
    return term === 'A' ? [hit('b'.repeat(40),'Example',3)] :
      [hit('B'.repeat(40),'Example',5), hit(hash.toUpperCase(),'Matched')];
  },(_,__,items,done)=>{ if(done) final=items.map(x=>x.title+x.seeds); });
  expect(calls).toEqual(['A','B']);
  expect(final).toEqual(['Matched1','Example5']);
});

test('when no hash is known another volume is not enough to stop',async()=>{
  let last = 0;
  await searchSeries(['one','two','three'],[],['Example'],new AbortController().signal,
    async term=>term==='one' ? [hit('','Example 2')] : [hit('','[A] Example.zip',1,'https://nyaa.si/view/2')],
    (_,step,items,done)=>{if(done){last=step;expect(items.length).toBe(2);}});
  expect(last).toBe(2);
});

test('stop ignores late responses and does not issue the next search',async()=>{
  const controller = new AbortController();
  let calls = 0;
  await searchSeries(['a','b'],[],[],controller.signal,async()=>{
    calls++; controller.abort(); return [hit('','late')];
  },(_,__,items)=>expect(items).toEqual([]));
  expect(calls).toBe(1);
});

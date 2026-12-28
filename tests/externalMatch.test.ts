import { test, expect } from 'bun:test';
import { addCandidate, informationKey, safeSearchTerm, searchPlan } from '../src/modules/downloadCenter/externalMatch';
import type { RankedItem } from '../src/modules/shadcnSite/catalogues';

test('Information matches only trusted gallery URLs, independently of domain and query',()=>{
  const row = (url:string)=>'<div class="col-md-1">Information:</div>\n<div class="col-md-5">\n<a rel="nofollow" href="'+url+'">source</a>\n</div>';
  for (const host of ['e-hentai.org','exhentai.org']) {
    expect(informationKey(row('https://'+host+'/g/123/AbC/?nw=session'))).toBe('123.abc');
  }
  expect(informationKey('<a href="https://e-hentai.org/g/123/abc/">Link in comments</a>')).toBeNull();
  for (const host of ['e-hentai.org.attacker.com','e-hentai.org@other.org','example.org','user@exhentai.org']) {
    expect(informationKey(row('https://'+host+'/g/123/abc/'))).toBeNull();
  }
});

test('match rank comes from evidence, and hash dedup keeps best evidence',()=>{
  const found = new Map<string,RankedItem>();
  const hash='a'.repeat(40);
  const item={url:'https://nyaa.si/view/1',title:'Title',hash,seeds:10,leeches:2,size:'',torrent:'',magnet:''};
  addCandidate(found,item,[],['Title'],'1.abc','1.def');
  expect(found.get(hash)?.rank).toEqual(-1);
  addCandidate(found,{...item,hash:hash.toUpperCase(),seeds:1},[],['Title'],'1.abc','1.abc');
  expect(found.size).toEqual(1);
  expect(found.get(hash)?.rank).toEqual(3);
  addCandidate(found,{...item,seeds:30},[],['Title'],'1.abc');
  expect(found.get(hash)?.rank).toEqual(3);
});

test('search plan includes circles and excludes gallery URLs',()=>{
  const plan=searchPlan('[Pixel Cot. (Author)] Sample book','',[]);
  expect(plan.terms).toContain('Sample book');
  expect(plan.terms).toContain('Pixel Cot.');
  expect(searchPlan('https://e-hentai.org/g/123/abcdef/','',[]).terms.every(t=>!t.includes('/g/'))).toBe(true);
});

test('tracker queries exclude current gallery tokens, gallery keys and URLs',()=>{
  for (const q of ['43.123456abcd','test 123456ABcD','https://exhentai.org/g/43/aaa/','exhentai.org/g/43/abc','123.098765abca']) {
    expect(safeSearchTerm(q,'123456abcd')).toBe(false);
  }
  expect(safeSearchTerm('Example title','123456abcd')).toBe(true);
});


test('creator and size support a title match but cannot confirm it or override a conflicting link',()=>{
  const title='[Group (Author)] Sample book';
  const meta={title,title_jpn:'',filesize:100*1048576};
  const item={url:'https://nyaa.si/view/1',title,hash:'a'.repeat(40),seeds:1,leeches:2,size:'98 MiB',torrent:'',magnet:''};
  const rank=(size:string,link:string|null)=>addCandidate(new Map(),{...item,size},[],['Sample book'],'1.abc',link,meta);
  expect(rank('98 MiB',null)).toBe(1.5);
  expect(rank('60 MiB',null)).toBe(1);
  expect(rank('98 MiB','1.def')).toBe(-1);
  expect(rank('98 MiB','1.abc')).toBe(3);
  expect(addCandidate(new Map(),item,[{name:title,hash:item.hash}],[],'1.abc',null,meta)).toBe(2);
});

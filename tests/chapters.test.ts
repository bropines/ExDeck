import { expect, test } from 'bun:test';
import { chapterLinks } from '../src/modules/reader/chapters';

test('reader links stay in one gallery and skip duplicate, forged and out-of-range references', () => {
  const pages = [{page:3, gid:5, imgkey:'abcd', pageUrl:''}];
  const links = ['https://exhentai.org/s/face/5-9?x=1', 'https://other.invalid/s/abcd/5-2',
    'https://e-hentai.org/s/aaaa/5-3', 'https://e-hentai.org/s/abcd/5-3',
    'https://exhentai.org/s/abcd/5-3', 'https://exhentai.org/s/abcd/6-4',
    'https://exhentai.org/s/abcd/5-10','javascript:alert(1)'].map(href => ({href,label:' Intro '}));
  expect(chapterLinks(links,pages,9)).toEqual([
    {index:0,page:3,path:'/s/abcd/5-3',text:'Intro'},
    {index:undefined,page:9,path:'/s/face/5-9',text:'Intro'},
  ]);
});

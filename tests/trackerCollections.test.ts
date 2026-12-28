import {test,expect} from 'bun:test';
import {mergeCollections,linkText} from '../src/modules/tracker/collections';
import {favoriteNumber,pickGallery} from '../src/modules/tracker/listOptions';

test('local collections preserve order, normalize gallery keys and ignore invalid entries',()=>{
  const existing=[{key:'77.abc',title:'Original'}];
  const list=mergeCollections(existing,[{key:'77.ABC',title:'Duplicate'},{key:'5.de',title:''},{key:'bad',title:'Broken'}]);
  expect(list).toEqual([...existing,{key:'5.de',title:'5.de'}]);
  expect(existing).toHaveLength(1);
});

test('selection BBCode escapes possible closing tags and preserves the current site',()=>{
  const entries=[{key:'5.de',title:'A[/url]\n B'}];
  expect(linkText(entries,'https://e-hentai.org',true)).toBe('[url=https://e-hentai.org/g/5/de/]A［/url］ B[/url]');
  expect(linkText(entries,'https://exhentai.org',false)).toBe('https://exhentai.org/g/5/de/');
});

test('random gallery selection skips invalid and duplicate keys',()=>{
  expect(pickGallery(['bad'])).toBeUndefined();
  expect(pickGallery(['1.a','1.a','2.b'],()=>0.51)).toBe('2.b');
});

test('local favorite names map by site category ID and skip extra pills',()=>{
  expect(favoriteNumber('location.href="/favorites.php?favcat=9"',0)).toBe(9);
  expect(favoriteNumber('location.href="/favorites.php?x=y&favcat=0"',2)).toBe(0);
  expect(favoriteNumber('',7)).toBe(7);
  expect(favoriteNumber('',10)).toBeNull();
});

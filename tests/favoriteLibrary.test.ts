import { expect, test } from 'bun:test';
import { libraryRows, queryLibrary, readLibrary, type LibraryItem } from '../src/modules/favExport/library';

function favorite(gid: number, title: string): LibraryItem {
  return { gid, title, token:'123456789a', category:'Manga', uploader:'Alice', pages:10, rating:null,
    dateUploaded:'2025-01-01', dateFavorited:null, favcatTitle:null, favnote:null, tags:{artist:['One','Two']} };
}

function file(...favorites: LibraryItem[]) {
  return JSON.stringify({source_script:'exhentai-suite', count:favorites.length, favorites});
}

test('library accepts ExDeck exports, ignores repeated gids and rejects unsafe identifiers and broken tags', () => {
  const item = favorite(1,'One');
  expect(readLibrary(file(item,item))).toEqual([item]);
  expect(() => readLibrary(file({...item, token:'../../bad'}))).toThrow();
  expect(() => readLibrary(file({...item, gid:-1}))).toThrow();
  expect(() => readLibrary(file({...item, tags:{ artist: 'string' as unknown as string[] }}))).toThrow();
  expect(() => readLibrary('{}')).toThrow();
});

test('metadata comparison distinguishes added, changed, previous only and similar titles without deleting editions', () => {
  const a = favorite(1,'Title');
  const b = favorite(2,'Other');
  const c = favorite(3,'Ｔitle [Digital]');
  const d = favorite(4,'Last');
  const rows = libraryRows([a,b,c],[{...a,pages:9},{...b,tags:{artist:['Two','One']}},d]);
  expect(rows.map(r => r.change)).toEqual(['changed','same','added','missing']);
  expect(queryLibrary(rows,'','versions','title').map(r => r.item.gid)).toEqual([1,3]);
  expect(queryLibrary(rows,'','missing','title')[0]?.item).toBe(d);
  expect(libraryRows([a])[0]?.change).toBe('same');
});

test('search combines uploader, namespace and title, ordering by date and rating leaves unknowns at the end', () => {
  const a = favorite(1,'Title');
  const b = {...favorite(2,'Other'),rating:4,dateUploaded:'2024-01-01',dateFavorited:'2025-03-01'};
  const rows = libraryRows([a,b]);
  expect(queryLibrary(rows,'ALICE artist:one Ｔitle','','title').map(r => r.item)).toEqual([a]);
  expect(queryLibrary(rows,'','','rating')[0]?.item).toBe(b);
  expect(queryLibrary(rows,'','','uploaded')[0]?.item).toBe(a);
  expect(queryLibrary(rows,'','','favorited')[0]?.item).toBe(b);
  expect(rows[0]?.item).toBe(a);
});

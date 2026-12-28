import { test, expect } from 'bun:test';
import { unzipSync, strFromU8 } from 'fflate';
import { textChapters } from '../src/modules/reader/chapters';
import { pageRange, buildArchive, MAX_ARCHIVE_BYTES, imageExtension, archiveFilename } from '../src/modules/reader/archive';
import { extractFilename } from '../src/modules/reader/parser';

test('numbered comment fallback only offers known pages and ignores isolated numbers',()=>{
  const pages=[1,3,7].map(page=>({page,gid:42,imgkey:'ab',pageUrl:''}));
  expect(textChapters(['1. Lone title','001: 第一章\n3 - Second\n3. Duplicate\n7: Ending\n8: Missing'],pages,8))
    .toEqual([{page:1,index:0,path:'/s/ab/42-1',text:'第一章'},{page:3,index:1,path:'/s/ab/42-3',text:'Second'},
      {page:7,index:2,path:'/s/ab/42-7',text:'Ending'}]);
  expect(textChapters(['1: Solo','3: Another comment'],pages,8)).toEqual([]);
});

test('file labels and export names avoid remote queries and directory separators',()=>{
  expect(extractFilename('Page 17: 001.GIF')).toBe('001.GIF');
  expect(extractFilename('https://cdn.example/path/photo%201.jpg?key=private')).toBe('photo 1.jpg');
  expect(extractFilename('page 1')).toBeUndefined();
  expect(archiveFilename('A/B:C?')).toBe('A_B_C_');
});

test('parse ordered, bounded export pages with exclusions',()=>{
  expect(pageRange('4, 1-3, 3, !2',1,4)).toEqual([1,3,4]);
  for(const s of ['0','5-2','8','1,!1','1,', '7x','']) expect(()=>pageRange(s,1,7)).toThrow();
  expect(()=>pageRange('1-251',1,999)).toThrow();
  expect(()=>pageRange('1',3,20)).toThrow();
});

test('build a readable ZIP with correct media suffix, order and escaped ComicInfo',async()=>{
  const bytes=new Uint8Array([71,73,70,56,57,97]);
  const pages:number[]=[];
  const file=await buildArchive('A & <B>',[1,7],true,async p=>{
    pages.push(p);return new Blob([bytes]);
  },new AbortController().signal,()=>{});
  const data=unzipSync(new Uint8Array(await file.arrayBuffer()));
  expect(pages).toEqual([1,7]);
  expect(Object.keys(data)).toEqual(['000001.gif','000007.gif','ComicInfo.xml']);
  expect(data['000001.gif']).toEqual(bytes);
  const xml=strFromU8(data['ComicInfo.xml']!);
  expect(xml).toContain('A &amp; &lt;B&gt;');
  expect(xml).toContain('<PageCount>2</PageCount>');
  expect(xml).toContain('YesAndRightToLeft');
  expect(()=>imageExtension(new Uint8Array([60,33,68]))).toThrow();
});

test('abort before next archive request and reject oversized input before allocation',async()=>{
  const controller=new AbortController();
  const calls:number[]=[];
  await expect(buildArchive('test',[1,2],false,async p=>{
    calls.push(p); controller.abort(); return new Blob();
  },controller.signal,()=>{})).rejects.toThrow();
  expect(calls).toEqual([1]);
  await expect(buildArchive('test',[1],false,async()=>({size:MAX_ARCHIVE_BYTES+1}) as Blob,
    new AbortController().signal,()=>{})).rejects.toThrow('size');
});

import { nextGif } from '../src/modules/reader/parser';
import { queueKeys } from '../src/modules/reader/archiveQueue';
import { comicInfo } from '../src/modules/reader/archive';

test('GIF jumps wrap in known metadata, skip current, and prefer original format over filename',()=>{
  const entry={gid:1,page:1,imgkey:'ab',pageUrl:''};
  const pages=[{...entry,filename:'pic.GIF'}, {...entry,filename:'old.gif',originalType:'png'}, {...entry,originalType:'gif'}];
  expect(nextGif(pages,0)).toBe(2);
  expect(nextGif(pages,2)).toBe(0);
  expect(nextGif(pages.slice(0,2),0)).toBe(-1);
  expect(nextGif([],0)).toBe(-1);
});

test('queue normalizes IDs, preserves order and ignores free-form URLs and malformed input',()=>{
  expect(queueKeys(['003.AA',null,'https://example.org','3.aa','4.bb',{},'0.ab','5.'+'a'.repeat(65)])).toEqual(['3.aa','4.bb']);
  expect(queueKeys('x')).toEqual([]);
});

test('edited ComicInfo fields stay plain text and cannot inject elements',()=>{
  const xml=comicInfo('Book',[8],false,{series:'A & B',writer:'<bad>',summary:' '});
  expect(xml).toContain('<Series>A &amp; B</Series><Writer>&lt;bad&gt;</Writer>');
  expect(xml).not.toContain('<Summary>');
  expect(xml).toContain('<Page Image="0" Bookmark="8"/>');
});

test('batch boundary retries after failure and yields 250 ordered pages with a complete manifest',async()=>{
  const pages=Array.from({length:250},(_,i)=>i+1);
  const bytes=new Blob([new Uint8Array([71,73,70,56,57,97])]);
  const signal=new AbortController().signal;
  let last=0;
  await expect(buildArchive('First',[...pages,251],false,async()=>bytes,signal,()=>{})).rejects.toThrow('range');
  await expect(buildArchive('First',pages,false,async page=>{
    last=page;
    if(page===173)throw Error('interrupted');
    return bytes;
  },signal,()=>{})).rejects.toThrow('interrupted');
  expect(last).toBe(173);
  const archive=await buildArchive('Retry',pages,false,async()=>bytes,signal,()=>{});
  const files=unzipSync(new Uint8Array(await archive.arrayBuffer()));
  expect(Object.keys(files)).toHaveLength(251);
  expect(Object.keys(files)[249]).toBe('000250.gif');
  expect(strFromU8(files['ComicInfo.xml']!)).toContain('<PageCount>250</PageCount>');
});

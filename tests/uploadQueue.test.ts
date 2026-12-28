import { test, expect } from 'bun:test';
import { defaults, planBatches, uploadGallery, compareUploaded, readCheckpoint, selectionSignature } from '../src/modules/shadcnSite/uploadPlan';
import { estimateReward, parseReward } from '../src/modules/shadcnSite/bountySort';

test('uploader redirects drafts to ulgid and sanitizes hyphens without merging collisions',()=>{
  const gallery=uploadGallery(new URLSearchParams('ulgid=123&added=1'));
  expect(gallery).toBe('123');
  expect(uploadGallery(new URLSearchParams('gid=123'))).toBe(gallery);
  const draft={...defaults,signature:'a'.repeat(64),created:100,batch:0,gallery:uploadGallery(new URLSearchParams('act=new'))};
  expect(readCheckpoint(JSON.stringify(draft),gallery,110)).toEqual(draft);
  expect(compareUploaded(['test-01.png','test-02.png'],['test_01.png'])).toEqual(['match','unseen']);
  expect(compareUploaded(['a-b.png','a_b.png'],['a_b.png'])).toEqual(['ambiguous','ambiguous']);
  expect(compareUploaded(['a-b.png'],['a_b.png','a-b.png'])).toEqual(['ambiguous']);
});

const file = (name:string,mb:number,lastModified = 0) => ({name,size:mb*1_000_000,lastModified});
const files = [file('p10.png',5),file('p2.png',4,1),file('p1.png',6,2)];

test('upload plan respects both limits and keeps source selection intact',()=>{
  const batches = planBatches(files,{order:'name',count:2,mb:10});
  expect(batches).toEqual([[files[2]!,files[1]!],[files[0]!]]);
  expect(planBatches(files,{order:'reverse',count:1,mb:10})).toHaveLength(3);
  expect(planBatches(files,{order:'original',count:3,mb:8})).toHaveLength(3);
  expect(planBatches(files,{order:'modified',count:2000,mb:500}).flat()).toEqual(files);
  expect(files[0]!.name).toBe('p10.png');
});

test('refuse impossible upload plans and invalid limits',()=>{
  for (const patch of [{count:0},{count:1.5},{mb:501},{mb:NaN},{mb:4}]) {
    expect(()=>planBatches(files,{...defaults,...patch})).toThrow();
  }
  expect(()=>planBatches([file('empty',0)],defaults)).toThrow();
  expect(()=>planBatches(Array(2001).fill(files[0]),defaults)).toThrow();
});

test('checkpoint distinguishes file selection, ordering, title and gallery and expires',async()=>{
  const signature = await selectionSignature(files,'Title');
  expect(signature).not.toBe(await selectionSignature(files.slice().reverse(),'Title'));
  expect(signature).not.toBe(await selectionSignature(files,'Another title'));
  expect(signature).not.toBe(await selectionSignature([file('p10.png',4),...files.slice(1)],'Title'));
  const check = { ...defaults,signature,gallery:'123',created:123,batch:1 };
  const raw = JSON.stringify(check);
  expect(raw).not.toContain('p10.png');
  expect(readCheckpoint(raw,'123',124)).toEqual(check);
  expect(readCheckpoint(raw,'456',124)).toBeNull();
  expect(readCheckpoint(raw,'123',122)).toBeNull();
  expect(readCheckpoint(raw,'123',86400123)).toBeNull();
  expect(readCheckpoint('{','123',124)).toBeNull();
  expect(readCheckpoint(JSON.stringify({...check,batch:-1}),'123',124)).toBeNull();
});

test('bounty prices preserve exact units and reject malformed amounts, missing or overflow quotes',()=>{
  expect(parseReward('950,000 Credits + 1,181 Hath')).toEqual({credits:950000,hath:1181});
  expect(parseReward('1 Credit')).toEqual({credits:1,hath:0});
  expect(parseReward('1 Hath')).toEqual({credits:0,hath:1});
  expect(parseReward('2 Hath + 1 Hath')).toBeNull();
  expect(parseReward('5,2 Credits')).toBeNull();
  expect(parseReward('3 GP')).toBeNull();
  expect(estimateReward({credits:300,hath:2},500)).toBe(1300);
  expect(estimateReward({credits:300,hath:2})).toBeNull();
  expect(estimateReward({credits:0,hath:Number.MAX_SAFE_INTEGER},2)).toBeNull();
});

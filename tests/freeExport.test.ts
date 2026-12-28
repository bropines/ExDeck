import { expect, test } from 'bun:test';
import { unzipSync } from 'fflate';
import { exportZipParts, freePages, freeTarget } from '../src/modules/reader/freeExport';
import type { GallerySource } from '../src/modules/reader/gallerySource';

test('free export only visits the requested gallery origin and first thumbnail sheet', () => {
  for (const host of ['e-hentai.org', 'exhentai.org']) {
    const url = new URL('https://' + host + '/g/17/aabbcc/?p=2#c7');
    expect(freeTarget(url)).toEqual({gid:17,token:'aabbcc',url:url.origin+'/g/17/aabbcc/'});
  }
  for (const raw of ['https://e-hentai.org.example/g/17/aa/', 'http://exhentai.org/g/17/aa/',
    'https://exhentai.org/fullimg/17/1/', 'https://exhentai.org/g/17/aa/extra'])
    expect(() => freeTarget(new URL(raw))).toThrow('gallery');
});

test('free ranges are absolute and independent of ZIP partition size', () => {
  expect(freePages('', 508)).toHaveLength(508);
  expect(freePages('1-3, !2, 508', 508)).toEqual([1,3,508]);
  expect(() => freePages('2-509', 508)).toThrow('range');
});

function fakeSource(calls:number[]): GallerySource {
  return {
    title:'Test', gid:'17', total:251, cachedPages:async()=>[],
    get:async (n, original) => {
      expect(original).toBe(false);
      calls.push(n);
      return new Blob([new Uint8Array([255,216,255,224,n])]);
    },
  };
}

test('export splits ZIP parts while keeping global numbering, without refetch or originals', async () => {
  const calls:number[] = [];
  const parts:Blob[] = [];
  const pages = freePages('',251);
  await exportZipParts(fakeSource(calls), pages, false, new AbortController().signal,
    async()=>{},()=>{}, archive=>parts.push(archive));
  expect(parts).toHaveLength(2);
  expect(calls).toEqual(pages);
  const tail = unzipSync(new Uint8Array(await parts[1]!.arrayBuffer()));
  expect(tail['000251.jpg']?.at(-1)).toBe(251);
});

test('pause blocks the next image and cancellation prevents ZIP handoff', async () => {
  const calls:number[] = [];
  const control = new AbortController();
  let wake!:()=>void;
  const gate = new Promise<void>(resolve => { wake = resolve; });
  let reached!:()=>void;
  const paused = new Promise<void>(resolve => { reached = resolve; });
  const job = exportZipParts(fakeSource(calls), [1,2], false, control.signal,
    async()=>{if(calls.length){reached(); await gate;}}, ()=>{}, ()=>{throw Error('unexpected save');});
  await paused;
  expect(calls).toEqual([1]);
  control.abort(Error('cancel'));
  wake();
  await expect(job).rejects.toThrow('cancel');
  expect(calls).toEqual([1]);
});

import { expect, test } from 'bun:test';
import { pageRange } from '../src/modules/reader/archive';
import { downloadFolder, folderName } from '../src/modules/reader/folderDownload';
import type { GallerySource } from '../src/modules/reader/gallerySource';

const gif = new Blob([new Uint8Array([71, 73, 70, 56, 57, 97])]);
const jpg = new Blob([new Uint8Array([255, 216, 255, 224])]);
const source: GallerySource = {
  gid: '123', title: 'Book', total: 4, cachedPages: async () => [],
  get: async page => page === 1 ? gif : jpg,
};
const idle = async () => {};
const signal = new AbortController().signal;

function fakeDisk() {
  const files = new Map<string, Blob>();
  const handle = {
    name: folderName(source, false),
    keys: async function* () { yield* files.keys(); },
    getFileHandle: async (name: string, opts?: {create?: boolean}) => {
      if (!files.has(name)) {
        if (!opts?.create) throw new DOMException('missing', 'NotFoundError');
        files.set(name, new Blob());
      }
      return {
        getFile: async () => files.get(name),
        createWritable: async () => {
          let data: Blob;
          return {
            write: async (blob: Blob) => { data = blob; },
            close: async () => { files.set(name, data); },
          };
        },
      };
    },
  };
  const folders: string[] = [];
  const parent = {
    name: 'Downloads',
    getDirectoryHandle: async (name: string) => { folders.push(name); return handle; },
  };
  return { files, folders, dir: handle as unknown as FileSystemDirectoryHandle,
    parent: parent as unknown as FileSystemDirectoryHandle };
}

test('folder ranges support whole galleries and exclusions without raising ZIP limits', () => {
  expect(pageRange('1-1200,!2,1', 1, 1200, 1200)).toHaveLength(1199);
  expect(() => pageRange('1-1200', 1, 1200)).toThrow('range');
  expect(() => pageRange('1-1201', 1, 1200, 1200)).toThrow('range');
});

test('directory names stay safe and separate originals and reader copies', () => {
  const name = folderName({ gid: '99', title: 'CON.:/\\' + '人'.repeat(200) }, true);
  expect(name).toStartWith('_CON.');
  expect(name).not.toMatch(/[\\/:]/);
  expect(new TextEncoder().encode(name).length).toBeLessThan(255);
  expect(name).toEndWith('[99] Original');
  expect(folderName(source, false)).toBe('Book [123] Reader');
  expect(() => folderName({ gid: '../', title: 'Bad' }, true)).toThrow();
});

test('originals use a separate folder and preserve media bytes and source numbering', async () => {
  const disk = fakeDisk();
  const calls: number[] = [];
  const stats = await downloadFolder({ ...source, total: 1200, get: async (n, original) => {
    expect(original).toBe(true);
    calls.push(n);
    return n === 1 ? gif : jpg;
  } }, disk.parent, [1, 1100], true, signal, () => {}, idle);
  expect(calls).toEqual([1, 1100]);
  expect(disk.folders).toEqual(['Book [123] Original']);
  expect(disk.files.get('0001.gif')).toBe(gif);
  expect(disk.files.get('1100.jpg')).toBe(jpg);
  expect(stats).toEqual({ page: 1100, done: 2, reused: 0, bytes: gif.size + jpg.size });
});

test('reopening the destination after a failure resumes from the first missing page', async () => {
  const disk = fakeDisk();
  const calls: number[] = [];
  const run = () => downloadFolder({ ...source, get: async n => {
    calls.push(n);
    if (calls.length === 2) throw Error('network');
    return jpg;
  } }, disk.dir, [1, 2, 4], false, signal, () => {}, idle);
  await expect(run()).rejects.toThrow('network');
  expect([...disk.files.keys()]).toEqual(['001.jpg']);
  expect((await run()).reused).toBe(1);
  expect(calls).toEqual([1, 2, 2, 4]);
  expect([...disk.files.keys()]).toEqual(['001.jpg', '002.jpg', '004.jpg']);
  expect(disk.folders).toHaveLength(0);
});

test('pause between files and abort while fetching cannot commit another page', async () => {
  const disk = fakeDisk();
  const ctrl = new AbortController();
  let wake!: () => void;
  const paused = new Promise<void>(resolve => { wake = resolve; });
  let reached!: () => void;
  const first = new Promise<void>(resolve => { reached = resolve; });
  const run = downloadFolder({ ...source, get: async n => {
    if (n === 2) ctrl.abort();
    return jpg;
  } }, disk.dir, [1, 2], false, ctrl.signal, state => { if (state.done === 1) reached(); },
  () => disk.files.size ? paused : idle());
  await first;
  expect([...disk.files.keys()]).toEqual(['001.jpg']);
  wake();
  await expect(run).rejects.toThrow();
  expect([...disk.files.keys()]).toEqual(['001.jpg']);
});

test('reject HTML responses, corrupt files and concurrent writes without overwriting', async () => {
  const disk = fakeDisk();
  const html = new Blob(['<html>']);
  const run = (get: GallerySource['get']) =>
    downloadFolder({ ...source, get }, disk.dir, [1], false, signal, () => {}, idle);
  await expect(run(async () => html)).rejects.toThrow('image');
  expect(disk.files.size).toBe(0);
  await expect(run(async () => { disk.files.set('001.gif', html); return gif; })).rejects.toThrow('conflict');
  await expect(run(async () => gif)).rejects.toThrow('conflict');
  expect(disk.files.get('001.gif')).toBe(html);
});

import {test,expect} from 'bun:test';
import {rankEdition} from '../src/modules/shadcnSite/editionRank';
import {sourceIds} from '../src/modules/shadcnSite/libraryIndex';
import {loopback,imageUrl} from '../src/modules/imageClients';
const work={titles:['[Group] Example Ch. 1','作品第1話'],tags:{artist:['An Author'],language:['japanese']},pages:22};
test('edition hints distinguish adjacent chapters and same titles across languages',()=>{
  const variant={...work,titles:['作品第1話 [English]'],tags:{artist:['An Author'],language:['english']}};
  expect(rankEdition(work,variant).label).toBe('Possible translation');
  expect(rankEdition(work,{...variant,titles:['作品第2話']}).label).toBe('Same series');
  const unrelated=rankEdition(work,{...variant,titles:['Another work']});
  expect(unrelated.score).toBeLessThan(rankEdition(work,variant).score);
  expect(unrelated.label).toBe('Other results');
});
test('index uses source IDs only and ignores lookalike domains',()=>{
  const arcid='a'.repeat(40);
  expect(sourceIds(JSON.stringify([{arcid,tags:'source:https://exhentai.org/g/123/abc/, source:e-hentai.org/g/123/def/'},{arcid,tags:'source:https://exhentai.org.invalid/g/4/abc/'}]))).toEqual(['123']);
});
test('reader sends only supported image URLs to local clients',()=>{
  expect(loopback('http://127.0.0.1:6800/')).toBe('http://127.0.0.1:6800');
  expect(()=>loopback('https://localhost.example.com')).toThrow();
  expect(()=>imageUrl('http://127.0.0.1/a')).toThrow();
  expect(imageUrl('https://a.hath.network/file')).toBe('https://a.hath.network/file');
});

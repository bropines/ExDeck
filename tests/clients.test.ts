import { expect, test } from 'bun:test';
import { serviceOrigin, productIds, stoppedTorrent, archiveHits } from '../src/core/clients';

test('client origins are optional and reject credentials, remote HTTP and custom paths',()=>{
  expect(serviceOrigin('')).toBe('');
  expect(serviceOrigin('http://127.0.0.1:8080/')).toBe('http://127.0.0.1:8080');
  expect(serviceOrigin('https://library.example')).toBe('https://library.example');
  for(const s of ['http://lan.example','https://user:pass@library.example','https://example/api','javascript:alert(1)','http://localhost.example']) {
    expect(()=>serviceOrigin(s)).toThrow();
  }
});
test('extract unique product IDs from mixed text',()=>{
  expect(productIds('RJ01645642 / rj01645642 （ＢＪ１２３４５６） XRJ123456 RJ123456789')).toEqual(['RJ01645642','BJ123456']);
});
test('only stopped bare hash magnets and validated library ids',()=>{
  const hash = 'a'.repeat(40);
  expect(()=>stoppedTorrent(hash+'&tr=foo')).toThrow();
  const data = stoppedTorrent(hash);
  expect(data.get('urls')).toBe('magnet:?xt=urn:btih:'+hash);
  expect(data.get('stopped')).toBe('true');
  expect(data.get('paused')).toBe('true');
  expect(archiveHits(JSON.stringify({data:[{arcid:hash,title:'A'},{arcid:'//test',title:'B'}]}))).toEqual([{id:hash,title:'A'}]);
});

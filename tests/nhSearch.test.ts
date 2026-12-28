import { expect, test } from 'bun:test';
import { nhCards, nhSearchUrl } from '../src/modules/shadcnSite/nhSearch';

test('nhentai requests keep the entire query in a single parameter', () => {
  const q = '日本語 + &x=1#test';
  const url = new URL(nhSearchUrl(q));
  expect(url.origin + url.pathname).toBe('https://nhentai.net/search/');
  expect([...url.searchParams]).toEqual([['q',q]]);
});

test('nhentai cards are deduplicated and restricted to canonical gallery and thumbnail URLs', () => {
  const card = {href:'/g/123/',title:' Test ',cover:'//t1.nhentai.net/galleries/12345/thumb.webp'};
  expect(nhCards([card,{...card,href:'https://nhentai.net/g/123'}])).toEqual([
    {title:'Test',href:'https://nhentai.net/g/123/',cover:'https:'+card.cover},
  ]);
  for (const href of ['javascript:alert(1)','https://nhentai.net@other.org/g/123/','/g/123?q=x','/g/x/']) {
    expect(nhCards([{...card,href}])).toEqual([]);
  }
  for (const cover of ['http:'+card.cover,'//t1.nhentai.net.evil.org/galleries/123/thumb.jpg',
    '//t.nhentai.net/galleries/1/cover.svg','//t.nhentai.net/galleries/123/thumb.jpg?track=1']) {
    expect(nhCards([{...card,cover}])[0]?.cover).toBe('');
  }
});

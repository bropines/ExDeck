import {test,expect} from 'bun:test';
import {auctionDeadline,karmaAddress,topicAllowed} from '../src/modules/enhancer/forum';
import {compareUploaded,compareUploads} from '../src/modules/shadcnSite/uploadPlan';

test('only forum profiles with numeric member ids have karma links',()=>{
  expect(karmaAddress('https://forums.e-hentai.org/index.php?x=3&showuser=42')).toBe('https://e-hentai.org/dmspublic/karma.php?u=42');
  for(const link of ['https://evil.org/?showuser=42','?showuser=abc','?showuser=0','?showuser=1%262'])
    expect(karmaAddress(link)).toBe('');
});

test('only explicit and unambiguous UTC or offset dates produce countdowns',()=>{
  const text='Auction ends 2026-03-20 23:45 UTC+2';
  expect(auctionDeadline(text)).toBe(Date.UTC(2026,2,20,21,45));
  expect(auctionDeadline('2026-03-20T23:45:00-03:30')).toBe(Date.UTC(2026,2,21,3,15));
  for (const bad of [text+' '+text,'2026-03-20 23:45','2026-02-29 10:00 UTC','2026-02-13 12:00 UTC+99'])expect(auctionDeadline(bad)).toBeNull();
});

test('topic filters are literal and exclusions take precedence',()=>{
  expect(topicAllowed('A [B]',['[b]'],[])).toBe(true);
  expect(topicAllowed('A [B]',['[b]'],['a'])).toBe(false);
  expect(topicAllowed('A [B]',['.*'],[])).toBe(false);
});

test('server verification only suggests unique exact file name matches',()=>{
  expect(compareUploaded(['1.jpg','2.jpg','3.jpg','4.jpg','4.jpg','5.ZIP','6.jpg'],
    ['1.jpg','2.jpg','2.jpg','4.jpg','5.ZIP','6.JPG'])).toEqual(['match','ambiguous','unseen','ambiguous','ambiguous','ambiguous','unseen']);
});
test('upload sort supports dated and series-first naming',()=>{
  const a='2026_12_10_abc_p2.png',b='2026-1-3_abc_p10.png',c='2026-1-3_efg_p1.png';
  expect([a,b,c].sort((x,y)=>compareUploads(x,y,'series'))).toEqual([a,b,c]);
  expect([a,b,c].sort((x,y)=>compareUploads(x,y,'dated'))).toEqual([b,c,a]);
});

import {test, expect} from 'bun:test';
import {externalRank} from '../src/modules/shadcnSite/moreNav';

test('external navigation has one order across theme and enhancer mount sequences',()=>{
  for(const [upload,target] of [['upld.exhentai.org','e-hentai.org'],['upld.e-hentai.org','exhentai.org']] as const){
    const fixed=[upload,target,'forums.e-hentai.org','ehwiki.org','hentaiverse.org','mirror.onion'];
    for(const links of [[...fixed].reverse(),[...fixed.slice(3),...fixed.slice(0,3)]]){
      expect(links.sort((a,b)=>externalRank(a)-externalRank(b))).toEqual(fixed);
    }
  }
});
import {ordered,reorder} from '../src/modules/shadcnSite/navOrder';
import {dayKey,monthGrid} from '../src/modules/shadcnSite/calendar';
test('reorder preserves missing tabs and keeps defaults immutable',()=>{
 const original=['a','b','c'];
 const saved=reorder(['a','tor','b','c'],original,'c','a');
 expect(ordered(original,saved,x=>x)).toEqual(['c','a','b']);
 expect(saved).toContain('tor');
 expect(original).toEqual(['a','b','c']);
 expect(reorder([],original,'a','c')).toEqual(['b','c','a']);
});
test('calendar starts Monday and handles leap days',()=>{
 const grid=monthGrid(2024,1);
 expect(grid[0]?.getDay()).toBe(1);
 expect(grid.map(dayKey)).toContain('2024-02-29');
 expect(grid).toHaveLength(42);
});

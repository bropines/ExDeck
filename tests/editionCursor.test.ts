import {test,expect} from 'bun:test';
import {nextEditionCursor} from '../src/modules/shadcnSite/editions';
test('edition pagination only extracts numeric cursors from the current host',()=>{
 const origin='https://exhentai.org';
 expect(nextEditionCursor('/?next=123&f_search=unused',origin)).toBe('123');
 for(const url of ['//example.org/?next=123','/?next=-1','/?next=1%262','/g/?next=1',null])
   expect(nextEditionCursor(url,origin)).toBe('');
});

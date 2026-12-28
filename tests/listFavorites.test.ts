import {test,expect} from 'bun:test';
import {favoritePayload} from '../src/modules/enhancer/listFavorites';
test('favorites only sends selected unique ids and action',()=>{
  const move=favoritePayload(['12.abc','13.def','12.abc'],'fav9');
  expect(move.getAll('modifygids[]')).toEqual(['12','13']);
  expect(move.get('ddact')).toBe('fav9');
  expect(favoritePayload(['12.abc'],'delete').get('ddact')).toBe('delete');
});
test('favorites rejects empty selection, malformed keys and unknown actions',()=>{
  expect(()=>favoritePayload([],'delete')).toThrow();
  expect(()=>favoritePayload(['12.abc','bad'],'delete')).toThrow();
  expect(()=>favoritePayload(['12.abc'],'fav10')).toThrow();
});

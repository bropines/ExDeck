import { expect, test } from 'bun:test';
import { favoriteTagStats } from '../src/modules/favExport/tagStats';

test('favorite stats count galleries once and preserve namespace distinctions', () => {
  expect(favoriteTagStats([{tags:{artist:['Name','name'], group:['name']}}, {tags:{}},
    {tags:{artist:['NAME']}}])).toEqual({tagged:2,ranks:[['artist:name',2],['group:name',1]]});
  expect(favoriteTagStats([])).toEqual({tagged:0,ranks:[]});
});

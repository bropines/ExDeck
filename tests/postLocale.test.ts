import { test, expect } from 'bun:test';
import { postText } from '../src/modules/siteLocale/post';
import { translateLabel } from '../src/modules/siteLocale/labels';

test('category names and user data stay in their original form', () => {
  for (const name of ['Doujinshi','Manga','Artist CG','Game CG','Western','Non-H','Image Set','Cosplay','Asian Porn','Misc']) {
    expect(translateLabel(name)).toBe(name);
  }
  expect(postText(' language: ',true)).toBe(' язык: ');
  expect(postText('artist:',true)).toBe('автор:');
  expect(postText('female:mind control',true)).toBeUndefined();
  expect(postText('artist',false)).toBeUndefined();
  expect(postText('Title 69 pages',false)).toBeUndefined();
});
test('post page count agrees with the number', () => {
  for (const [n, unit] of [[1,'страница'],[22,'страницы'],[69,'страниц'],[111,'страниц'],[114,'страниц'],[121,'страница']]) {
    expect(postText(n + ' pages',false)).toBe(n + ' ' + unit);
  }
});

import { describe, test, expect } from 'bun:test';
import { activeRules, appendTags, compareTags, dictionaryEntries, findTranslations, tagKey } from '../src/modules/tagSuggest/localTags';
import { extractActiveToken, formatTagForSearch } from '../src/modules/tagSuggest/parser';

describe('local tag tools',()=>{
  const rule={key:'language:russian',weight:20,color:'#60a5fa'};
  const state={active:'A',sets:[{name:'A',rules:[rule]},{name:'B',rules:[]}]};
  const rules=activeRules(state);
  test('selected set drives weights and can be turned off',()=>{
    expect(rules.get(rule.key)).toEqual(rule);
    expect(activeRules({...state,active:'B'}).size).toBe(0);
    expect(activeRules({...state,active:''}).size).toBe(0);
  });
  test('translated autocomplete preserves namespace, operator and exact canonical title',()=>{
    const token=extractActiveToken('-l:русс',7);
    const matches=findTranslations(token.term,token.namespace,rules);
    expect(matches[0]).toEqual({ns:'language',tn:'russian'});
    expect(formatTagForSearch(matches[0]!.ns,matches[0]!.tn,token.operator)).toBe('-language:russian$');
    expect(findTranslations('очки','male',rules)).toEqual([{ns:'male',tn:'glasses'}]);
    expect(findTranslations('рус','',rules,{'other:test':'Русский','language:russian':'Русский'})[0]?.ns).toBe('language');
  });
  test('validates imported entries',()=>{
    expect(dictionaryEntries({'OTHER:Full   COLOR':' Цвет '})).toEqual({'other:full color':'Цвет'});
    for (const data of [null, [],{a:1},{'language:russian':' '},{'other:a" language:x':'a'},JSON.parse('{"__proto__":"bad"}')]) {
      expect(()=>dictionaryEntries(data)).toThrow();
    }
    expect(tagKey('other:tag, artist:foo')).toBe('');
  });
  test('comparison removes duplicates and keeps namespaces distinct',()=>{
    expect(compareTags(['male:glasses','female:glasses','male:glasses'],['female:glasses','other:original'])).toEqual({
      missing:['male:glasses'],extra:['other:original'],common:['female:glasses']});
  });
  test('note keeps user text and fits full weighted tags only',()=>{
    const tags=['other:original',rule.key,rule.key];
    const {value,skipped}=appendTags('note',tags,rules,24);
    expect(value).toBe('note, language:russian');
    expect(skipped).toBe(1);
    expect(appendTags(value,tags,rules).value).toBe('note, language:russian, other:original');
  });
});

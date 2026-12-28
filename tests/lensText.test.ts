import { expect, test } from 'bun:test';
import { correctedBlocks, correctedOcr, ocrParagraphs, transcript } from '../src/modules/reader/lensText';
import type { LensResult } from '../src/vendor/lens/types';

const answer: LensResult = {
  contentLanguage:'ja',
  ocr:[['一', '二'], ['三']].map(lines => ({
    writingDirection:2, geometry:null, lines:lines.map(text => ({text, words:[],geometry:null})),
  })),
  blocks:[{translation:'One', sourceLang:'ja', targetLang:'en', geometry:null, lines:[], alignment:0, writingDirection:0}],
  edits:{0:{text:'First',scale:1.2}},
  ocrEdits:{1:'参'},
};

test('OCR correction uses separate paragraph indices and keeps line breaks', () => {
  expect(ocrParagraphs(answer)).toEqual(['一\n二', '三']);
  expect(correctedOcr(answer, ['壱'])).toEqual({0:'壱',1:'参'});
  expect(correctedOcr(answer, ['一\n二', '三'])).toBeUndefined();
  expect(correctedOcr({...answer,blocks:[]}, ['', '三'])).toEqual({0:''});
  expect(answer.ocrEdits).toEqual({1:'参'});
});
test('translation reset keeps style and leaves OCR untouched', () => {
  expect(correctedBlocks(answer,['One'])).toEqual({0:{scale:1.2}});
  expect(correctedBlocks(answer,['1'])).toEqual({0:{text:'1',scale:1.2}});
  expect(answer.edits?.[0]?.text).toBe('First');
});
test('plain text export skips blank paragraphs and preserves Unicode', () => {
  expect(transcript(['一\n二','', '  ', 'три'])).toBe('一\n二\n\nтри');
  expect(transcript([])).toBe('');
});

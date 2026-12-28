import { expect, test } from 'bun:test';
import { hsvToRgb, rgbToHsv } from '../src/ui/colorWheel';

test('wheel hue runs clockwise from red, with white at its centre', () => {
  expect(hsvToRgb(0, 1, 1)).toEqual([255, 0, 0]);
  expect(hsvToRgb(120, 1, 1)).toEqual([0, 255, 0]);
  expect(hsvToRgb(240, 1, 1)).toEqual([0, 0, 255]);
  expect(hsvToRgb(70, 0, 1)).toEqual([255, 255, 255]);
  expect(hsvToRgb(70, 1, 0)).toEqual([0, 0, 0]);
});

test('RGB survives moving between the wheel and numeric controls', () => {
  for (const [r,g,b] of [[0,0,0],[128,128,128],[244,114,182],[7,42,19],[15,9,142],[255,255,255]] as const) {
    const { h,s,v } = rgbToHsv(r,g,b);
    expect(hsvToRgb(h,s,v)).toEqual([r,g,b]);
  }
});

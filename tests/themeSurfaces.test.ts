import { expect, test } from 'bun:test';
import { luminance, parseHex } from '@/ui/kit';
import {
  backdropBackground, paletteCss, paletteTokens, SHADCN_ACCENT_IDS, SHADCN_BACKDROP_IDS,
  SHADCN_PRESET_IDS,
} from '@/modules/shadcnSite/palette';

test('all presets keep raised cards, status text, links and primary controls readable', () => {
  for (const preset of SHADCN_PRESET_IDS) for (const accent of SHADCN_ACCENT_IDS) {
    const tokens = paletteTokens({ preset, accent, radius: 'default' });
    const value = (name: string) => tokens['--ehx-' + name]!;
    const light = (name: string) => luminance(parseHex(value(name))!) + 0.05;
    const contrast = (fg: string, bg: string) => Math.max(light(fg) / light(bg), light(bg) / light(fg));
    const layers = ['background', 'card', 'layer-1', 'layer-2', 'layer-3'];
    expect(new Set(layers.map(value)).size).toBe(layers.length);
    for (const bg of [...layers, 'secondary']) {
      expect(contrast('ring', bg)).toBeGreaterThanOrEqual(3);
      for (const fg of ['foreground','muted-foreground','link','status-good','status-bad','status-info','status-warn']) {
        expect(contrast(fg, bg), `${preset}/${accent} ${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(contrast('primary-foreground', 'primary')).toBeGreaterThanOrEqual(4.5);
    expect(contrast('accent-foreground', 'accent')).toBeGreaterThanOrEqual(4.5);
  }
});

test('site and preview share local patterns without interfering with the loading cloak', () => {
  const options = { preset: 'slate', accent: 'blue', radius: 'round' } as const;
  const scope = 'html[data-ehx-ui~="shadcn"]';
  const plain = paletteCss(options, scope);
  expect(plain).toEqual(paletteCss({ ...options, backdrop: 'none' }, scope));
  expect(plain).not.toContain('::before');
  expect(plain.match(/--ehx-background:/g)).toHaveLength(1);
  for (const backdrop of SHADCN_BACKDROP_IDS.slice(1)) {
    const background = backdropBackground(backdrop);
    expect(background).toContain('gradient(');
    expect(background).not.toContain('url(');
    expect(background).not.toContain('--ehx-t-');
    const css = paletteCss({ ...options, backdrop }, scope);
    expect(css).toContain(`${scope} body::before`);
    expect(css).toContain(`background: ${background};`);
    expect(css).not.toContain(`${scope}::before`);
  }
});

import { svgEl } from 'pinus-ui-kit';

function iconSvg(
  shapes: ReadonlyArray<
    readonly [keyof SVGElementTagNameMap, Record<string, string | number>]
  >,
): SVGSVGElement {
  const node = svgEl('svg', {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  for (const [tag, attrs] of shapes) {
    node.appendChild(svgEl(tag, attrs));
  }
  return node;
}

export const ICONS = {
  edit: () => iconSvg([['path', { d: 'M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3' }]]),
  keyboard: () => iconSvg([
    ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
    ['path', { d: 'M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8' }],
  ]),
  pause: () => iconSvg([['path', { d: 'M8 5v14M16 5v14', 'stroke-width': 4 }]]),
  double: () =>
    iconSvg([
      ['path', { d: 'M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z' }],
      ['path', { d: 'M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z' }],
    ]),
  offset: () =>
    iconSvg([
      ['path', { d: 'M5 12h14' }],
      ['path', { d: 'M12 5v14' }],
    ]),
  scrollV: () =>
    iconSvg([
      ['rect', { x: 4, y: 3, width: 9, height: 8, rx: 1.5 }],
      ['rect', { x: 4, y: 13, width: 9, height: 8, rx: 1.5 }],
      ['path', { d: 'M18 4v16' }],
      ['path', { d: 'm15 17 3 3 3-3' }],
    ]),
  scrollH: () =>
    iconSvg([
      ['rect', { x: 3, y: 4, width: 8, height: 9, rx: 1.5 }],
      ['rect', { x: 13, y: 4, width: 8, height: 9, rx: 1.5 }],
      ['path', { d: 'M4 18h16' }],
      ['path', { d: 'm17 15 3 3-3 3' }],
    ]),
  translate: () =>
    iconSvg([
      ['path', { d: 'm5 8 6 6' }],
      ['path', { d: 'm4 14 6-6 2-3' }],
      ['path', { d: 'M2 5h12' }],
      ['path', { d: 'M7 2h1' }],
      ['path', { d: 'm22 22-5-10-5 10' }],
      ['path', { d: 'M14 18h6' }],
    ]),
  sliders: () =>
    iconSvg([
      ['line', { x1: 4, y1: 21, x2: 4, y2: 14 }],
      ['line', { x1: 4, y1: 10, x2: 4, y2: 3 }],
      ['line', { x1: 12, y1: 21, x2: 12, y2: 12 }],
      ['line', { x1: 12, y1: 8, x2: 12, y2: 3 }],
      ['line', { x1: 20, y1: 21, x2: 20, y2: 16 }],
      ['line', { x1: 20, y1: 12, x2: 20, y2: 3 }],
      ['line', { x1: 1, y1: 14, x2: 7, y2: 14 }],
      ['line', { x1: 9, y1: 8, x2: 15, y2: 8 }],
      ['line', { x1: 17, y1: 16, x2: 23, y2: 16 }],
    ]),
  wheel: () =>
    iconSvg([
      ['rect', { x: 6, y: 2, width: 12, height: 20, rx: 6 }],
      ['line', { x1: 12, y1: 6, x2: 12, y2: 10 }],
    ]),
  rtl: () =>
    iconSvg([
      ['path', { d: 'm17 2 4 4-4 4' }],
      ['path', { d: 'M3 11v-1a4 4 0 0 1 4-4h14' }],
      ['path', { d: 'm7 22-4-4 4-4' }],
      ['path', { d: 'M21 13v1a4 4 0 0 1-4 4H3' }],
    ]),
  reload: () =>
    iconSvg([
      ['path', { d: 'M21 12a9 9 0 1 1-2.64-6.36' }],
      ['path', { d: 'M21 3v6h-6' }],
    ]),
  external: () =>
    iconSvg([
      ['path', { d: 'M15 3h6v6' }],
      ['path', { d: 'M10 14 21 3' }],
      ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
    ]),
  download: () =>
    iconSvg([
      ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }],
      ['polyline', { points: '7 10 12 15 17 10' }],
      ['line', { x1: 12, y1: 15, x2: 12, y2: 3 }],
    ]),
};

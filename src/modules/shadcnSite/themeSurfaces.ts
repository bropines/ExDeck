import { backdropLayers, luminance, mixHex, parseHex, type PaletteBase } from '@/ui/kit';

// Only built-in patterns. A theme never needs a remote request or custom CSS.
export const SHADCN_BACKDROP_IDS = ['none', 'aurora', 'sunset', 'ocean', 'nebula', 'dots', 'grid'] as const;
export type ShadcnBackdropId = typeof SHADCN_BACKDROP_IDS[number];

export function backdropBackground(id: ShadcnBackdropId): string {
  const layers = backdropLayers({ kind: id }, 'ehx');
  const bg = 'var(--ehx-background)';
  if (!layers) return bg;
  // Keep the kit's patterns in sync with the current site accent in both the
  // settings shadow root and the document, without a second copy of the palette.
  const pattern = layers.replaceAll('--ehx-t-accent', '--ehx-primary')
    .replaceAll('--ehx-t-text', '--ehx-foreground');
  const veil = `color-mix(in srgb, ${bg} 40%, transparent)`;
  return `linear-gradient(${veil},${veil}),${pattern},${bg}`;
}

export function backdropCss(scope: string, id: ShadcnBackdropId = 'none'): string {
  if (id === 'none') return '';
  // html::before is reserved for the loading cloak. Keep the pattern fixed
  // even on mobile engines that ignore background-attachment: fixed.
  return `@media screen and (forced-colors: none) {
    ${scope} body { background-color: transparent; }
    ${scope} body::before {
      content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
      background: ${backdropBackground(id)};
    }
  }`;
}

const brightness = (hex: string) => luminance(parseHex(hex)!);

/** Preserve each theme's color where possible, including on raised cards. */
export function legibleInk(background: string, ink: string, minimum = 4.5): string {
  const bg = brightness(background) + 0.05;
  const passes = (color: string) => {
    const fg = brightness(color) + 0.05;
    return Math.max(bg / fg, fg / bg) >= minimum;
  };
  if (passes(ink)) return ink;
  const end = bg > Math.sqrt(0.05 * 1.05) ? '#000000' : '#ffffff';
  for (let step = 1; step < 20; step++) {
    const candidate = mixHex(ink, end, step / 20);
    if (passes(candidate)) return candidate;
  }
  return end;
}

export function themeSurfaces(theme: PaletteBase, primary: string, secondary: string, dark: boolean) {
  const raised = mixHex(theme.text, primary, 0.18);
  const highest = mixHex(theme.surface, raised, dark ? 0.14 : 0.105);
  // On light presets secondary controls can be darker than the highest card.
  const reference = (brightness(highest) > brightness(secondary)) === dark ? highest : secondary;
  const tokens = {
    '--ehx-layer-1': mixHex(theme.surface, theme.bg, 0.28),
    '--ehx-layer-2': mixHex(theme.surface, raised, dark ? 0.065 : 0.055),
    '--ehx-layer-3': highest,
    '--ehx-control-border': 'color-mix(in srgb, var(--ehx-foreground) 25%, var(--ehx-border))',
    '--ehx-status-good': legibleInk(reference, dark ? '#4ade80' : '#166534'),
    '--ehx-status-bad': legibleInk(reference, dark ? '#f87171' : '#991b1b'),
    '--ehx-status-info': legibleInk(reference, dark ? '#60a5fa' : '#1e40af'),
    '--ehx-status-warn': legibleInk(reference, dark ? '#fbbf24' : '#92400e'),
  };
  return { tokens, reference };
}

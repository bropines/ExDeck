import {
  ACCENTS as KIT_ACCENTS,
  KIT_FONT,
  PRESETS,
  isDarkPalette,
  kitIconTokens,
  kitThemeTokens,
  mixHex,
  readableOn,
  type PaletteBase,
} from '@/ui/kit';
import { backdropCss, legibleInk, themeSurfaces, type ShadcnBackdropId } from './themeSurfaces';
export { SHADCN_BACKDROP_IDS, backdropBackground, type ShadcnBackdropId } from './themeSurfaces';

export const SHADCN_PRESET_IDS = [
  'zinc',
  'slate',
  'dark',
  'midnight',
  'dim',
  'nord',
  'dusk',
  'forest',
  'rose',
  'coffee',
  'sepia',
  'paper',
] as const;

export type ShadcnPresetId = (typeof SHADCN_PRESET_IDS)[number];

export const SHADCN_ACCENT_IDS = [
  'theme',
  'zinc',
  'blue',
  'violet',
  'rose',
  'amber',
  'emerald',
  'cyan',
] as const;

export type ShadcnAccentId = (typeof SHADCN_ACCENT_IDS)[number];

export const SHADCN_RADIUS_IDS = [
  'sharp',
  'small',
  'default',
  'round',
] as const;

export type ShadcnRadiusId = (typeof SHADCN_RADIUS_IDS)[number];

export interface ShadcnTheme extends PaletteBase {
  readonly id: ShadcnPresetId;
  readonly label: string;
  readonly mono?: boolean;
  readonly secondary?: string;
  readonly border?: string;
  readonly muted?: string;
}

export interface ShadcnPaletteOptions {
  readonly preset: ShadcnPresetId;
  readonly accent: ShadcnAccentId;
  readonly radius: ShadcnRadiusId;
  readonly backdrop?: ShadcnBackdropId;
}

const PREFIX = 'ehx';

const ZINC_THEME: ShadcnTheme = {
  id: 'zinc',
  label: 'Zinc',
  bg: '#09090b',
  surface: '#18181b',
  text: '#fafafa',
  accent: '#fafafa',
  mono: true,
  secondary: '#27272a',
  border: '#27272a',
  muted: '#a1a1aa',
};

const SLATE_THEME: ShadcnTheme = {
  id: 'slate',
  label: 'Slate',
  bg: '#0f172a',
  surface: '#1e293b',
  text: '#f1f5f9',
  accent: '#38bdf8',
};

const presetMap = new Map<string, (typeof PRESETS)[number]>(
  PRESETS.map((p) => [p.id, p]),
);

function buildThemes(): Readonly<Record<ShadcnPresetId, ShadcnTheme>> {
  const map: Record<string, ShadcnTheme> = {
    zinc: ZINC_THEME,
    slate: SLATE_THEME,
  };
  for (const id of SHADCN_PRESET_IDS) {
    if (id === 'zinc' || id === 'slate') continue;
    const p = presetMap.get(id);
    if (p) {
      map[id] = {
        id,
        label: p.label,
        bg: p.bg,
        surface: p.surface,
        text: p.text,
        accent: p.accent,
      };
    }
  }
  return map as Readonly<Record<ShadcnPresetId, ShadcnTheme>>;
}

export const SHADCN_THEMES: Readonly<Record<ShadcnPresetId, ShadcnTheme>> =
  buildThemes();

export const SHADCN_ACCENT_COLOURS: Readonly<
  Record<Exclude<ShadcnAccentId, 'theme' | 'zinc'>, string>
> = {
  blue: KIT_ACCENTS.blue ?? '#3b82f6',
  violet: KIT_ACCENTS.violet ?? '#8b5cf6',
  rose: '#f43f5e',
  amber: '#f59e0b',
  emerald: '#10b981',
  cyan: KIT_ACCENTS.cyan ?? '#06b6d4',
};

export const SHADCN_RADII: Readonly<Record<ShadcnRadiusId, string>> = {
  sharp: '2px',
  small: '5px',
  default: '8px',
  round: '12px',
};

export function resolveTheme(preset: ShadcnPresetId): ShadcnTheme {
  return SHADCN_THEMES[preset] ?? ZINC_THEME;
}

export function resolveAccent(
  theme: ShadcnTheme,
  accent: ShadcnAccentId,
): string | null {
  if (accent === 'theme') return theme.mono ? null : theme.accent;
  if (accent === 'zinc') return null;
  return SHADCN_ACCENT_COLOURS[accent] ?? (theme.mono ? null : theme.accent);
}

export function paletteTokens(
  options: ShadcnPaletteOptions,
): Record<string, string> {
  const theme = resolveTheme(options.preset);
  const dark = isDarkPalette(theme);
  const secondary =
    theme.secondary ?? mixHex(theme.surface, theme.text, dark ? 0.1 : 0.11);
  const border =
    theme.border ?? mixHex(theme.surface, theme.text, dark ? 0.16 : 0.13);
  const accent = resolveAccent(theme, options.accent);
  const primary = accent ?? theme.text;
  const {tokens, reference} = themeSurfaces(theme, primary, secondary, dark);
  const muted = legibleInk(reference, theme.muted ?? mixHex(theme.text, theme.bg, 0.38));
  const onPrimary = legibleInk(primary, accent ? readableOn(accent) : theme.surface);
  const link = accent ? mixHex(primary, theme.text, dark ? 0.25 : 0.45) : dark ? '#7cb4ff' : '#0a66c2';
  const radius = SHADCN_RADII[options.radius] ?? SHADCN_RADII.default;

  const base = kitThemeTokens(dark ? 'dark' : 'light', PREFIX);
  const icons = kitIconTokens(onPrimary, muted, PREFIX);

  return {
    ...base,
    ...tokens,
    '--ehx-background': theme.bg,
    '--ehx-foreground': theme.text,
    '--ehx-card': theme.surface,
    '--ehx-card-foreground': theme.text,
    '--ehx-popover': theme.surface,
    '--ehx-popover-foreground': theme.text,
    '--ehx-primary': primary,
    '--ehx-primary-foreground': onPrimary,
    '--ehx-secondary': secondary,
    '--ehx-secondary-foreground': theme.text,
    '--ehx-muted': secondary,
    '--ehx-muted-foreground': muted,
    '--ehx-accent': accent
      ? mixHex(secondary, primary, 0.14)
      : mixHex(secondary, theme.text, dark ? 0.14 : 0.1),
    '--ehx-accent-foreground': theme.text,
    '--ehx-border': border,
    '--ehx-input': border,
    '--ehx-ring': accent ? legibleInk(reference, primary, 3) : mixHex(muted, theme.text, 0.4),
    '--ehx-link': legibleInk(reference, link),
    '--ehx-radius': radius,
    '--ehx-font': KIT_FONT,
    ...icons,
  };
}

const NOT_LIGHT_OVERRIDE =
  ':where(:not([data-theme="light"], .ehx-theme-light))';

export function paletteCss(
  options: ShadcnPaletteOptions,
  scope: string,
): string {
  const theme = resolveTheme(options.preset);
  const tokens = paletteTokens(options);
  const scheme = isDarkPalette(theme) ? 'dark' : 'light';
  const lines = Object.entries(tokens).map(
    ([name, value]) => `  ${name}: ${value};`,
  );
  const block = `${lines.join('\n')}\n  color-scheme: ${scheme};`;

  const selectors = [scope, ...['#ehx-root', '.ehx-scope', '.ehx-tokens']
    .map(selector => `${scope} ${selector}${NOT_LIGHT_OVERRIDE}`)];
  return `${selectors.join(',\n')} {\n${block}\n}\n${backdropCss(scope, options.backdrop)}`;
}

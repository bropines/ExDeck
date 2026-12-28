import { expandNamespaceAlias, expandQualifierAlias } from './parser';

export const DEFAULT_NS_COLORS: Readonly<Record<string, string>> = {
  female: '#f472b6',
  male: '#60a5fa',
  artist: '#fbbf24',
  group: '#fbbf24',
  parody: '#a78bfa',
  character: '#a78bfa',
  language: '#34d399',
  mixed: '#fb923c',
  cosplayer: '#fb923c',
  reclass: '#2dd4bf',
  temp: '#94a3b8',
  other: '#a1a1aa',
};

/** Namespace keys are interpolated into selectors. Keep qualifiers and chip operators separate. */
export function normalizeColorNamespace(raw: string): string | null {
  const key = raw.trim().toLowerCase().replace(/:$/, '');
  if (!/^[a-z][a-z0-9_-]{0,47}$/.test(key) || key in Object.prototype ||
      key === 'prototype' || key === 'op-exclude' || key === 'op-or' || expandQualifierAlias(key)) return null;
  return expandNamespaceAlias(key) ?? key;
}

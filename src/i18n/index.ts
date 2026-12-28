import { readStored, writeStored } from '@/core/storage';
import { localeChanged } from '@/ui/kit';
import { EN, type UiKey } from './en';
import { RU } from './russian';

export type LangPref = 'auto' | 'ru' | 'en';
export type ResolvedLang = 'ru' | 'en';

const LANG_KEY = 'core.lang';
const listeners = new Set<() => void>();

export function getLangPref(): LangPref {
  const pref = readStored<string>(LANG_KEY, 'auto');
  return pref === 'ru' || pref === 'en' ? pref : 'auto';
}

export function resolveLang(pref: LangPref = getLangPref()): ResolvedLang {
  if (pref === 'ru' || pref === 'en') return pref;
  const nav =
    typeof navigator !== 'undefined' ? (navigator.language || 'en') : 'en';
  return nav.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export function setLangPref(pref: LangPref): void {
  writeStored(LANG_KEY, pref);
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // Keep notifying other subscribers
    }
  }
  try {
    localeChanged();
  } catch {
    // Ignore if kit is not mounted yet
  }
}

export function onLanguageChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function t(key: UiKey, pref?: LangPref): string {
  const lang = resolveLang(pref);
  return lang === 'ru' ? RU[key] : EN[key];
}

export type { UiKey };

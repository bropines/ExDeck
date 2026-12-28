import { EN, type UiKey } from './en';
import { RU } from './russian';

const normalize = (text: string) => text.trim().toLowerCase()
  .replace(/ё/g, 'е').replace(/кеш/g, 'кэш').replace(/auto[- ]cache/g, 'autocache');

/** Match labels in either locale without changing the displayed language. */
export function settingsMatcher(query: string): (label: string) => boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matches = (text: string) => terms.every(term => text.includes(term));
  const translated = new Set<string>();
  for (const key of Object.keys(EN) as UiKey[]) {
    const en = normalize(EN[key]);
    const ru = normalize(RU[key]);
    if (matches(en + ' ' + ru)) {
      translated.add(en);
      translated.add(ru);
    }
  }
  return label => {
    const text = normalize(label);
    return !!terms.length && (matches(text) || translated.has(text));
  };
}

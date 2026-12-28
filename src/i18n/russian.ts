import { EN, type UiKey } from './en';
import { bundledRu } from './bundledRu';

declare const GM_getResourceText: (key: string) => string;

function dictionary(data: unknown): data is Record<string, string> {
  return !!data && typeof data === 'object' && !Array.isArray(data)
    && Object.values(data).every(value => typeof value === 'string');
}

export function parseRussianPack(text: string) {
  const data = JSON.parse(text);
  if (!dictionary(data?.ui) || !dictionary(data?.site)
      || !Object.keys(EN).every(key => Object.hasOwn(data.ui, key))) {
    throw new Error('Invalid ExDeck language pack');
  }
  return { ui: data.ui as Record<UiKey,string>, site: data.site as Record<string,string> };
}

function loadPack() {
  try {
    return parseRussianPack(GM_getResourceText('exdeckRu'));
  } catch {
    console.warn('[ExDeck] Russian resource unavailable, using English labels');
    return { ui: EN, site: {} };
  }
}

const pack = bundledRu ?? loadPack();
export const RU = pack.ui;
export const siteLabels = pack.site;

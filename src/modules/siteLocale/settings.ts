import { readModuleSetting, writeModuleSetting } from '@/core/storage';

export const SITE_LOCALE = 'ui.siteLocale';
export const SITE_LANGUAGE_KEY = 'mod.' + SITE_LOCALE + '.language';
export function siteLanguage(): 'follow' | 'ru' {
  return readModuleSetting<string>(SITE_LOCALE, 'language', 'follow') === 'ru' ? 'ru' : 'follow';
}
export function saveSiteLanguage(value: 'follow' | 'ru') {
  writeModuleSetting(SITE_LOCALE, 'language', value);
}

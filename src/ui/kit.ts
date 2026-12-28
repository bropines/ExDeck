import { ICONS } from './icons';
import { configureKit, setKitTheme } from 'pinus-ui-kit';
import { t } from '@/i18n';

let configured = false;

export function initKit(): void {
  if (configured) return;
  configured = true;

  configureKit({
    prefix: 'ehx',
    icons: name => name === 'download' ? ICONS.download() : null,
    strings: {
      close: () => t('common.close'),
      dismiss: () => t('common.close'),
      notifications: () => t('kit.notifications'),
      search: () => t('kit.search'),
      noResults: () => t('kit.noResults'),
      colorShade: () => t('kit.colorShade'),
      colorHue: () => t('kit.colorHue'),
      colorPick: () => t('kit.colorPick'),
      preview: () => t('kit.preview'),
      viewer: () => t('kit.viewer'),
      previous: () => t('kit.previous'),
      next: () => t('kit.next'),
      imageFailed: () => t('kit.imageFailed'),
      expand: () => t('kit.expand'),
      collapse: () => t('kit.collapse'),
      sections: () => t('kit.sections'),
    },
    container: () => document.documentElement,
  });
  setKitTheme('dark');
}

export * from 'pinus-ui-kit';

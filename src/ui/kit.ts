import { configureKit, setKitTheme } from 'pinus-ui-kit';
import { t } from '@/i18n';

let configured = false;

export function initKit(): void {
  if (configured) return;
  configured = true;

  configureKit({
    prefix: 'ehx',
    strings: {
      close: () => t('common.close'),
      dismiss: () => t('common.close'),
    },
    container: () => document.documentElement,
  });
  setKitTheme('dark');
}

export * from 'pinus-ui-kit';

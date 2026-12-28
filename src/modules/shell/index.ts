import { installSoftNav } from '@/core/nav';
import type { EhxModule } from '@/core/types';
import { t } from '@/i18n';

export const SHELL_MODULE_ID = 'app.shell';

export const shellModule: EhxModule = {
  id: SHELL_MODULE_ID,
  name: () => t('mod.app.shell.name'),
  description: () => t('mod.app.shell.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: 'any',
  defaultEnabled: true,
  persistent: true,
  after: ['auth'],

  mount(ctx) {
    const teardownNav = installSoftNav();

    ctx.onCleanup(() => {
      teardownNav();
    });
  },
};

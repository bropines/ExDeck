import {
  refreshMenuCommands,
  registerModules,
  runEarlyHooks,
  syncMounts,
} from '@/core/registry';
import { onLanguageChange } from '@/i18n';
import { BUILTIN_MODULES } from '@/modules';
import { getAuthPanel } from '@/modules/auth';
import { revealPage } from '@/modules/shadcnSite/cloak';
import { initKit } from '@/ui/kit';

function boot(): void {
  initKit();
  registerModules(BUILTIN_MODULES);
  runEarlyHooks();

  onLanguageChange(() => {
    refreshMenuCommands();
    getAuthPanel()?.rerender();
  });

  const onReady = (): void => {
    syncMounts();
    refreshMenuCommands();
    revealPage();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }
}

boot();

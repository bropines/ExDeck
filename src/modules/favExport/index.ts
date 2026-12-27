import type { EhxModule, ModuleContext } from '@/core/types';
import { t } from '@/i18n';
import { button, el, ensureKit, kitScope } from '@/ui/kit';
import { closeFavExportModal, openFavExportModal } from './modal';

export * from './formatters';
export { openFavExportModal };

function injectTrigger(ctx: ModuleContext): void {
  const navBar = document.querySelector('#nb');
  if (navBar) {
    const link = el('a', {
      href: '#',
      textContent: t('fav.exportBtn'),
      onClick: (e: MouseEvent) => {
        e.preventDefault();
        openFavExportModal();
      },
    });
    link.setAttribute('role', 'button');
    const wrapper = el('div', { dataset: { ehxFavExport: '1' } }, [link]);
    navBar.appendChild(wrapper);
    ctx.onCleanup(() => {
      wrapper.remove();
    });
    return;
  }

  const fallbackContainer = document.querySelector('.ido > .nosel');
  if (fallbackContainer) {
    ensureKit({ mode: 'adopted' });
    const triggerBtn = button({
      label: t('fav.exportBtn'),
      size: 'sm',
      variant: 'outline',
      onClick: () => openFavExportModal(),
    });
    const scope = kitScope([triggerBtn], {
      theme: 'dark',
    });
    scope.dataset.ehxFavExport = '1';
    scope.style.display = 'inline-flex';
    scope.style.margin = '4px';
    fallbackContainer.appendChild(scope);
    ctx.onCleanup(() => {
      scope.remove();
    });
  }
}

export const favExportModule: EhxModule = {
  id: 'favorites.export',
  name: () => t('mod.favorites.export.name'),
  description: () => t('mod.favorites.export.desc'),
  sites: ['exhentai', 'ehentai'],
  pages: ['favorites'],
  defaultEnabled: true,
  mount(ctx) {
    injectTrigger(ctx);
    ctx.onCleanup(() => {
      closeFavExportModal();
    });
  },
  unmount() {
    closeFavExportModal();
  },
  menuCommands() {
    return [
      {
        id: 'favorites.export.open',
        label: () => t('fav.exportBtn'),
        action: openFavExportModal,
      },
    ];
  },
};

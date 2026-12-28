import type { EhxModule, ModuleContext } from '@/core/types';
import { t } from '@/i18n';
import { button, ensureKit, kitScope } from '@/ui/kit';
import { closeFavExportModal, openFavExportModal } from './modal';

export * from './formatters';
export { openFavExportModal };

function injectTrigger(ctx: ModuleContext): void {
  document.querySelectorAll('[data-ehx-fav-export="1"]').forEach((node) => {
    const wrappedShowAll = node.querySelector<HTMLElement>('.fp:not(:has(.i))');
    if (wrappedShowAll && node.parentNode) {
      node.parentNode.insertBefore(wrappedShowAll, node);
    }
    node.remove();
  });

  const nosel = document.querySelector<HTMLElement>('.ido > .nosel');
  if (nosel) {
    const showAll = nosel.querySelector<HTMLElement>('.fp:not(:has(.i))');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ehx-fav-export-btn';
    btn.dataset.ehxFavExportBtn = '1';
    btn.textContent = t('fav.exportBtn');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openFavExportModal();
    });

    if (showAll && showAll.parentNode) {
      const wrapper = document.createElement('div');
      wrapper.className = 'ehx-fav-nosel-actions';
      wrapper.dataset.ehxFavExport = '1';
      showAll.parentNode.insertBefore(wrapper, showAll);
      wrapper.appendChild(showAll);
      wrapper.appendChild(btn);
      ctx.onCleanup(() => {
        if (wrapper.parentNode) {
          wrapper.parentNode.insertBefore(showAll, wrapper);
        }
        wrapper.remove();
      });
      return;
    }

    btn.dataset.ehxFavExport = '1';
    nosel.appendChild(btn);
    ctx.onCleanup(() => {
      btn.remove();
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

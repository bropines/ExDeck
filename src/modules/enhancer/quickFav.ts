import {
  extractGidToken,
  FAVCAT_COLORS,
  getStoredFavCategories,
  postFavorite,
  scrapeFavCategoriesFromDocument,
} from '@/core/api';
import { t, resolveLang } from '@/i18n';
import { activeRules, appendTags, galleryTags } from '../tagSuggest/localTags';
import {
  addKitStyles,
  button,
  dialog,
  el,
  input,
  toast,
  type DialogHandle,
} from '@/ui/kit';

const STYLE_ID = 'ehx-enh-quickfav';

const QUICK_FAV_CSS = `
.__P__-qf-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}

.__P__-qf-cat {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-qf-cat:hover:not(:disabled) {
  background: var(--__P__-accent);
  border-color: var(--__P__-primary);
}

.__P__-qf-cat:disabled {
  opacity: 0.6;
  cursor: default;
}

.__P__-qf-dot {
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.__P__-qf-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.__P__-qf-note {
  margin-top: 10px;
}
`;

export function openQuickFavDialog(params: {
  gid: number;
  token: string;
  onUpdated?: (favcat: number | 'favdel', categoryName: string | null) => void;
}): DialogHandle {
  addKitStyles(STYLE_ID, QUICK_FAV_CSS);
  scrapeFavCategoriesFromDocument(document);
  const categories = getStoredFavCategories();

  let busy = false;
  const noteInput = input({
    placeholder: t('enh.favNote'),
    ariaLabel: t('enh.favNote'),
  });

  const grid = el('div', { className: 'ehx-qf-grid' });
  const ru=resolveLang()==='ru';
  const tags=extractGidToken(location.href)?.gid===params.gid ? galleryTags() : [];
  const addTags=button({label:ru?'Дополнить тегами':'Append tags',size:'sm',variant:'outline',onClick:()=>{
    const {value,skipped}=appendTags(noteInput.value,tags,activeRules());
    noteInput.value=value;
    noteInput.dispatchEvent(new Event('input',{bubbles:true}));
    noteInput.focus();
    if(skipped) toast({title:(ru?'Не поместилось тегов: ':'Tags omitted: ')+skipped});
  }});
  const catButtons: HTMLButtonElement[] = [];

  let handle: DialogHandle | null = null;

  const setBusy = (next: boolean) => {
    busy = next;
    for (const btn of catButtons) btn.disabled = next;
    removeBtn.disabled = next;
    addTags.disabled = next;
  };

  const submit = async (favcat: number | 'favdel') => {
    if (busy) return;
    setBusy(true);
    try {
      const res = await postFavorite({
        gid: params.gid,
        token: params.token,
        favcat,
        favnote: favcat === 'favdel' ? '' : noteInput.value.trim(),
      });
      if (!res.ok) {
        toast({ title: t('enh.favFailed'), variant: 'destructive' });
        setBusy(false);
        return;
      }
      const catName =
        favcat === 'favdel' ? null : (categories[favcat] ?? `Favorites ${favcat}`);
      params.onUpdated?.(favcat, catName);
      toast({
        title: catName ? `${t('enh.favSaved')}: ${catName}` : t('enh.favSaved'),
        variant: 'success',
      });
      handle?.close();
    } catch {
      toast({ title: t('enh.favFailed'), variant: 'destructive' });
      setBusy(false);
    }
  };

  categories.forEach((name, idx) => {
    const dot = el('span', { className: 'ehx-qf-dot' });
    dot.style.backgroundColor = FAVCAT_COLORS[idx] ?? '#71717a';
    dot.setAttribute('aria-hidden', 'true');

    const btn = el(
      'button',
      {
        type: 'button',
        className: 'ehx-qf-cat',
        onClick: () => {
          void submit(idx);
        },
      },
      [dot, el('span', { className: 'ehx-qf-name', textContent: name })],
    );
    catButtons.push(btn);
    grid.appendChild(btn);
  });

  const removeBtn = button({
    label: t('enh.favRemove'),
    variant: 'destructive',
    size: 'sm',
    onClick: () => {
      void submit('favdel');
    },
  });

  const content = el('div', {}, [
    grid,
    el('div', { className: 'ehx-qf-note' }, [noteInput]),
    tags.length ? addTags : null,
  ]);

  handle = dialog({
    title: t('enh.favTitle'),
    size: 'sm',
    content,
    footer: [removeBtn],
  });
  handle.open();
  return handle;
}

export function mountQuickFav(): () => void {
  const gdf = document.getElementById('gdf');
  const favLink = document.getElementById('favoritelink');
  if (!gdf && !favLink) return () => {};

  const info = extractGidToken(location.href);
  if (!info) return () => {};

  let openHandle: DialogHandle | null = null;

  const onClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) {
      return;
    }
    const target = e.target as Element | null;
    if (!target) return;
    if (!target.closest('#favoritelink') && !target.closest('#gdf')) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    openHandle?.close();
    openHandle = openQuickFavDialog({
      gid: info.gid,
      token: info.token,
      onUpdated: (favcat, catName) => {
        const link = document.getElementById('favoritelink');
        if (link) {
          link.textContent = catName ? ` ${catName}` : ' Add to Favorites';
        }
        const favIcon = document.querySelector<HTMLElement>('#fav .i');
        if (favIcon) {
          if (favcat === 'favdel') {
            favIcon.style.backgroundImage = '';
            favIcon.style.backgroundColor = '';
            favIcon.removeAttribute('title');
          } else {
            favIcon.style.backgroundColor = FAVCAT_COLORS[favcat] ?? '';
            if (catName) favIcon.title = catName;
          }
        }
      },
    });
  };

  const anchor = gdf ?? favLink!;
  anchor.addEventListener('click', onClick, true);

  return () => {
    anchor.removeEventListener('click', onClick, true);
    openHandle?.close();
    openHandle = null;
  };
}

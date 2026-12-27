import { t } from '@/i18n';
import {
  computeAlternativeRating,
  type AlternativeRatingTier,
} from '@/modules/enhancer/helpers';
import { loadEnhancerSettings } from '@/modules/enhancer/settings';

const REPLACED_ATTR = 'data-ehx-replaced';

function parseCount(text: string | null | undefined): number {
  if (!text) return Number.NaN;
  const digits = text.replace(/[^\d]/g, '');
  if (!digits) return Number.NaN;
  return Number.parseInt(digits, 10);
}

function tierLabel(tier: AlternativeRatingTier): string {
  switch (tier) {
    case 'masterwork':
      return t('enh.tierMasterwork');
    case 'excellent':
      return t('enh.tierExcellent');
    case 'good':
      return t('enh.tierGood');
    case 'average':
      return t('enh.tierAverage');
    case 'low':
      return t('enh.tierLow');
  }
}

function extractCoverUrl(): string | null {
  const thumb = document.querySelector<HTMLElement>('#gd1 > div');
  if (!thumb) return null;
  const raw = thumb.style.backgroundImage || thumb.style.background || '';
  const match = raw.match(/url\(["']?([^"')]+)["']?\)/);
  return match?.[1] ?? null;
}

function extractRatingValue(labelText: string): string {
  const trimmed = labelText.trim();
  const match = trimmed.match(/\d+(?:\.\d+)?/);
  return match ? match[0] : trimmed;
}

function buildHero(
  legacyGm: HTMLElement,
  observers: MutationObserver[],
): HTMLElement {
  const hero = document.createElement('section');
  hero.className = 'ehx-hero';

  // Left column: cover
  const coverCol = document.createElement('div');
  coverCol.className = 'ehx-hero-cover';
  const coverUrl = extractCoverUrl();
  if (coverUrl) {
    const img = document.createElement('img');
    img.className = 'ehx-hero-cover-img';
    img.src = coverUrl;
    img.alt = '';
    coverCol.appendChild(img);
  }
  hero.appendChild(coverCol);

  // Right column: main info
  const mainCol = document.createElement('div');
  mainCol.className = 'ehx-hero-main';

  // Header
  const head = document.createElement('div');
  head.className = 'ehx-hero-head';

  const titleEl = document.createElement('h1');
  titleEl.className = 'ehx-hero-title';
  titleEl.textContent = document.getElementById('gn')?.textContent?.trim() ?? '';
  head.appendChild(titleEl);

  const jpText = document.getElementById('gj')?.textContent?.trim() ?? '';
  if (jpText) {
    const jpEl = document.createElement('p');
    jpEl.className = 'ehx-hero-jp';
    jpEl.textContent = jpText;
    head.appendChild(jpEl);
  }

  const headMeta = document.createElement('div');
  headMeta.className = 'ehx-hero-head-meta';
  const nativeCat = document.querySelector<HTMLElement>(
    '#gdc .cs, #gdc .cn, #gdc > div',
  );
  if (nativeCat) {
    headMeta.appendChild(nativeCat.cloneNode(true));
  }
  const nativeUploaderLink = document.querySelector<HTMLAnchorElement>('#gdn a');
  if (nativeUploaderLink) {
    headMeta.appendChild(nativeUploaderLink.cloneNode(true));
  } else {
    const uploaderText = document.getElementById('gdn')?.textContent?.trim() ?? '';
    if (uploaderText) {
      const uploaderSpan = document.createElement('span');
      uploaderSpan.textContent = uploaderText;
      headMeta.appendChild(uploaderSpan);
    }
  }
  if (headMeta.childNodes.length > 0) {
    head.appendChild(headMeta);
  }

  mainCol.appendChild(head);

  // Action bar
  const actions = document.createElement('div');
  actions.className = 'ehx-hero-actions';

  const nativeFav = document.getElementById('favoritelink');
  if (nativeFav) {
    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'ehx-hero-btn ehx-hero-btn--fav';
    const syncFavText = () => {
      favBtn.textContent = nativeFav.textContent?.trim() ?? '';
    };
    syncFavText();
    favBtn.addEventListener('click', () => {
      nativeFav.click();
    });

    const favObserver = new MutationObserver(syncFavText);
    favObserver.observe(nativeFav, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    observers.push(favObserver);

    actions.appendChild(favBtn);
  }

  // Inline rating cluster
  const ratingLabel = document.getElementById('rating_label');
  const ratingCountEl = document.getElementById('rating_count');
  if (ratingLabel || ratingCountEl) {
    const ratingCluster = document.createElement('div');
    ratingCluster.className = 'ehx-hero-rating';

    if (ratingLabel) {
      const valSpan = document.createElement('span');
      valSpan.className = 'ehx-hero-rating-val';
      valSpan.textContent = extractRatingValue(ratingLabel.textContent ?? '');
      ratingCluster.appendChild(valSpan);
    }

    const rawCount = ratingCountEl?.textContent?.trim() ?? '';
    if (rawCount) {
      const countSpan = document.createElement('span');
      countSpan.className = 'ehx-hero-rating-count';
      countSpan.textContent = `(${rawCount})`;
      ratingCluster.appendChild(countSpan);
    }

    if (loadEnhancerSettings().alternativeRating) {
      const favCount = parseCount(document.getElementById('favcount')?.textContent);
      const ratingCount = parseCount(ratingCountEl?.textContent);
      const result = computeAlternativeRating(favCount, ratingCount);
      if (result) {
        const ratioStr = result.ratio.toFixed(result.ratio >= 10 ? 1 : 2);
        const badgeEl = document.createElement('span');
        badgeEl.className = `ehx-hero-rating-badge ehx-hero-rating-badge--${result.tier}`;
        badgeEl.textContent = `${tierLabel(result.tier)} · ${ratioStr}x`;
        badgeEl.title = `Favs / Ratings = ${favCount} / ${ratingCount} (${ratioStr})`;
        ratingCluster.appendChild(badgeEl);
      }
    }

    actions.appendChild(ratingCluster);
  }

  // Gallery action links (#gd5 p.g2 a, #gd5 p.g3 a): primary downloads vs ghost moderation actions
  const nativeActionLinks = document.querySelectorAll<HTMLAnchorElement>(
    '#gd5 p.g2 a, #gd5 p.g3 a',
  );
  if (nativeActionLinks.length > 0) {
    const primaryLinks = document.createElement('div');
    primaryLinks.className = 'ehx-hero-action-links';
    const modLinks = document.createElement('div');
    modLinks.className = 'ehx-hero-mod-links';

    for (const nativeAnchor of nativeActionLinks) {
      const rawLabel = nativeAnchor.textContent?.trim() ?? '';
      if (!rawLabel) continue;

      const isArchive = /archive/i.test(rawLabel);
      const isTorrent = /torrent/i.test(rawLabel);
      const isReport = /report/i.test(rawLabel);
      const isExpunge = /expunge/i.test(rawLabel);
      const isRename = /rename/i.test(rawLabel);

      const label = isArchive
        ? 'Archive'
        : isTorrent
          ? rawLabel.replace(/Torrent Download/i, 'Torrents').trim()
          : isReport
            ? 'Report'
            : isExpunge
              ? 'Expunge'
              : isRename
                ? 'Rename'
                : rawLabel;

      const btn = document.createElement('button');
      btn.type = 'button';
      const isPrimary = isArchive || isTorrent;
      btn.className = isPrimary
        ? 'ehx-hero-btn'
        : 'ehx-hero-btn ehx-hero-btn--ghost';
      btn.textContent = label;
      btn.title = rawLabel;
      btn.addEventListener('click', () => {
        nativeAnchor.click();
      });

      if (isPrimary) {
        primaryLinks.appendChild(btn);
      } else {
        modLinks.appendChild(btn);
      }
    }

    if (primaryLinks.childNodes.length > 0) {
      actions.appendChild(primaryLinks);
    }
    if (modLinks.childNodes.length > 0) {
      actions.appendChild(modLinks);
    }
  }

  if (actions.childNodes.length > 0) {
    mainCol.appendChild(actions);
  }

  // Metadata chips row
  const gddRows = document.querySelectorAll<HTMLTableRowElement>('#gdd tr');
  if (gddRows.length > 0) {
    const metaRow = document.createElement('div');
    metaRow.className = 'ehx-hero-meta';

    for (const row of gddRows) {
      const keyCell = row.querySelector<HTMLElement>('td.gdt1');
      const valCell = row.querySelector<HTMLElement>('td.gdt2');
      if (!keyCell || !valCell) continue;

      const label = (keyCell.textContent ?? '').trim().replace(/:+$/, '');
      if (!label) continue;
      if (label.toLowerCase() === 'visible') continue;

      const valLink = valCell.querySelector<HTMLAnchorElement>('a');
      const valText = (valCell.textContent ?? '').trim();
      if (!valLink && !valText) continue;

      const chip = document.createElement('span');
      chip.className = 'ehx-hero-chip';

      const k = document.createElement('span');
      k.className = 'ehx-hero-chip-k';
      k.textContent = label;

      const v = document.createElement('span');
      v.className = 'ehx-hero-chip-v';
      if (valLink) {
        v.appendChild(valLink.cloneNode(true));
      } else {
        v.textContent = valText;
      }

      chip.appendChild(k);
      chip.appendChild(v);
      metaRow.appendChild(chip);
    }

    if (metaRow.childNodes.length > 0) {
      mainCol.appendChild(metaRow);
    }
  }

  // Tags section
  const tagRows = document.querySelectorAll<HTMLTableRowElement>('#taglist tr');
  if (tagRows.length > 0) {
    const tagsSection = document.createElement('div');
    tagsSection.className = 'ehx-hero-tags';

    for (const row of tagRows) {
      const nsCell = row.querySelector<HTMLElement>('td.tc');
      const ns = (nsCell?.textContent ?? '').trim().replace(/:+$/, '');
      const nativeAnchors = row.querySelectorAll<HTMLAnchorElement>('td:not(.tc) a');
      if (nativeAnchors.length === 0) continue;

      const tagRow = document.createElement('div');
      tagRow.className = 'ehx-hero-tagrow';

      const nsEl = document.createElement('span');
      nsEl.className = 'ehx-hero-tagns';
      nsEl.textContent = ns;
      tagRow.appendChild(nsEl);

      const listEl = document.createElement('div');
      listEl.className = 'ehx-hero-taglist';

      for (const nativeAnchor of nativeAnchors) {
        const tagLink = document.createElement('a');
        tagLink.className = 'ehx-hero-tag';
        if (nativeAnchor.classList.contains('tup')) {
          tagLink.classList.add('tup');
        }
        if (nativeAnchor.classList.contains('tdn')) {
          tagLink.classList.add('tdn');
        }
        tagLink.href = nativeAnchor.href;
        if (ns) {
          tagLink.setAttribute('data-ehx-ns', ns);
        }
        tagLink.textContent = nativeAnchor.textContent?.trim() ?? '';

        if (nativeAnchor.hasAttribute('onclick') || nativeAnchor.onclick) {
          tagLink.addEventListener('click', (e) => {
            if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) {
              return;
            }
            e.preventDefault();
            nativeAnchor.click();
          });
        }

        listEl.appendChild(tagLink);
      }

      tagRow.appendChild(listEl);
      tagsSection.appendChild(tagRow);
    }

    if (tagsSection.childNodes.length > 0) {
      mainCol.appendChild(tagsSection);
    }
  }

  // Compact Add Tag bar (pinned full-width at bottom of hero card)
  const nativeField = document.getElementById('newtagfield') as HTMLInputElement | null;
  let tagForm: HTMLFormElement | null = null;
  if (nativeField) {
    tagForm = document.createElement('form');
    tagForm.className = 'ehx-hero-tagform';

    const tagInput = document.createElement('input');
    tagInput.type = 'text';
    tagInput.className = 'ehx-hero-taginput';
    tagInput.placeholder = nativeField.placeholder || '';

    const tagSubmit = document.createElement('button');
    tagSubmit.type = 'submit';
    tagSubmit.className = 'ehx-hero-btn';
    tagSubmit.textContent = 'Tag';

    tagForm.addEventListener('submit', (e) => {
      e.preventDefault();
      nativeField.value = tagInput.value;
      tagInput.value = '';
      const nativeBtn = document.getElementById('newtagbutton') as HTMLElement | null;
      if (nativeBtn) {
        nativeBtn.click();
      } else if (nativeField.form) {
        nativeField.form.submit();
      }
    });

    tagForm.appendChild(tagInput);
    tagForm.appendChild(tagSubmit);
  }

  hero.appendChild(mainCol);
  if (tagForm) {
    hero.appendChild(tagForm);
  }
  legacyGm.parentNode?.insertBefore(hero, legacyGm);
  return hero;
}

function buildToolbar(
  topGtb: HTMLElement,
  gdo: HTMLElement | null,
): HTMLElement {
  const toolbar = document.createElement('div');
  toolbar.className = 'ehx-gtoolbar';

  // Left: item count
  const countText = topGtb.querySelector('p.gpc')?.textContent?.trim() ?? '';
  const countEl = document.createElement('span');
  countEl.className = 'ehx-gtoolbar-count';
  countEl.textContent = countText;
  toolbar.appendChild(countEl);

  // Center: pagination
  const pagesEl = document.createElement('div');
  pagesEl.className = 'ehx-gtb-pages';
  const pageCells = topGtb.querySelectorAll<HTMLTableCellElement>('table.ptt td');
  for (const td of pageCells) {
    const nativeLink = td.querySelector<HTMLAnchorElement>('a');
    const label = td.textContent?.trim() ?? '';
    if (!label) continue;

    if (td.classList.contains('ptds')) {
      const span = document.createElement('span');
      span.className = 'ehx-gtb-page ehx-gtb-page--active';
      span.textContent = label;
      pagesEl.appendChild(span);
    } else if (td.classList.contains('ptdd') || !nativeLink) {
      const span = document.createElement('span');
      span.className = 'ehx-gtb-page ehx-gtb-page--disabled';
      span.textContent = label;
      pagesEl.appendChild(span);
    } else {
      const link = document.createElement('a');
      link.className = 'ehx-gtb-page';
      link.href = nativeLink.href;
      link.textContent = label;
      link.addEventListener('click', (e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        nativeLink.click();
      });
      pagesEl.appendChild(link);
    }
  }
  toolbar.appendChild(pagesEl);

  // Right: #gdo segmented controls
  const controlsEl = document.createElement('div');
  controlsEl.className = 'ehx-gtoolbar-controls';
  if (gdo) {
    const groups = gdo.querySelectorAll<HTMLElement>(':scope > div');
    for (const group of groups) {
      const items = group.querySelectorAll<HTMLElement>('.tha, .ths, .thd');
      if (items.length === 0) continue;

      const track = document.createElement('div');
      track.className = 'ehx-seg-track';

      for (const item of items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ehx-seg-btn';
        if (item.classList.contains('ths')) {
          btn.classList.add('ehx-seg-btn--active');
        } else if (item.classList.contains('thd')) {
          btn.classList.add('ehx-seg-btn--disabled');
          btn.disabled = true;
        } else {
          btn.addEventListener('click', () => {
            item.click();
          });
        }
        btn.textContent = item.textContent?.trim() ?? '';
        track.appendChild(btn);
      }

      controlsEl.appendChild(track);
    }
  }
  toolbar.appendChild(controlsEl);

  topGtb.parentNode?.insertBefore(toolbar, topGtb);
  return toolbar;
}

export function mountGalleryHero(): () => void {
  if (document.querySelector('.ehx-hero')) return () => {};
  const legacyGm = document.querySelector<HTMLElement>('div.gm:not(#cdiv)');
  if (!legacyGm) return () => {};

  const hidden: Array<{ node: HTMLElement; prevDisplay: string }> = [];
  const observers: MutationObserver[] = [];

  const hideLegacy = (node: HTMLElement) => {
    hidden.push({ node, prevDisplay: node.style.display });
    node.setAttribute(REPLACED_ATTR, '1');
    node.style.display = 'none';
  };

  hideLegacy(legacyGm);

  const hero = buildHero(legacyGm, observers);

  let toolbar: HTMLElement | null = null;
  const topGtb = document.querySelector<HTMLElement>('div.gtb');
  if (topGtb) {
    hideLegacy(topGtb);

    const gdo = document.getElementById('gdo');
    if (gdo) {
      hideLegacy(gdo);
    }

    toolbar = buildToolbar(topGtb, gdo);
  }

  return () => {
    for (const observer of observers) {
      observer.disconnect();
    }
    observers.length = 0;

    hero.remove();
    toolbar?.remove();

    for (const item of hidden) {
      item.node.removeAttribute(REPLACED_ATTR);
      item.node.style.display = item.prevDisplay;
    }
    hidden.length = 0;
  };
}

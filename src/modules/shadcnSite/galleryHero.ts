import { mountEditions } from './editions';
import { FAVCAT_COLORS } from '@/core/api';
import { gmCopy } from '@/core/gm';
import { isSoftNavEligible, softNavigate } from '@/core/nav';
import { appendTagActions, formatTagCopyText } from '@/modules/enhancer/tagActions';
import { resolveLang, t } from '@/i18n';
import { pathIcon } from './navIcons';
import { catalogueDialog } from './catalogueDialog';
import { lightbox, toast, type LightboxHandle } from '@/ui/kit';
import {
  computeAlternativeRating,
  type AlternativeRatingTier,
} from '@/modules/enhancer/helpers';
import { loadEnhancerSettings } from '@/modules/enhancer/settings';
import { mountBookmarkMarkers } from './bookmarkMarkers';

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

function parseFavcatColorFromIcon(gdf: HTMLElement | null): string | null {
  const icon = gdf?.querySelector<HTMLElement>('#fav > div.i, #fav .i');
  if (!icon) return null;
  if (icon.style.visibility === 'hidden' || icon.style.display === 'none') {
    return null;
  }
  const bgPos = icon.style.backgroundPosition || '';
  const yMatch = bgPos.match(/-?\d+(?:\.\d+)?px\s+(-?\d+(?:\.\d+)?)px/);
  if (!yMatch?.[1]) return null;
  const y = Number.parseFloat(yMatch[1]);
  if (!Number.isFinite(y)) return null;
  const idx = Math.round((-y - 2) / 19);
  if (idx < 0 || idx >= FAVCAT_COLORS.length) return null;
  return FAVCAT_COLORS[idx] ?? null;
}

function buildHero(
  legacyGm: HTMLElement,
  observers: MutationObserver[],
  cleanups: Array<() => void>,
): HTMLElement {
  const hero = document.createElement('section');
  hero.className = 'ehx-hero';

  // Left column: cover (click opens pinus-ui-kit lightbox)
  const coverCol = document.createElement('div');
  coverCol.className = 'ehx-hero-cover';
  const coverUrl = extractCoverUrl();
  const titleText = document.getElementById('gn')?.textContent?.trim() ?? '';
  if (coverUrl) {
    const img = document.createElement('img');
    img.className = 'ehx-hero-cover-img';
    img.src = coverUrl;
    img.alt = titleText;
    let coverViewer: LightboxHandle | null = null;
    img.addEventListener('click', () => {
      if (!coverViewer) {
        coverViewer = lightbox({
          items: [{ src: coverUrl, alt: titleText }],
          controls: ['zoom', 'rotate', 'fullscreen'],
          closeOnBackdrop: true,
        });
      }
      coverViewer.open(0, { from: img });
    });
    cleanups.push(() => {
      if (coverViewer?.isOpen()) coverViewer.close();
      coverViewer = null;
    });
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
    jpEl.lang = 'ja';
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
    const upWrap = document.createElement('span');
    upWrap.className = 'ehx-hero-uploader';
    const byEl = document.createElement('span');
    byEl.className = 'ehx-hero-uploader-k';
    byEl.textContent = 'by';
    upWrap.appendChild(byEl);
    upWrap.appendChild(nativeUploaderLink.cloneNode(true));
    headMeta.appendChild(upWrap);
  } else {
    const uploaderText = document.getElementById('gdn')?.textContent?.trim() ?? '';
    if (uploaderText) {
      const upWrap = document.createElement('span');
      upWrap.className = 'ehx-hero-uploader';
      const byEl = document.createElement('span');
      byEl.className = 'ehx-hero-uploader-k';
      byEl.textContent = 'by';
      const uploaderSpan = document.createElement('span');
      uploaderSpan.textContent = uploaderText;
      upWrap.appendChild(byEl);
      upWrap.appendChild(uploaderSpan);
      headMeta.appendChild(upWrap);
    }
  }
  const copy = document.createElement('button');
  const ru = resolveLang() === 'ru';
  copy.type = 'button';
  copy.className = 'ehx-hero-copy';
  copy.title = ru ? 'Скопировать названия, ссылку и теги' : 'Copy titles, link and tags';
  copy.setAttribute('aria-label', copy.title);
  copy.append(pathIcon('M8 8h12v13H8zM15 5V3H4v13h1', 'ehx-action-icon'));
  copy.onclick = async () => {
    const url = location.origin + location.pathname;
    const rows = [...document.querySelectorAll('#taglist tr')].map(row => {
      const ns = row.querySelector('td.tc')?.textContent.trim();
      const tags = [...row.querySelectorAll('td:not(.tc) a[id^="ta_"]')].map(a => a.textContent.trim());
      return tags.length ? [ns, tags.join(', ')].filter(Boolean).join(' ') : '';
    });
    const text = [titleText, jpText === titleText ? '' : jpText, url, ...rows].filter(Boolean).join('\n');
    try {
      if (!gmCopy(text)) await navigator.clipboard.writeText(text);
      toast({title:ru ? 'Сведения о галерее скопированы' : 'Gallery details copied', variant:'success'});
    } catch { window.prompt(copy.title, text); }
  };
  headMeta.append(copy);
  const find = document.createElement('button');
  find.type = 'button';
  find.className = 'ehx-hero-copy';
  find.title = ru ? 'Поиск по названию · Nyaa, nhentai' : 'Find by title · Nyaa, nhentai';
  find.setAttribute('aria-label',find.title);
  find.append(pathIcon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6','ehx-action-icon'));
  let catalogue: ReturnType<typeof catalogueDialog> | undefined;
  find.onclick = () => { catalogue = catalogueDialog(titleText,jpText); };
  cleanups.push(() => catalogue?.close());
  headMeta.append(find);
  const identity = document.createElement('div');
  identity.className = 'ehx-hero-identity';
  identity.append(...headMeta.childNodes);
  headMeta.append(identity);
  cleanups.push(mountEditions(headMeta,titleText,jpText));
  if (headMeta.childNodes.length > 0) {
    head.appendChild(headMeta);
  }

  mainCol.appendChild(head);

  // Action bar
  const actions = document.createElement('div');
  actions.className = 'ehx-hero-actions';

  const nativeGdf = document.getElementById('gdf');
  const nativeFav = document.getElementById('favoritelink');
  if (nativeFav) {
    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'ehx-hero-btn ehx-hero-btn--fav';

    const favDot = document.createElement('span');
    favDot.className = 'ehx-hero-fav-dot';
    favDot.style.display = 'none';

    const favLabel = document.createElement('span');
    favLabel.className = 'ehx-hero-fav-label';

    favBtn.appendChild(favDot);
    favBtn.appendChild(favLabel);

    const syncFavState = () => {
      favLabel.textContent = nativeFav.textContent?.trim() ?? '';
      const color = parseFavcatColorFromIcon(nativeGdf);
      if (color) {
        favDot.style.display = 'inline-block';
        favDot.style.backgroundColor = color;
      } else {
        favDot.style.display = 'none';
      }
    };
    syncFavState();
    favBtn.addEventListener('click', () => {
      nativeFav.click();
    });

    const favObserver = new MutationObserver(syncFavState);
    favObserver.observe(nativeGdf ?? nativeFav, {
      childList: true,
      characterData: true,
      attributes: true,
      subtree: true,
    });
    observers.push(favObserver);

    actions.appendChild(favBtn);
  }

  // Inline interactive rating cluster
  const ratingLabel = document.getElementById('rating_label');
  const ratingCountEl = document.getElementById('rating_count');
  const ratingAreas = Array.from(
    document.querySelectorAll<HTMLAreaElement>('map[name="rating"] area'),
  );
  if (ratingLabel || ratingCountEl) {
    const ratingCluster = document.createElement('div');
    ratingCluster.className = 'ehx-hero-rating';

    let currentScore = 0;
    const parseScore = (txt: string): number => {
      const m = txt.match(/(\d+(?:\.\d+)?)/);
      const v = m?.[1] ? Number.parseFloat(m[1]) : 0;
      return Number.isFinite(v) ? Math.max(0, Math.min(5, v)) : 0;
    };

    let starsWrap: HTMLElement | null = null;
    const starEls: HTMLElement[] = [];

    const renderStars = (score: number) => {
      for (let i = 0; i < starEls.length; i += 1) {
        const star = starEls[i];
        if (!star) continue;
        const fill = Math.max(0, Math.min(1, score - i));
        star.style.setProperty('--ehx-star-pct', `${Math.round(fill * 100)}%`);
      }
    };

    if (ratingAreas.length >= 10) {
      starsWrap = document.createElement('div');
      starsWrap.className = 'ehx-hero-stars';
      starsWrap.setAttribute('role', 'group');
      starsWrap.setAttribute('aria-label', t('hero.rate'));

      for (let i = 0; i < 5; i += 1) {
        const star = document.createElement('span');
        star.className = 'ehx-hero-star';
        star.textContent = '★';

        const leftBtn = document.createElement('button');
        leftBtn.type = 'button';
        leftBtn.className = 'ehx-hero-star-half ehx-hero-star-half--l';
        const leftVal = i * 2 + 1;
        leftBtn.ariaLabel = `${(leftVal / 2).toFixed(1)} stars`;
        leftBtn.addEventListener('mouseenter', () => renderStars(leftVal / 2));
        leftBtn.addEventListener('click', () => {
          ratingAreas[leftVal - 1]?.click();
        });

        const rightBtn = document.createElement('button');
        rightBtn.type = 'button';
        rightBtn.className = 'ehx-hero-star-half ehx-hero-star-half--r';
        const rightVal = i * 2 + 2;
        rightBtn.ariaLabel = `${(rightVal / 2).toFixed(1)} stars`;
        rightBtn.addEventListener('mouseenter', () => renderStars(rightVal / 2));
        rightBtn.addEventListener('click', () => {
          ratingAreas[rightVal - 1]?.click();
        });

        star.appendChild(leftBtn);
        star.appendChild(rightBtn);
        starsWrap.appendChild(star);
        starEls.push(star);
      }

      starsWrap.addEventListener('mouseleave', () => renderStars(currentScore));
      ratingCluster.appendChild(starsWrap);
    }

    const valSpan = document.createElement('span');
    valSpan.className = 'ehx-hero-rating-val';
    ratingCluster.appendChild(valSpan);

    const countSpan = document.createElement('span');
    countSpan.className = 'ehx-hero-rating-count';
    ratingCluster.appendChild(countSpan);

    const syncRating = () => {
      const labelText = ratingLabel?.textContent?.trim() ?? '';
      if (labelText) {
        const extracted = extractRatingValue(labelText);
        valSpan.textContent = extracted;
        const parsed = parseScore(extracted);
        if (parsed > 0 || /not yet rated/i.test(labelText)) {
          currentScore = parsed;
          renderStars(currentScore);
        }
      }
      const rawCount = ratingCountEl?.textContent?.trim() ?? '';
      countSpan.textContent = rawCount ? `(${rawCount})` : '';
    };
    syncRating();

    const ratingObserver = new MutationObserver(syncRating);
    if (ratingLabel) {
      ratingObserver.observe(ratingLabel, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }
    if (ratingCountEl) {
      ratingObserver.observe(ratingCountEl, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }
    observers.push(ratingObserver);

    if (loadEnhancerSettings().alternativeRating) {
      const favCount = parseCount(document.getElementById('favcount')?.textContent);
      const ratingCount = parseCount(ratingCountEl?.textContent);
      const result = computeAlternativeRating(favCount, ratingCount);
      if (result) {
        const ratioStr = result.ratio.toFixed(result.ratio >= 10 ? 1 : 2);
        const badgeEl = document.createElement('span');
        badgeEl.className = `ehx-hero-rating-badge ehx-hero-rating-badge--${result.tier}`;
        badgeEl.textContent = `${tierLabel(result.tier)} · ${ratioStr}x`;
        badgeEl.title = `${t('hero.ratio')} = ${favCount} / ${ratingCount} (${ratioStr})`;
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
      if (isArchive) {
        btn.className = 'ehx-hero-btn ehx-hero-btn--archive';
      } else if (isTorrent) {
        btn.className = /\(0\)/.test(rawLabel)
          ? 'ehx-hero-btn ehx-hero-btn--torrent ehx-hero-btn--muted'
          : 'ehx-hero-btn ehx-hero-btn--torrent';
      } else if (isReport || isExpunge) {
        btn.className = 'ehx-hero-btn ehx-hero-btn--ghost ehx-hero-btn--danger';
      } else {
        btn.className = 'ehx-hero-btn ehx-hero-btn--ghost';
      }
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

  // Preserve #gd6 / #gd7 notices (parent/newer versions, expunged/disowned)
  for (const noticeId of ['gd6', 'gd7'] as const) {
    const nativeNotice = document.getElementById(noticeId);
    const noticeText = nativeNotice?.textContent?.trim() ?? '';
    if (!nativeNotice || !noticeText) continue;
    const noticeBox = document.createElement('div');
    noticeBox.className = 'ehx-hero-notice';
    for (const child of Array.from(nativeNotice.childNodes)) {
      noticeBox.appendChild(child.cloneNode(true));
    }
    mainCol.appendChild(noticeBox);
  }

  // Tags section with live MutationObserver + inline action popover
  const nativeTaglist = document.getElementById('taglist');
  const tagsSection = document.createElement('div');
  tagsSection.className = 'ehx-hero-tags';

  let anchor: HTMLAnchorElement | null = null;
  let activePopover: HTMLElement | null = null;
  let activeNativeTag: HTMLAnchorElement | null = null;

  const closeTagPopover = () => {
    activePopover?.remove();
    activePopover = null;
    anchor = null;
    if (activeNativeTag && activeNativeTag.style.color !== '') {
      activeNativeTag.click();
    }
    activeNativeTag = null;
  };

  const onDocClickForPopover = (e: MouseEvent) => {
    if (!activePopover) return;
    const target = e.target as Node | null;
    if (target && (activePopover.contains(target) || (target instanceof Element && target.closest('.ehx-hero-tag')))) {
      return;
    }
    closeTagPopover();
  };
  const onDocKeyForPopover = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && activePopover) {
      closeTagPopover();
    }
  };
  const positionPopover = () => {
    const popover = activePopover;
    if (!popover || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const clip = tagsSection.getBoundingClientRect();
    if (rect.bottom <= Math.max(0,clip.top) || rect.top >= Math.min(innerHeight,clip.bottom)) {
      closeTagPopover();
      return;
    }
    const left = Math.max(8, Math.min(rect.left, innerWidth - popover.offsetWidth - 8));
    const top = rect.bottom + 5 + popover.offsetHeight <= innerHeight - 8
      ? rect.bottom + 5 : Math.max(8,rect.top - popover.offsetHeight - 5);
    popover.style.left = left + 'px';
    popover.style.top = top + 'px';
  };
  window.addEventListener('scroll', positionPopover, true);
  window.addEventListener('resize', closeTagPopover);
  document.addEventListener('click', onDocClickForPopover);
  document.addEventListener('keydown', onDocKeyForPopover);
  cleanups.push(() => {
    closeTagPopover();
    window.removeEventListener('scroll', positionPopover, true);
    window.removeEventListener('resize', closeTagPopover);
    document.removeEventListener('click', onDocClickForPopover);
    document.removeEventListener('keydown', onDocKeyForPopover);
  });

  const openTagPopover = (tagLink: HTMLAnchorElement, nativeAnchor: HTMLAnchorElement) => {
    if (activeNativeTag === nativeAnchor && activePopover) {
      closeTagPopover();
      return;
    }
    closeTagPopover();

    activeNativeTag = nativeAnchor;
    if (nativeAnchor.style.color === '') {
      nativeAnchor.click();
    }

    const popover = document.createElement('div');
    popover.className = 'ehx-tag-popover';

    const searchLink = document.createElement('a');
    searchLink.className = 'ehx-tag-pop-btn';
    searchLink.href = nativeAnchor.href;
    searchLink.textContent = t('kit.search');
    searchLink.addEventListener('click', () => {
      closeTagPopover();
    });
    popover.appendChild(searchLink);
    if (/^artist:$/i.test(nativeAnchor.closest('tr')?.querySelector('.tc')?.textContent.trim() || '') || nativeAnchor.id.startsWith('ta_artist:')) {
      const artistLink = document.createElement('a');
      artistLink.className = 'ehx-tag-pop-btn';
      artistLink.href = 'https://nhentai.net/search/?q=' + encodeURIComponent('artist:"' + nativeAnchor.textContent.trim() + '"');
      artistLink.target = '_blank';
      artistLink.rel = 'noopener noreferrer';
      artistLink.textContent = 'nhentai ↗';
      popover.append(artistLink);
    }

    const proxyTagMenuAction = (selector: string, label: string, cls?: string) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = cls ? `ehx-tag-pop-btn ${cls}` : 'ehx-tag-pop-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        if (nativeAnchor.style.color === '') {
          nativeAnchor.click();
        }
        const actionEl = document.querySelector<HTMLElement>(`#tagmenu_act ${selector}`);
        if (actionEl) {
          actionEl.click();
        }
        closeTagPopover();
      });
      popover.appendChild(btn);
    };

    proxyTagMenuAction('a[onclick*="tag_vote_up"]', '+1', 'ehx-tag-pop-btn--up');
    proxyTagMenuAction('a[onclick*="tag_vote_down"]', '-1', 'ehx-tag-pop-btn--dn');
    proxyTagMenuAction('a[onclick*="tag_define"]', t('tag.define'));

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'ehx-tag-pop-btn';
    copyBtn.textContent = t('tag.copy');
    copyBtn.addEventListener('click', async () => {
      const ns = tagLink.getAttribute('data-ehx-ns') ?? '';
      const name = (tagLink.textContent ?? '').replace(/[⧉✓]/g, '').trim();
      const formatted = formatTagCopyText({ ns, name });
      closeTagPopover();
      try {
        if (!gmCopy(formatted)) await navigator.clipboard.writeText(formatted);
        toast({ title: `${t('tag.copied')}: ${formatted}`, variant: 'success', duration: 1500 });
      } catch {
        window.prompt(t('tag.copy'), formatted);
      }
    });
    popover.appendChild(copyBtn);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ehx-tag-pop-btn';
    closeBtn.textContent = '×';
    closeBtn.ariaLabel = t('common.close');
    closeBtn.addEventListener('click', closeTagPopover);
    popover.appendChild(closeBtn);

    // Position outside the scrolling tag list so the last row's menu stays visible.
    document.body.append(popover);
    activePopover = popover;
    anchor = tagLink;
    positionPopover();
  };

  const renderTags = () => {
    closeTagPopover();
    tagsSection.textContent = '';
    const tagRows = document.querySelectorAll<HTMLTableRowElement>('#taglist tr');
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
        const pill = document.createElement('span');
        pill.className = 'ehx-hero-tag';
        pill.dataset.ehxNs = ns;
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
            e.stopPropagation();
            openTagPopover(tagLink, nativeAnchor);
          });
        }

        pill.append(tagLink);
        appendTagActions(pill,{ns,name:tagLink.textContent});
        listEl.appendChild(pill);
      }

      tagRow.appendChild(listEl);
      tagsSection.appendChild(tagRow);
    }
    tagsSection.style.display = tagsSection.childNodes.length > 0 ? '' : 'none';
  };

  renderTags();
  cleanups.push(mountBookmarkMarkers(tagsSection));
  mainCol.appendChild(tagsSection);

  if (nativeTaglist) {
    const tagObserver = new MutationObserver(renderTags);
    tagObserver.observe(nativeTaglist, { childList: true, subtree: true });
    observers.push(tagObserver);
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
    tagSubmit.textContent = t('tag.add');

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

  // Move #tagpopup (first-time tagging rules confirmation) out of hidden legacyGm
  const relocateTagPopup = () => {
    const popup = legacyGm.querySelector<HTMLElement>('#tagpopup');
    if (popup && popup.parentElement !== hero) {
      hero.appendChild(popup);
    }
  };
  relocateTagPopup();
  const popupObserver = new MutationObserver(relocateTagPopup);
  popupObserver.observe(legacyGm, { childList: true, subtree: true });
  observers.push(popupObserver);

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
    } else if (
      !nativeLink &&
      !td.classList.contains('ptdd') &&
      (td.hasAttribute('onclick') || typeof td.onclick === 'function')
    ) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ehx-gtb-page';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        td.click();
      });
      pagesEl.appendChild(btn);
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
        if (isSoftNavEligible(nativeLink.href)) {
          void softNavigate(nativeLink.href, { pushState: true });
          return;
        }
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
    const gdt = document.getElementById('gdt');
    const detectedThumbScale = gdt?.classList.contains('gt200')
      ? '200x'
      : gdt?.classList.contains('gt100')
        ? '100x'
        : null;
    const groups = gdo.querySelectorAll<HTMLElement>(':scope > div');
    for (const group of groups) {
      const items = group.querySelectorAll<HTMLElement>('.tha, .ths, .thd');
      if (items.length === 0) continue;

      const track = document.createElement('div');
      track.className = 'ehx-seg-track';
      const hasNativeActive = group.querySelector('.ths') !== null;

      for (const item of items) {
        const label = item.textContent?.trim() ?? '';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ehx-seg-btn';
        if (item.classList.contains('ths')) {
          btn.classList.add('ehx-seg-btn--active');
        } else if (
          !hasNativeActive &&
          detectedThumbScale &&
          label.toLowerCase() === detectedThumbScale
        ) {
          btn.classList.add('ehx-seg-btn--active');
        } else if (item.classList.contains('thd')) {
          btn.classList.add('ehx-seg-btn--disabled');
          btn.disabled = true;
        } else {
          btn.addEventListener('click', () => {
            item.click();
          });
        }
        btn.textContent = label;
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
  const cleanups: Array<() => void> = [];

  const hideLegacy = (node: HTMLElement) => {
    hidden.push({ node, prevDisplay: node.style.display });
    node.setAttribute(REPLACED_ATTR, '1');
    node.style.display = 'none';
  };

  hideLegacy(legacyGm);

  const hero = buildHero(legacyGm, observers, cleanups);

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
    for (const fn of cleanups) {
      fn();
    }
    cleanups.length = 0;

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

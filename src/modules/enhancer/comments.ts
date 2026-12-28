import { translateText } from '@/core/translate';
import { t } from '@/i18n';
import { loadReaderSettings } from '@/modules/reader/settings';
import { badge, kitScope, type BadgeVariant } from '@/ui/kit';
import {
  computeAlternativeRating,
  shouldHideComment,
  splitTextWithUrls,
  type AlternativeRatingTier,
} from './helpers';
import type { EnhancerSettings } from './settings';

const LINKIFY_ATTR = 'data-ehx-linkified';
const SKIP_TAGS = new Set(['A', 'SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA']);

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

function tierVariant(tier: AlternativeRatingTier): BadgeVariant {
  switch (tier) {
    case 'masterwork':
    case 'excellent':
      return 'success';
    case 'good':
      return 'default';
    case 'average':
      return 'warning';
    case 'low':
      return 'destructive';
  }
}

interface TextReplacement {
  parent: Node;
  original: Text;
  inserted: Node[];
}

export function mountComments(settings: EnhancerSettings): () => void {
  const linkReplacements: TextReplacement[] = [];
  const linkifiedRoots: Element[] = [];
  const hiddenComments: Array<{ node: HTMLElement; prevDisplay: string }> = [];
  const injectedNodes: HTMLElement[] = [];
  let ratingScope: HTMLElement | null = null;

  // 0. Per-comment Translate button (using Google + Yandex fallback)
  const allComments = Array.from(document.querySelectorAll<HTMLElement>('.c1'));
  for (const comment of allComments) {
    const header = comment.querySelector<HTMLElement>('.c2');
    const bodyEl = comment.querySelector<HTMLElement>('.c6');
    if (!header || !bodyEl || header.querySelector('[data-ehx-cmt-tr="1"]')) {
      continue;
    }
    const rawText = (bodyEl.innerText || bodyEl.textContent || '').trim();
    if (!rawText) continue;

    const trBtn = document.createElement('button');
    trBtn.type = 'button';
    trBtn.className = 'ehx-cmt-translate-btn';
    trBtn.dataset.ehxCmtTr = '1';
    trBtn.textContent = t('comment.translate');

    let translatedBox: HTMLElement | null = null;
    let busy = false;

    trBtn.addEventListener('click', () => {
      if (busy) return;
      if (translatedBox) {
        translatedBox.hidden = !translatedBox.hidden;
        trBtn.textContent = translatedBox.hidden
          ? t('comment.translate')
          : t('comment.showOriginal');
        return;
      }

      const targetLang = loadReaderSettings().lensTargetLang || 'ru';
      busy = true;
      trBtn.disabled = true;
      trBtn.textContent = t('comment.translating');

      void translateText(rawText, targetLang)
        .then((translated) => {
          const box = document.createElement('div');
          box.className = 'ehx-cmt-translated';
          const head = document.createElement('div');
          head.className = 'ehx-cmt-translated-head';
          head.textContent = `${t('comment.translatedTo')} ${targetLang.toUpperCase()}`;
          const content = document.createElement('div');
          content.textContent = translated;
          box.append(head, content);
          bodyEl.insertAdjacentElement('afterend', box);
          translatedBox = box;
          injectedNodes.push(box);
          trBtn.textContent = t('comment.showOriginal');
        })
        .catch(() => {
          trBtn.textContent = t('comment.translateError');
        })
        .finally(() => {
          busy = false;
          trBtn.disabled = false;
        });
    });

    const anchor = header.querySelector('.c4') || header.querySelector('.c5');
    if (anchor) header.insertBefore(trBtn, anchor);
    else header.appendChild(trBtn);
    injectedNodes.push(trBtn);
  }

  // 1. Linkify plain URLs inside .c6 comments
  if (settings.commentUrlLinks) {
    const commentBodies = Array.from(document.querySelectorAll('.c6'));
    for (const body of commentBodies) {
      if (body.hasAttribute(LINKIFY_ATTR)) continue;
      body.setAttribute(LINKIFY_ATTR, '1');
      linkifiedRoots.push(body);

      const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      const targets: Text[] = [];
      let current: Node | null;
      while ((current = walker.nextNode())) {
        if (!(current instanceof Text)) continue;
        if (!current.nodeValue || !/https?:\/\//i.test(current.nodeValue)) {
          continue;
        }
        let parent: Element | null = current.parentElement;
        let skip = false;
        while (parent && parent !== body) {
          if (SKIP_TAGS.has(parent.tagName)) {
            skip = true;
            break;
          }
          parent = parent.parentElement;
        }
        if (!skip) targets.push(current);
      }

      for (const textNode of targets) {
        const parent = textNode.parentNode;
        if (!parent) continue;
        const tokens = splitTextWithUrls(textNode.nodeValue ?? '');
        if (!tokens.some((tok) => tok.type === 'url')) continue;

        const inserted: Node[] = [];
        const frag = document.createDocumentFragment();
        for (const token of tokens) {
          if (token.type === 'url') {
            const a = document.createElement('a');
            a.href = token.value;
            a.textContent = token.value;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            inserted.push(a);
            frag.appendChild(a);
          } else {
            const node = document.createTextNode(token.value);
            inserted.push(node);
            frag.appendChild(node);
          }
        }
        parent.replaceChild(frag, textNode);
        linkReplacements.push({ parent, original: textNode, inserted });
      }
    }
  }

  // 2. Hide comments matching configured users/keywords CSV
  if (settings.commentHideUsers.trim() || settings.commentHideKeywords.trim()) {
    const comments = Array.from(document.querySelectorAll<HTMLElement>('.c1'));
    for (const comment of comments) {
      const author =
        comment.querySelector('.c3 a')?.textContent ??
        comment.querySelector('.c3')?.textContent ??
        '';
      const body = comment.querySelector('.c6')?.textContent ?? '';
      if (
        shouldHideComment(
          author,
          body,
          settings.commentHideUsers,
          settings.commentHideKeywords,
        )
      ) {
        hiddenComments.push({ node: comment, prevDisplay: comment.style.display });
        comment.style.display = 'none';
      }
    }
  }

  // 3. Alternative Rating badge beside #rating_label
  if (
    settings.alternativeRating &&
    !document.querySelector('.ehx-hero, div.gm[data-ehx-replaced="1"]')
  ) {
    const favCount = parseCount(document.getElementById('favcount')?.textContent);
    const ratingCount = parseCount(
      document.getElementById('rating_count')?.textContent,
    );
    const ratingLabel = document.getElementById('rating_label');
    const result = computeAlternativeRating(favCount, ratingCount);
    if (ratingLabel && result) {
      const ratioStr = result.ratio.toFixed(result.ratio >= 10 ? 1 : 2);
      const text = `${tierLabel(result.tier)} · ${ratioStr}x`;
      const b = badge({
        text,
        variant: tierVariant(result.tier),
        title: `Favs / Ratings = ${favCount} / ${ratingCount} (${ratioStr})`,
      });
      ratingScope = kitScope([b], { theme: 'dark' });
      ratingScope.style.display = 'flex';
      ratingScope.style.justifyContent = 'center';
      ratingScope.style.marginTop = '6px';
      const ratingContainer =
        document.getElementById('gdr') ??
        ratingLabel.closest('table')?.parentElement ??
        ratingLabel.parentElement;
      ratingContainer?.appendChild(ratingScope);
    }
  }

  return () => {
    for (const rep of linkReplacements) {
      if (!rep.parent.isConnected) continue;
      const first = rep.inserted[0];
      if (!first || first.parentNode !== rep.parent) continue;
      rep.parent.insertBefore(rep.original, first);
      for (const node of rep.inserted) {
        if (node.parentNode === rep.parent) {
          rep.parent.removeChild(node);
        }
      }
    }
    for (const root of linkifiedRoots) {
      root.removeAttribute(LINKIFY_ATTR);
    }
    for (const item of hiddenComments) {
      item.node.style.display = item.prevDisplay;
    }
    for (const node of injectedNodes) {
      node.remove();
    }
    ratingScope?.remove();
    ratingScope = null;
  };
}

import { extractGidToken, fetchGDataBatch } from '@/core/api';
import { gmCopy } from '@/core/gm';
import { parseHtmlDoc, queuedRequest } from '@/core/queue';
import type { PageType } from '@/core/types';
import { t } from '@/i18n';
import {
  addKitStyles,
  button,
  copyButton,
  dialog,
  el,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import { extractMagnetFromUrl } from './helpers';
import { openQuickFavDialog } from './quickFav';
import type { EnhancerSettings } from './settings';

const STYLE_ID = 'ehx-enh-popups';
const LIGHT_STYLE_ID = 'ehx-enh-popups-light';
const ARCH_BTN_ATTR = 'data-ehx-arch-btn';

const POPUPS_SHADOW_CSS = `
.__P__-pop-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-pop-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 12px;
}

.__P__-pop-title {
  font-weight: 600;
  color: var(--__P__-foreground);
  text-decoration: none;
  word-break: break-word;
}

.__P__-pop-title:hover {
  color: var(--__P__-primary);
  text-decoration: underline;
}

.__P__-pop-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
}

.__P__-pop-text {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--__P__-foreground);
  white-space: pre-wrap;
  word-break: break-word;
}

.__P__-pop-muted {
  margin: 0;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-arch-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.__P__-pop-loading {
  padding: 16px 0;
  text-align: center;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}
`;

const POPUPS_LIGHT_CSS = `
.ehx-arch-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  margin-left: 4px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid var(--ehx-border, #27272a);
  background: var(--ehx-secondary, #27272a);
  color: var(--ehx-foreground, #fafafa);
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  vertical-align: middle;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.ehx-arch-btn:hover:not(:disabled) {
  background: var(--ehx-accent, #3f3f46);
  border-color: var(--ehx-ring, #a1a1aa);
}

.ehx-arch-btn:disabled {
  opacity: 0.5;
  cursor: wait;
}
`;

function extractPopUpUrl(onclick: string | null): string | null {
  if (!onclick) return null;
  const match = onclick.match(/popUp\(\s*['"]([^'"]+)['"]/);
  return match?.[1] ?? null;
}

function resolveSameOriginUrl(raw: string): string | null {
  try {
    const resolved = new URL(raw, location.href);
    if (resolved.protocol !== 'https:' && resolved.protocol !== 'http:') {
      return null;
    }
    return resolved.toString();
  } catch {
    return null;
  }
}

function copyText(value: string): Promise<void> {
  if (gmCopy(value)) return Promise.resolve();
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(value);
  }
  return Promise.reject(new Error('Clipboard unavailable'));
}

function triggerDownload(url: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('download', '');
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function buildTorrentsContent(
  doc: Document,
  copyMagnet: boolean,
): HTMLElement {
  const tables = Array.from(doc.querySelectorAll('#torrentinfo table'));
  const list = el('div', { className: 'ehx-pop-list' });

  for (const table of tables) {
    const link = table.querySelector<HTMLAnchorElement>('a[href]');
    const rawHref = link?.getAttribute('href') ?? '';
    const href = resolveSameOriginUrl(rawHref);
    const title = link?.textContent?.trim() || rawHref || 'Torrent';

    const metaParts: string[] = [];
    for (const td of Array.from(table.querySelectorAll('td'))) {
      if (td.querySelector('a')) continue;
      const text = td.textContent?.replace(/\s+/g, ' ').trim();
      if (text) metaParts.push(text);
    }

    const actions = el('div', { className: 'ehx-pop-actions' });
    if (href) {
      actions.appendChild(
        button({
          label: t('enh.torrents'),
          href,
          target: '_blank',
          variant: 'default',
          size: 'sm',
        }),
      );
      if (copyMagnet) {
        const magnet = extractMagnetFromUrl(href);
        if (magnet) {
          actions.appendChild(
            copyButton({
              text: magnet,
              label: t('enh.magnet'),
              copiedLabel: t('common.copied'),
              variant: 'outline',
              size: 'sm',
              write: copyText,
            }),
          );
        }
      }
    }

    const titleNode = href
      ? el('a', {
          href,
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'ehx-pop-title',
          textContent: title,
        })
      : el('div', { className: 'ehx-pop-title', textContent: title });

    list.appendChild(
      el('div', { className: 'ehx-pop-card' }, [
        titleNode,
        metaParts.length > 0
          ? el('div', { className: 'ehx-pop-meta' }, [
              ...metaParts.map((part) => el('span', { textContent: part })),
            ])
          : null,
        actions,
      ]),
    );
  }

  if (list.children.length === 0) {
    const emptyText =
      doc.querySelector('#torrentinfo')?.textContent?.trim() ||
      t('tracker.emptyTitle');
    list.appendChild(el('p', { className: 'ehx-pop-muted', textContent: emptyText }));
  }

  return list;
}

function buildArchiveContent(
  doc: Document,
  sourceUrl: string,
  setBody: (node: Node) => void,
): HTMLElement {
  const container = el('div', { className: 'ehx-pop-list' });
  const db = doc.querySelector('#db') ?? doc.body;
  if (!db) {
    container.appendChild(
      el('p', { className: 'ehx-pop-muted', textContent: t('tracker.emptyTitle') }),
    );
    return container;
  }

  const submitForm = async (form: HTMLFormElement, submitName: string, submitValue: string) => {
    const action = resolveSameOriginUrl(form.getAttribute('action') || sourceUrl) ?? sourceUrl;
    const data = new URLSearchParams();
    for (const inputEl of Array.from(form.querySelectorAll<HTMLInputElement>('input'))) {
      if (!inputEl.name) continue;
      if ((inputEl.type === 'radio' || inputEl.type === 'checkbox') && !inputEl.checked) {
        continue;
      }
      if (inputEl.type === 'submit') continue;
      data.append(inputEl.name, inputEl.value);
    }
    if (submitName) data.append(submitName, submitValue);

    setBody(el('div', { className: 'ehx-pop-loading', textContent: t('ts.loading') }));
    try {
      const res = await queuedRequest({
        method: 'POST',
        url: action,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        data: data.toString(),
        priority: 10,
      });
      const nextDoc = parseHtmlDoc(res.text);
      setBody(buildArchiveContent(nextDoc, res.finalUrl || action, setBody));
    } catch {
      setBody(el('p', { className: 'ehx-pop-muted', textContent: t('auth.msg.networkError') }));
    }
  };

  // Show heading / status paragraphs cleanly
  for (const p of Array.from(db.querySelectorAll('p'))) {
    const text = p.textContent?.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const link = p.querySelector<HTMLAnchorElement>('a[href]');
    if (link) {
      const href = resolveSameOriginUrl(link.getAttribute('href') ?? '');
      if (href) {
        container.appendChild(
          button({
            label: link.textContent?.trim() || href,
            href,
            target: '_blank',
            variant: 'default',
            size: 'sm',
          }),
        );
        continue;
      }
    }
    container.appendChild(el('p', { className: 'ehx-pop-text', textContent: text }));
  }

  // Render download / H@H forms as native kit buttons
  const forms = Array.from(db.querySelectorAll<HTMLFormElement>('form'));
  if (forms.length > 0) {
    const row = el('div', { className: 'ehx-pop-arch-row' });
    for (const form of forms) {
      const card = el('div', { className: 'ehx-pop-card' });
      const infoText = Array.from(form.querySelectorAll('strong, div'))
        .map((n) => n.textContent?.replace(/\s+/g, ' ').trim())
        .filter((s, i, arr): s is string => !!s && s.length < 120 && arr.indexOf(s) === i)
        .slice(0, 3);
      for (const line of infoText) {
        card.appendChild(el('span', { className: 'ehx-pop-muted', textContent: line }));
      }

      const actions = el('div', { className: 'ehx-pop-actions' });
      const submits = Array.from(form.querySelectorAll<HTMLInputElement>('input[type="submit"]'));
      for (const sub of submits) {
        actions.appendChild(
          button({
            label: sub.value || t('enh.archive'),
            variant: 'default',
            size: 'sm',
            onClick: () => {
              void submitForm(form, sub.name, sub.value);
            },
          }),
        );
      }

      const hLinks = Array.from(form.querySelectorAll<HTMLAnchorElement>('a[href]'));
      for (const a of hLinks) {
        const href = resolveSameOriginUrl(a.getAttribute('href') ?? '');
        if (!href) continue;
        actions.appendChild(
          button({
            label: a.textContent?.trim() || 'Open',
            href,
            target: '_blank',
            variant: 'outline',
            size: 'sm',
          }),
        );
      }

      if (actions.children.length > 0) {
        card.appendChild(actions);
        row.appendChild(card);
      }
    }
    if (row.children.length > 0) {
      container.appendChild(row);
    }
  }

  // Fallback for standalone links (e.g. "Click Here To Start Downloading")
  const extraLinks = Array.from(db.querySelectorAll<HTMLAnchorElement>('a[href]')).filter(
    (a) => !a.closest('form') && !a.closest('p'),
  );
  for (const a of extraLinks) {
    const href = resolveSameOriginUrl(a.getAttribute('href') ?? '');
    if (!href) continue;
    const label = a.textContent?.trim() || href;
    if (/window\.close/i.test(a.getAttribute('onclick') ?? '')) continue;
    container.appendChild(
      button({
        label,
        href,
        target: '_blank',
        variant: 'outline',
        size: 'sm',
      }),
    );
  }

  if (container.children.length === 0) {
    const text = db.textContent?.replace(/\s+/g, ' ').trim() || t('tracker.emptyTitle');
    container.appendChild(el('p', { className: 'ehx-pop-text', textContent: text }));
  }

  return container;
}

export interface PopupsController {
  bindCards(): void;
  cleanup(): void;
}

export function mountPopups(
  page: PageType,
  settings: EnhancerSettings,
): PopupsController {
  addKitStyles(STYLE_ID, POPUPS_SHADOW_CSS);

  let lightStyle: HTMLStyleElement | null = null;
  let openDialog: DialogHandle | null = null;
  const createdButtons: HTMLButtonElement[] = [];

  const ensureLightStyle = () => {
    if (lightStyle?.isConnected) return;
    lightStyle = document.getElementById(LIGHT_STYLE_ID) as HTMLStyleElement | null;
    if (!lightStyle) {
      lightStyle = document.createElement('style');
      lightStyle.id = LIGHT_STYLE_ID;
      lightStyle.textContent = POPUPS_LIGHT_CSS;
      (document.head ?? document.documentElement).appendChild(lightStyle);
    }
  };

  const openModalWithUrl = async (
    title: string,
    url: string,
    kind: 'archive' | 'torrents',
  ) => {
    openDialog?.close();
    const loading = el('div', {
      className: 'ehx-pop-loading',
      textContent: t('ts.loading'),
    });
    const handle = dialog({
      title,
      size: 'md',
      content: loading,
    });
    openDialog = handle;
    handle.open();

    const setBody = (node: Node) => {
      handle.body.replaceChildren(node);
    };

    try {
      const res = await queuedRequest({ url, priority: 10 });
      if (!handle.isOpen()) return;
      const doc = parseHtmlDoc(res.text);
      if (kind === 'torrents') {
        setBody(buildTorrentsContent(doc, settings.copyMagnet));
      } else {
        setBody(buildArchiveContent(doc, res.finalUrl || url, setBody));
      }
    } catch {
      if (!handle.isOpen()) return;
      setBody(
        el('p', {
          className: 'ehx-pop-muted',
          textContent: t('auth.msg.networkError'),
        }),
      );
    }
  };

  const onDetailClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) {
      return;
    }
    const target = e.target as Element | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[onclick*="popUp("]');
    if (!anchor) return;

    const rawUrl = extractPopUpUrl(anchor.getAttribute('onclick'));
    if (!rawUrl) return;
    const resolved = resolveSameOriginUrl(rawUrl);
    if (!resolved) return;

    const isArchive = /archiver\.php/i.test(resolved);
    const isTorrents = /gallerytorrents\.php/i.test(resolved);
    const isAddFav = /gallerypopups\.php/i.test(resolved) && /act=addfav/i.test(resolved);

    if (isTorrents) {
      const label = anchor.textContent?.trim() ?? '';
      if (settings.quickSingleTorrent && /\(1\)\s*$/.test(label)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        void queuedRequest({ url: resolved, priority: 10 })
          .then((res) => {
            const doc = parseHtmlDoc(res.text);
            const firstLink = doc.querySelector<HTMLAnchorElement>(
              '#torrentinfo table a[href]',
            );
            const dlUrl = resolveSameOriginUrl(firstLink?.getAttribute('href') ?? '');
            if (dlUrl) {
              triggerDownload(dlUrl);
              return;
            }
            void openModalWithUrl(t('enh.torrents'), resolved, 'torrents');
          })
          .catch(() => {
            toast({ title: t('auth.msg.networkError'), variant: 'destructive' });
          });
        return;
      }

      if (settings.betterPopups || settings.copyMagnet) {
        e.preventDefault();
        e.stopImmediatePropagation();
        void openModalWithUrl(t('enh.torrents'), resolved, 'torrents');
      }
      return;
    }

    if (isArchive && settings.betterPopups) {
      e.preventDefault();
      e.stopImmediatePropagation();
      void openModalWithUrl(t('enh.archive'), resolved, 'archive');
      return;
    }

    if (isAddFav && settings.betterPopups) {
      const info = extractGidToken(location.href);
      if (!info) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      openDialog?.close();
      openDialog = openQuickFavDialog({
        gid: info.gid,
        token: info.token,
        onUpdated: (_favcat, catName) => {
          const link = document.getElementById('favoritelink');
          if (link) {
            link.textContent = catName ? ` ${catName}` : ' Add to Favorites';
          }
        },
      });
    }
  };

  if (
    page === 'galleryDetail' &&
    (settings.betterPopups || settings.copyMagnet || settings.quickSingleTorrent)
  ) {
    document.addEventListener('click', onDetailClick, true);
  }

  const bindCards = () => {
    if (!settings.betterPopups) return;
    if (page !== 'galleryList' && page !== 'favorites') return;
    ensureLightStyle();

    const cards = Array.from(document.querySelectorAll('.gl1t'));
    for (const card of cards) {
      const gldown = card.querySelector('.gldown');
      if (!gldown || gldown.querySelector(`[${ARCH_BTN_ATTR}]`)) continue;

      const link = card.querySelector<HTMLAnchorElement>('a[href*="/g/"]');
      const info = link ? extractGidToken(link.href) : null;
      if (!info) continue;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ehx-arch-btn';
      btn.textContent = t('enh.archiveBtn');
      btn.title = t('enh.archive');
      btn.setAttribute('aria-label', t('enh.archive'));
      btn.setAttribute(ARCH_BTN_ATTR, '1');

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (btn.disabled) return;
        btn.disabled = true;
        void fetchGDataBatch([{ gid: info.gid, token: info.token }])
          .then((map) => {
            const meta = map.get(info.key);
            if (!meta?.archiver_key) {
              toast({ title: t('auth.msg.networkError'), variant: 'destructive' });
              return;
            }
            const url = `${location.origin}/archiver.php?gid=${info.gid}&token=${encodeURIComponent(info.token)}&or=${encodeURIComponent(meta.archiver_key)}`;
            void openModalWithUrl(t('enh.archive'), url, 'archive');
          })
          .catch(() => {
            toast({ title: t('auth.msg.networkError'), variant: 'destructive' });
          })
          .finally(() => {
            btn.disabled = false;
          });
      });

      gldown.appendChild(btn);
      createdButtons.push(btn);
    }
  };

  bindCards();

  return {
    bindCards,
    cleanup: () => {
      document.removeEventListener('click', onDetailClick, true);
      openDialog?.close();
      openDialog = null;
      for (const btn of createdButtons) {
        btn.remove();
      }
      createdButtons.length = 0;
      if (lightStyle?.isConnected) {
        lightStyle.remove();
      }
      lightStyle = null;
    },
  };
}

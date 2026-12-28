import { extractGidToken, fetchGDataBatch } from '@/core/api';
import { gmCopy } from '@/core/gm';
import { parseHtmlDoc, queuedRequest } from '@/core/queue';
import type { PageType } from '@/core/types';
import { t } from '@/i18n';
import { markDownloaded } from '@/modules/tracker/store';
import {
  addKitStyles,
  button,
  copyButton,
  dialog,
  el,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import { addClientAction } from '@/ui/clients';
import { extractMagnetFromUrl } from './helpers';
import { openQuickFavDialog } from './quickFav';
import { rememberTorrent } from '../shadcnSite/catalogues';
import { catalogueDialog } from '../shadcnSite/catalogueDialog';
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
  min-width: 0;
  overflow-wrap: anywhere;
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
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
  gap: 8px;
}

.__P__-pop-loading {
  padding: 16px 0;
  text-align: center;
  font-size: 12px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-iframe {
  width: 100%;
  height: min(480px, 62vh);
  border: 1px solid var(--__P__-border);
  border-radius: var(--__P__-radius);
  background: var(--__P__-background);
  box-sizing: border-box;
}

.__P__-pop-frame-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}

.__P__-pop-subtitle {
  margin: 0 0 2px;
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-muted-foreground);
  overflow-wrap: anywhere;
}

.__P__-pop-torrent-name {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--__P__-foreground);
  overflow-wrap: anywhere;
}

.__P__-pop-stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(max(30%, min(112px, 100%)), 1fr));
  gap: 6px;
  margin: 4px 0 2px;
}

.__P__-pop-stat-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 7px 10px;
  border-radius: calc(var(--__P__-radius) - 2px);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-pop-stat-k {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-stat-v {
  font-size: 12px;
  font-weight: 600;
  color: var(--__P__-foreground);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.__P__-pop-seed--ok {
  color: color-mix(in srgb, var(--__P__-success) 63%, var(--__P__-foreground));
}

.__P__-pop-seed--zero {
  color: var(--__P__-muted-foreground);
}

.__P__-pop-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.__P__-pop-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  font-variant-numeric: tabular-nums;
}

.__P__-pop-pill strong {
  color: var(--__P__-foreground);
  font-weight: 600;
}

.__P__-pop-pill.--ok strong {
  color: color-mix(in srgb, var(--__P__-success) 63%, var(--__P__-foreground));
}

.__P__-pop-note {
  padding: 8px 10px;
  border-left: 3px solid var(--__P__-primary);
  border-radius: 0 calc(var(--__P__-radius) - 2px) calc(var(--__P__-radius) - 2px) 0;
  background: var(--__P__-background);
  font-size: 12px;
  line-height: 1.45;
  color: var(--__P__-foreground);
  white-space: pre-wrap;
  word-break: break-word;
}

.__P__-pop-hint {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-pop-footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
  padding-top: 10px;
  border-top: 1px solid var(--__P__-border);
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

// Download links may use a CDN. Requests made by the script have a narrower scope.
function resolveLink(raw: string, base: string): string | null {
  if (!raw.trim() || raw.trim().startsWith('#')) return null;
  try {
    const resolved = new URL(raw, base);
    if (resolved.username || resolved.password) return null;
    if (resolved.protocol !== 'https:' && resolved.protocol !== 'http:') {
      return null;
    }
    return resolved.toString();
  } catch {
    return null;
  }
}

function isPopupOrigin(url: string): boolean {
  const { origin } = new URL(url);
  return origin === 'https://exhentai.org' || origin === 'https://e-hentai.org';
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

function extractPreferredTorrentUrl(anchor: HTMLAnchorElement, base: string): string | null {
  const onclick = anchor.getAttribute('onclick') ?? '';
  const match = onclick.match(/document\.location\s*=\s*['"]([^'"]+)['"]/);
  if (match?.[1]) {
    const fromOnclick = resolveLink(match[1], base);
    if (fromOnclick) return fromOnclick;
  }
  return resolveLink(anchor.getAttribute('href') ?? '', base);
}

function parseGalleryParams(sourceUrl: string): { gid: string | null; token: string | null; baseUrl: string | null } {
  try {
    const parsed = new URL(sourceUrl, location.href);
    const gid = parsed.searchParams.get('gid');
    const token = parsed.searchParams.get('t');
    if (gid && token) {
      return {
        gid,
        token,
        baseUrl: `${parsed.origin}/gallerytorrents.php?gid=${encodeURIComponent(gid)}&t=${encodeURIComponent(token)}`,
      };
    }
  } catch {
    // Ignore invalid URL
  }
  return { gid: null, token: null, baseUrl: null };
}

function buildStatCell(label: string, value: string, tone?: 'ok' | 'zero'): HTMLElement {
  const cls =
    tone === 'ok'
      ? 'ehx-pop-stat-v ehx-pop-seed--ok'
      : tone === 'zero'
        ? 'ehx-pop-stat-v ehx-pop-seed--zero'
        : 'ehx-pop-stat-v';
  return el('div', { className: 'ehx-pop-stat-cell' }, [
    el('span', { className: 'ehx-pop-stat-k', textContent: label }),
    el('span', { className: cls, textContent: value, title: value }),
  ]);
}

function buildStatPill(label: string, value: string, ok?: boolean): HTMLElement {
  return el('span', { className: ok ? 'ehx-pop-pill --ok' : 'ehx-pop-pill' }, [
    el('span', { textContent: label }),
    el('strong', { textContent: value }),
  ]);
}

export function buildTorrentsContent(
  doc: Document,
  copyMagnet: boolean,
  sourceUrl: string,
  onNavigate?: (nextUrl: string) => void,
  center?: {file:boolean;qbit:boolean},
): HTMLElement {
  addKitStyles(STYLE_ID, POPUPS_SHADOW_CSS);
  const allowFile = center?.file ?? true;
  const list = el('div', { className: 'ehx-pop-list' });
  const pageKey = extractGidToken(location.href)?.key ?? null;
  const gParams = parseGalleryParams(sourceUrl);
  const dlKey = gParams.gid && gParams.token ? `${gParams.gid}.${gParams.token}` : pageKey;
  const markDl = () => {
    if (dlKey) markDownloaded(dlKey);
  };

  // Case 1: Single-Torrent Detail View (#ett table)
  const ettTable = doc.querySelector<HTMLTableElement>('#ett');
  if (ettTable) {
    const titleText =
      doc.querySelector('#torrentinfo h1')?.textContent?.trim() || t('torrent.title');

    const stats = new Map<string, string>();
    for (const row of Array.from(ettTable.querySelectorAll('tr'))) {
      const cells = Array.from(row.querySelectorAll('td'));
      for (let i = 0; i + 1 < cells.length; i += 2) {
        const k = cells[i]?.textContent?.replace(/:\s*$/, '').trim().toLowerCase() ?? '';
        const v = cells[i + 1]?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
        if (k && v) stats.set(k, v);
      }
    }

    const dlAnchors = Array.from(
      doc.querySelectorAll<HTMLAnchorElement>('#torrentinfo a[href*=".torrent"]'),
    );
    let personalizedUrl: string | null = null;
    let redistributableUrl: string | null = null;
    for (const a of dlAnchors) {
      const text = (a.textContent ?? '').toLowerCase();
      const rawHref = resolveLink(a.getAttribute('href') ?? '', sourceUrl);
      const prefUrl = extractPreferredTorrentUrl(a, sourceUrl);
      if (text.includes('redistributable')) {
        if (!redistributableUrl) redistributableUrl = rawHref || prefUrl;
      } else if (text.includes('personalized')) {
        if (!personalizedUrl) personalizedUrl = prefUrl || rawHref;
      } else if (!personalizedUrl) {
        personalizedUrl = prefUrl || rawHref;
      } else if (!redistributableUrl) {
        redistributableUrl = rawHref || prefUrl;
      }
    }

    const primaryUrl = personalizedUrl || redistributableUrl;
    const magnet =
      (primaryUrl ? extractMagnetFromUrl(primaryUrl) : null) ||
      (redistributableUrl ? extractMagnetFromUrl(redistributableUrl) : null);

    const seedsVal = stats.get('seeds') ?? '0';
    const seedsNum = Number.parseInt(seedsVal, 10) || 0;

    const cardChildren: Array<Node | null> = [
      el('div', { className: 'ehx-pop-torrent-name', textContent: titleText }),
      el('div', { className: 'ehx-pop-stat-grid' }, [
        buildStatCell(t('torrent.size'), stats.get('size') ?? '—'),
        buildStatCell(t('torrent.seeds'), seedsVal, seedsNum > 0 ? 'ok' : 'zero'),
        buildStatCell(t('torrent.dlers'), stats.get('dlers') ?? '0'),
        buildStatCell(t('torrent.posted'), stats.get('posted') ?? '—'),
        buildStatCell(t('torrent.uploader'), stats.get('uploader') ?? '—'),
        buildStatCell(t('torrent.completes'), stats.get('completes') ?? '0'),
      ]),
    ];

    const commentText = doc.querySelector('#etd')?.textContent?.trim() ?? '';
    if (commentText && !/^no comments were given/i.test(commentText)) {
      cardChildren.push(el('div', { className: 'ehx-pop-note', textContent: commentText }));
    }

    const actions = el('div', { className: 'ehx-pop-actions' });
    if (allowFile && primaryUrl) {
      actions.appendChild(
        button({
          label: t('torrent.download'),
          href: primaryUrl,
          target: '_blank',
          variant: 'default',
          size: 'sm',
          onClick: markDl,
        }),
      );
    }
    if (allowFile && redistributableUrl && redistributableUrl !== primaryUrl) {
      actions.appendChild(
        button({
          label: t('torrent.redistribute'),
          href: redistributableUrl,
          target: '_blank',
          variant: 'outline',
          size: 'sm',
          onClick: markDl,
        }),
      );
    }
    if (magnet && center?.qbit !== false) addClientAction(actions,magnet.split(':').pop() ?? '',titleText);
    if (copyMagnet && magnet) {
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
    cardChildren.push(actions);

    if (allowFile && redistributableUrl && redistributableUrl !== primaryUrl) {
      cardChildren.push(
        el('p', {
          className: 'ehx-pop-hint',
          textContent: t('torrent.hint'),
        }),
      );
    }

    if (gParams.baseUrl || (gParams.gid && gParams.token)) {
      const footer = el('div', { className: 'ehx-pop-footer-links' });
      if (gParams.baseUrl && onNavigate) {
        footer.appendChild(
          button({
            label: t('torrent.all'),
            variant: 'ghost',
            size: 'sm',
            onClick: () => onNavigate(gParams.baseUrl!),
          }),
        );
      } else {
        footer.appendChild(el('span'));
      }
      if (gParams.gid && gParams.token) {
        footer.appendChild(
          button({
            label: t('torrent.gallery'),
            href: `${location.origin}/g/${gParams.gid}/${gParams.token}/`,
            target: '_blank',
            variant: 'ghost',
            size: 'sm',
          }),
        );
      }
      cardChildren.push(footer);
    }

    list.appendChild(el('div', { className: 'ehx-pop-card' }, cardChildren));
    return list;
  }

  // Case 2: Gallery Torrents List View (multiple torrent forms inside #torrentinfo)
  const heading = doc.querySelector('#torrentinfo h1')?.textContent?.trim();
  if (heading) {
    list.appendChild(el('p', { className: 'ehx-pop-subtitle', textContent: heading }));
  }

  const forms = Array.from(doc.querySelectorAll<HTMLElement>('#torrentinfo form')).filter((f) =>
    f.querySelector('table a[href]'),
  );
  const blocks: HTMLElement[] =
    forms.length > 0
      ? forms
      : Array.from(doc.querySelectorAll<HTMLElement>('#torrentinfo table'));

  for (const block of blocks) {
    const link =
      block.querySelector<HTMLAnchorElement>('a[href*=".torrent"]') ??
      block.querySelector<HTMLAnchorElement>('a[href]');
    if (!link) continue;

    const href = extractPreferredTorrentUrl(link, sourceUrl);
    const title = link.textContent?.trim() || t('torrent.title');
    const hash = extractMagnetFromUrl(href ?? '')?.split(':').pop() ?? '';
    if (hash && gParams.gid) rememberTorrent(String(gParams.gid),{name:title,hash});
    const gtid =
      block.querySelector<HTMLInputElement>('input[name="gtid"]')?.value?.trim() ?? '';

    const fullText = block.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    const pick = (re: RegExp): string | null => fullText.match(re)?.[1]?.trim() ?? null;
    const size = pick(/Size:\s*([0-9.]+\s*[KMGT]?i?B)/i);
    const seeds = pick(/Seeds:\s*(\d+)/i);
    const peers = pick(/Peers:\s*(\d+)/i);
    const dls = pick(/Downloads:\s*(\d+)/i);
    const posted = pick(/Posted:\s*(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/i);
    const uploader = pick(/Uploader:\s*(\S+)/i);

    const pills = el('div', { className: 'ehx-pop-pills' });
    if (size) pills.appendChild(buildStatPill(t('torrent.size'), size));
    if (seeds !== null) {
      pills.appendChild(buildStatPill(t('torrent.seeds'), seeds, (Number.parseInt(seeds, 10) || 0) > 0));
    }
    if (peers !== null) pills.appendChild(buildStatPill(t('torrent.peers'), peers));
    if (dls !== null) pills.appendChild(buildStatPill(t('torrent.dls'), dls));
    if (uploader) pills.appendChild(buildStatPill(t('torrent.by'), uploader));
    if (posted) pills.appendChild(buildStatPill(t('torrent.posted'), posted));

    const actions = el('div', { className: 'ehx-pop-actions' });
    if (href) {
      if (allowFile) actions.appendChild(
        button({
          label: t('torrent.download'),
          href,
          target: '_blank',
          variant: 'default',
          size: 'sm',
          onClick: markDl,
        }),
      );
      if (center?.qbit !== false) addClientAction(actions,hash,title);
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
    if (!center && hash) actions.append(button({
      label:'Sukebei', size:'sm', variant:'outline',
      onClick:() => catalogueDialog(heading ?? '', '', {name:title,hash}),
    }));
    if (gtid && gParams.baseUrl && onNavigate) {
      const detailUrl = `${gParams.baseUrl}&gtid=${encodeURIComponent(gtid)}`;
      actions.appendChild(
        button({
          label: t('torrent.details'),
          variant: 'ghost',
          size: 'sm',
          onClick: () => onNavigate(detailUrl),
        }),
      );
    }

    const titleNode = allowFile && href
      ? el('a', {
          href,
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'ehx-pop-title',
          textContent: title,
          onclick: markDl,
        })
      : el('div', { className: 'ehx-pop-title', textContent: title });

    list.appendChild(
      el('div', { className: 'ehx-pop-card' }, [
        titleNode,
        pills.childNodes.length > 0 ? pills : null,
        actions,
      ]),
    );
  }

  if (list.querySelectorAll('.ehx-pop-card').length === 0) {
    const emptyText = center ? t('tracker.emptyTitle') :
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

  const archiveKey =
    extractGidToken(sourceUrl)?.key ?? extractGidToken(location.href)?.key ?? null;
  const markArchiveDl = () => {
    if (archiveKey) markDownloaded(archiveKey);
  };
  const isActiveFreeText = (txt: string): boolean =>
    /click here to start downloading|already|free|continue/i.test(txt);

  const submitForm = async (form: HTMLFormElement, submitName: string, submitValue: string) => {
    const action = resolveLink(form.getAttribute('action') || sourceUrl, sourceUrl);
    if (!action || !isPopupOrigin(action) || new URL(action).origin !== new URL(sourceUrl).origin) {
      setBody(el('p', { className: 'ehx-pop-muted', textContent: t('auth.msg.networkError') }));
      return;
    }
    const data = new URLSearchParams();
    for (const inputEl of Array.from(form.querySelectorAll<HTMLInputElement>('input'))) {
      if (!inputEl.name || inputEl.disabled) continue;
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
      if (!isPopupOrigin(res.finalUrl || action)) throw new Error('Unexpected archive origin');
      const nextDoc = parseHtmlDoc(res.text);
      if (res.status >= 200 && res.status < 300) markArchiveDl();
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
      const href = resolveLink(link.getAttribute('href') ?? '', sourceUrl);
      if (href) {
        container.appendChild(
          button({
            label: link.textContent?.trim() || href,
            href,
            target: '_blank',
            variant: 'default',
            size: 'sm',
            onClick: markArchiveDl,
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
        if (sub.disabled) continue;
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
        const href = resolveLink(a.getAttribute('href') ?? '', sourceUrl);
        if (!href) continue;
        actions.appendChild(
          button({
            label: a.textContent?.trim() || t('common.open'),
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
    const href = resolveLink(a.getAttribute('href') ?? '', sourceUrl);
    if (!href) continue;
    const label = a.textContent?.trim() || href;
    if (/window\.close/i.test(a.getAttribute('onclick') ?? '')) continue;
    container.appendChild(
      button({
        label,
        href,
        target: '_blank',
        variant: isActiveFreeText(label) ? 'default' : 'outline',
        size: 'sm',
        onClick: markArchiveDl,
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
    initialDoc?: Document,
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

    const loadUrl = async (targetUrl: string, existing?: Document) => {
      setBody(
        el('div', {
          className: 'ehx-pop-loading',
          textContent: t('ts.loading'),
        }),
      );
      try {
        if (!isPopupOrigin(targetUrl)) throw new Error('Unexpected popup origin');
        const res = existing ? null : await queuedRequest({ url: targetUrl, priority: 10 });
        if (!handle.isOpen()) return;
        const finalUrl = res?.finalUrl || targetUrl;
        if (!isPopupOrigin(finalUrl)) throw new Error('Unexpected popup origin');
        const doc = existing ?? parseHtmlDoc(res?.text ?? '');
        if (kind === 'torrents') {
          setBody(
            buildTorrentsContent(doc, settings.copyMagnet, finalUrl, (nextUrl) => {
              void loadUrl(nextUrl);
            }),
          );
        } else {
          setBody(buildArchiveContent(doc, finalUrl, setBody));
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

    await loadUrl(url, initialDoc);
  };

  const openIframeModal = (title: string, url: string) => {
    openDialog?.close();
    const iframe = document.createElement('iframe');
    iframe.className = 'ehx-pop-iframe';
    iframe.src = url;
    iframe.setAttribute('loading', 'eager');
    const footer = el('div', { className: 'ehx-pop-frame-footer' }, [
      button({
        label: t('common.newTab'),
        href: url,
        target: '_blank',
        variant: 'outline',
        size: 'sm',
      }),
    ]);
    const wrap = el('div', { className: 'ehx-pop-list' }, [iframe, footer]);
    const handle = dialog({
      title,
      size: 'lg',
      content: wrap,
    });
    openDialog = handle;
    handle.open();
  };

  const onPopupClick = (e: MouseEvent) => {
    if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) {
      return;
    }
    const target = e.target as Element | null;
    const anchor = target?.closest<HTMLAnchorElement>(
      'a[onclick*="popUp("], a[href*="gallerytorrents.php"], a[href*="archiver.php"], a[href*="gallerypopups.php"]',
    );
    if (!anchor) return;
    if (anchor.closest('#ehx-root')) return;

    const rawUrl =
      extractPopUpUrl(anchor.getAttribute('onclick')) ||
      anchor.getAttribute('href');
    if (!rawUrl || rawUrl === '#') return;
    const resolved = resolveLink(rawUrl, location.href);
    if (!resolved || !isPopupOrigin(resolved)) return;

    const popup = new URL(resolved);
    const isArchive = popup.pathname === '/archiver.php';
    const isTorrents = popup.pathname === '/gallerytorrents.php';
    const isAddFav = popup.pathname === '/gallerypopups.php' && popup.searchParams.get('act') === 'addfav';

    if (isTorrents) {
      const label = anchor.textContent?.trim() ?? '';
      if (
        page === 'galleryDetail' &&
        settings.quickSingleTorrent &&
        /\(1\)\s*$/.test(label)
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        void queuedRequest({ url: resolved, priority: 10 })
          .then((res) => {
            const base = res.finalUrl || resolved;
            if (!isPopupOrigin(base)) throw new Error('Unexpected torrent origin');
            const doc = parseHtmlDoc(res.text);
            const firstLink = doc.querySelector<HTMLAnchorElement>(
              '#torrentinfo a[href*=".torrent"]',
            );
            const dlUrl = firstLink && extractPreferredTorrentUrl(firstLink, base);
            if (dlUrl && /\.torrent$/i.test(new URL(dlUrl).pathname)) {
              triggerDownload(dlUrl);
              return;
            }
            void openModalWithUrl(t('enh.torrents'), base, 'torrents', doc);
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
      let gid = 0;
      let token = '';
      try {
        const parsed = new URL(resolved);
        gid = Number.parseInt(parsed.searchParams.get('gid') ?? '', 10) || 0;
        token = parsed.searchParams.get('t') ?? '';
      } catch {
        // Fallback below
      }
      if (!gid || !token) {
        const info = extractGidToken(location.href);
        if (!info) return;
        gid = info.gid;
        token = info.token;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      openDialog?.close();
      openDialog = openQuickFavDialog({
        gid,
        token,
        onUpdated: (_favcat, catName) => {
          const link = document.getElementById('favoritelink');
          if (link) {
            link.textContent = catName ? ` ${catName}` : ' Add to Favorites';
          }
        },
      });
      return;
    }

    // Any other popUp(...) link (expunge/rename/report/HentaiVerse/etc.)
    if (settings.betterPopups && anchor.getAttribute('onclick')?.includes('popUp(')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const label = anchor.textContent?.trim() || 'ExHentai';
      openIframeModal(label, resolved);
    }
  };

  if (settings.betterPopups || settings.copyMagnet || settings.quickSingleTorrent) {
    document.addEventListener('click', onPopupClick, true);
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
      document.removeEventListener('click', onPopupClick, true);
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

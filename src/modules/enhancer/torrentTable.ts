import { extractGidToken } from '@/core/api';
import { gmCopy } from '@/core/gm';
import { parseHtmlDoc, queuedRequest, RateLimitError } from '@/core/queue';
import { t } from '@/i18n';
import { markDownloaded } from '@/modules/tracker/store';
import { toast } from '@/ui/kit';
import { extractMagnetFromUrl } from './helpers';
import {
  loadEnhancerSettings, saveEnhancerSettings,
  type EnhancerSettings,
} from './settings';

const STYLE_ID = 'ehx-torrent-table-style';
const TOGGLE_ATTR = 'data-ehx-tt-toggle';
const COL_CLASS = 'ehx-tt-col';
const CELL_CLASS = 'ehx-tt-cell';

export interface ResolvedTorrentLink {
  downloadUrl: string;
  magnet: string | null;
}

const FALLBACK_CSS = `
.ehx-tt-col {
  width: 1%;
  white-space: nowrap;
  text-align: center;
}
.ehx-tt-cell {
  white-space: nowrap;
  text-align: center;
}
.ehx-tt-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
}
.ehx-tt-btn,
.ehx-tt-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid #3f3f46;
  background: #27272a;
  color: #f4f4f5;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, border-color 120ms ease, opacity 120ms ease;
}
.ehx-tt-btn:hover:not(:disabled),
.ehx-tt-toggle:hover {
  background: #3f3f46;
  border-color: #71717a;
}
.ehx-tt-btn:disabled {
  opacity: 0.55;
  cursor: wait;
}
`;

function resolveHttpUrl(raw: string, baseUrl: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw, baseUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

// The public torrent index can include galleries only available on ExHentai.
export function torrentFallback(url: string, status: number): string | null {
  if (status !== 404) return null;
  const source = new URL(url);
  if (source.origin !== 'https://e-hentai.org' || source.pathname !== '/gallerytorrents.php') return null;
  const mirror = new URL('/gallerytorrents.php', 'https://exhentai.org');
  for (const key of ['gid','t','gtid']) {
    const value = source.searchParams.get(key);
    if (!value || !(key === 't' ? /^[a-f0-9]+$/i : /^\d+$/).test(value)) return null;
    mirror.searchParams.set(key, value);
  }
  return mirror.href;
}

export function extractTorrentDownloadFromDoc(
  doc: Document,
  baseUrl: string,
  preferredTitle?: string,
): ResolvedTorrentLink | null {
  const anchors = Array.from(
    doc.querySelectorAll<HTMLAnchorElement>('#torrentinfo table a[href]'),
  );
  const files = anchors.filter(a => /\.torrent(?:[?#]|$)/i.test(a.getAttribute('href') ?? ''));
  if (files.length === 0) return null;

  const normPref = preferredTitle?.trim().toLowerCase() ?? '';
  let chosen: HTMLAnchorElement | null = null;

  if (normPref) {
    chosen =
      files.find((a) => {
        const text = (a.textContent ?? '').trim().toLowerCase();
        return text && (text === normPref || text.includes(normPref) || normPref.includes(text));
      }) ?? null;
  }
  if (!chosen) chosen = files[0] ?? null;
  if (!chosen) return null;

  const rawHref = chosen.getAttribute('href') ?? '';
  const downloadUrl = resolveHttpUrl(rawHref, baseUrl);
  if (!downloadUrl) return null;

  return {
    downloadUrl,
    magnet: extractMagnetFromUrl(downloadUrl),
  };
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

export interface TorrentTableHandle {
  apply: () => void;
  cleanup: () => void;
}

export function mountTorrentTable(settings: EnhancerSettings): TorrentTableHandle {
  const table = document.querySelector<HTMLTableElement>('table.itg');
  if (!table || !location.pathname.startsWith('/torrents.php')) {
    return { apply: () => {}, cleanup: () => {} };
  }

  let enabled = settings.torrentTableActions;
  const cache = new Map<string, Promise<ResolvedTorrentLink | null>>();

  let styleEl = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = FALLBACK_CSS;
    (document.head ?? document.documentElement).appendChild(styleEl);
  }

  const resolveRowTorrent = (
    popupUrl: string,
    preferredTitle: string,
  ): Promise<ResolvedTorrentLink | null> => {
    const mirror = loadEnhancerSettings().torrentMirror;
    const cacheKey = String(mirror) + ':' + popupUrl;
    const existing = cache.get(cacheKey);
    if (existing) return existing;

    const req = queuedRequest({ url: popupUrl, priority: 10 })
      .then(async (res) => {
        const fallback = mirror && torrentFallback(popupUrl, res.status);
        const page = fallback ? await queuedRequest({ url: fallback, priority: 10 }) : res;
        if (page.status !== 200) return null;
        return extractTorrentDownloadFromDoc(parseHtmlDoc(page.text), page.finalUrl, preferredTitle);
      })
      .then(info => {
        if (!info) toast({ title: t('enh.torrentUnavailable'), variant: 'destructive' });
        return info;
      })
      .catch(error => {
        toast({ title: t(error instanceof RateLimitError ? 'antiban.toast' : 'auth.msg.networkError'), variant: 'destructive' });
        return null;
      });
    cache.set(cacheKey, req);
    void req.then(info => { if (!info) cache.delete(cacheKey); });
    return req;
  };

  const clearColumns = () => {
    table.querySelectorAll(`.${COL_CLASS}, .${CELL_CLASS}`).forEach((n) => n.remove());
  };

  const apply = () => {
    if (!enabled) {
      clearColumns();
      return;
    }

    const rows = Array.from(table.querySelectorAll<HTMLTableRowElement>('tr'));
    for (const row of rows) {
      if (row.querySelector('th')) {
        if (!row.querySelector(`.${COL_CLASS}`)) {
          const th = document.createElement('th');
          th.className = COL_CLASS;
          th.textContent = t('enh.torrentColActions');
          row.appendChild(th);
        }
        continue;
      }

      if (row.querySelector(`.${CELL_CLASS}`)) continue;

      const popupLink = row.querySelector<HTMLAnchorElement>(
        'a[href*="gallerytorrents.php"]',
      );
      if (!popupLink) continue;

      const popupUrl = resolveHttpUrl(popupLink.getAttribute('href') ?? '', location.href);
      if (!popupUrl) continue;

      const galleryLink = row.querySelector<HTMLAnchorElement>('a[href*="/g/"]');
      const dlKey = extractGidToken(galleryLink?.href ?? '')?.key ?? null;
      const preferredTitle = popupLink.textContent?.trim() ?? '';

      const td = document.createElement('td');
      td.className = `itd ${CELL_CLASS}`;

      const actions = document.createElement('div');
      actions.className = 'ehx-tt-actions';

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'ehx-tt-btn ehx-tt-btn--dl';
      dlBtn.textContent = t('enh.torrentDl');
      dlBtn.title = t('enh.torrents');
      dlBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (dlBtn.disabled) return;
        const origLabel = dlBtn.textContent;
        dlBtn.disabled = true;
        dlBtn.textContent = '...';
        void resolveRowTorrent(popupUrl, preferredTitle)
          .then((info) => {
            if (!info) return;
            if (dlKey) markDownloaded(dlKey);
            triggerDownload(info.downloadUrl);
          })
          .finally(() => {
            dlBtn.disabled = false;
            dlBtn.textContent = origLabel;
          });
      });
      actions.appendChild(dlBtn);

      if (settings.copyMagnet) {
        const magBtn = document.createElement('button');
        magBtn.type = 'button';
        magBtn.className = 'ehx-tt-btn ehx-tt-btn--magnet';
        magBtn.textContent = t('enh.magnet');
        magBtn.title = t('enh.copyMagnet');
        magBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (magBtn.disabled) return;
          const origLabel = magBtn.textContent;
          magBtn.disabled = true;
          magBtn.textContent = '...';
          void resolveRowTorrent(popupUrl, preferredTitle)
            .then(async (info) => {
              if (!info) return;
              if (!info.magnet) {
                toast({ title: t('enh.magnetUnavailable'), variant: 'destructive' });
                return;
              }
              await copyText(info.magnet);
              magBtn.textContent = '✓';
              toast({ title: t('common.copied'), variant: 'success', duration: 1500 });
              setTimeout(() => {
                if (magBtn.isConnected) magBtn.textContent = origLabel;
              }, 1200);
            })
            .catch(() => {
              toast({ title: t('ts.copyFailed'), variant: 'destructive' });
            })
            .finally(() => {
              magBtn.disabled = false;
              if (magBtn.textContent === '...') magBtn.textContent = origLabel;
            });
        });
        actions.appendChild(magBtn);
      }

      td.appendChild(actions);
      row.appendChild(td);
    }
  };

  // Inline quick toggle inside #torrentform
  let toggleBtn: HTMLButtonElement | null = null;
  const host =
    document.querySelector<HTMLElement>('#torrentform p') ??
    document.querySelector<HTMLElement>('#torrentform');
  if (host && !document.querySelector(`[${TOGGLE_ATTR}="1"]`)) {
    toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'ehx-tt-toggle';
    toggleBtn.setAttribute(TOGGLE_ATTR, '1');
    const syncToggle = () => {
      if (!toggleBtn) return;
      toggleBtn.textContent = t('enh.torrentTableToggle');
      toggleBtn.dataset.active = enabled ? '1' : '0';
      toggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    };
    syncToggle();
    toggleBtn.addEventListener('click', () => {
      enabled = !enabled;
      saveEnhancerSettings({ torrentTableActions: enabled });
      syncToggle();
      apply();
    });
    host.appendChild(toggleBtn);
  }

  apply();

  return {
    apply,
    cleanup: () => {
      clearColumns();
      toggleBtn?.remove();
      styleEl?.remove();
      styleEl = null;
    },
  };
}

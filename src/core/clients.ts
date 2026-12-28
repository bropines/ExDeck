import { readStored } from '@/core/storage';

export function serviceOrigin(raw: string): string {
  if (!raw.trim()) return '';
  const url = new URL(raw);
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
      !(url.protocol === 'https:' || (url.protocol === 'http:' &&
        ['localhost','127.0.0.1','[::1]'].includes(url.hostname)))) throw Error('Invalid origin');
  return url.origin;
}

export function endpoint(service: 'qb' | 'lrr') {
  try { return serviceOrigin(readStored('clients.' + service, '')); }
  catch { return ''; }
}

export function productIds(text: string) {
  const ids = text.normalize('NFKC').toUpperCase().match(/(?<![A-Z0-9])(?:RJ|BJ)\d{6,8}(?![A-Z0-9])/g);
  return [...new Set(ids)].slice(0, 8);
}

export function archiveHits(json: string) {
  const rows: unknown = JSON.parse(json).data;
  if (!Array.isArray(rows)) throw Error('Unexpected search response');
  return rows.filter(row => row && typeof row.arcid === 'string' && /^[a-f0-9]{40}$/i.test(row.arcid)
    && typeof row.title === 'string').slice(0, 25).map(row => ({id: String(row.arcid), title: String(row.title)}));
}

export function stoppedTorrent(hash: string) {
  if (!/^[a-f0-9]{40}$/i.test(hash)) throw Error('Invalid infohash');
  const data = new FormData();
  data.set('urls', 'magnet:?xt=urn:btih:' + hash.toLowerCase());
  data.set('stopped', 'true');
  data.set('paused', 'true');
  return data;
}

import type { ExportedFavorite } from './formatters';

export type LibraryItem = Pick<ExportedFavorite,
  'gid' | 'token' | 'title' | 'category' | 'uploader' | 'pages' | 'rating' |
  'dateUploaded' | 'dateFavorited' | 'tags' | 'favcatTitle' | 'favnote'>;
type Change = 'added' | 'changed' | 'missing' | 'same';
export interface LibraryRow {
  item: LibraryItem;
  change: Change;
  version: boolean;
  key: string;
  search: string;
}

function fold(value: string): string {
  return value.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
}

// Never trust URLs or thumbnails from a file. Links are rebuilt on the current site.
export function readLibrary(text: string): LibraryItem[] {
  const data = JSON.parse(text);
  if (data?.source_script !== 'exhentai-suite' || !Array.isArray(data.favorites)
      || data.count !== data.favorites.length) throw Error('Invalid export');
  const seen = new Set<number>();
  const items: LibraryItem[] = [];
  for (const item of data.favorites) {
    if (!item || !Number.isSafeInteger(item.gid) || item.gid <= 0 ||
        typeof item.token !== 'string' || !/^[a-f0-9]{1,32}$/i.test(item.token)
        || typeof item.title !== 'string' || typeof item.category !== 'string'
        || [item.uploader, item.dateUploaded, item.dateFavorited, item.favcatTitle, item.favnote]
          .some(v => v != null && typeof v !== 'string')
        || (item.pages != null && (!Number.isSafeInteger(item.pages) || item.pages < 0))
        || (item.rating != null && (!Number.isFinite(item.rating) || item.rating < 0 || item.rating > 5))
        || !item.tags || typeof item.tags !== 'object' || Array.isArray(item.tags)
        || Object.values(item.tags).some(group => !Array.isArray(group) || group.some(tag => typeof tag !== 'string'))) {
      throw Error('Invalid favorite');
    }
    if (seen.has(item.gid)) continue;
    seen.add(item.gid);
    items.push(item);
  }
  return items;
}

function signature(item: LibraryItem): string {
  return JSON.stringify([item.token, item.title, item.category, item.uploader, item.pages,
    item.dateUploaded, item.favcatTitle, item.favnote, tags(item).sort()]);
}

function tags(item: LibraryItem): string[] {
  return Object.entries(item.tags).flatMap(([ns, values]) => values.map(tag => ns + ':' + tag));
}

export function libraryRows(current: LibraryItem[], previous?: LibraryItem[]): LibraryRow[] {
  const before = new Map(previous?.map(item => [item.gid, item]));
  const keys = new Map<string, number>();
  const rows: LibraryRow[] = [];
  function add(item: LibraryItem, change: Change) {
    const title = fold(item.title);
    const key = title.replace(/(?:\[(?:english|translated|digital|raw|v\d+)\]|\(v\d+\)|\sv\d+)$/i, '').trim();
    if (key) keys.set(key, (keys.get(key) ?? 0) + 1);
    const search = fold([item.gid, title, item.category, item.uploader, item.favcatTitle, item.favnote, ...tags(item)].join(' '));
    rows.push({ item, change, key, version:false, search });
  }
  for (const item of current) {
    const old = before.get(item.gid);
    add(item, old ? (signature(item) === signature(old) ? 'same' : 'changed') : previous ? 'added' : 'same');
    before.delete(item.gid);
  }
  for (const item of before.values()) add(item, 'missing');
  for (const row of rows) row.version = (keys.get(row.key) ?? 0) > 1;
  return rows;
}

export function queryLibrary(rows: LibraryRow[], query: string, filter: string, sort: string): LibraryRow[] {
  const terms = fold(query).split(' ');
  return rows.filter(row => (filter === 'versions' ? row.version : !filter || row.change === filter)
    && terms.every(term => row.search.includes(term))).sort(({item:a,key:ak}, {item:b,key:bk}) => {
      if (sort === 'title') return ak.localeCompare(bk);
      if (sort === 'rating') return (b.rating ?? -1) - (a.rating ?? -1);
      const field = sort === 'uploaded' ? 'dateUploaded' : 'dateFavorited';
      return (b[field] ?? '').localeCompare(a[field] ?? '');
    });
}

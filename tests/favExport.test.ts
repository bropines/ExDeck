import { describe, expect, test } from 'bun:test';
import {
  buildFavcatMap,
  findNextFavoritesUrl,
  formatAsCsv,
  formatAsJson,
  formatAsTxt,
  parseFavoritesPage,
  type ExportedFavorite,
} from '../src/modules/favExport/formatters';

interface MockNodeInit {
  textContent?: string;
  attrs?: Record<string, string>;
  selectors?: Record<string, MockNode[]>;
  style?: { backgroundPosition?: string };
}

interface MockNode {
  textContent: string;
  style?: { backgroundPosition?: string };
  getAttribute(name: string): string | null;
  querySelector(selector: string): MockNode | null;
  querySelectorAll(selector: string): MockNode[];
}

function makeNode(init: MockNodeInit = {}): MockNode {
  const attrs = init.attrs ?? {};
  const selectors = init.selectors ?? {};
  return {
    textContent: init.textContent ?? '',
    style: init.style,
    getAttribute(name: string) {
      return Object.prototype.hasOwnProperty.call(attrs, name)
        ? (attrs[name] ?? null)
        : null;
    },
    querySelector(selector: string) {
      const list = selectors[selector];
      return list && list.length > 0 ? (list[0] ?? null) : null;
    },
    querySelectorAll(selector: string) {
      return selectors[selector] ?? [];
    },
  };
}

function makeDoc(selectors: Record<string, MockNode[]>): Document {
  return makeNode({ selectors }) as unknown as Document;
}

const SAMPLE_FAV: ExportedFavorite = {
  gid: 123456,
  token: 'abcdef0123',
  url: 'https://exhentai.org/g/123456/abcdef0123/',
  title: 'Sample, "Quoted"\nGallery',
  dateUploaded: '2025-01-15 10:20',
  dateFavorited: '2025-02-20 18:45',
  category: 'Doujinshi',
  uploader: 'artist_user',
  rating: 4.5,
  favcat: 2,
  favcatTitle: 'Favorites 2',
  favnote: 'great art, must re-read',
  thumbnail: 'https://exhentai.org/t/12/34/thumb.jpg',
  pages: 42,
  tags: {
    female: ['glasses', 'schoolgirl'],
    language: ['english'],
  },
};

describe('formatAsTxt', () => {
  test('formats URLs with titles', () => {
    const out = formatAsTxt([SAMPLE_FAV], true);
    expect(out).toBe(
      'https://exhentai.org/g/123456/abcdef0123/ - Sample, "Quoted"\nGallery',
    );
  });

  test('formats URLs without titles', () => {
    const out = formatAsTxt([SAMPLE_FAV], false);
    expect(out).toBe('https://exhentai.org/g/123456/abcdef0123/');
  });

  test('returns empty string for empty list', () => {
    expect(formatAsTxt([], true)).toBe('');
    expect(formatAsTxt([], false)).toBe('');
  });
});

describe('formatAsJson', () => {
  test('outputs structured JSON with metadata', () => {
    const parsed = JSON.parse(formatAsJson([SAMPLE_FAV], 'exhentai')) as {
      source_script: string;
      source_site: string;
      date_generated: string;
      count: number;
      favorites: ExportedFavorite[];
    };

    expect(parsed.source_script).toBe('exhentai-suite');
    expect(parsed.source_site).toBe('exhentai');
    expect(parsed.count).toBe(1);
    expect(Number.isNaN(Date.parse(parsed.date_generated))).toBe(false);
    expect(parsed.favorites).toEqual([SAMPLE_FAV]);
  });
});

describe('formatAsCsv', () => {
  test('escapes commas, quotes, and newlines per RFC 4180', () => {
    const itemWithCrLf: ExportedFavorite = {
      ...SAMPLE_FAV,
      gid: 789,
      favnote: 'line1\r\nline2',
      uploader: null,
      rating: null,
      pages: null,
      dateFavorited: null,
    };

    const csv = formatAsCsv([SAMPLE_FAV, itemWithCrLf]);
    const lines = csv.split('\r\n');
    expect(lines[0]).toBe(
      'gid,token,url,title,category,uploader,rating,pages,dateUploaded,dateFavorited,favcat,favcatTitle,favnote,thumbnail,tags',
    );
    expect(csv).toContain('"Sample, ""Quoted""\nGallery"');
    expect(csv).toContain('"great art, must re-read"');
    expect(csv).toContain('"line1\r\nline2"');
    expect(csv).toContain('female:glasses; female:schoolgirl; language:english');
    expect(csv).toContain('789,abcdef0123,https://exhentai.org/g/123456/abcdef0123/,"Sample, ""Quoted""\nGallery",Doujinshi,,,,2025-01-15 10:20,,2,Favorites 2,"line1\r\nline2"');
  });
});

describe('findNextFavoritesUrl', () => {
  test('finds link via .searchnav a[href*="next="]', () => {
    const doc = makeDoc({
      '.searchnav a[href*="next="]': [
        makeNode({ attrs: { href: '/favorites.php?next=555' } }),
      ],
    });
    expect(
      findNextFavoritesUrl(doc, 'https://exhentai.org/favorites.php'),
    ).toBe('https://exhentai.org/favorites.php?next=555');
  });

  test('falls back to #dnext and #unext', () => {
    const docD = makeDoc({
      '#dnext': [makeNode({ attrs: { href: 'https://e-hentai.org/favorites.php?next=777' } })],
    });
    expect(
      findNextFavoritesUrl(docD, 'https://e-hentai.org/favorites.php'),
    ).toBe('https://e-hentai.org/favorites.php?next=777');

    const docU = makeDoc({
      '#unext': [makeNode({ attrs: { href: '?next=999' } })],
    });
    expect(
      findNextFavoritesUrl(docU, 'https://e-hentai.org/favorites.php'),
    ).toBe('https://e-hentai.org/favorites.php?next=999');
  });

  test('ignores empty, hash, javascript, or identical URLs and returns null', () => {
    const doc = makeDoc({
      '.searchnav a[href*="next="]': [makeNode({ attrs: { href: '#' } })],
      '#dnext': [makeNode({ attrs: { href: 'javascript:void(0)' } })],
      '#unext': [makeNode({ attrs: { href: 'https://exhentai.org/favorites.php' } })],
    });
    expect(
      findNextFavoritesUrl(doc, 'https://exhentai.org/favorites.php'),
    ).toBeNull();
  });
});

describe('buildFavcatMap & parseFavoritesPage', () => {
  test('extracts favcat indices from .ido > .nosel > .fp nodes', () => {
    const doc = makeDoc({
      '.ido > .nosel > .fp': [
        makeNode({
          attrs: { onclick: "document.location='https://exhentai.org/favorites.php?favcat=0'" },
          selectors: { div: [makeNode({ textContent: '12' }), makeNode({ textContent: 'Inbox' })] },
        }),
        makeNode({
          attrs: { onclick: "document.location='https://exhentai.org/favorites.php?favcat=3'" },
          selectors: { div: [makeNode({ textContent: '5' }), makeNode({ textContent: 'Read Later' })] },
        }),
        makeNode({
          textContent: 'Show All Favorites',
          selectors: { div: [makeNode({ textContent: 'Show All Favorites' })] },
        }),
      ],
    });

    const map = buildFavcatMap(doc);
    expect(map.get('Inbox')).toBe(0);
    expect(map.get('Read Later')).toBe(3);
    expect(map.has('Show All Favorites')).toBe(false);
  });

  test('parses extended mode (table.itg.glte) with full metadata', () => {
    const headerRow = makeNode();
    const galleryRow = makeNode({
      textContent: 'Favorited: 2025-03-01 12:30',
      selectors: {
        'a[href*="/g/"]': [
          makeNode({
            attrs: { href: 'https://exhentai.org/g/111222/deadbeef01/' },
          }),
        ],
        '.glink': [makeNode({ textContent: 'Extended Gallery Title' })],
        '.cn, .cs': [makeNode({ textContent: 'Manga' })],
        '[id^="posted_"]': [
          makeNode({
            textContent: '2024-11-05 08:15',
            attrs: { title: 'Read Later' },
          }),
        ],
        '.gl3e': [
          makeNode({ textContent: 'Favorited: 2025-03-01 12:30' }),
        ],
        '.gl3e div': [
          makeNode({ textContent: '24 pages' }),
        ],
        'a[href*="/uploader/"]': [makeNode({ textContent: 'uploader_one' })],
        '.ir': [
          makeNode({
            attrs: { style: 'background-position: -16px -21px; opacity: 1' },
          }),
        ],
        '.glfnote, [id^="favnote_"]': [
          makeNode({ textContent: 'Note: saved for weekend' }),
        ],
        img: [
          makeNode({
            attrs: { 'data-src': 'https://exhentai.org/t/11/12/cover.webp' },
          }),
        ],
        '.gt, .gtl': [
          makeNode({ attrs: { title: 'female:glasses' } }),
          makeNode({ attrs: { title: 'female:glasses' } }),
          makeNode({ attrs: { title: 'language:english' } }),
          makeNode({ textContent: 'full color' }),
        ],
      },
    });

    const doc = makeDoc({
      'table.itg.glte': [makeNode()],
      'table.itg.glte tr': [headerRow, galleryRow],
    });

    const items = parseFavoritesPage(
      doc,
      new Map([['Read Later', 3]]),
      'https://exhentai.org/',
    );
    expect(items).toEqual([
      {
        gid: 111222,
        token: 'deadbeef01',
        url: 'https://exhentai.org/g/111222/deadbeef01/',
        title: 'Extended Gallery Title',
        dateUploaded: '2024-11-05 08:15',
        dateFavorited: '2025-03-01 12:30',
        category: 'Manga',
        uploader: 'uploader_one',
        rating: 3.5,
        favcat: 3,
        favcatTitle: 'Read Later',
        favnote: 'saved for weekend',
        thumbnail: 'https://exhentai.org/t/11/12/cover.webp',
        pages: 24,
        tags: {
          female: ['glasses'],
          language: ['english'],
          misc: ['full color'],
        },
      },
    ]);
  });

  test('parses thumbnail mode (div.itg.gld)', () => {
    const card = makeNode({
      selectors: {
        'a[href*="/g/"]': [makeNode({ attrs: { href: '/g/333444/cafebabe99/' } })],
        '.glink': [makeNode({ textContent: 'Thumb Card' })],
        '.cn, .cs': [makeNode({ textContent: 'Artist CG' })],
        '.ir': [makeNode({ style: { backgroundPosition: '0px 0px' } })],
        img: [makeNode({ attrs: { src: 'https://e-hentai.org/t/33/34/t.jpg' } })],
        '.gl5t div': [makeNode({ textContent: '15 pages' })],
      },
    });

    const doc = makeDoc({
      'div.itg.gld': [makeNode()],
      'div.itg.gld > div.gl1t': [card],
    });

    const items = parseFavoritesPage(doc, new Map(), 'https://e-hentai.org');
    expect(items).toEqual([
      {
        gid: 333444,
        token: 'cafebabe99',
        url: 'https://e-hentai.org/g/333444/cafebabe99/',
        title: 'Thumb Card',
        dateUploaded: null,
        dateFavorited: null,
        category: 'Artist CG',
        uploader: null,
        rating: 5,
        favcat: null,
        favcatTitle: null,
        favnote: null,
        thumbnail: 'https://e-hentai.org/t/33/34/t.jpg',
        pages: 15,
        tags: {},
      },
    ]);
  });

  test('parses compact (gltc) and minimal (gltm) modes', () => {
    const compactRow = makeNode({
      selectors: {
        'a[href*="/g/"]': [makeNode({ attrs: { href: 'https://exhentai.org/g/555666/0123abcdef/' } })],
        '.glink': [makeNode({ textContent: 'Compact Item' })],
        '.cn, .cs': [makeNode({ textContent: 'Game CG' })],
        '.gl4c div': [makeNode({ textContent: '80 pages' })],
      },
    });
    const compactDoc = makeDoc({
      'table.itg.gltc': [makeNode()],
      'table.itg.gltc tr': [compactRow],
    });
    expect(parseFavoritesPage(compactDoc, new Map(), 'https://exhentai.org')[0]?.pages).toBe(80);

    const minimalRow = makeNode({
      selectors: {
        'a[href*="/g/"]': [makeNode({ attrs: { href: 'https://exhentai.org/g/777888/fedcba9876/' } })],
        '.glink': [makeNode({ textContent: 'Minimal Item' })],
        '.cn, .cs': [makeNode({ textContent: 'Cosplay' })],
      },
    });
    const minimalDoc = makeDoc({
      'table.itg.gltm': [makeNode()],
      'table.itg.gltm tr': [minimalRow],
    });
    expect(parseFavoritesPage(minimalDoc, new Map(), 'https://exhentai.org')[0]?.category).toBe('Cosplay');
  });
});

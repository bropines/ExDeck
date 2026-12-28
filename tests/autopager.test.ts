import { afterEach, describe, expect, test } from 'bun:test';
import {
  DEFAULT_AUTOPAGER_SETTINGS,
  countComments,
  extractGalleryThumbs,
  extractListItems,
  findNextGalleryThumbUrl,
  findNextListUrl,
  loadAutopagerSettings,
  normalizeAutopagerSettings,
  saveAutopagerSettings,
} from '../src/modules/autopager/logic';

interface MockElement {
  tagName: string;
  href?: string;
  classes: string[];
  children: MockElement[];
  classList: { contains: (cls: string) => boolean };
  getAttribute: (name: string) => string | null;
  querySelector: (selector: string) => MockElement | null;
}

function makeEl(
  tagName: string,
  opts: {
    href?: string;
    classes?: string[];
    children?: MockElement[];
    hasTh?: boolean;
    hasItdDescendant?: boolean;
  } = {},
): MockElement {
  const classes = opts.classes ?? [];
  const children = opts.children ?? [];
  return {
    tagName: tagName.toUpperCase(),
    href: opts.href,
    classes,
    children,
    classList: {
      contains: (cls: string) => classes.includes(cls),
    },
    getAttribute: (name: string) => {
      if (name === 'href') return opts.href ?? null;
      return null;
    },
    querySelector: (selector: string) => {
      if (selector === 'th') {
        if (opts.hasTh) return makeEl('th');
        return children.find((c) => c.tagName === 'TH') ?? null;
      }
      if (selector === '.itd') {
        if (opts.hasItdDescendant) return makeEl('td', { classes: ['itd'] });
        return children.find((c) => c.classes.includes('itd')) ?? null;
      }
      return null;
    },
  };
}

function makeDoc(map: Record<string, MockElement[]>): Document {
  return {
    querySelectorAll: (selector: string) => map[selector] ?? [],
    querySelector: (selector: string) => (map[selector]?.[0] ?? null),
  } as unknown as Document;
}

describe('normalizeAutopagerSettings & storage', () => {
  const originalGet = (globalThis as Record<string, unknown>).GM_getValue;
  const originalSet = (globalThis as Record<string, unknown>).GM_setValue;
  const store = new Map<string, unknown>();

  function setupStorage() {
    store.clear();
    (globalThis as Record<string, unknown>).GM_getValue = (
      key: string,
      def: unknown,
    ) => (store.has(key) ? store.get(key) : def);
    (globalThis as Record<string, unknown>).GM_setValue = (
      key: string,
      val: unknown,
    ) => {
      store.set(key, val);
    };
  }

  afterEach(() => {
    store.clear();
    if (originalGet === undefined) {
      delete (globalThis as Record<string, unknown>).GM_getValue;
    } else {
      (globalThis as Record<string, unknown>).GM_getValue = originalGet;
    }
    if (originalSet === undefined) {
      delete (globalThis as Record<string, unknown>).GM_setValue;
    } else {
      (globalThis as Record<string, unknown>).GM_setValue = originalSet;
    }
  });

  test('returns defaults for null/invalid raw values', () => {
    expect(normalizeAutopagerSettings(null)).toEqual(DEFAULT_AUTOPAGER_SETTINGS);
    expect(normalizeAutopagerSettings(undefined)).toEqual(
      DEFAULT_AUTOPAGER_SETTINGS,
    );
    expect(normalizeAutopagerSettings('bad')).toEqual(
      DEFAULT_AUTOPAGER_SETTINGS,
    );
  });

  test('clamps maxPages to 0..500 and delayMs to 500..10000', () => {
    expect(
      normalizeAutopagerSettings({ maxPages: -10, delayMs: 50 }),
    ).toEqual({
      ...DEFAULT_AUTOPAGER_SETTINGS,
      maxPages: 0,
      delayMs: 500,
    });

    expect(
      normalizeAutopagerSettings({ maxPages: 9999, delayMs: 25000 }),
    ).toEqual({
      ...DEFAULT_AUTOPAGER_SETTINGS,
      maxPages: 500,
      delayMs: 10000,
    });

    expect(
      normalizeAutopagerSettings({ maxPages: 12.7, delayMs: 1420.4 }),
    ).toEqual({
      ...DEFAULT_AUTOPAGER_SETTINGS,
      maxPages: 13,
      delayMs: 1420,
    });

    expect(
      normalizeAutopagerSettings({ maxPages: Number.NaN, delayMs: Infinity }),
    ).toEqual(DEFAULT_AUTOPAGER_SETTINGS);
  });

  test('loads and saves normalized settings slice', () => {
    setupStorage();
    expect(loadAutopagerSettings()).toEqual(DEFAULT_AUTOPAGER_SETTINGS);

    const saved = saveAutopagerSettings({
      infiniteList: false,
      maxPages: 999,
      delayMs: 50,
      fullWidth: true,
    });
    expect(saved).toEqual({
      ...DEFAULT_AUTOPAGER_SETTINGS,
      infiniteList: false,
      maxPages: 500,
      delayMs: 500,
      fullWidth: true,
    });
    expect(loadAutopagerSettings()).toEqual(saved);
  });
});

describe('findNextListUrl', () => {
  test('legacy bottom pagination, root search fallbacks, and invalid candidates', () => {
    const doc = makeDoc({
      '#dnext': [makeEl('a', {href:'https://example.com/?next=3'})],
      '#unext': [makeEl('a', {href:'/home.php?next=1'})],
      '.ptb td.ptds + td > a': [makeEl('a', {href:'/?next=45'})],
    });
    expect(findNextListUrl(doc, 'https://exhentai.org/manga')).toBe('https://exhentai.org/?next=45');
    expect(findNextGalleryThumbUrl(doc, 'https://exhentai.org/g/123/abc/')).toBeNull();
    const bottom = makeDoc({'.ptb td:last-child > a':[makeEl('a',{href:'?p=3'})]});
    expect(findNextGalleryThumbUrl(bottom, 'https://e-hentai.org/g/321/def/')).toBe('https://e-hentai.org/g/321/def/?p=3');
  });
  const base = 'https://exhentai.org/?next=2000';

  test('prefers #dnext then #unext then .searchnav then .ptt selectors', () => {
    const doc = makeDoc({
      '#dnext': [makeEl('a', { href: 'https://exhentai.org/?next=1975' })],
      '#unext': [makeEl('a', { href: 'https://exhentai.org/?next=1900' })],
      '.searchnav a[href*="next="]': [
        makeEl('a', { href: 'https://exhentai.org/?next=1800' }),
      ],
    });
    expect(findNextListUrl(doc, base)).toBe('https://exhentai.org/?next=1975');

    const docUnext = makeDoc({
      '#unext': [makeEl('a', { href: '?next=1950' })],
    });
    expect(findNextListUrl(docUnext, base)).toBe(
      'https://exhentai.org/?next=1950',
    );

    const docSearch = makeDoc({
      '.searchnav a[href*="next="]': [
        makeEl('a', { href: '?next=1925' }),
      ],
    });
    expect(findNextListUrl(docSearch, base)).toBe(
      'https://exhentai.org/?next=1925',
    );

    const docPtt = makeDoc({
      '.ptt td.ptds + td > a': [
        makeEl('a', { href: 'https://exhentai.org/?p=2' }),
      ],
    });
    expect(findNextListUrl(docPtt, 'https://exhentai.org/?p=1')).toBe(
      'https://exhentai.org/?p=2',
    );

    const docLast = makeDoc({
      '.ptt td:last-child > a': [
        makeEl('a', { href: 'https://exhentai.org/?p=3' }),
      ],
    });
    expect(findNextListUrl(docLast, 'https://exhentai.org/?p=2')).toBe(
      'https://exhentai.org/?p=3',
    );
  });

  test('skips #, empty, javascript:, and identical URLs', () => {
    const doc = makeDoc({
      '#dnext': [makeEl('a', { href: '#' })],
      '#unext': [makeEl('a', { href: '   ' })],
      '.searchnav a[href*="next="]': [
        makeEl('a', { href: base }),
        makeEl('a', { href: 'javascript:void(0)' }),
      ],
      '.ptt td.ptds + td > a': [
        makeEl('a', { href: '?next=2000#top' }),
      ],
      '.ptt td:last-child > a': [
        makeEl('a', { href: 'https://exhentai.org/?next=1975' }),
      ],
    });
    expect(findNextListUrl(doc, base)).toBe('https://exhentai.org/?next=1975');
  });

  test('returns null when no valid next link exists', () => {
    const doc = makeDoc({
      '#dnext': [makeEl('a', { href: '#' })],
      '.ptt td:last-child > a': [makeEl('a', { href: base })],
    });
    expect(findNextListUrl(doc, base)).toBeNull();
  });
});

describe('findNextGalleryThumbUrl', () => {
  const base = 'https://exhentai.org/g/12345/abcdef0123/';

  test('checks .ptt td.ptds + td > a before .ptt td:last-child > a', () => {
    const doc = makeDoc({
      '.ptt td.ptds + td > a': [makeEl('a', { href: '?p=1' })],
      '.ptt td:last-child > a': [makeEl('a', { href: '?p=5' })],
    });
    expect(findNextGalleryThumbUrl(doc, base)).toBe(
      'https://exhentai.org/g/12345/abcdef0123/?p=1',
    );
  });

  test('ignores list-only #dnext / #unext selectors and identical URLs', () => {
    const doc = makeDoc({
      '#dnext': [makeEl('a', { href: 'https://exhentai.org/?next=1' })],
      '.ptt td.ptds + td > a': [makeEl('a', { href: base })],
      '.ptt td:last-child > a': [makeEl('a', { href: '#' })],
    });
    expect(findNextGalleryThumbUrl(doc, base)).toBeNull();
  });
});

describe('extractListItems', () => {
  test('returns .itg.gld > .gl1t cards in thumbnail mode (t)', () => {
    const card1 = makeEl('div', { classes: ['gl1t'] });
    const card2 = makeEl('div', { classes: ['gl1t'] });
    const doc = makeDoc({
      '.itg.gld > .gl1t': [card1, card2],
      'table.itg > tbody > tr': [makeEl('tr')],
    });
    expect(extractListItems(doc, 't')).toEqual([
      card1 as unknown as Element,
      card2 as unknown as Element,
    ]);
  });

  test('filters header, .itd, and single-cell rows in table modes', () => {
    const headerRow = makeEl('tr', {
      children: [makeEl('th'), makeEl('th'), makeEl('th')],
    });
    const singleCellRow = makeEl('tr', {
      children: [makeEl('td')],
    });
    const itdRow = makeEl('tr', {
      classes: ['itd'],
      children: [makeEl('td'), makeEl('td')],
    });
    const itdCellRow = makeEl('tr', {
      children: [makeEl('td', { classes: ['itd'] }), makeEl('td')],
    });
    const validRow1 = makeEl('tr', {
      children: [makeEl('td'), makeEl('td'), makeEl('td')],
    });
    const validRow2 = makeEl('tr', {
      children: [makeEl('td'), makeEl('td')],
    });

    const doc = makeDoc({
      'table.itg > tbody > tr': [
        headerRow,
        singleCellRow,
        itdRow,
        itdCellRow,
        validRow1,
        validRow2,
      ],
    });

    for (const mode of ['m', 'p', 'l', 'e'] as const) {
      expect(extractListItems(doc, mode)).toEqual([
        validRow1 as unknown as Element,
        validRow2 as unknown as Element,
      ]);
    }
  });
});

describe('extractGalleryThumbs & countComments', () => {
  test('prefers modern #gdt > a layout over legacy', () => {
    const a1 = makeEl('a', { href: '/s/1/1-1' });
    const a2 = makeEl('a', { href: '/s/2/1-2' });
    const legacy = makeEl('div', { classes: ['gdtm'] });
    const doc = makeDoc({
      '#gdt > a': [a1, a2],
      '#gdt > .gdtm, #gdt > .gdtl': [legacy],
    });
    expect(extractGalleryThumbs(doc)).toEqual([
      a1 as unknown as Element,
      a2 as unknown as Element,
    ]);
  });

  test('falls back to legacy #gdt > .gdtm, #gdt > .gdtl when modern absent', () => {
    const t1 = makeEl('div', { classes: ['gdtm'] });
    const t2 = makeEl('div', { classes: ['gdtl'] });
    const doc = makeDoc({
      '#gdt > a': [],
      '#gdt > .gdtm, #gdt > .gdtl': [t1, t2],
    });
    expect(extractGalleryThumbs(doc)).toEqual([
      t1 as unknown as Element,
      t2 as unknown as Element,
    ]);
  });

  test('counts comments under #cdiv > .c1', () => {
    const doc = makeDoc({
      '#cdiv > .c1': [makeEl('div'), makeEl('div'), makeEl('div')],
    });
    expect(countComments(doc)).toBe(3);
    expect(countComments(makeDoc({}))).toBe(0);
  });
});

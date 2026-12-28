import { extractGidToken, parseRatingSprite } from '@/core/api';
import { detectDisplayMode } from '@/core/router';

export interface ExportedFavorite {
  gid: number;
  token: string;
  url: string;
  title: string;
  dateUploaded: string | null;
  dateFavorited: string | null;
  category: string;
  uploader: string | null;
  rating: number | null;
  favcat: number | null;
  favcatTitle: string | null;
  favnote: string | null;
  thumbnail: string | null;
  pages: number | null;
  tags: Record<string, string[]>;
}

const CSV_HEADERS = [
  'gid',
  'token',
  'url',
  'title',
  'category',
  'uploader',
  'rating',
  'pages',
  'dateUploaded',
  'dateFavorited',
  'favcat',
  'favcatTitle',
  'favnote',
  'thumbnail',
  'tags',
] as const;

const PAGES_RE = /(\d+)\s+(?:pages?\b|страниц[аы]?)/i;
const FAVORITED_DATE_RE =
  /Favorited:\s*(\d{4}-\d{2}-\d{2}(?:\s+\d{2}:\d{2})?)/i;
const FAVCAT_INDEX_RE = /favcat=(\d)/i;
const FAVNOTE_PREFIX_RE = /^Note:\s*/i;
const DATA_IMAGE_RE = /^data:image\//i;

function normalizeOrigin(origin: string): string {
  return origin.trim().replace(/\/+$/, '');
}

function getBackgroundPosition(node: Element): string {
  const inline = node.getAttribute('style') ?? '';
  const match = inline.match(/background-position\s*:\s*([^;]+)/i);
  if (match && match[1]) return match[1].trim();
  const maybeStyled = node as { style?: { backgroundPosition?: string } };
  if (maybeStyled.style && typeof maybeStyled.style.backgroundPosition === 'string') {
    return maybeStyled.style.backgroundPosition;
  }
  return '';
}

function getThumbUrl(row: Element): string | null {
  const img = row.querySelector('img');
  if (!img) return null;
  const dataSrc = img.getAttribute('data-src')?.trim() ?? '';
  const src = img.getAttribute('src')?.trim() ?? '';
  if (dataSrc && !DATA_IMAGE_RE.test(dataSrc)) return dataSrc;
  if (src && !DATA_IMAGE_RE.test(src)) return src;
  return dataSrc || src || null;
}

function extractPages(row: Element, selectors: readonly string[]): number | null {
  for (const sel of selectors) {
    const nodes = Array.from(row.querySelectorAll(sel));
    for (const node of nodes) {
      const text = node.textContent ?? '';
      const m = text.match(PAGES_RE);
      if (m && m[1]) {
        const num = Number.parseInt(m[1], 10);
        if (Number.isFinite(num) && num >= 0) return num;
      }
    }
  }
  return null;
}

function extractFavoritedDate(row: Element): string | null {
  const explicit = row.querySelector('[id^="favorited_"]');
  if (explicit) {
    const text = explicit.textContent?.trim() ?? '';
    if (text) return text;
  }
  const container = row.querySelector('.gl3e');
  const sourceText = container?.textContent ?? row.textContent ?? '';
  const match = sourceText.match(FAVORITED_DATE_RE);
  if (match && match[1]) return match[1].trim();
  return null;
}

function extractFavcat(
  row: Element,
  postedEl: Element | null,
  favcatMap: ReadonlyMap<string, number>,
): { favcat: number | null; favcatTitle: string | null } {
  const titleCandidates: Array<string | null | undefined> = [
    postedEl?.getAttribute('title'),
    row.querySelector('.glfav')?.getAttribute('title'),
    row.querySelector('.glfav')?.textContent,
    row.querySelector('[id^="posted_"]')?.getAttribute('title'),
  ];

  for (const raw of titleCandidates) {
    const title = raw?.trim();
    if (!title) continue;
    const idx = favcatMap.has(title) ? (favcatMap.get(title) ?? null) : null;
    return { favcat: idx, favcatTitle: title };
  }

  return { favcat: null, favcatTitle: null };
}

function extractFavnote(row: Element): string | null {
  const noteEl = row.querySelector('.glfnote, [id^="favnote_"]');
  if (!noteEl) return null;
  const cleaned = (noteEl.textContent ?? '').trim().replace(FAVNOTE_PREFIX_RE, '').trim();
  return cleaned || null;
}

function extractTags(row: Element): Record<string, string[]> {
  const tags: Record<string, string[]> = {};
  const tagNodes = Array.from(row.querySelectorAll('.gt, .gtl'));
  for (const node of tagNodes) {
    const raw = (
      node.getAttribute('title') ||
      node.getAttribute('data-tag') ||
      node.textContent ||
      ''
    ).trim();
    if (!raw) continue;
    const colonIdx = raw.indexOf(':');
    const ns = colonIdx > 0 ? raw.slice(0, colonIdx).trim().toLowerCase() : 'misc';
    const name = colonIdx > 0 ? raw.slice(colonIdx + 1).trim() : raw;
    if (!name) continue;
    const bucket = tags[ns] ?? (tags[ns] = []);
    if (!bucket.includes(name)) bucket.push(name);
  }
  return tags;
}

function parseRow(
  row: Element,
  favcatMap: ReadonlyMap<string, number>,
  origin: string,
  pageSelectors: readonly string[],
): ExportedFavorite | null {
  const link = row.querySelector('a[href*="/g/"]');
  if (!link) return null;
  const href = link.getAttribute('href') ?? '';
  const parsed = extractGidToken(href);
  if (!parsed) return null;

  const titleEl = row.querySelector('.glink');
  const title = (
    titleEl?.textContent ??
    link.getAttribute('title') ??
    link.textContent ??
    ''
  ).trim();

  const category = (row.querySelector('.cn, .cs')?.textContent ?? '').trim();

  const postedEl = row.querySelector('[id^="posted_"]');
  const dateUploaded = postedEl?.textContent?.trim() || null;
  const dateFavorited = extractFavoritedDate(row);

  const uploaderEl = row.querySelector('a[href*="/uploader/"]');
  const uploader = uploaderEl?.textContent?.trim() || null;

  const ratingEl = row.querySelector('.ir');
  const rating = ratingEl ? parseRatingSprite(getBackgroundPosition(ratingEl)) : null;

  const { favcat, favcatTitle } = extractFavcat(row, postedEl, favcatMap);
  const favnote = extractFavnote(row);
  const thumbnail = getThumbUrl(row);
  const pages = extractPages(row, pageSelectors);
  const tags = extractTags(row);

  return {
    gid: parsed.gid,
    token: parsed.token,
    url: `${origin}/g/${parsed.gid}/${parsed.token}/`,
    title,
    dateUploaded,
    dateFavorited,
    category,
    uploader,
    rating,
    favcat,
    favcatTitle,
    favnote,
    thumbnail,
    pages,
    tags,
  };
}

/**
 * Builds a mapping from favorite category title to numeric index (0..9).
 */
export function buildFavcatMap(
  doc: Document,
  storedNames?: readonly string[],
): Map<string, number> {
  const map = new Map<string, number>();

  if (storedNames) {
    storedNames.forEach((name, idx) => {
      const trimmed = name.trim();
      if (trimmed && idx >= 0 && idx <= 9) {
        map.set(trimmed, idx);
      }
    });
  }

  const fpNodes = Array.from(doc.querySelectorAll('.ido > .nosel > .fp'));
  fpNodes.forEach((node, pos) => {
    const onclick = node.getAttribute('onclick') ?? '';
    const idxMatch = onclick.match(FAVCAT_INDEX_RE);
    let idx: number | null = null;
    if (idxMatch && idxMatch[1]) {
      idx = Number.parseInt(idxMatch[1], 10);
    } else if (pos < 10 && !/show\s+all/i.test(node.textContent ?? '')) {
      idx = pos;
    }
    if (idx === null || idx < 0 || idx > 9) return;

    const divs = Array.from(node.querySelectorAll('div'));
    const label = (
      divs.length > 0 ? divs[divs.length - 1]?.textContent : node.textContent
    )?.trim();
    if (label) {
      map.set(label, idx);
    }
  });

  return map;
}

/**
 * Parses a favorites.php document across all 5 display modes (m / p / l / e / t).
 */
export function parseFavoritesPage(
  doc: Document,
  favcatMap: ReadonlyMap<string, number>,
  origin: string,
): ExportedFavorite[] {
  const normalizedOrigin = normalizeOrigin(origin);
  const mode = detectDisplayMode(doc);

  let rows: Element[] = [];
  let pageSelectors: readonly string[] = ['.gl3e div', '.gl4c div', '.gl5t div', '.gl4m div'];

  if (mode === 't') {
    rows = Array.from(doc.querySelectorAll('div.itg.gld > div.gl1t'));
    pageSelectors = ['.gl5t div', '.gl5t', '.gl6t div', 'div'];
  } else if (mode === 'e') {
    rows = Array.from(doc.querySelectorAll('table.itg.glte tr'));
    pageSelectors = ['.gl3e div', '.gl3e', 'td.gl2e div'];
  } else if (mode === 'l') {
    rows = Array.from(doc.querySelectorAll('table.itg.gltc tr'));
    pageSelectors = ['.gl4c div', '.gl4c', 'td.gl4c'];
  } else if (mode === 'm' || mode === 'p') {
    rows = Array.from(doc.querySelectorAll('table.itg.gltm tr'));
    pageSelectors = ['.gl4m div', '.gl4m', 'td.gl4m', 'td'];
  } else {
    rows = Array.from(doc.querySelectorAll('div.itg.gld > div.gl1t, table.itg tr'));
  }

  const results: ExportedFavorite[] = [];
  for (const row of rows) {
    const item = parseRow(row, favcatMap, normalizedOrigin, pageSelectors);
    if (item) results.push(item);
  }
  return results;
}

/**
 * Resolves the next favorites page URL from navigation controls.
 */
export function findNextFavoritesUrl(
  doc: Document,
  currentUrl: string,
): string | null {
  const selectors = ['.searchnav a[href*="next="]', '#dnext', '#unext'];
  for (const sel of selectors) {
    const link = doc.querySelector(sel);
    if (!link) continue;
    const rawHref = link.getAttribute('href')?.trim() ?? '';
    if (!rawHref || rawHref === '#' || /^javascript:/i.test(rawHref)) continue;
    try {
      const resolved = new URL(rawHref, currentUrl).href;
      if (resolved === currentUrl) continue;
      return resolved;
    } catch {
      continue;
    }
  }
  return null;
}

/**
 * Formats exported favorites as plain text lines.
 */
export function formatAsTxt(
  items: readonly ExportedFavorite[],
  includeTitles: boolean,
): string {
  return items
    .map((item) => (includeTitles ? `${item.url} - ${item.title}` : item.url))
    .join('\n');
}

/**
 * Formats exported favorites as structured JSON.
 */
export function formatAsJson(
  items: readonly ExportedFavorite[],
  site: string,
): string {
  return JSON.stringify(
    {
      source_script: 'exhentai-suite',
      source_site: site,
      date_generated: new Date().toISOString(),
      count: items.length,
      favorites: items,
    },
    null,
    2,
  );
}

function escapeCsvCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function serializeTags(tags: Record<string, string[]>): string {
  const parts: string[] = [];
  for (const [ns, list] of Object.entries(tags)) {
    for (const tag of list) {
      parts.push(ns ? `${ns}:${tag}` : tag);
    }
  }
  return parts.join('; ');
}

/**
 * Formats exported favorites as RFC 4180 CSV with CRLF line endings.
 */
export function formatAsCsv(items: readonly ExportedFavorite[]): string {
  const lines: string[] = [CSV_HEADERS.join(',')];
  for (const item of items) {
    lines.push(
      [
        escapeCsvCell(item.gid),
        escapeCsvCell(item.token),
        escapeCsvCell(item.url),
        escapeCsvCell(item.title),
        escapeCsvCell(item.category),
        escapeCsvCell(item.uploader),
        escapeCsvCell(item.rating),
        escapeCsvCell(item.pages),
        escapeCsvCell(item.dateUploaded),
        escapeCsvCell(item.dateFavorited),
        escapeCsvCell(item.favcat),
        escapeCsvCell(item.favcatTitle),
        escapeCsvCell(item.favnote),
        escapeCsvCell(item.thumbnail),
        escapeCsvCell(serializeTags(item.tags)),
      ].join(','),
    );
  }
  return lines.join('\r\n');
}

/**
 * Triggers a browser file download using a temporary Blob URL.
 */
export function triggerFileDownload(
  filename: string,
  content: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

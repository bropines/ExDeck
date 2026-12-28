import type { ShowPageResponse } from '@/core/api';

export interface ReaderPageEntry {
  page: number;
  imgkey: string;
  gid: number;
  pageUrl: string;
  thumbSrc?: string;
  filename?: string;
  originalType?:string;
  resolvedSrc?: string;
  nl?: string;
  fullImgUrl?: string;
  width?: number;
  height?: number;
}

export interface ParsedShowPageHtml {
  src: string | null;
  nl: string | null;
  showkey: string | null;
  fullImgUrl: string | null;
}

export interface ParsedShowPageJson {
  src: string | null;
  nl: string | null;
  fullImgUrl: string | null;
  error?: string;
}

function unescapeHtmlAttr(raw: string): string {
  return raw
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function extractMainImgSrc(fragment: string): string | null {
  const tagMatch = fragment.match(/<img\b[^>]*\bid=["']img["'][^>]*>/i);
  if (!tagMatch) return null;
  const srcMatch = tagMatch[0].match(/\bsrc=["']([^"']+)["']/i);
  return srcMatch?.[1] ? unescapeHtmlAttr(srcMatch[1]) : null;
}

function extractNlToken(fragment: string): string | null {
  const m = fragment.match(/return\s+nl\(\s*['"]([^'"]+)['"]\s*\)/i);
  return m?.[1] ? m[1].trim() : null;
}

function extractFullImgUrl(fragment: string): string | null {
  const m = fragment.match(/<a\b[^>]*\bhref=["']([^"']*\/fullimg[^"']*)["']/i);
  return m?.[1] ? unescapeHtmlAttr(m[1]) : null;
}

function resolveAbsUrl(raw: string, baseUrl: string): string {
  try {
    return new URL(raw, baseUrl).toString();
  } catch {
    return raw;
  }
}

export function parseReaderPageUrl(
  url: string,
): { imgkey: string; gid: number; page: number } | null {
  const m = url.match(/\/s\/([a-f0-9]+)\/(\d+)-(\d+)/i);
  if (!m || !m[1] || !m[2] || !m[3]) return null;
  const gid = Number.parseInt(m[2], 10);
  const page = Number.parseInt(m[3], 10);
  if (!Number.isFinite(gid) || gid <= 0 || !Number.isFinite(page) || page <= 0) {
    return null;
  }
  return { imgkey: m[1].toLowerCase(), gid, page };
}

export function extractFilename(raw:string) {
  let name = raw.split(/[?#]/)[0]?.split('/').pop() || '';
  try { name = decodeURIComponent(name); } catch { /* use readable part */ }
  return name.replace(/^Page\s+\d+\s*[:–-]\s*/i,'').trim().match(/^[^<>\\/]{1,200}\.(?:gif|webp|jpe?g|png|bmp|avif)$/i)?.[0];
}

export function thumbnailMetadata(anchor:HTMLAnchorElement){
  const filename=extractFilename(anchor.title||'')||extractFilename(anchor.querySelector('[title]')?.getAttribute('title')||'');
  const raw=anchor.getAttribute('data-orgtype')||anchor.querySelector<HTMLElement>('[data-orgtype]')?.getAttribute('data-orgtype')||filename?.split('.').pop()||'';
  const originalType=/^(gif|webp|jpe?g|png|bmp|avif)$/i.test(raw)?raw.toLowerCase():undefined;
  return {filename,originalType};
}

export function nextGif(pages:ReaderPageEntry[],current:number){
  for(let offset=1;offset<pages.length;offset++){
    const idx=(current+offset)%pages.length;
    const entry=pages[idx]!;
    if(entry.originalType==='gif'||(!entry.originalType&&/\.gif$/i.test(entry.filename??'')))return idx;
  }
  return -1;
}

export function extractThumbEntriesFromDoc(
  doc: Document,
  baseUrl: string,
): ReaderPageEntry[] {
  const anchors = Array.from(
    doc.querySelectorAll('#gdt a[href*="/s/"]'),
  ) as HTMLAnchorElement[];
  const byPage = new Map<number, ReaderPageEntry>();
  const expected = baseUrl.match(/\/g\/(\d+)\//)?.[1];

  for (const anchor of anchors) {
    const rawHref = anchor.getAttribute('href') || '';
    if (!rawHref) continue;
    const absHref = resolveAbsUrl(rawHref, baseUrl);
    let url:URL;
    try { url = new URL(absHref); } catch { continue; }
    if (!['https://exhentai.org','https://e-hentai.org'].includes(url.origin) ||
        url.username || url.password || !/^\/s\/[a-f0-9]+\/\d+-\d+\/?$/i.test(url.pathname)) continue;
    const parsed = parseReaderPageUrl(url.pathname);
    if (!parsed || (expected && parsed.gid !== Number(expected)) || byPage.has(parsed.page)) continue;

    let thumbSrc: string | undefined;
    const img = anchor.querySelector('img');
    if (img) {
      const rawSrc = img.getAttribute('src') || '';
      if (rawSrc && !rawSrc.startsWith('data:')) {
        thumbSrc = resolveAbsUrl(rawSrc, baseUrl);
      }
    }

    byPage.set(parsed.page, {
      page: parsed.page,
      imgkey: parsed.imgkey,
      gid: parsed.gid,
      pageUrl: absHref,
      thumbSrc,
      ...thumbnailMetadata(anchor),
    });
  }

  return Array.from(byPage.values()).sort((a, b) => a.page - b.page);
}

export function extractTotalPagesFromDoc(doc: Document): number {
  const cells = Array.from(doc.querySelectorAll('#gdd td.gdt2'));
  for (const cell of cells) {
    const text = (cell.textContent || '').trim();
    const m = text.match(/^(\d+)\s+pages?$/i);
    if (m?.[1]) {
      const count = Number.parseInt(m[1], 10);
      if (Number.isFinite(count) && count > 0) return count;
    }
  }
  const summary = doc.querySelector('.gpc')?.textContent ?? '';
  return Number(summary.match(/\bof\s+([\d,]+)\s+images?\b/i)?.[1]?.replaceAll(',', '')) || 0;
}

export function extractNextThumbPageUrl(
  doc: Document,
  currentUrl: string,
): string | null {
  const link = doc.querySelector('.ptt td.ptds + td > a');
  if (!link) return null;
  const rawHref = (link.getAttribute('href') || '').trim();
  if (!rawHref || rawHref === '#' || /^javascript:/i.test(rawHref)) {
    return null;
  }
  const abs = resolveAbsUrl(rawHref, currentUrl);
  try {
    const here = new URL(currentUrl);
    const next = new URL(abs);
    if (next.origin !== here.origin || next.pathname !== here.pathname ||
        !(Number(next.searchParams.get('p')) > Number(here.searchParams.get('p')))) return null;
  } catch { return null; }
  return abs;
}

export function parseShowPageHtml(html: string): ParsedShowPageHtml {
  const showkeyMatch = html.match(/var\s+showkey\s*=\s*["']([^"']+)["']/i);
  return {
    showkey: showkeyMatch?.[1]?.trim() || null,
    src: extractMainImgSrc(html),
    nl: extractNlToken(html),
    fullImgUrl: extractFullImgUrl(html),
  };
}

export function parseShowPageJson(resp: ShowPageResponse): ParsedShowPageJson {
  const i3 = resp.i3 || '';
  const i6 = resp.i6 || '';
  const i7 = resp.i7 || '';
  return {
    src: extractMainImgSrc(i3),
    nl: extractNlToken(i6),
    fullImgUrl: extractFullImgUrl(i7) || extractFullImgUrl(i6),
    error: resp.error,
  };
}

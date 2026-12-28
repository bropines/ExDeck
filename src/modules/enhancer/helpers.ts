export type AlternativeRatingTier =
  | 'masterwork'
  | 'excellent'
  | 'good'
  | 'average'
  | 'low';

export interface AlternativeRatingResult {
  ratio: number;
  tier: AlternativeRatingTier;
}

export interface UrlTextToken {
  type: 'text' | 'url';
  value: string;
}

const INFOHASH_RE = /(?:^|[^a-f0-9])([a-f0-9]{40})(?:[^a-f0-9]|$)/i;
const URL_TOKEN_RE = /https?:\/\/[^\s<>"'`]+/gi;

/**
 * Extracts a 40-char hex BitTorrent infohash from a URL and builds a magnet URI.
 */
export function extractMagnetFromUrl(href: string): string | null {
  if (!href) return null;
  const match = href.match(INFOHASH_RE);
  const hash = match?.[1];
  if (!hash) return null;
  return `magnet:?xt=urn:btih:${hash.toLowerCase()}`;
}

/**
 * Computes favorites-to-ratings ratio and classifies it into a quality tier.
 */
export function computeAlternativeRating(
  favorited: number,
  ratingCount: number,
): AlternativeRatingResult | null {
  if (
    !Number.isFinite(favorited) ||
    !Number.isFinite(ratingCount) ||
    ratingCount <= 0 ||
    favorited < 0
  ) {
    return null;
  }

  const ratio = Math.round((favorited / ratingCount) * 1000) / 1000;
  let tier: AlternativeRatingTier;
  if (ratio >= 10) {
    tier = 'masterwork';
  } else if (ratio >= 5) {
    tier = 'excellent';
  } else if (ratio >= 2.5) {
    tier = 'good';
  } else if (ratio >= 1) {
    tier = 'average';
  } else {
    tier = 'low';
  }

  return { ratio, tier };
}

function parseCsvList(csv: string): string[] {
  if (!csv) return [];
  return csv
    .split(',')
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Returns true if a comment author or body matches the configured CSV blocklists.
 */
export function shouldHideComment(
  author: string,
  body: string,
  usersCsv: string,
  keywordsCsv: string,
): boolean {
  const users = parseCsvList(usersCsv);
  if (users.length > 0) {
    const normalizedAuthor = author.trim().toLowerCase();
    if (normalizedAuthor && users.includes(normalizedAuthor)) {
      return true;
    }
  }

  const keywords = parseCsvList(keywordsCsv);
  if (keywords.length > 0) {
    const normalizedBody = body.toLowerCase();
    if (keywords.some((kw) => normalizedBody.includes(kw))) {
      return true;
    }
  }

  return false;
}

function trimTrailingPunctuation(url: string): { clean: string; trailing: string } {
  let clean = url;
  let trailing = '';

  while (clean.length > 0) {
    const ch = clean[clean.length - 1];
    if (ch === '.' || ch === ',' || ch === ';' || ch === ':' || ch === '!' || ch === '?') {
      trailing = ch + trailing;
      clean = clean.slice(0, -1);
      continue;
    }
    if (ch === ')') {
      const opens = (clean.match(/\(/g) ?? []).length;
      const closes = (clean.match(/\)/g) ?? []).length;
      if (closes > opens) {
        trailing = ch + trailing;
        clean = clean.slice(0, -1);
        continue;
      }
    }
    break;
  }

  return { clean, trailing };
}

/**
 * Splits plain text into alternating safe text and http(s) URL tokens.
 */
export function splitTextWithUrls(text: string): UrlTextToken[] {
  if (!text) return [];
  const tokens: UrlTextToken[] = [];
  let lastIndex = 0;

  URL_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = URL_TOKEN_RE.exec(text)) !== null) {
    const rawUrl = match[0];
    const start = match.index;

    if (start > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, start) });
    }

    const { clean, trailing } = trimTrailingPunctuation(rawUrl);
    if (clean.length > 0 && /^https?:\/\/.+/.test(clean)) {
      tokens.push({ type: 'url', value: clean });
      if (trailing) {
        tokens.push({ type: 'text', value: trailing });
      }
    } else {
      tokens.push({ type: 'text', value: rawUrl });
    }

    lastIndex = start + rawUrl.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return tokens;
}

const EH_ONLY_PREFIXES = [
  '/home.php',
  '/stats.php',
  '/hentaiathome.php',
  '/bitcoin.php',
  '/hathperks.php',
  '/exchange.php',
  '/logs.php',
  '/bounty.php',
  '/toplist.php',
  '/news.php',
];

/**
 * Rewrites an E-Hentai / ExHentai URL onto the target domain, preserving path, search, and hash.
 */
export function buildCrossDomainUrl(
  href: string,
  target: 'exhentai' | 'ehentai',
): string {
  const host = target === 'exhentai' ? 'exhentai.org' : 'e-hentai.org';
  try {
    const url = new URL(href);
    if (
      target === 'exhentai' &&
      EH_ONLY_PREFIXES.some((p) => url.pathname.toLowerCase().startsWith(p))
    ) {
      return `https://${host}/`;
    }
    url.protocol = 'https:';
    url.host = host;
    return url.toString();
  } catch {
    return `https://${host}/`;
  }
}

export type TagOperator = '' | '-' | '~';

export interface ActiveTagToken {
  readonly start: number;
  readonly end: number;
  readonly raw: string;
  readonly operator: TagOperator;
  readonly query: string;
  readonly namespace: string;
  readonly term: string;
}

export interface SearchReplaceResult {
  readonly value: string;
  readonly cursor: number;
}

export const NAMESPACE_ALIASES: Readonly<Record<string, string>> = {
  a: 'artist',
  c: 'character',
  co: 'cosplayer',
  f: 'female',
  g: 'group',
  l: 'language',
  m: 'male',
  x: 'mixed',
  mix: 'mixed',
  o: 'other',
  p: 'parody',
  r: 'reclass',
  t: 'temp',
  mis: 'temp',
};

export const KNOWN_NAMESPACES: ReadonlySet<string> = new Set([
  'artist',
  'character',
  'cosplayer',
  'female',
  'group',
  'language',
  'male',
  'mixed',
  'other',
  'parody',
  'reclass',
  'temp',
]);

export function expandNamespaceAlias(ns: string): string | null {
  const lower = ns.toLowerCase();
  const mapped = NAMESPACE_ALIASES[lower];
  if (mapped) return mapped;
  if (KNOWN_NAMESPACES.has(lower)) return lower;
  return null;
}

function stripQuotesAndDollar(input: string): string {
  let out = input;
  if (out.startsWith('"')) {
    out = out.slice(1);
  }
  if (out.endsWith('"')) {
    out = out.slice(0, -1);
  }
  if (out.endsWith('$')) {
    out = out.slice(0, -1);
  }
  return out;
}

function findTokenBounds(
  value: string,
  cursor: number,
): { start: number; end: number } | null {
  const len = value.length;
  let i = 0;

  while (i < len) {
    while (i < len && /\s/.test(value.charAt(i))) {
      i += 1;
    }
    if (i >= len) break;

    const start = i;
    let inQuotes = false;

    while (i < len) {
      const ch = value.charAt(i);
      if (ch === '"') {
        inQuotes = !inQuotes;
        i += 1;
      } else if (!inQuotes && /\s/.test(ch)) {
        break;
      } else {
        i += 1;
      }
    }

    const end = i;
    if (cursor >= start && cursor <= end) {
      return { start, end };
    }
  }

  return null;
}

export function extractActiveToken(value: string, cursor: number): ActiveTagToken {
  const clamped = Math.max(0, Math.min(cursor, value.length));
  const bounds = findTokenBounds(value, clamped);

  if (!bounds) {
    return {
      start: clamped,
      end: clamped,
      raw: '',
      operator: '',
      query: '',
      namespace: '',
      term: '',
    };
  }

  const raw = value.slice(bounds.start, bounds.end);
  let operator: TagOperator = '';
  let rest = raw;

  if (rest.startsWith('-')) {
    operator = '-';
    rest = rest.slice(1);
  } else if (rest.startsWith('~')) {
    operator = '~';
    rest = rest.slice(1);
  }

  let namespace = '';
  let term = '';

  const colonIdx = rest.indexOf(':');
  const quoteIdx = rest.indexOf('"');
  if (colonIdx > 0 && (quoteIdx === -1 || colonIdx < quoteIdx)) {
    const candidateNs = rest.slice(0, colonIdx);
    const expanded = expandNamespaceAlias(candidateNs);
    if (expanded) {
      namespace = expanded;
      term = stripQuotesAndDollar(rest.slice(colonIdx + 1));
    } else {
      term = stripQuotesAndDollar(rest);
    }
  } else {
    term = stripQuotesAndDollar(rest);
  }

  const query = namespace ? `${namespace}:${term}` : term;

  return {
    start: bounds.start,
    end: bounds.end,
    raw,
    operator,
    query,
    namespace,
    term,
  };
}

export function formatTagForSearch(
  ns: string,
  tn: string,
  operator: TagOperator = '',
): string {
  const cleanNs = ns.trim();
  const cleanTn = tn.trim();
  const nsPrefix = cleanNs ? `${cleanNs}:` : '';
  const formattedTerm = cleanTn.includes(' ') ? `"${cleanTn}$"` : `${cleanTn}$`;
  return `${operator}${nsPrefix}${formattedTerm}`;
}

export function replaceTokenInSearch(
  value: string,
  start: number,
  end: number,
  replacement: string,
): SearchReplaceResult {
  const safeStart = Math.max(0, Math.min(start, value.length));
  const safeEnd = Math.max(safeStart, Math.min(end, value.length));
  const before = value.slice(0, safeStart);
  const after = value.slice(safeEnd);

  const needsLeadingSpace = before.length > 0 && !/\s$/.test(before);
  const hasTrailingSpace = after.length > 0 && /^\s/.test(after);
  const prefix = needsLeadingSpace ? `${before} ` : before;
  const suffix = hasTrailingSpace ? after : ` ${after}`;

  const nextValue = `${prefix}${replacement}${suffix}`;
  const nextCursor = prefix.length + replacement.length + 1;

  return {
    value: nextValue,
    cursor: Math.min(nextCursor, nextValue.length),
  };
}

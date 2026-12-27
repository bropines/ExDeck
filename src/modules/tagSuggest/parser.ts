export type TagOperator = '' | '-' | '~';

export interface ActiveTagToken {
  readonly start: number;
  readonly end: number;
  readonly raw: string;
  readonly operator: TagOperator;
  readonly qualifier: string;
  readonly query: string;
  readonly namespace: string;
  readonly term: string;
  readonly shouldAutocomplete: boolean;
}

export interface ParsedSearchChip {
  readonly raw: string;
  readonly operator: TagOperator;
  readonly qualifier: string;
  readonly namespace: string;
  readonly term: string;
  readonly exact: boolean;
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

export const QUALIFIER_ALIASES: Readonly<Record<string, string>> = {
  tg: 'tag',
  wk: 'weak',
  tt: 'title',
  ti: 'title',
  up: 'uploader',
  upd: 'uploaduid',
  gd: 'gid',
  cm: 'comment',
  fv: 'favnote',
  fav: 'favnote',
};

export const KNOWN_QUALIFIERS: ReadonlySet<string> = new Set([
  'tag',
  'weak',
  'title',
  'uploader',
  'uploaduid',
  'gid',
  'comment',
  'favnote',
]);

export function expandNamespaceAlias(ns: string): string | null {
  const lower = ns.toLowerCase();
  const mapped = NAMESPACE_ALIASES[lower];
  if (mapped) return mapped;
  if (KNOWN_NAMESPACES.has(lower)) return lower;
  return null;
}

export function expandQualifierAlias(qualifier: string): string | null {
  const lower = qualifier.toLowerCase();
  const mapped = QUALIFIER_ALIASES[lower];
  if (mapped) return mapped;
  if (KNOWN_QUALIFIERS.has(lower)) return lower;
  return null;
}

export function shouldAutocompleteQualifier(qualifier: string): boolean {
  const lower = qualifier.trim().toLowerCase();
  return lower === '' || lower === 'tag' || lower === 'weak';
}

export function cycleTagOperator(op: TagOperator): TagOperator {
  if (op === '') return '-';
  if (op === '-') return '~';
  return '';
}

function parseTermAndExact(input: string): { term: string; exact: boolean } {
  let out = input;
  let exact = false;

  if (out.endsWith('$')) {
    exact = true;
    out = out.slice(0, -1);
  }
  if (out.startsWith('"')) {
    out = out.slice(1);
  }
  if (out.endsWith('"')) {
    out = out.slice(0, -1);
  }
  if (out.endsWith('$')) {
    exact = true;
    out = out.slice(0, -1);
  }

  return { term: out, exact };
}

function scanTokenRanges(value: string): Array<{ start: number; end: number }> {
  const ranges: Array<{ start: number; end: number }> = [];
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

    ranges.push({ start, end: i });
  }

  return ranges;
}

function parseRawToken(raw: string): ParsedSearchChip {
  let operator: TagOperator = '';
  let rest = raw;

  if (rest.startsWith('-')) {
    operator = '-';
    rest = rest.slice(1);
  } else if (rest.startsWith('~')) {
    operator = '~';
    rest = rest.slice(1);
  }

  let qualifier = '';
  let colonIdx = rest.indexOf(':');
  let quoteIdx = rest.indexOf('"');
  if (colonIdx > 0 && (quoteIdx === -1 || colonIdx < quoteIdx)) {
    const candidateQual = rest.slice(0, colonIdx);
    const expandedQual = expandQualifierAlias(candidateQual);
    if (expandedQual) {
      qualifier = expandedQual;
      rest = rest.slice(colonIdx + 1);
    }
  }

  let namespace = '';
  if (shouldAutocompleteQualifier(qualifier)) {
    colonIdx = rest.indexOf(':');
    quoteIdx = rest.indexOf('"');
    if (colonIdx > 0 && (quoteIdx === -1 || colonIdx < quoteIdx)) {
      const candidateNs = rest.slice(0, colonIdx);
      const expandedNs = expandNamespaceAlias(candidateNs);
      if (expandedNs) {
        namespace = expandedNs;
        rest = rest.slice(colonIdx + 1);
      }
    }
  }

  const { term, exact } = parseTermAndExact(rest);

  return {
    raw,
    operator,
    qualifier,
    namespace,
    term,
    exact,
  };
}

export function extractActiveToken(value: string, cursor: number): ActiveTagToken {
  const clamped = Math.max(0, Math.min(cursor, value.length));
  const ranges = scanTokenRanges(value);
  const bounds = ranges.find((r) => clamped >= r.start && clamped <= r.end) ?? null;

  if (!bounds) {
    return {
      start: clamped,
      end: clamped,
      raw: '',
      operator: '',
      qualifier: '',
      query: '',
      namespace: '',
      term: '',
      shouldAutocomplete: true,
    };
  }

  const parsed = parseRawToken(value.slice(bounds.start, bounds.end));
  const shouldAutocomplete = shouldAutocompleteQualifier(parsed.qualifier);
  const query = parsed.namespace
    ? `${parsed.namespace}:${parsed.term}`
    : parsed.term;

  return {
    start: bounds.start,
    end: bounds.end,
    raw: parsed.raw,
    operator: parsed.operator,
    qualifier: parsed.qualifier,
    query,
    namespace: parsed.namespace,
    term: parsed.term,
    shouldAutocomplete,
  };
}

export function parseSearchTokens(value: string): ParsedSearchChip[] {
  return scanTokenRanges(value).map((r) =>
    parseRawToken(value.slice(r.start, r.end)),
  );
}

export function serializeSearchChip(chip: ParsedSearchChip): string {
  const qualPrefix = chip.qualifier ? `${chip.qualifier}:` : '';
  const nsPrefix = chip.namespace ? `${chip.namespace}:` : '';
  const suffix = chip.exact ? '$' : '';
  const needsQuotes = /\s/.test(chip.term);
  const formattedTerm = needsQuotes
    ? `"${chip.term}${suffix}"`
    : `${chip.term}${suffix}`;
  return `${chip.operator}${qualPrefix}${nsPrefix}${formattedTerm}`;
}

export function serializeSearchTokens(
  chips: readonly ParsedSearchChip[],
): string {
  return chips.map(serializeSearchChip).filter(Boolean).join(' ');
}

export function formatTagForSearch(
  ns: string,
  tn: string,
  operator: TagOperator = '',
  qualifier = '',
): string {
  const cleanQual = qualifier.trim();
  const cleanNs = ns.trim();
  const cleanTn = tn.trim();
  const qualPrefix = cleanQual ? `${cleanQual}:` : '';
  const nsPrefix = cleanNs ? `${cleanNs}:` : '';
  const formattedTerm = cleanTn.includes(' ') ? `"${cleanTn}$"` : `${cleanTn}$`;
  return `${operator}${qualPrefix}${nsPrefix}${formattedTerm}`;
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

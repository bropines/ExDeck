import type { ExportedFavorite } from './formatters';

// Count each tag once per gallery. Missing tags in compact views are not negative votes.
export function favoriteTagStats(items: readonly Pick<ExportedFavorite,'tags'>[]) {
  const counts = new Map<string, number>();
  let tagged = 0;
  for (const { tags } of items) {
    const distinct = new Set<string>();
    for (const [ns, names] of Object.entries(tags)) {
      for (const name of names) {
        if (name.trim()) distinct.add(ns.toLowerCase() + ':' + name.trim().toLowerCase());
      }
    }
    if (distinct.size) tagged++;
    for (const tag of distinct) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const ranks = [...counts].sort(([a,x],[b,y]) => y-x || a.localeCompare(b));
  return { tagged, ranks };
}

// Never rewrite #taglist. The reader and exporters read its original namespace keys.
const namespaces = '.gl4e td.tc,.ehx-hero-tagns';
const counters = '.gl3e > div:not([class]),.gl4c,.gl4c > div,.gl4m,.gl4m > div,.gl5t,.gl5t > div,.gl6t > div,.ehx-hero-chip-v';
export const postTargets = namespaces + ',' + counters;
const names = new Map(Object.entries({
  language:'язык', parody:'пародия', character:'персонаж', group:'группа', artist:'автор',
  female:'женские', male:'мужские', mixed:'смешанные', other:'прочее', cosplayer:'косплеер',
  temp:'временные', reclass:'категория',
}));

export function postText(source: string, namespace: boolean): string | undefined {
  if (namespace) {
    const key = source.trim().replace(/:$/, '').toLowerCase();
    const label = names.get(key);
    if (label) return source.replace(/[a-z]+/i, label);
    return;
  }
  const match = /^\s*([\d,]+)\s+pages?\s*$/i.exec(source);
  if (!match) return;
  const n = Number(match[1]!.replaceAll(',', ''));
  const word = n % 100 >= 11 && n % 100 <= 14 ? 'страниц'
    : n % 10 === 1 ? 'страница' : [2,3,4].includes(n % 10) ? 'страницы' : 'страниц';
  return source.replace(/pages?/i, word);
}

export function postLabel(node: Node, source: string, attr: string) {
  if (attr || !node.parentElement?.matches(postTargets)) return;
  return postText(source, node.parentElement.matches(namespaces));
}

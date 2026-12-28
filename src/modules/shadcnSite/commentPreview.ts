const formats = { b: 'strong', i: 'em', u: 'u', s: 'del', url: 'span' } as const;
type Format = keyof typeof formats;
type Frame = { tag: Format; start: number; el: HTMLElement; url?: string };

export function linkTitle(value: string): string | null {
  const raw = value.trim().replace(/^"([^"]+)"$/, '$1');
  if (!/^https?:\/\//i.test(raw) || /[\s\p{Cc}\p{Cf}]/u.test(raw)) return null;
  try {
    const url = new URL(raw);
    if (url.username || url.password || url.port) return null;
    if (url.hostname === 'forums.e-hentai.org') return raw;
    return /^(e-hentai|exhentai)\.org$/.test(url.hostname) && /^\/g\/\d+\/[a-z0-9]+\/?$/i.test(url.pathname) ? raw : null;
  } catch {
    return null;
  }
}

/** Render only known, inert elements. Whitespace is preserved by .ehx-cmt-preview. */
export function renderPreview(text: string, preview: HTMLElement): void {
  const doc = preview.ownerDocument;
  const fragment = doc.createDocumentFragment();
  const stack: Frame[] = [];
  const append = (value: string | Node) => (stack.at(-1)?.el ?? fragment).append(value);
  function appendText(value: string) {
    if (stack.some(frame => frame.tag === 'url')) { append(value); return; }
    let from = 0;
    for (const match of value.matchAll(/https?:\/\/[^\s<>\[\]"]+/gi)) {
      const address = match[0].replace(/[.,;!?]+$/, '');
      if (!URL.canParse(address)) continue;
      const link = doc.createElement('span');
      link.title = address;
      link.textContent = address;
      link.className = 'ehx-cmt-link';
      append(value.slice(from,match.index));
      append(link);
      from = match.index + address.length;
    }
    append(value.slice(from));
  }
  const source = text.replace(/\r\n?/g, '\n');
  const tags = /\[(\/?)(b|i|u|s|url)(?:=([^\[\]\n]*))?\]/gi;
  let cursor = 0;
  for (let token = tags.exec(source); token; token = tags.exec(source)) {
    const tag = token[2]!.toLowerCase() as Format;
    if (token[3] !== undefined && (token[1] || tag !== 'url')) continue;
    if (token[1]) {
      const current = stack.at(-1);
      if (!current || current.tag !== tag) continue;
      appendText(source.slice(cursor, token.index));
      cursor = tags.lastIndex;
      stack.pop();
      if (tag === 'url') {
        const title = linkTitle(current.url ?? current.el.textContent);
        if (!title) {
          append(source.slice(current.start, cursor));
          continue;
        }
        current.el.title = title;
        current.el.className = 'ehx-cmt-link';
      }
      append(current.el);
      continue;
    }

    if (stack.length >= 24) break;
    append(source.slice(cursor, token.index));
    cursor = tags.lastIndex;
    const el = doc.createElement(formats[tag]);
    stack.push({ tag, start: token.index, el, url: token[3] });
  }
  // An unclosed group remains verbatim, without dropping the end of the draft.
  if (stack.length) fragment.append(source.slice(stack[0]!.start));
  else appendText(source.slice(cursor));
  preview.replaceChildren(fragment);
}

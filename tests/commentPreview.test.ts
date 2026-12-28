import { expect, test } from 'bun:test';
import { renderPreview } from '../src/modules/shadcnSite/commentPreview';

// Minimal ownerDocument for Bun. Any HTML parsing or network-backed element
// would be visible in the tree or fail these checks.
class PreviewNode {
  children: (PreviewNode | string)[] = [];
  title = '';
  className = '';
  constructor(readonly tag: string) {}
  ownerDocument = {
    createElement: (tag: string): PreviewNode => new PreviewNode(tag),
    createDocumentFragment: (): PreviewNode => new PreviewNode('fragment'),
  };
  append(child: PreviewNode | string) { this.children.push(child); }
  replaceChildren(fragment: PreviewNode) { this.children = fragment.children; }
  get textContent(): string {
    return this.children.map(node => typeof node === 'string' ? node : node.textContent).join('');
  }
  set textContent(text: string) { this.children = [text]; }
  get elements(): PreviewNode[] {
    return this.children.filter(node => typeof node !== 'string');
  }
}

function render(text: string) {
  const root = new PreviewNode('div');
  renderPreview(text, root as unknown as HTMLElement);
  return root;
}

test('gallery markup and newlines', () => {
  const root = render('[B]hi\r\n[i]there[/i][/b]\r[s]strike[/s][u]under[/u]');
  expect(root.elements.map(el => el.tag)).toEqual(['strong', 'del', 'u']);
  expect(root.elements[0]?.elements[0]?.tag).toBe('em');
  expect(root.textContent).toBe('hi\nthere\nstrikeunder');
});

test('unsupported forum markup remains visible', () => {
  const literal = '[quote]hi[/quote][spoiler]text[/spoiler][code]test[/code]';
  expect(render(literal).textContent).toBe(literal);
  expect(render(literal).elements).toHaveLength(0);
});

test('BBCode links only for gallery and forum URLs', () => {
  for (const url of ['https://e-hentai.org/g/123/abcdef/', 'https://exhentai.org/g/123/abcdef/', 'https://forums.e-hentai.org/index.php?showtopic=123']) {
    expect(render('[url=' + url + ']Title[/url]').elements[0]?.title).toBe(url);
  }
  for (const url of ['https://example.org','https://e-hentai.org/home.php','https://forums.e-hentai.org.example.org/']) {
    const raw = '[url=' + url + ']Title[/url]';
    expect(render(raw).textContent).toBe(raw);
  }
  expect(render('Read https://example.org/a.').elements[0]?.title).toBe('https://example.org/a');
});

test('unsafe links, HTML and unknown tags stay literal', () => {
  const text = '<img src=x>[img]x[/img][url=javascript:x]x[/url][url]https://a@b.org[/url]';
  const root = render(text);
  expect(root.elements).toHaveLength(0);
  expect(root.textContent).toBe(text);
});

test('broken or excessive nesting does not truncate the draft', () => {
  for (const text of ['[/i][s]text', '[quote][b]oops[/quote]', '[code]unclosed',
    '[b]'.repeat(1000) + 'x' + '[/b]'.repeat(1000)]) {
    expect(render(text).textContent).toBe(text);
  }
  expect(render('[/i][b]ok[/b]').elements[0]?.tag).toBe('strong');
});

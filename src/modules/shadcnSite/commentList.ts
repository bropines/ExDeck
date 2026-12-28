import { resolveLang } from '@/i18n';

function selectedText(body: HTMLElement) {
  const selection = document.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount ||
      !body.contains(selection.anchorNode) || !body.contains(selection.focusNode)) return '';
  return selection.toString().trim();
}

// Keep text that looks like BBCode from closing the quote or adding markup.
function plain(value: string) {
  return value.replaceAll('[', '［').replaceAll(']', '］');
}

export function enhanceCommentList(): () => void {
  const list = document.getElementById('cdiv');
  const editor = document.querySelector<HTMLTextAreaElement>('#formdiv textarea[name=commenttext_new], #formdiv textarea');
  const box = editor?.closest<HTMLElement>('#formdiv');
  if (!list || !editor || !box || editor.readOnly || editor.disabled || list.hasAttribute('data-ehx-quotes')) return () => {};
  const ru = resolveLang() === 'ru';
  const post = document.getElementById('postnewcomment');
  const controls = new Set<HTMLButtonElement>();
  const opened = new Map<HTMLElement, string | null>();
  list.setAttribute('data-ehx-quotes', '');

  const add = (row: Element) => {
    const header = row.querySelector<HTMLElement>('.c2');
    const body = row.querySelector<HTMLElement>('.c6');
    if (!header || !body || header.querySelector('.ehx-quote-comment') || !body.textContent.trim()) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ehx-quote-comment';
    button.textContent = ru ? 'Цитировать' : 'Quote';
    button.title = ru ? 'Цитировать выделенный текст или весь комментарий' : 'Quote selected text or the entire comment';
    button.onmousedown = e => {
      if (e.button === 0 && selectedText(body)) e.preventDefault();
    };
    button.onclick = () => {
      if (!editor.isConnected || editor.disabled || editor.readOnly || body.querySelector('textarea')) return;
      const text = selectedText(body) || body.innerText.trim();
      if (!text) return;
      const author = header.querySelector('.c3 a')?.textContent.trim();
      const start = editor.value.length;
      const prefix = start && !editor.value.endsWith('\n') ? '\n' : '';
      const quote = prefix + (author ? plain(author) + ':\n' : '') + plain(text).split('\n').map(line => '> ' + line).join('\n') + '\n';
      if (editor.maxLength >= 0 && start + quote.length > editor.maxLength) {
        window.alert(ru ? 'Цитата не помещается. Выделите более короткий фрагмент.' :
          'The quote exceeds the character limit. Select a shorter passage.');
        return;
      }
      // Reveal the composer without triggering site links or a submit action.
      for (const node of [box, editor.form]) {
        if (!node || opened.has(node)) continue;
        opened.set(node, node.getAttribute('hidden'));
        node.hidden = false;
        node.setAttribute('data-ehx-quote-open', '');
      }
      if (post && !post.contains(editor)) post.setAttribute('data-ehx-quote-hide', '');
      editor.dispatchEvent(new Event('ehx:write'));
      editor.setRangeText(quote, start, start, 'end');
      editor.dispatchEvent(new Event('input', { bubbles: true }));
      editor.focus({ preventScroll: true });
      editor.scrollIntoView({ block: 'center' });
    };
    header.insertBefore(button, header.querySelector(':scope > .c4, :scope > .c5'));
    controls.add(button);
  };
  list.querySelectorAll('.c1').forEach(add);
  const observer = new MutationObserver(changes => {
    for (const change of changes) for (const node of change.addedNodes) {
      if (!(node instanceof Element)) continue;
      if (node.matches('.c1')) add(node);
      node.querySelectorAll('.c1').forEach(add);
    }
  });
  observer.observe(list, { childList: true, subtree: true });
  return () => {
    observer.disconnect();
    for (const button of controls) button.remove();
    for (const [node, hidden] of opened) {
      node.removeAttribute('data-ehx-quote-open');
      if (hidden !== null) node.setAttribute('hidden', hidden);
    }
    post?.removeAttribute('data-ehx-quote-hide');
    list.removeAttribute('data-ehx-quotes');
  };
}

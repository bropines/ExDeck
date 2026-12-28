import { resolveLang } from '@/i18n';

/** Leave the native multipart form, fields, values and submit handlers intact. */
export function enhanceNativeBounty(): () => void {
  const noop = () => {};
  if (location.pathname !== '/bounty_post.php' ||
      !['upld.e-hentai.org', 'upld.exhentai.org'].includes(location.hostname)) return noop;
  const root = document.querySelector<HTMLElement>('#b.stuffbox');
  const form = root?.querySelector<HTMLFormElement>(':scope > form');
  const title = form?.querySelector<HTMLInputElement>('input[name="btitle"]');
  if (!root || !form || !title || !form.querySelector('textarea[name="btext"]') ||
      root.hasAttribute('data-ehx-native-bounty')) return noop;
  const undo: (() => void)[] = [];
  const ru = resolveLang() === 'ru';
  root.setAttribute('data-ehx-native-bounty', '');

  for (const cell of form.querySelectorAll('td.l')) {
    const heading = cell.querySelector(':scope > p:first-child');
    if (!heading || cell.querySelector('input,textarea,button,select,details')) continue;
    const nodes: ChildNode[] = [];
    for (let node = heading.nextSibling; node; node = node.nextSibling) nodes.push(node);
    const description = nodes.map(node => node.textContent).join('').trim();
    if (!description || (description.length < 175 && !cell.parentElement?.querySelector('textarea'))) continue;
    const help = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = ru ? 'Показать инструкции' : 'View instructions';
    help.append(summary, ...nodes);
    heading.after(help);
    undo.push(() => help.replaceWith(...nodes));
  }

  for (const input of form.querySelectorAll<HTMLInputElement>('input[type="radio"], input[type="checkbox"]')) {
    const label = input.nextElementSibling;
    if (!input.id || !(label instanceof HTMLLabelElement) || label.hasAttribute('for')) continue;
    label.htmlFor = input.id;
    undo.push(() => label.removeAttribute('for'));
  }
  const count = document.createElement('span');
  count.className = 'ehx-bounty-count';
  function updateCount() {
    count.textContent = title!.value.length + ' / ' + title!.maxLength;
  }
  if (title.maxLength > 0) {
    title.after(count);
    title.addEventListener('input', updateCount);
    updateCount();
  }
  return () => {
    title.removeEventListener('input', updateCount);
    count.remove();
    for (const restore of undo) restore();
    root.removeAttribute('data-ehx-native-bounty');
  };
}

import { resolveLang } from '@/i18n';

/** Leave wallet links, amounts, native readouts and all form controls in place. */
export function enhanceDonations(root: ParentNode): () => void {
  const selector = root.querySelector('#coinselector');
  const panel = selector?.closest<HTMLElement>('.stuffbox');
  if (!selector || !panel || panel.hasAttribute('data-ehx-donations')) return () => {};
  const ru = resolveLang() === 'ru';
  const undo: (() => void)[] = [];
  panel.setAttribute('data-ehx-donations', '');
  const current = selector.querySelector('a:has([data-selected]):not([aria-current])');
  if (current) {
    current.setAttribute('aria-current', 'page');
    undo.push(() => current.removeAttribute('aria-current'));
  }
  const heading = (target: string, text: string) => {
    const node = panel.querySelector(target);
    if (!node || node.previousElementSibling?.matches('h1,h2,h3')) return;
    const title = document.createElement('h2');
    title.className = 'ehx-donation-section';
    title.textContent = text;
    node.before(title);
    undo.push(() => title.remove());
  };
  heading('#bal', ru ? 'Баланс' : 'Balance');
  heading('#tdon', ru ? 'Уровни и бонусы' : 'Donation tiers and benefits');

  // Use the site's current headings, including the two columns under Daily Bonus.
  const table = panel.querySelector<HTMLTableElement>('#tdon');
  if (table) {
    const headers = [...(table.rows[0]?.cells ?? [])].flatMap(cell =>
      Array<string>(cell.colSpan).fill(cell.textContent.trim()));
    for (const row of [...table.rows].slice(1)) {
      if (row.id === 'dlvl' || row.cells.length !== headers.length) continue;
      for (const [i, cell] of [...row.cells].entries()) {
        if (i < 2 || !headers[i]) continue;
        const label = document.createElement('span');
        label.className = 'ehx-donation-label';
        label.setAttribute('aria-hidden', 'true');
        label.textContent = headers[i]!;
        cell.prepend(label);
        undo.push(() => label.remove());
      }
    }
  }
  return () => {
    for (const restore of undo) restore();
    panel.removeAttribute('data-ehx-donations');
  };
}

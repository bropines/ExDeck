import { resolveLang } from '@/i18n';
import { karmaLink } from '../enhancer/forum';

function logDelta(cell: HTMLTableCellElement): bigint | null {
  const text = cell.textContent.trim().replace(/−/g, '-');
  if (!/^[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)) return null;
  const amount = BigInt(text.replaceAll(',', ''));
  const span = cell.querySelector('span');
  const debit = span?.dataset.ehxTone === 'bad' || span?.style.color === 'red';
  return debit && amount > 0n ? -amount : amount;
}

function perkGroup(cell: HTMLTableCellElement) {
  const match = cell.textContent.trim().match(/^([\d,]+)\s+Hath\b/i);
  if (!match) return /\b(owned|purchased|active)\b/i.test(cell.textContent) ? 'owned' : '';
  const price = Number(match[1]!.replaceAll(',', ''));
  return price < 100 ? 'low' : price < 1000 ? 'mid' : 'high';
}

function karmaTotal(table: HTMLTableElement, bar: HTMLElement, ru: boolean) {
  const node = table.closest('.logbox')?.previousElementSibling;
  const value = node?.textContent.trim().match(/^Total\s+Karma\s*:\s*([+−-]?[\d,. ]+)$/i)?.[1];
  if (!node || !value) return () => {};
  const marker = document.createComment('ehx-karma');
  node.replaceWith(marker);
  const total = document.createElement('span');
  total.className = 'ehx-karma-total';
  total.textContent = (ru ? 'Всего кармы ' : 'Total Karma ') + value;
  bar.append(total);
  return () => marker.replaceWith(node);
}

function perkFamily(name: string) {
  if (/^(More Thumbs|Thumbs Up|All Thumbs)$/.test(name)) return 'Thumbs';
  if (/^(More|Lots of|Too Many) Pages$/.test(name)) return 'Page limits';
  return name.replace(/ (?:[IVX]+|Mk\.\d+)$/, '');
}

function perkGrid(table: HTMLTableElement, rows: HTMLTableRowElement[], ru: boolean) {
  const families = new Map<string, HTMLTableRowElement[]>();
  const positions = new Map<HTMLTableRowElement, Comment>();
  for (const row of rows) {
    const name = perkFamily(row.cells[0]!.textContent.trim());
    if (!families.has(name)) families.set(name, []);
    families.get(name)!.push(row);
  }
  // Keep the original cells and purchase controls inside their own table and form.
  const cards = [...families].map(([name, members], index) => {
    const head = table.createTBody();
    head.className = 'ehx-perk-card';
    const button = document.createElement('button');
    button.type = 'button';
    const label = document.createElement('strong');
    label.textContent = name;
    const info = document.createElement('span');
    button.append(label, info);
    head.insertRow().insertCell().append(button);
    const panel = table.createTBody();
    panel.id = 'ehx-perks-' + index;
    panel.className = 'ehx-perk-details';
    button.setAttribute('aria-controls', panel.id);
    for (const row of members) {
      const marker = document.createComment('ehx-perk');
      positions.set(row, marker);
      row.replaceWith(marker);
      panel.append(row);
    }
    const expand = (open: boolean) => {
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    };
    button.onclick = () => {
      const open = panel.hidden;
      for (const card of cards) card.expand(false);
      expand(open);
    };
    return { head, members, panel, info, expand };
  });
  return {
    update(searching: boolean) {
      let first = true;
      for (const card of cards) {
        const shown = card.members.filter(row => !row.hasAttribute('data-ehx-filtered'));
        card.head.hidden = !shown.length;
        card.expand(searching && first && !!shown.length);
        if (!shown.length) continue;
        first = false;
        const prices = shown.flatMap(row => {
          const price = row.cells[2]!.textContent.trim().match(/^([\d,]+)\s+Hath\b/i);
          return price ? [Number(price[1]!.replaceAll(',', ''))] : [];
        });
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        const tiers = card.members.length > 1 ? (ru ? 'Уровней ' : 'Tiers ') + shown.length : '';
        const price = prices.length ? (min === max ? min : min + '–' + max) + ' Hath' :
          shown.every(row => row.dataset.ehxGroup === 'owned') ? (ru ? 'Куплено' : 'Owned') : '';
        card.info.textContent = [tiers, price].filter(Boolean).join(' · ');
      }
    },
    destroy() {
      for (const [row, marker] of positions) marker.replaceWith(row);
      for (const { head, panel } of cards) { head.remove(); panel.remove(); }
    },
  };
}

export function enhanceRecords(root: ParentNode, path: string): () => void {
  const noop = () => {};
  const perks = path === '/hathperks.php';
  if (!perks && path !== '/logs.php') return noop;
  const table = [...root.querySelectorAll<HTMLTableElement>(perks ? '.stuffbox table' : '.logbox table')]
    .find(node => {
      const heading = node.rows[0]?.cells;
      return heading && (perks ? heading[0]?.textContent.trim() === 'Hath Perk' :
        ['Amount', 'Karma'].includes(heading[1]?.textContent.trim() ?? ''));
    });
  if (!table || table.hasAttribute('data-ehx-records')) return noop;
  const ru = resolveLang() === 'ru';
  const karma = table.rows[0]?.cells[1]?.textContent.trim() === 'Karma';
  const type = perks ? 'perks' : karma ? 'karma' : 'credits';
  const header = perks ? 'Hath Perks' : karma ? (ru ? 'Карма' : 'Karma') : (ru ? 'Кредиты' : 'Credits');
  const rows = [...table.rows].slice(1).filter(row => row.cells.length >= 3 && !row.hidden);
  table.dataset.ehxRecords = type;
  const added: HTMLElement[] = [];
  const records = rows.map(row => {
    const data = [...row.cells].map(cell => cell.textContent.trim());
    if (karma) {
      const profile = row.cells[2]?.querySelector<HTMLAnchorElement>('a[href*="showuser="]');
      const reply = profile && karmaLink(profile.href, ru);
      if (profile && reply) {
        reply.title = (ru ? 'Ответить — ' : 'Reply to ') + profile.textContent.trim();
        profile.after(reply);
        added.push(reply);
      }
    }
    const delta = perks ? null : logDelta(row.cells[1]!);
    const group = perks ? perkGroup(row.cells[2]!) :
      delta === null || delta === 0n ? '' : delta > 0n ? 'gain' : 'loss';
    const date = perks ? '' : data[0]?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
    if (group) row.dataset.ehxGroup = group;
    if (perks) {
      const cell = row.cells[2]!;
      const state = cell.dataset.ehxPerk;
      if (state === 'enabled' || state === 'disabled') {
        const status = document.createElement('small');
        status.className = 'ehx-perk-status';
        status.textContent = state === 'enabled' ? (ru ? 'В оригинале ↗' : 'On original ↗') :
          (ru ? 'Недоступно' : 'Unavailable');
        if (state === 'enabled') {
          const link = document.createElement('a');
          link.href = 'https://e-hentai.org/hathperks.php';
          link.rel = 'noopener noreferrer';
          link.target = '_blank';
          link.textContent = status.textContent;
          status.replaceChildren(link);
        }
        added.push(status);
        cell.append(status);
      }
    }
    return { row, date, group, delta, text: data.join(' ').toLowerCase() };
  });
  const grid = perks ? perkGrid(table, rows, ru) : null;

  const bar = document.createElement('div');
  bar.className = 'ehx-record-tools';
  const title = document.createElement('strong');
  title.textContent = header;
  const count = document.createElement('output');
  count.setAttribute('aria-live', 'polite');
  const search = document.createElement('input');
  search.type = 'search';
  search.autocomplete = 'off';
  search.placeholder = perks ? (ru ? 'Название или описание' : 'Name or description') :
    (ru ? 'Дата, сумма или текст' : 'Date, amount or text');
  search.setAttribute('aria-label', search.placeholder);
  search.onkeydown = event => {
    if (event.key === 'Enter') event.preventDefault();
  };
  const menu = document.createElement('div');
  menu.className = 'ehx-record-groups';
  const groups = perks
    ? { low: '<100 Hath', mid: '100–999', high: '1,000+', owned: ru ? 'Куплено' : 'Owned' }
    : { gain: ru ? 'Начисления' : 'Gains', loss: ru ? 'Списания' : 'Losses' };
  const buttons = new Map<string, HTMLButtonElement>();
  let selected = '';
  for (const [key, label] of Object.entries({ '': ru ? 'Все' : 'All', ...groups })) {
    if (key && !records.some(record => record.group === key)) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.onclick = () => { selected = key; update(); };
    buttons.set(key, button);
    menu.append(button);
  }
  const empty = document.createElement('div');
  empty.className = 'ehx-record-empty';
  empty.textContent = !rows.length ? (ru ? 'Записей пока нет' : 'No entries yet') :
    (ru ? 'Совпадений нет' : 'No matching entries');
  if (!perks) bar.append(title);
  const restoreKarma = karma ? karmaTotal(table, bar, ru) : noop;
  if (buttons.size > 1) bar.append(menu);
  if (rows.length) bar.append(search);
  if (rows.length) bar.append(count);
  else {
    table.setAttribute('data-ehx-empty', '');
    if (karma) {
      const message = document.createElement('strong');
      message.textContent = ru ? 'История кармы пока пуста' : 'No karma history yet';
      const hint = document.createElement('span');
      hint.textContent = ru ? 'Здесь появятся начисления и списания кармы.' : 'Karma gains and losses will appear here.';
      empty.replaceChildren(message, hint);
    }
  }
  table.before(bar);
  table.after(empty);
  const number = new Intl.NumberFormat(ru ? 'ru-RU' : 'en-US', { signDisplay: 'exceptZero' });
  function update() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let total = 0n;
    let allKnown = !perks;
    let visible = 0;
    let previous: string | undefined;
    for (const { row, date, text, group, delta } of records) {
      // The site locale module runs after indexing. Match both the original and the
      // current, possibly translated, text without forcing a layout on each key.
      const family = perks && search.value
        ? row.parentElement?.previousElementSibling?.querySelector('strong')?.textContent ?? '' : '';
      const visibleText = search.value ? (family + ' ' + row.textContent).toLowerCase() : '';
      const show = (!selected || selected === group) &&
        terms.every(term => text.includes(term) || visibleText.includes(term));
      row.toggleAttribute('data-ehx-filtered', !show);
      row.toggleAttribute('data-ehx-new-day', show && !!date && !!previous && previous !== date);
      if (!show) continue;
      previous = date;
      visible++;
      if (delta === null) allKnown = false;
      else total += delta;
    }
    for (const [key, button] of buttons) button.setAttribute('aria-pressed', String(key === selected));
    count.textContent = visible + ' / ' + rows.length + (allKnown && visible
      ? (ru ? ' · Итого ' : ' · Net ') + number.format(total) : '');
    empty.hidden = visible > 0;
    grid?.update(!!search.value.trim());
  }
  search.oninput = update;
  update();
  return () => {
    grid?.destroy();
    restoreKarma();
    bar.remove();
    empty.remove();
    for (const item of added) item.remove();
    delete table.dataset.ehxRecords;
    delete table.dataset.ehxEmpty;
    for (const row of rows) {
      delete row.dataset.ehxGroup;
      delete row.dataset.ehxFiltered;
      delete row.dataset.ehxNewDay;
    }
  };
}

import { lastHathBid } from './market';

type Reward = { credits: number; hath: number };
type Sort = 'credits' | 'hath' | 'equivalent';

export function parseReward(text: string): Reward | null {
  const values: Reward = { credits: 0, hath: 0 };
  const seen = new Set<string>();
  for (const part of text.trim().split(/\s*\+\s*/)) {
    const m = /^(\d{1,3}(?:,\d{3})+|\d+)\s*(credits?|кр\.|hath)$/i.exec(part);
    if (!m) return null;
    const key = /^hath$/i.test(m[2]!) ? 'hath' : 'credits';
    const value = Number(m[1]!.replaceAll(',', ''));
    if (!Number.isSafeInteger(value) || seen.has(key)) return null;
    seen.add(key);
    values[key] = value;
  }
  return values;
}

export function estimateReward(reward: Reward, price?: number) {
  if (!Number.isSafeInteger(price) || !price || price <= 0) return null;
  const total = reward.credits + price * reward.hath;
  return Number.isSafeInteger(total) ? total : null;
}

export function enableBountySort(table: HTMLTableElement, ru: boolean) {
  const noop = () => {};
  const heading = [...table.querySelectorAll('th')].find(cell =>
    /^(?:total\s+bounty|общая\s+награда)$/i.test(cell.textContent.trim()));
  const tbody = table.tBodies[0];
  if (!heading || !tbody || table.tBodies.length !== 1 || table.dataset.ehxRewardSort) return noop;
  const col = heading.cellIndex;
  const rows = [...tbody.rows].filter(row => !row.querySelector('th') && row.cells[col]);
  if (rows.length < 2) return noop;
  const items = rows.map(row => ({row, value:parseReward(row.cells[col]!.textContent)}));
  if (items.every(item => !item.value)) return noop;
  const controls = document.createElement('div');
  controls.className = 'ehx-reward-sort';
  const label = document.createElement('span');
  label.textContent = ru ? 'Сортировка на странице' : 'Sort this page';
  const track = document.createElement('div');
  track.className = 'ehx-directory';
  track.setAttribute('role','group');
  track.setAttribute('aria-label',label.textContent);
  controls.append(label,track);
  const note = document.createElement('small');
  note.setAttribute('role','status');
  const buttons = new Map<Sort,HTMLButtonElement>();
  const equivalent = ru ? 'В кредитах' : 'Credit equivalent';
  const locale = ru ? 'ru-RU' : 'en-US';
  const format = new Intl.NumberFormat(locale).format;
  let mode: Sort | undefined;
  let descending = true;
  const hints: HTMLElement[] = [];
  function place(order: HTMLTableRowElement[]) {
    // Keep headings, notices and server pagination exactly where the site put them.
    const members = new Set(rows);
    const slots = [...tbody!.rows].filter(row => members.has(row));
    if (slots.length !== order.length || slots.every((row,i) => row === order[i])) return;
    const markers = slots.map(row => {
      const pin = document.createComment('reward');
      row.replaceWith(pin);
      return pin;
    });
    order.forEach((row,i) => markers[i]!.replaceWith(row));
  }
  function render() {
    const bid = lastHathBid();
    if (!bid && mode === 'equivalent') mode = undefined;
    while (hints.length) hints.pop()!.remove();
    const order = items.map(({row,value}) => {
      const total = value && estimateReward(value,bid?.price);
      if (mode === 'equivalent' && total !== null && value?.hath) {
        const hint = document.createElement('small');
        hint.className = 'ehx-reward-estimate';
        hint.textContent = '≈ ' + format(total) + (ru ? ' кр.' : ' Cr');
        row.cells[col]!.append(hint);
        hints.push(hint);
      }
      return {row,score:!mode || !value ? null : mode === 'equivalent' ? total : value[mode]};
    });
    if (mode) order.sort((a,b) => a.score === null ? Number(b.score !== null) :
      b.score === null ? -1 : (descending ? -1 : 1) * (a.score - b.score));
    place(order.map(item => item.row));
    reset.setAttribute('aria-pressed',String(!mode));
    for (const [key,btn] of buttons) {
      btn.textContent = (key === 'equivalent' ? equivalent : key === 'credits' ? (ru ? 'Кредиты' : 'Credits') : 'Hath')
        + (mode === key ? descending ? ' ↓' : ' ↑' : '');
      btn.setAttribute('aria-pressed',String(mode === key));
      btn.disabled = key === 'equivalent' && !bid;
    }
    note.textContent = bid
      ? '1 Hath ≈ ' + format(bid.price) + (ru ? ' кр. · ' : ' Cr · ') + new Date(bid.seenAt).toLocaleString(locale) +
        (ru ? ' · Последняя видимая заявка покупателя. Оценка может быть неточной.' : ' · Last seen best bid. Estimate may be inaccurate.')
      : ru ? 'Для оценки откройте биржу Hath и вернитесь к списку. Курс действует 24 часа.'
        : 'Visit Hath Exchange and reopen this list to estimate totals. Rates expire after 24 hours.';
  }
  for (const key of ['credits','hath','equivalent'] as const) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.onclick = () => {
      descending = mode !== key || !descending;
      mode = key;
      render();
    };
    buttons.set(key,btn);
    track.append(btn);
  }
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = ru ? 'Исходный порядок' : 'Original order';
  reset.onclick = () => { mode = undefined; render(); };
  track.prepend(reset);
  controls.append(note);
  table.dataset.ehxRewardSort = '1';
  table.before(controls);
  render();
  window.addEventListener('focus',render);
  return () => {
    window.removeEventListener('focus',render);
    controls.remove();
    hints.forEach(hint => hint.remove());
    place(rows);
    delete table.dataset.ehxRewardSort;
  };
}

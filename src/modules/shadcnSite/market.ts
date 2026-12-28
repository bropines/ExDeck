import { resolveLang } from '@/i18n';
import { readStored, writeStored } from '@/core/storage';

const GP_KEY = 'market.lastGpBid';
const HATH_KEY = 'market.lastHathBid';

export function lastGpBid(now = Date.now()) {
  return lastBid(GP_KEY, now);
}

export function lastHathBid(now = Date.now()) {
  return lastBid(HATH_KEY, now);
}

function lastBid(key: string, now: number) {
  const saved = readStored<{ price: number; seenAt: number } | null>(key, null);
  if (!saved || !Number.isSafeInteger(saved.price) || saved.price <= 0 ||
      !Number.isSafeInteger(saved.seenAt) || saved.seenAt > now ||
      now - saved.seenAt >= 86_400_000) return null;
  return saved;
}

type Side = 'bid' | 'ask';
type Unit = 'Hath' | 'kGP';
interface Order {
  unit: Unit;
  quantity: number;
  price: number;
}

export function parseOrder(cells: string[]): Order | null {
  if (cells.length !== 3 || cells[1]?.trim() !== '@') return null;
  const amount = cells[0]?.trim().match(/^(\d{1,3}(?:,\d{3})+|\d+)\s+(Hath|kGP)$/i);
  // Soft navigation can restore an order book that was already localized.
  const quote = cells[2]?.trim().match(/^(\d{1,3}(?:,\d{3})+|\d+)\s+(?:Credits?|кр\.)$/i);
  if (!amount?.[1] || !quote?.[1]) return null;
  const quantity = Number(amount[1].replaceAll(',', ''));
  const price = Number(quote[1].replaceAll(',', ''));
  if (![quantity, price].every(n => Number.isSafeInteger(n) && n > 0)) return null;
  return { unit: amount[2]?.toLowerCase() === 'hath' ? 'Hath' : 'kGP', price, quantity };
}

export function marketStats(orders: Order[], side: Side) {
  const unit = orders[0]?.unit;
  if (!unit || orders.some(order => order.unit !== unit)) return null;
  const prices = orders.map(order => order.price).sort((a, b) => a - b);
  const best = prices[side === 'bid' ? prices.length - 1 : 0]!;
  const mid = Math.floor(prices.length / 2);
  const median = prices.length % 2 ? prices[mid]! : (prices[mid - 1]! + prices[mid]!) / 2;
  const volume = orders.reduce((sum, order) => sum + order.quantity, 0);
  if (!Number.isSafeInteger(volume)) return null;
  const bestVolume = orders.reduce((sum, order) => sum + (order.price === best ? order.quantity : 0), 0);
  return { unit, best, median, volume, bestVolume, difference: (best - median) / median };
}

function readBook(table: HTMLTableElement) {
  const rows = Array.from(table.rows);
  if (!rows.length) return null;
  const orders: Order[] = [];
  for (const row of rows) {
    const order = parseOrder(Array.from(row.cells, cell => cell.textContent ?? ''));
    if (!order) return null;
    orders.push(order);
  }
  // Read only the text before this table. A sibling may contain the other book.
  let heading = '';
  for (let node = table.previousSibling; node && heading.length < 100; node = node.previousSibling) {
    if (node instanceof Element && node.matches('table, :has(table)')) break;
    heading = (node.textContent ?? '') + ' ' + heading;
  }
  const side: Side | null = /\bBid\s*\(Buyers\)|^\s*Покупка\s*$/i.test(heading) ? 'bid'
    : /\bAsk\s*\(Sellers\)|^\s*Продажа\s*$/i.test(heading) ? 'ask' : null;
  if (!side) return null;
  const stats = marketStats(orders, side);
  if (!stats) return null;
  const leaders = rows.filter((_, i) => orders[i]?.price === stats.best);
  return { table, side, stats, leaders };
}

function label(tag: string, value: string) {
  const el = document.createElement(tag);
  el.textContent = value;
  return el;
}

export function enhanceMarket(root: ParentNode): () => void {
  const noop = () => {};
  if (root.querySelector('.ehx-market,[data-ehx-exchange]')) return noop;
  // Layout also applies to an empty order book and to sanitized portal forms.
  const exchange = root.querySelector('.stuffbox:has(.outer)');
  exchange?.setAttribute('data-ehx-exchange', '');
  const reset = () => exchange?.removeAttribute('data-ehx-exchange');
  const books = Array.from(root.querySelectorAll<HTMLTableElement>('table:not([id])'))
    .filter(table => !table.closest('#historytable'))
    .map(readBook).filter(book => book !== null);
  const bid = books.find(book => book.side === 'bid');
  const ask = books.find(book => book.side === 'ask');
  if (books.length !== 2 || !bid || !ask || bid.stats.unit !== ask.stats.unit) return reset;

  const ru = resolveLang() === 'ru';
  const locale = ru ? 'ru-RU' : 'en-US';
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format;
  const percent = new Intl.NumberFormat(locale, {
    style: 'percent', maximumFractionDigits: 2, signDisplay: 'exceptZero',
  }).format;
  const unit = bid.stats.unit;
  writeStored(unit === 'kGP' ? GP_KEY : HATH_KEY, { price: bid.stats.best, seenAt: Date.now() });
  const spread = ask.stats.best - bid.stats.best;
  const panel = document.createElement('aside');
  panel.className = 'ehx-market';
  panel.setAttribute('aria-label', ru ? 'Сводка заявок' : 'Order book summary');
  const warning = label('div', ru
    ? 'Статистика только по показанным заявкам. Расчёт может содержать ошибки, а цены могут измениться.'
    : 'Statistics cover visible orders only. Calculations may contain errors and prices may change.');
  warning.className = 'ehx-market-warning';
  const spreadLabel = label('strong', ru ? 'Спред' : 'Spread');
  const gap = label('div', '');
  gap.className = 'ehx-market-spread';
  gap.append(spreadLabel, label('b', number(spread) + ' Cr'), label('small',
    percent(spread / bid.stats.best) + (ru ? ' от цены покупки' : ' of best bid')));

  for (const book of [bid, ask]) {
    const { best, median, volume, bestVolume, difference } = book.stats;
    const card = label('div', '');
    card.className = 'ehx-market-' + book.side;
    const title = book.side === 'bid' ? (ru ? 'Лучшая покупка' : 'Best bid') : (ru ? 'Лучшая продажа' : 'Best ask');
    card.append(
      label('strong', title),
      label('b', number(best) + ' Cr / ' + unit),
      label('small', (ru ? 'Медиана ' : 'Median ') + number(median) + ' Cr · ' + percent(difference)),
      label('small', (ru ? 'Объём по этой цене ' : 'At this price ') + number(bestVolume) + ' ' + unit),
      label('small', (ru ? 'Всего ' : 'Total ') + number(volume) + ' ' + unit),
    );
    panel.append(card);
    if (book === bid) panel.append(gap);
    for (const row of book.leaders) row.classList.add('ehx-market-' + book.side);
  }
  panel.append(warning);
  const first = books[0]!.table;
  const anchor = first.closest('.outer') ?? first.closest('.stuffbox')?.querySelector('h1');
  if (anchor?.matches('h1')) anchor.after(panel);
  else (anchor ?? first).before(panel);
  return () => {
    reset();
    panel.remove();
    for (const book of books) {
      for (const row of book.leaders) {
        row.classList.remove('ehx-market-' + book.side);
        if (!row.className) row.removeAttribute('class');
      }
    }
  };
}

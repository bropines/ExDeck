import { resolveLang } from '@/i18n';
import { lastGpBid } from './market';

type Cleanup = () => void;

function node<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  return el;
}

function text(el?: Element | null): string {
  return el?.textContent?.trim().replace(/\s+/g, ' ') ?? '';
}

export function parseOverviewNumber(raw: string): number | null {
  const clean = raw.trim();
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:\s\d{3})+)$/.test(clean)) return null;
  const value = Number(clean.replace(/[,\s]/g, ''));
  return Number.isSafeInteger(value) ? value : null;
}

export function summarizeSeries(values: number[]) {
  if (!values.length || values.some(n => !Number.isSafeInteger(n) || n < 0)) return null;
  const total = values.reduce((a, b) => a + b, 0);
  if (!Number.isSafeInteger(total)) return null;
  const peak = Math.max(...values);
  return { total, mean: total / values.length, peak, peakIndex: values.indexOf(peak) };
}

export function trackerConversion(value: string, label: string, ru: boolean): string | null {
  const duration = /seed\s*min(?:utes?|s)?\b/i.test(label + ' ' + value);
  const clean = value.trim().replace(/\s*seed\s*min(?:utes?|s)?$/i, '');
  const minutes = duration ? parseOverviewNumber(clean) : null;
  const format = new Intl.NumberFormat(ru ? 'ru-RU' : 'en-US', { maximumSignificantDigits: 5 }).format;
  if (minutes !== null) {
    // Seed time is a cumulative duration with no calendar start date.
    const wholeDays = Math.floor(minutes / 1440);
    const centuries = Math.floor(wholeDays / 36500);
    const years = Math.floor(wholeDays / 365) % 100;
    const days = wholeDays % 365;
    const hours = Math.floor(minutes / 60) % 24;
    const plural = new Intl.PluralRules(ru ? 'ru' : 'en');
    const counted = (n: number, one: string, few: string, many: string) => {
      const form = plural.select(n);
      return n + ' ' + (form === 'one' ? one : form === 'few' ? few : many);
    };
    return [
      centuries && (ru ? counted(centuries, 'век', 'века', 'веков') : counted(centuries, 'century', '', 'centuries')),
      years && (ru ? counted(years, 'год', 'года', 'лет') : counted(years, 'year', '', 'years')),
      days && days + (ru ? ' дн.' : ' d'),
      hours && hours + (ru ? ' ч' : ' h'),
      (!minutes || minutes % 60) && minutes % 60 + (ru ? ' мин' : ' min'),
    ].filter(Boolean).join(' ');
  }
  const size = value.trim().match(/^((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(GiB|TiB)$/i);
  if (!size) return null;
  const n = Number(size[1]!.replaceAll(',', ''));
  if (!Number.isFinite(n)) return null;
  return size[2]!.toLowerCase() === 'tib' ? format(n * 1024) + ' GiB' : format(n / 1024) + ' TiB';
}

export function gpAmount(raw: string): number | null {
  const match = raw.match(/^\s*([\d,\s]+)\s*GP\b/i);
  return match ? parseOverviewNumber(match[1]!) : null;
}

function convertHome(body: Element, title: string, undo: Cleanup[]) {
  const ru = resolveLang() === 'ru';
  const locale = ru ? 'ru-RU' : 'en-US';
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format;
  if (/Image Limits/i.test(title)) {
    for (const p of body.querySelectorAll('p')) {
      const match = text(p).match(/quota for (\d+) hours? by spending ([\d,]+) GP\b/i);
      if (!match) continue;
      const hours = parseOverviewNumber(match[1]!);
      const gp = parseOverviewNumber(match[2]!);
      if (!hours || !gp) continue;
      const sub = node('small', 'ehx-unit-note', format(gp / 1000) + ' kGP · ' +
        format(gp / hours) + (ru ? ' GP в час' : ' GP per hour'));
      p.append(sub);
      undo.push(() => sub.remove());
    }
  }
  if (/EHTracker/i.test(title)) {
    for (const cell of body.querySelectorAll('td.c1,td.c2,.ehx-home-metrics dd')) {
      const label = cell.matches('.c1') ? cell.nextElementSibling : cell.previousElementSibling;
      const converted = trackerConversion(text(cell), text(label), ru);
      if (!converted) continue;
      const sub = node('small', 'ehx-unit-note', converted);
      if (/seed\s*min/i.test(text(label) + ' ' + text(cell))) {
        sub.title = ru ? 'Суммарное время раздач. Год принят за 365 дней.' :
          'Cumulative seeding time. One year equals 365 days.';
      }
      cell.append(sub);
      undo.push(() => sub.remove());
    }
  }
  if (!/Total GP Gained/i.test(title)) return;
  const rows = Array.from(body.querySelectorAll('tr'));
  const entries = rows.map(row => {
    const cells = Array.from(row.cells);
    const cell = cells.find(td => gpAmount(text(td)) !== null) ?? cells[0];
    return { cell, amount: gpAmount(text(cell)) ?? gpAmount(cells.map(text).join(' ')) };
  });
  if (!entries.length || entries.some(e => !e.cell || e.amount === null)) return;
  const total = entries.reduce((sum, e) => sum + e.amount!, 0);
  if (!Number.isSafeInteger(total)) return;
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format;
  const summary = node('div', 'ehx-gp-total');
  summary.append(node('b', '', format(total / 1000) + ' kGP'));
  const bid = lastGpBid();
  if (bid) {
    const date = new Date(bid.seenAt).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });
    const credits = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(total / 1000 * bid.price);
    summary.append(node('strong', '', '≈ ' + credits + ' Cr'));
    summary.append(node('small', '', (ru ? 'Оценка по заявке на покупку ' : 'Estimate at the best bid of ') +
      format(bid.price) + ' Cr/kGP · ' + date + (ru ? ' · Цена могла измениться' : ' · Price may have changed')));
  } else {
    summary.append(node('small', '', '1 kGP = 1' + (ru ? ' 000 GP' : ',000 GP')));
  }
  body.prepend(summary);
  undo.push(() => summary.remove());
  for (const { cell, amount } of entries) {
    const fraction = total ? amount! / total : 0;
    const note = node('small', 'ehx-unit-note', format(amount! / 1000) + ' kGP');
    const share = node('span', 'ehx-gp-share', percent(fraction));
    share.style.setProperty('--ehx-share', 100 * fraction + '%');
    cell!.append(note);
    cell!.parentElement?.lastElementChild?.append(share);
    undo.push(() => { note.remove(); share.remove(); });
  }
}

// Keep native nodes (including forms and their event listeners) and exact
// insertion points. This also works inside the portal's detached fragment.
function move(el: Element, target: Element, undo: Cleanup[]) {
  const anchor = document.createComment('ehx-overview');
  el.before(anchor);
  target.append(el);
  undo.push(() => anchor.replaceWith(el));
}

function groupHome(box: Element, undo: Cleanup[]) {
  const bodies = box.querySelectorAll(':scope > .homebox');
  if (!bodies.length) return;
  const dashboard = node('div', 'ehx-home-dashboard');
  const account = node('div', 'ehx-home-account');
  const ru = resolveLang() === 'ru';
  const sections = {
    'image limits': ['quota', 'Лимиты изображений'],
    'ehtracker': ['tracker', 'EHTracker'],
    'total gp gained': ['income', 'Получено GP'],
    'toplists': ['rank', 'Рейтинги'],
    'moderation power': ['power', 'Сила модерации'],
  } as const;
  (bodies[0]!.previousElementSibling ?? bodies[0]!).before(dashboard);
  undo.push(() => dashboard.remove());
  for (const body of bodies) {
    const heading = body.previousElementSibling;
    if (!heading?.matches('h2')) continue;
    const title = text(heading);
    const section = sections[title.toLowerCase() as keyof typeof sections];
    const kind = section?.[0] ?? 'other';
    const card = node('section', 'ehx-home-section ehx-home-' + kind);
    if (kind === 'quota' || kind === 'rank') {
      if (!account.parentElement) dashboard.append(account);
      account.append(card);
    } else if (kind === 'tracker') dashboard.prepend(card);
    else dashboard.append(card);
    move(heading, card, undo);
    move(body, card, undo);
    if (ru && section && !heading.children.length) {
      const saved = [...heading.childNodes];
      heading.textContent = section[1];
      undo.push(() => heading.replaceChildren(...saved));
    }
    if (kind === 'tracker') {
      // Move the existing cells' contents so links and native handlers survive.
      const table = body.querySelector('table');
      const keys = table?.querySelectorAll('td.c1');
      if (table && keys?.length && [...keys].every(k => k.nextElementSibling?.matches('td.c2'))) {
        const metrics = node('dl', 'ehx-home-metrics');
        for (const key of keys) {
          const item = node('div', '');
          const value = key.nextElementSibling!;
          const pair = /^[\d,.]+(?:\s|$)/.test(text(key)) ? [value, key] : [key, value];
          for (const [i, cell] of pair.entries()) {
            const field = node(i ? 'dd' : 'dt', '');
            const children = [...cell.childNodes];
            field.append(...children);
            undo.push(() => cell.append(...children));
            item.append(field);
          }
          metrics.append(item);
        }
        table.before(metrics);
        undo.push(() => metrics.remove());
        move(table, document.createElement('div'), undo);
      }
    }
    if (kind === 'power') {
      for (const row of body.querySelectorAll('td table tr')) {
        if (!text(row) && !row.querySelector('a,img,input,button')) move(row, document.createElement('div'), undo);
      }
    }
    convertHome(body, title, undo);
  }
}

function chart(table: HTMLTableElement, undo: Cleanup[]) {
  const barCells = Array.from(table.querySelectorAll('.stdb'));
  const dates = barCells[0]?.parentElement?.nextElementSibling?.querySelectorAll('.stdk');
  const rows = Array.from(table.rows).filter(row => row.querySelector('.stdv'));
  if (!barCells.length || !dates || dates.length !== barCells.length || rows.length !== 2) return;
  const series = rows.map(row => ({
    label: text(row.querySelector('.stdk')),
    values: Array.from(row.querySelectorAll('.stdv'), text),
  }));
  if (series.some(s => !s.label || s.values.length !== dates.length)) return;
  const ru = resolveLang() === 'ru';
  const points = barCells.map((cell, index) => {
    const data = series.map(s => s.values[index]!);
    const values = data.map(v => parseOverviewNumber(v) ?? NaN);
    const bars = cell.querySelectorAll<HTMLElement>('img,.ehx-chart-bar');
    const heights = Array.from(bars, bar => {
      const height = bar.style.getPropertyValue('--bar-height') || bar.style.height || bar.getAttribute('height');
      return Number.parseFloat(height ?? '');
    });
    return { date: text(dates[index]), data, values, heights };
  });
  const numeric = points.every(p => p.values.every(n => Number.isSafeInteger(n) && n >= 0));
  const values = points.map(p => numeric ? p.values : p.heights);
  if (values.some(pair => pair.length !== 2 || pair.some(h => !Number.isFinite(h) || h < 0))) return;
  const peak = Math.max(1, ...values.flat());
  const panel = node('section', 'ehx-stats-chart');
  const caption = table.nextElementSibling;
  const heading = node('h2', 'ehx-stats-heading', text(caption?.matches('p') ? caption : null));
  const summary = node('div', 'ehx-stats-summary');
  const visits = series.findIndex(s => /^visits\b/i.test(s.label));
  const hits = series.findIndex(s => /^hits\b/i.test(s.label));
  const format = new Intl.NumberFormat(ru ? 'ru-RU' : 'en-US', { maximumFractionDigits: 1 }).format;
  if (numeric) {
    for (const [i, metric] of series.entries()) {
      const stats = summarizeSeries(points.map(p => p.values[i]!));
      if (!stats) continue;
      const item = node('div', 'ehx-stats-stat');
      const title = node('span', '', (ru ? 'Сумма · ' : 'Sum · ') + metric.label);
      const high = (ru ? 'Пик ' : 'Peak ') + format(stats.peak);
      item.append(
        title,
        node('b', '', format(stats.total)),
        node('small', '', (ru ? 'В среднем ' : 'Average ') + format(stats.mean)),
        node('small', '', stats.peak ? high + ' · ' + points[stats.peakIndex]!.date : high),
      );
      summary.append(item);
    }
    if (visits >= 0 && hits >= 0) {
      const n = summarizeSeries(points.map(p => p.values[visits]!));
      const h = summarizeSeries(points.map(p => p.values[hits]!));
      if (n?.total && h) {
        const ratio = format(h.total / n.total);
        heading.append(node('small', 'ehx-stats-ratio', (ru ? 'Обращений за визит · ' : 'Hits per visit · ') + ratio));
      }
    }
  }
  if (!numeric && table.closest('.ehx-gallery-report')) {
    const latest = points[points.length - 1]!;
    series.forEach((metric, i) => {
      const item = node('div', 'ehx-stats-stat');
      item.append(node('span', '', latest.date + ' · ' + metric.label), node('b', '', latest.data[i]));
      summary.append(item);
    });
  }
  const output = node('div', 'ehx-stats-value');
  const columns = node('div', 'ehx-stats-columns');
  const datesLine = node('div', 'ehx-stats-axis');
  datesLine.append(node('span', '', points[0]!.date), node('span', '', points.at(-1)!.date));
  columns.setAttribute('role', 'slider');
  columns.tabIndex = 0;
  columns.setAttribute('aria-label', text(heading) || (ru ? 'Период' : 'Period'));
  columns.setAttribute('aria-valuemin', '1');
  columns.setAttribute('aria-valuemax', String(points.length));
  let selected = -1;
  function show(index: number) {
    const point = points[index];
    if (!point || selected === index) return;
    columns.children[selected]?.removeAttribute('data-current');
    selected = index;
    columns.children[index]?.setAttribute('data-current', '');
    columns.setAttribute('aria-valuenow', String(index + 1));
    const metrics = series.map((s, i) => s.label + ' ' + point.data[i]);
    columns.setAttribute('aria-valuetext', [point.date, ...metrics].join(', '));
    output.replaceChildren(node('strong', '', point.date), ...metrics.map(m => node('span', '', m)));
  }
  for (const [i, pair] of values.entries()) {
    const column = node('div', 'ehx-stats-column');
    for (const value of pair) {
      const bar = node('i', '');
      bar.style.height = (value / peak * 100) + '%';
      column.append(bar);
    }
    column.addEventListener('pointerenter', () => show(i));
    column.addEventListener('click', () => show(i));
    columns.append(column);
  }
  columns.addEventListener('keydown', e => {
    const next = new Map([
      ['ArrowLeft', selected - 1], ['ArrowDown', selected - 1],
      ['ArrowRight', selected + 1], ['ArrowUp', selected + 1],
      ['Home', 0], ['End', points.length - 1],
    ]).get(e.key);
    if (next === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    show(Math.max(0, Math.min(points.length - 1, next)));
  });
  show(points.length - 1);
  const details = node('details', 'ehx-stats-data');
  const scroll = node('div', 'ehx-report-scroll');
  details.append(node('summary', '', ru ? 'Таблица значений' : 'Data table'), scroll);
  panel.append(heading, summary, output, columns, datesLine, details);
  table.before(panel);
  undo.push(() => panel.remove());
  move(table, scroll, undo);
  if (caption?.matches('p') && !caption.querySelector('a,button,input')) {
    // Keep the original label out of the way without mutating its content.
    move(caption, document.createElement('div'), undo);
  }
}

function galleryReport(box: Element, undo: Cleanup[]) {
  const title = box.querySelector(':scope > h1:is(#gn,.ehx-report-title)');
  const total = title?.nextElementSibling;
  const ranking = total?.nextElementSibling;
  const back = box.querySelector(':scope > #graphs + p > a[href*="/g/"]');
  if (!title || !total?.matches('p') || !ranking?.matches('table') ||
      !ranking.querySelector('a[href*="toplist.php"]')) return;
  const ru = resolveLang() === 'ru';
  const head = node('header', 'ehx-report-head');
  const summary = node('section', 'ehx-report-ranks');
  const visits = node('div', 'ehx-report-visits');
  box.classList.add('ehx-gallery-report');
  title.before(head, summary);
  undo.push(() => {
    head.remove();
    summary.remove();
    box.classList.remove('ehx-gallery-report');
  });
  move(title, head, undo);
  if (back) {
    const parent = back.parentElement!;
    parent.hidden = true;
    undo.push(() => { parent.hidden = false; });
    move(back, head, undo);
  }
  const count = total.querySelector('strong');
  if (count && /total of [\d,]+ visits?\./i.test(text(total))) {
    visits.append(node('span', '', ru ? 'Всего визитов' : 'Total visits'), node('b', '', text(count)));
    total.setAttribute('hidden', '');
    undo.push(() => total.removeAttribute('hidden'));
  } else move(total, visits, undo);
  summary.append(visits);
  move(ranking, summary, undo);
  const first = ranking.querySelector('th');
  if (first && !text(first)) {
    first.textContent = ru ? 'Топ-листы' : 'Toplists';
    undo.push(() => { first.textContent = ''; });
  }
}

export function enhanceOverview(root: ParentNode, path: string): Cleanup {
  const kind = /^\/(home|stats|hentaiathome)\.php(?:[?#]|$)/.exec(path)?.[1];
  if (!kind) return () => {};
  const feature = kind === 'home' ? '.homebox' : kind === 'stats' ? '#graphs' : '#hathstats, #hct, .infot';
  const box = root.querySelector(feature)?.closest('.stuffbox');
  if (!box || box.hasAttribute('data-ehx-overview')) return () => {};
  const undo: Cleanup[] = [];
  box.setAttribute('data-ehx-overview', kind);
  if (kind === 'home') groupHome(box, undo);
  if (kind === 'stats') {
    galleryReport(box, undo);
    for (const table of box.querySelectorAll<HTMLTableElement>('#graphs > div > table')) chart(table, undo);
  }
  if (kind === 'hentaiathome') {
    for (const table of box.querySelectorAll('#hathstats, #hct, table.infot')) {
      const scroll = node('div', 'ehx-report-scroll');
      table.before(scroll);
      undo.push(() => scroll.remove());
      move(table, scroll, undo);
    }
  }
  return () => {
    while (undo.length) undo.pop()!();
    box.removeAttribute('data-ehx-overview');
  };
}

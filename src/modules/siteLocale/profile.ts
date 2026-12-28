// Only UI text. Do not select peer names in #historytable, karma comments,
// gallery names in reports or the tracker key inside its own span.
export const profileTargets = [
  '.homebox > p', '.homebox > div > a', '.ehx-home-income td:last-child',
  '.ehx-home-power td:first-child', '.ehx-home-rank td:last-child',
  '[data-ehx-overview="stats"]:not(.ehx-gallery-report) > p:has(+ #graphs)',
  '#graphs .stdk', '#graphs .ehx-stats-stat', '#graphs .ehx-stats-value',
  '#graphs .ehx-stats-axis', '#graphs > div > p', '.ehx-report-ranks th', '.ehx-report-visits',
  '[data-ehx-exchange] > .outer > div > div:not(:has(table,form))',
  '[data-ehx-exchange] table:not(#historytable) td:last-child',
  'table[data-ehx-records="credits"] td:nth-child(3)',
  '.logbox table:has(th:nth-child(3):last-child) td:nth-child(3)',
].join(',');

export const profile: Record<string, string> = {
  'Due to widespread usage of bulk downloaders, high-resolution images can be limited.':
    'Из-за массового использования загрузчиков доступ к изображениям высокого разрешения может быть ограничен.',
  'You are currently using IP-based limits. No restrictions are currently in effect.':
    'Лимиты привязаны к IP-адресу. Сейчас ограничений нет.',
  'You are currently using IP-based limits.': 'Лимиты привязаны к IP-адресу.',
  'You are currently using account-based limits.': 'Лимиты привязаны к аккаунту.',
  'No restrictions are currently in effect.': 'Сейчас ограничений нет.',
  'You can get a Bronze Star or the More Pages hathperk to tie image limits to your account.':
    'Чтобы привязать лимиты к аккаунту, получите бронзовую звезду или бонус Hath «Больше страниц».',
  'Note that for the latter, clearing your cookies will revert you to IP-based limits.':
    'При выборе этого варианта после очистки cookies лимиты снова будут привязаны к IP-адресу.',
  'You are currently not featured on any toplists...': 'Вы пока не попали ни в один рейтинг.',
  'GP from gallery visits': 'GP за посещения галерей',
  'GP from torrent completions': 'GP за завершённые загрузки торрентов',
  'GP from archive downloads': 'GP за скачивания архивов',
  'GP from Hentai@Home': 'GP от Hentai@Home',
  'Current Moderation Power': 'Текущая сила модерации',
  'Base': 'Базовая',
  'Awards': 'Награды',
  'Level': 'Уровень',
  'Forum Activity': 'Активность на форуме',
  'Uploads/H@H': 'Загрузки и H@H',
  'Account Age': 'Возраст аккаунта',
  'Your galleries have had a total of': 'Всего посещений ваших галерей —',
  'This gallery has had a total of': 'Всего посещений галереи —',
  'visits.': 'виз.',
  'visit.': 'виз.',
  'Сумма · Visits': 'Всего визитов',
  'Сумма · Hits': 'Всего обращений',
  'Deposit to market account': 'Пополнение торгового счёта',
  'Withdrawal from market account': 'Вывод с торгового счёта',
  'Withdraw from market account': 'Вывод с торгового счёта',
  'Training: Ability Boost': 'Тренировка «Усиление способностей»',
  'Training: Pack Rat': 'Тренировка «Запасливость»',
};

const months = new Map([
  ['Jan','янв.'], ['Feb','февр.'], ['Mar','март'], ['Apr','апр.'], ['May','май'], ['Jun','июнь'],
  ['Jul','июль'], ['Aug','авг.'], ['Sep','сент.'], ['Oct','окт.'], ['Nov','нояб.'], ['Dec','дек.'],
]);

function chartDate(text: string) {
  if (/^(?:[1-9]|[12]\d|3[01])(?:st|nd|rd|th)$/.test(text)) return text.slice(0, -2);
  return months.get(text);
}

// Keep the site's digits, order prices, GP, Hath and item names unchanged.
export function profileText(text: string): string | undefined {
  const quota = /^Alternatively, you can unlock a high-resolution quota for (\d+) hours? by spending(?: ([\d,]+) GP\.)?$/i.exec(text);
  if (quota) return 'Можно открыть доступ к высокому разрешению на ' + quota[1] + ' ч за' +
    (quota[2] ? ' ' + quota[2] + ' GP.' : '');
  const balance = /^(Available:\s*|:\s*)?([\d,.]+)\s+(Credits?|Hath|k?GP)$/i.exec(text);
  if (balance) return (/^available/i.test(balance[1] ?? '') ? 'Доступно: ' : balance[1] || '') +
    balance[2] + ' ' + (/^Credit/i.test(balance[3]!) ? 'кр.' : balance[3]);
  const sale = /^(Sold|Purchased) ([\d,]+)(?:x equipment| "([^"]+)")$/.exec(text);
  if (sale) return (sale[1] === 'Sold' ? 'Продано' : 'Куплено') +
    (sale[3] ? ' «' + sale[3] + '»' : ' снаряжения') + ' — ' + sale[2] + ' шт.';
  if (/^Training: [\w -]+$/.test(text)) return 'Тренировка «' + text.slice(10) + '»';
  const date = chartDate(text);
  if (date) return date;
  const summary = /^(Average|Peak|Hits per visit ·) ([\d,. \u00a0]+)$/.exec(text);
  if (summary) return (summary[1] === 'Average' ? 'В среднем ' : summary[1] === 'Peak' ? 'Пик ' : 'Обращений за визит · ') + summary[2];
  const peak = /^(?:Пик|Peak) ([\d,. \u00a0]+) · (\S+)$/.exec(text);
  if (peak) return 'Пик ' + peak[1] + ' · ' + (chartDate(peak[2]!) ?? peak[2]);
  const metric = /^(Visits|Hits) ([\d,.]+[KMB]?)$/.exec(text);
  if (metric) return (metric[1] === 'Visits' ? 'Визиты ' : 'Обращения ') + metric[2];
  const series = /^(\S+), ((?:Visits|Hits) [\d,.]+[KMB]?), ((?:Visits|Hits) [\d,.]+[KMB]?)$/.exec(text);
  if (series) return [chartDate(series[1]!) ?? series[1], profileText(series[2]!), profileText(series[3]!)].join(', ');
  const point = /^(\S+) · (Visits|Hits)$/.exec(text);
  if (point) return (chartDate(point[1]!) ?? point[1]) + ' · ' + (point[2] === 'Visits' ? 'Визиты' : 'Обращения');
  const ratio = /^(Daily Stats|Last 12 Months|Yearly Stats)(?:Hits per visit|Обращений за визит) · ([\d,.]+)$/.exec(text);
  if (ratio) return (ratio[1] === 'Daily Stats' ? 'По дням' : ratio[1] === 'Last 12 Months' ? 'Последние 12 месяцев' : 'По годам') +
    ', обращений за визит — ' + ratio[2];
}

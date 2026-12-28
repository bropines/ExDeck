import { expect, test } from 'bun:test';
import {
  gpAmount, parseOverviewNumber, summarizeSeries, trackerConversion,
} from '../src/modules/shadcnSite/homeOverview';
import { lastGpBid } from '../src/modules/shadcnSite/market';

test('Overview accepts unambiguous amounts and rejects missing or malformed totals', () => {
  expect(parseOverviewNumber('12,345')).toBe(12345);
  expect(parseOverviewNumber('1\u00a0000')).toBe(1000);
  expect(parseOverviewNumber('12,34')).toBeNull();
  expect(parseOverviewNumber('')).toBeNull();
  expect(gpAmount('123,456 GP from gallery visits')).toBe(123456);
  expect(gpAmount('22 kGP')).toBeNull();
  expect(gpAmount('0 GP')).toBe(0);
});

test('Tracker conversion uses binary units and formats cumulative seed time', () => {
  expect(trackerConversion('1.5 TiB', 'Uploaded', false)).toBe('1,536 GiB');
  expect(trackerConversion('512 GiB', 'Downloaded', true)).toBe('0,5 TiB');
  expect(trackerConversion('1,501', 'Seedmins', true)).toBe('1 дн. 1 ч 1 мин');
  expect(trackerConversion('0', 'Seedmins', false)).toBe('0 min');
  expect(trackerConversion('1.5', 'Ratio', false)).toBeNull();
});

test('visitor statistics include zeros, select the first tied peak and reject missing data', () => {
  expect(summarizeSeries([0, 9, 9])).toEqual({ total: 18, mean: 6, peak: 9, peakIndex: 1 });
  expect(summarizeSeries([0])).toEqual({ total: 0, mean: 0, peak: 0, peakIndex: 0 });
  expect(summarizeSeries([])).toBeNull();
  expect(summarizeSeries([2, NaN])).toBeNull();
  expect(summarizeSeries([Number.MAX_SAFE_INTEGER, 1])).toBeNull();
});

test('seed time splits at 365 days and 100 years with localized remainders', () => {
  const y = 365 * 1440;
  const seed = (minutes: number, ru = true) => trackerConversion(String(minutes), 'Seedmins:', ru);
  expect(seed(y - 1)).toBe('364 дн. 23 ч 59 мин');
  expect(seed(y)).toBe('1 год');
  expect(seed(2 * y)).toBe('2 года');
  expect(seed(11 * y)).toBe('11 лет');
  expect(seed(100 * y)).toBe('1 век');
  expect(seed(221 * y + 1502)).toBe('2 века 21 год 1 дн. 1 ч 2 мин');
  expect(seed(500 * y)).toBe('5 веков');
  expect(seed(101 * y, false)).toBe('1 century 1 year');
  expect(seed(205 * y, false)).toBe('2 centuries 5 years');
});

test('Overview ignores stale or future GP quotes', () => {
  const globals = globalThis as Record<string, unknown>;
  const saved = globals.GM_getValue;
  try {
    globals.GM_getValue = () => JSON.stringify({ price: 200, seenAt: 1000 });
    expect(lastGpBid(1001)?.price).toBe(200);
    expect(lastGpBid(1000 + 86_400_000)).toBeNull();
    expect(lastGpBid(999)).toBeNull();
  } finally {
    if (saved === undefined) delete globals.GM_getValue;
    else globals.GM_getValue = saved;
  }
});

import { expect, test } from 'bun:test';
import { portalFormPlan, portalFormPlans } from '../src/modules/shadcnSite/portalForms';

const page = (path: string) => new URL('https://e-hentai.org/' + path);
const field = (name: string, type = 'text', value = '') => ({ name, type, value });
const reset = field('reset_torrent_key', 'submit', 'Reset Torrent Key');
const home = page('home.php');
const donation = page('bitcoin.php');
const market = page('exchange.php?t=gp');

test('only allow the known home action, endpoint and method', () => {
  const plan = portalFormPlan(home, '/home.php', 'post', [reset]);
  expect(plan?.serialize([])?.data).toBe('reset_torrent_key=Reset+Torrent+Key');
  for (const action of ['//example.com/home.php', 'https://x@e-hentai.org/home.php',
    'https://e-hentai.org:444/home.php', '/home.php?reset=1', '/exchange.php', 'javascript:void(0)']) {
    expect(portalFormPlan(home, action, 'post', [reset])).toBeNull();
  }
  expect(portalFormPlan(home, '', 'GET', [reset])).toBeNull();
  expect(portalFormPlan(home, '', 'POST', [reset, reset])).toBeNull();
  expect(portalFormPlan(home, '', 'POST', [{ ...reset, value: 'Cancel' }])).toBeNull();
  expect(portalFormPlan(home, '', 'POST', [reset, field('extra')])).toBeNull();
});

test('only serialize a complete order for the selected market', () => {
  const fields = [field('actionkey', 'hidden', 'test_token'), field('bid_count'), field('bid_price')];
  const plan = portalFormPlan(market, '?t=gp', 'POST', fields);
  const order = plan?.serialize(['3', '120']);
  expect(order?.data).toBe('actionkey=test_token&bid_count=3&bid_price=120');
  expect(order?.url.href).toBe(market.href);
  expect(order?.title).toBe('Buy');
  expect(order?.totalCredits).toBe('360');
  expect(plan?.serialize(['1', '100'])).toBeNull();
  expect(plan?.serialize(['1', '101'])?.totalCredits).toBe('101');
  expect(plan?.serialize(['999999999', '999999999'])?.totalCredits).toBe('999999998000000001');
  const ask = portalFormPlan(market, '', 'POST', [fields[0]!, field('ask_count'), field('ask_price')]);
  expect(ask?.serialize(['1', '99'])).toBeNull();
  expect(ask?.serialize(['1', '100'])?.totalCredits).toBe('100');
  expect(JSON.stringify(plan)).not.toContain('test_token');
  expect(portalFormPlan(market, '?t=hath', 'POST', fields)).toBeNull();
  expect(portalFormPlan(market, '', 'POST', fields.slice(1))).toBeNull();
  expect(portalFormPlan(market, '', 'POST', [fields[0]!, field('ask_count'), field('bid_price')])).toBeNull();
  for (const input of ['', '0', '-1', '+8', '1e4', '3.5', '12&x=3', '1000000000']) {
    expect(plan?.serialize([input, '120'])).toBeNull();
    expect(plan?.serialize(['3', input])).toBeNull();
  }
});

test('donation, member name and slot controls enforce separate schemas', () => {
  const create = [field('create', 'hidden')];
  for (const coin of ['BTC', 'BCH']) {
    const wallet = page('bitcoin.php?coin=' + coin);
    const request = portalFormPlan(wallet, '', 'POST', create)?.serialize([]);
    expect(request?.data).toBe('create=1');
    expect(request?.url.href).toBe(wallet.href);
  }
  expect(portalFormPlan(donation, '?coin=BTC', 'POST', create)).toBeNull();
  expect(portalFormPlan(page('bitcoin.php?coin=other'), '', 'POST', create)).toBeNull();
  const send = portalFormPlan(donation, '', 'POST', [field('sendtomember'), field('send', 'submit', 'Send')]);
  expect(send?.serialize(['A & B'])?.data).toBe('sendtomember=A+%26+B&send=Send');
  expect(send?.serialize(['A\nB'])).toBeNull();
  const donate = portalFormPlan(donation, '', 'POST',
    [field('donation_amount'), field('donate', 'submit', 'Apply Donation')]);
  expect(donate?.serialize(['10'])?.data).toBe('donation_amount=10&donate=Apply+Donation');
  expect(donate?.serialize(['0.01'])).toBeNull();
  expect(donate?.serialize(['0.00'])).toBeNull();
  const slots = portalFormPlan(donation, '', 'POST',
    [field('aas_slotcount'), field('aas_slottype', 'select'), field('aas', 'submit', 'Purchase Slots')]);
  expect(slots?.serialize(['2', '6'])?.data).toBe('aas_slotcount=2&aas_slottype=6&aas=Purchase+Slots');
  expect(slots?.serialize(['2', '0'])).toBeNull();
  expect(slots?.serialize(['2', '7'])).toBeNull();
});

test('bounty search is a GET that replaces old filters and escapes the query', () => {
  const plan = portalFormPlan(page('bounty.php?p=3'), '', 'GET',
    [field('t', 'select'), field('s', 'select'), field('search')]);
  const result = plan?.serialize(['A & B#', '1', '']);
  expect(result?.url.search).toBe('?search=A+%26+B%23&t=1&s=');
  expect(result?.data).toBeUndefined();
  expect(result?.method).toBe('GET');
});

test('bounty list buttons are controls only, never URL parameters', () => {
  const search = [field('t', 'select'), field('s', 'select'), field('search'),
    field('dc1', 'button', 'Search Bounties'), field('dc2', 'button', 'Clear')];
  for (const act of ['topt', 'tops', 'tope']) {
    const plan = portalFormPlan(page('bounty.php?act=' + act), '/bounty.php', 'GET', search);
    expect(plan?.serialize(['test', 'all', 'open'])?.url.search).toBe('?search=test&t=all&s=open');
  }
  expect(portalFormPlan(page('bounty.php?act=other'), '', 'GET', search)).toBeNull();
  expect(portalFormPlan(page('bounty.php?bid=25945'), '', 'POST', search)).toBeNull();
  expect(portalFormPlan(page('bounty.php'), '', 'GET', [...search, field('form_action', 'hidden')])).toBeNull();
});

test('a bounty claim keeps both native disabled flags, submits only one choice', () => {
  const detail = page('bounty.php?bid=25945');
  const accept = field('claimbounty', 'submit', 'Accept Bounty');
  const claim = field('claimbounty', 'submit', 'Claim Bounty');
  const comment = field('ctext', 'textarea');
  const plans = portalFormPlans(detail, '', 'POST', [comment, { ...accept, disabled: true }, claim]);
  expect(plans.map(p => p.disabled)).toEqual([true, false]);
  expect(plans[0]?.serialize(['hello'])).toBeNull();
  expect(plans[1]?.serialize(['a\nb'])?.data).toBe('ctext=a%0D%0Ab&claimbounty=Claim+Bounty');
  const locked = portalFormPlans(detail, '', 'POST',
    [comment, { ...accept, disabled: true }, { ...claim, disabled: true }]);
  expect(locked.map(p => p.serialize(['']))).toEqual([null, null]);
  expect(portalFormPlans(detail, '', 'POST', [comment, claim, claim])).toEqual([]);
  expect(portalFormPlans(detail, '', 'POST', [field('form_action', 'hidden'), field('form_value', 'hidden')])).toEqual([]);
});

test('additional rewards require the current bounty and nonzero integer amounts', () => {
  const detail = page('bounty.php?bid=25945');
  const fields = [field('grant_cred'), field('grant_hath'), field('addreward', 'submit', 'Submit Additional Reward')];
  const plan = portalFormPlan(detail, '', 'POST', fields);
  expect(plan?.serialize(['', '3'])?.data).toBe('grant_cred=0&grant_hath=3&addreward=Submit+Additional+Reward');
  expect(plan?.serialize(['1000000000', '0'])?.url.href).toBe(detail.href);
  for (const values of [['0', ''], ['0', '0'], ['1', '-1'], ['1.5', '0'], ['10000000000', '2']]) {
    expect(plan?.serialize(values)).toBeNull();
  }
  expect(portalFormPlan(detail, '?bid=888', 'POST', fields)).toBeNull();
  expect(portalFormPlan(detail, '', 'GET', fields)).toBeNull();
  expect(portalFormPlan(page('bounty.php'), '', 'GET', fields)).toBeNull();
  expect(portalFormPlan(page('bounty.php?bid=123&bid=456'), '', 'POST', fields)).toBeNull();
});

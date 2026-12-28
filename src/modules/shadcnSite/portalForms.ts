import { resolveLang } from '@/i18n';

export interface PortalFormRequest {
  url: URL;
  method: 'GET' | 'POST';
  data?: string;
  title: string;
  totalCredits?: string;
}

type Field = { name: string; type: string; value: string; disabled?: boolean };
const actions = [
  { path: '/home.php', fields: '', button: 'reset_imagelimit', value: 'Unlock Quota' },
  { path: '/home.php', fields: '', button: 'reset_torrent_key', value: 'Reset Torrent Key' },
  { path: '/bitcoin.php', fields: '', button: 'create', value: 'Create wallet' },
  { path: '/bitcoin.php', fields: 'sendtomember', button: 'send', value: 'Send' },
  { path: '/bitcoin.php', fields: 'donation_amount', button: 'donate', value: 'Apply Donation' },
  { path: '/bitcoin.php', fields: 'aas_slotcount aas_slottype', button: 'aas', value: 'Purchase Slots' },
  { path: '/exchange.php', fields: 'bid_count bid_price', button: '', value: 'Buy' },
  { path: '/exchange.php', fields: 'ask_count ask_price', button: '', value: 'Sell' },
  { path: '/bounty.php', fields: 'search t s', button: '', value: 'Search' },
  { path: '/bounty.php', fields: 'grant_cred grant_hath', button: 'addreward', value: 'Submit Additional Reward' },
  { path: '/bounty.php', fields: 'ctext', button: 'claimbounty', value: 'Accept Bounty' },
  { path: '/bounty.php', fields: 'ctext', button: 'claimbounty', value: 'Claim Bounty' },
];

function validBountyList(url: URL) {
  return [...url.searchParams].every(([key, value]) => key === 'act'
    ? ['topt', 'tops', 'tope'].includes(value)
    : ['t', 's', 'search', 'p', 'page'].includes(key));
}

/** Match complete, known forms only. Never copy navigation attributes or event handlers. */
export function portalFormPlan(base: URL, action: string, method: string, fields: Field[]) {
  let url: URL;
  try { url = new URL(action, base); } catch { return null; }
  const detail = base.pathname === '/bounty.php' && /^\?bid=[1-9]\d*$/.test(base.search);
  const search = base.pathname === '/bounty.php' && !detail;
  const trade = base.pathname === '/exchange.php';
  const wallet = base.pathname === '/bitcoin.php';
  if ([base, url].some(u => u.origin !== 'https://e-hentai.org' || u.username || u.password ||
    u.pathname !== base.pathname || (trade ? !/^\?t=(gp|hath)$/.test(u.search) :
      wallet ? !/^(?:\?coin=(?:BTC|BCH))?$/.test(u.search) :
      search ? !validBountyList(u) : detail ? u.search !== base.search : u.search))) return null;
  if (method.toUpperCase() !== (search ? 'GET' : 'POST') ||
      (!search && url.search !== base.search)) return null;
  url.hash = '';
  const names = new Map(fields.map(field => [field.name, field]));
  if (names.size !== fields.length) return null;
  if (search) {
    for (const [name, value] of [['dc1', 'Search Bounties'], ['dc2', 'Clear']] as const) {
      const control = names.get(name);
      if (control?.type === 'button' && control.value === value) names.delete(name);
    }
  }
  const token = names.get('actionkey');
  if (trade && (token?.type !== 'hidden' || !/^[a-zA-Z0-9_-]{1,256}$/.test(token.value))) return null;
  for (const spec of actions) {
    if (spec.path !== base.pathname) continue;
    if (search !== (spec.value === 'Search')) continue;
    const keys = spec.fields ? spec.fields.split(' ') : [];
    if (keys.length + Number(!!spec.button) + Number(trade) !== names.size) continue;
    const submitter = names.get(spec.button);
    if (spec.button === 'create') {
      if (submitter?.type !== 'hidden' || submitter.value !== '') continue;
    } else if (spec.button && (submitter?.type !== 'submit' || submitter.value !== spec.value)) continue;
    if (!keys.every(k => names.get(k)?.type === (k === 'ctext' ? 'textarea' :
      ['t', 's', 'aas_slottype'].includes(k) ? 'select' : 'text'))) continue;
    const disabled = fields.some(field => field.disabled);
    return {
      keys,
      disabled,
      title: spec.value,
      serialize(values: string[]): PortalFormRequest | null {
        if (disabled || values.length !== keys.length) return null;
        const params = new URLSearchParams();
        if (trade && token) params.set('actionkey', token.value);
        for (const [index, key] of keys.entries()) {
          let value = values[index]?.trim() ?? '';
          if (/[\p{Cc}\p{Cf}]/u.test(key === 'ctext' ? value.replace(/[\r\n]/g, '') : value)) return null;
          switch (key) {
            case 'ctext':
              if (value.length > 10000) return null;
              value = value.replace(/\r\n?|\n/g, '\r\n');
              break;
            case 'grant_cred': case 'grant_hath':
              value ||= '0';
              if (!/^(?:0|[1-9]\d{0,9})$/.test(value)) return null;
              break;
            case 'search': if (value.length > 256) return null; break;
            case 's': case 't': if (!/^[\w-]{0,32}$/.test(value)) return null; break;
            case 'sendtomember': if (!value || value.length > 64) return null; break;
            case 'aas_slottype': if (!/^[1-6]$/.test(value)) return null; break;
            default:
              if (!/^[1-9]\d{0,8}$/.test(value)) return null;
              if (key === 'bid_price' && Number(value) < 101) return null;
              if (key === 'ask_price' && Number(value) < 100) return null;
          }
          params.set(key, value);
        }
        if (spec.button === 'addreward' && params.get('grant_cred') === '0' && params.get('grant_hath') === '0') return null;
        const target = new URL(url.href);
        if (search) {
          target.search = params.toString();
          return { url: target, method: 'GET', title: spec.value };
        }
        if (spec.button) params.set(spec.button, spec.button === 'create' ? '1' : spec.value);
        const request: PortalFormRequest = { url: target, method: 'POST', data: params.toString(), title: spec.value };
        if (trade) request.totalCredits = (BigInt(values[0]!) * BigInt(values[1]!)).toString();
        return request;
      },
    };
  }
  return null;
}

/** A native submit includes only the pressed button. Keep the two claim actions independent. */
export function portalFormPlans(base: URL, action: string, method: string, fields: Field[]) {
  const claims = fields.filter(f => f.name === 'claimbounty');
  if (claims.length === 2 && claims[0]!.value === claims[1]!.value) return [];
  const groups = claims.length === 2 ? claims.map(button =>
    fields.filter(f => f.name !== 'claimbounty' || f === button)) : [fields];
  const plans = groups.map(group => portalFormPlan(base, action, method, group));
  return plans.every(plan => plan !== null) ? plans : [];
}

export function buildPortalForm(
  source: Element,
  base: URL,
  submit: (request: PortalFormRequest) => void,
): HTMLElement | null {
  // Read attributes directly from the inert template. Form controls can shadow form properties.
  const attr = (name: string) => Element.prototype.getAttribute.call(source, name);
  const controls = Element.prototype.querySelectorAll.call(source, 'input,select,button,textarea');
  const fields: Field[] = [];
  const sources = new Map<string, Element>();
  for (const control of controls) {
    const name = control.getAttribute('name') ?? '';
    const type = ['select', 'textarea'].includes(control.localName) ? control.localName :
      (control.getAttribute('type') || (control.localName === 'button' ? 'submit' : 'text')).toLowerCase();
    if (!name && ['button', 'reset', 'submit'].includes(type)) continue;
    if (control.matches('[form],[formaction],[formmethod],[multiple]')) return null;
    fields.push({ name, type, value: control.getAttribute('value') ?? '', disabled: control.matches(':disabled,[disabled]') });
    sources.set(name, control);
  }
  const plans = portalFormPlans(base, attr('action') || '', attr('method') || 'GET', fields);
  const plan = plans[0];
  if (!plan) return null;
  if (plan.title === 'Create wallet' && attr('id') !== 'form_create') return null;
  const ru = resolveLang() === 'ru';
  const asset = base.searchParams.get('t') === 'gp' ? 'kGP' : 'Hath';
  const labels: Record<string, string> = {
    grant_cred: ru ? 'Кредиты' : 'Credits', grant_hath: 'Hath',
    ctext: ru ? 'Комментарий' : 'Comment',
    search: ru ? 'Поиск' : 'Search', t: ru ? 'Тип' : 'Type', s: ru ? 'Статус' : 'Status',
    sendtomember: ru ? 'Имя получателя' : 'Member name',
    donation_amount: ru ? 'Сумма пожертвования' : 'Donation amount',
    aas_slotcount: ru ? 'Количество слотов' : 'Slot count',
    aas_slottype: ru ? 'Тип слота' : 'Slot type',
    bid_count: asset, ask_count: asset,
    bid_price: ru ? 'Цена покупки ≥ 101' : 'Bid price ≥ 101',
    ask_price: ru ? 'Цена продажи ≥ 100' : 'Ask price ≥ 100',
  };
  const titles: Record<string, string> = {
    'Unlock Quota': ru ? 'Разблокировать квоту' : 'Unlock Quota',
    'Reset Torrent Key': ru ? 'Сбросить ключ торрентов' : 'Reset Torrent Key',
    'Create wallet': ru ? 'Создать кошелёк' : 'Create wallet',
    Send: ru ? 'Отправить' : 'Send',
    'Apply Donation': ru ? 'Применить пожертвование' : 'Apply Donation',
    'Purchase Slots': ru ? 'Купить слоты' : 'Purchase Slots',
    Buy: ru ? 'Заявка на покупку ' + asset : 'Buy order for ' + asset,
    Sell: ru ? 'Заявка на продажу ' + asset : 'Sell order for ' + asset,
    Search: ru ? 'Найти' : 'Search',
    'Accept Bounty': ru ? 'Принять заказ' : 'Accept Bounty',
    'Claim Bounty': ru ? 'Запросить награду' : 'Claim Bounty',
    'Submit Additional Reward': ru ? 'Добавить награду' : 'Submit Additional Reward',
  };
  const root = document.createElement('div');
  root.className = 'ehx-portal-form';
  const inputs = plan.keys.map(key => {
    const original = sources.get(key)!;
    const label = document.createElement('label');
    label.textContent = labels[key] ?? key;
    const input = original.localName === 'select' ? document.createElement('select') :
      key === 'ctext' ? document.createElement('textarea') : document.createElement('input');
    input.disabled = plans.every(p => p.disabled);
    if (input instanceof HTMLSelectElement) {
      for (const item of original.querySelectorAll('option:not([disabled])')) {
        const option = document.createElement('option');
        option.value = item.getAttribute('value') ?? item.textContent.trim();
        option.textContent = item.textContent.trim();
        option.selected = item.hasAttribute('selected');
        input.append(option);
      }
    } else if (input instanceof HTMLTextAreaElement) {
      input.rows = 3;
      input.maxLength = Math.min(10000, Number(original.getAttribute('maxlength')) || 10000);
    } else {
      input.autocomplete = 'off';
      if (key === 'grant_cred' || key === 'grant_hath') {
        input.maxLength = 10;
        input.placeholder = '0';
      }
      if (key === 'search') input.value = original.getAttribute('value') ?? '';
      else if (key !== 'sendtomember') input.inputMode = 'numeric';
    }
    label.append(input);
    root.append(label);
    return input;
  });
  let used = false;
  function run(event: Event, current: typeof plans[number]) {
    if (!event.isTrusted || used || !root.isConnected) return;
    const request = current.serialize(inputs.map(input => input.value));
    if (!request) {
      window.alert(ru ? 'Проверьте значения полей.' : 'Check the field values.');
      return;
    }
    if (request.method === 'POST') {
      const details = inputs.map((input, i) => {
        const selected = input instanceof HTMLSelectElement ? input.selectedOptions[0]?.textContent : '';
        return labels[current.keys[i]!] + ': ' + input.value.trim() + (selected ? ' — ' + selected : '');
      });
      if (request.title === 'Reset Torrent Key') {
        details.push(ru ? 'Старый ключ торрентов станет недействительным.' : 'The old torrent key will become invalid.');
      }
      const bid = request.url.searchParams.get('bid');
      if (bid) details.unshift((ru ? 'Заказ №' : 'Bounty #') + bid);
      if (request.title === 'Submit Additional Reward') {
        const amounts = new URLSearchParams(request.data);
        details.splice(1, 2, (ru ? 'Всего к списанию: ' : 'Total to debit: ') +
          amounts.get('grant_cred') + (ru ? ' кредитов и ' : ' credits and ') + amounts.get('grant_hath') + ' Hath');
      }
      const coin = request.url.searchParams.get('coin');
      if (coin) details.unshift(coin);
      if (request.totalCredits) details.push((ru ? 'Сумма сделки в кредитах: ' : 'Order total in credits: ') + request.totalCredits);
      const warning = ru ? 'Подтвердите действие в E-Hentai. Оно может быть необратимым и привести к списанию средств.' :
        'Confirm this action on E-Hentai. It may be irreversible and incur charges.';
      if (!window.confirm([warning, titles[request.title], ...details].join('\n'))) return;
      used = true;
      for (const button of root.querySelectorAll('button')) button.disabled = true;
    }
    submit(request);
  }
  for (const current of plans) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = titles[current.title] ?? current.title;
    button.disabled = current.disabled;
    button.addEventListener('click', e => run(e, current));
    root.append(button);
  }
  if (plan.title === 'Search') {
    inputs[0]?.addEventListener('keydown', (event: Event) => {
      if (event instanceof KeyboardEvent && !event.isComposing && event.key === 'Enter') {
        event.preventDefault();
        run(event, plan);
      }
    });
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.textContent = ru ? 'Очистить' : 'Clear';
    clear.disabled = plan.disabled;
    clear.addEventListener('click', event => {
      if (!event.isTrusted || plan.disabled || !root.isConnected) return;
      submit({ url: new URL('/bounty.php', base), method: 'GET', title: plan.title });
    });
    root.append(clear);
  }
  return root;
}

import { resolveLang } from '@/i18n';

// The portal verifies the page URL. Match the complete multipart form before
// rendering anything, and never reuse controls from the remote document.
function matchesPostForm(form: Element): boolean {
  const attr = (name: string) => Element.prototype.getAttribute.call(form, name);
  if (form.localName !== 'form' || attr('action') !== '' ||
      attr('method')?.toUpperCase() !== 'POST' ||
      attr('enctype')?.toLowerCase() !== 'multipart/form-data') return false;
  const expected = new Set([
    'btitle:text', 'btext:textarea', 'bimage:file', 'reward_cred:text', 'reward_hath:text',
    'btype:radio:0', 'btype:radio:1', 'btype:radio:2',
    'minrank:radio:0', 'minrank:radio:1', 'minrank:radio:2', 'minrank:radio:3', 'minrank:radio:4',
    'acceptable_1:checkbox:on', 'acceptable_4:checkbox:on',
    'acceptable_8:checkbox:on', 'acceptable_16:checkbox:on', 'submit:submit:Post Bounty',
  ]);
  const controls = Element.prototype.querySelectorAll.call(form, 'input,textarea,button,select');
  for (const control of controls) {
    if (control.matches(':disabled,[disabled],[form],[formaction],[formenctype],[formmethod],[multiple]')) return false;
    const name = control.getAttribute('name');
    const type = control.localName === 'input' ? (control.getAttribute('type') || 'text').toLowerCase()
      : control.localName === 'button' ? 'submit' : control.localName;
    const value = control.getAttribute('value') ?? (type === 'checkbox' ? 'on' : '');
    const suffix = ['checkbox', 'radio', 'submit'].includes(type) ? ':' + value : '';
    if (!expected.delete(name + ':' + type + suffix)) return false;
  }
  return expected.size === 0;
}

export function buildBountyPost(source: Element, submit: (data: FormData) => void): HTMLElement | null {
  if (!matchesPostForm(source)) return null;
  const ru = resolveLang() === 'ru';
  const root = document.createElement('div');
  root.className = 'ehx-bounty-post';
  function field<T extends HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
    label: string, input: T, wide = false,
  ): T {
    const wrapper = document.createElement('label');
    if (wide) wrapper.className = 'ehx-bounty-wide';
    wrapper.append(label, input);
    root.append(wrapper);
    return input;
  }
  function choice(label: string, labels: string[]) {
    const menu = field(label, document.createElement('select'));
    labels.forEach((text, i) => menu.add(new Option(text, String(i))));
    return menu;
  }
  function amount(label: string) {
    const input = field(label, document.createElement('input'));
    input.inputMode = 'numeric';
    input.maxLength = 10;
    input.placeholder = '0';
    input.autocomplete = 'off';
    return input;
  }

  const title = field(ru ? 'Название' : 'Title', document.createElement('input'), true);
  title.maxLength = 80;
  title.required = true;
  const description = field(ru ? 'Описание' : 'Description', document.createElement('textarea'), true);
  description.rows = 5;
  description.required = true;
  const type = choice(ru ? 'Тип задания' : 'Bounty type', ru
    ? ['Обычное', 'Перевод', 'Редактирование'] : ['Standard', 'Translation', 'Editing']);
  const rank = choice(ru ? 'Минимальный ранг' : 'Minimum rank', [ru ? 'Без ранга' : 'Unranked', 'C', 'B', 'A', 'S']);
  const credits = amount(ru ? 'Кредиты' : 'Credits');
  const hath = amount('Hath');
  const minimum = document.createElement('small');
  minimum.textContent = ru ? 'Минимальная награда — 25 000 кредитов или 5 Hath.' : 'Minimum reward — 25,000 Credits or 5 Hath.';
  root.append(minimum);
  const image = field(ru ? 'Изображение JPG или PNG (необязательно)' : 'JPG or PNG image (optional)', document.createElement('input'), true);
  image.type = 'file';
  image.accept = 'image/jpeg,image/png,.jpg,.jpeg,.png';

  const methods = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = ru ? 'Как передать результат' : 'Accepted delivery methods';
  methods.append(legend);
  const channels = [
    ['acceptable_1', ru ? 'Галереи' : 'Galleries'],
    ['acceptable_4', ru ? 'Файлообменник' : 'File locker'],
    ['acceptable_8', 'BitTorrent'],
    ['acceptable_16', ru ? 'Другое' : 'Other'],
  ] as const;
  const boxes = channels.map(([key, text]) => {
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = key === 'acceptable_1';
    const label = document.createElement('label');
    label.append(box, text);
    methods.append(label);
    return { key, box };
  });
  const error = document.createElement('span');
  error.setAttribute('role', 'alert');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = ru ? 'Опубликовать задание…' : 'Post bounty…';
  const footer = document.createElement('div');
  footer.append(error, button);
  root.append(methods, footer);
  function fail(input: HTMLElement, message: string) {
    error.textContent = message;
    input.focus();
  }

  let used = false;
  button.addEventListener('click', event => {
    if (!event.isTrusted || used || !root.isConnected) return;
    error.textContent = '';
    const heading = title.value.trim();
    const body = description.value.trim();
    const unsafe = /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]/u;
    if (!heading || heading.length > 80 || unsafe.test(heading))
      return fail(title, ru ? 'Введите название до 80 символов.' : 'Enter a title of up to 80 characters.');
    if (!body) return fail(description, ru ? 'Добавьте описание.' : 'Enter a description.');
    if (!/^[0-2]$/.test(type.value) || !/^[0-4]$/.test(rank.value)) return;
    const cr = credits.value.trim() || '0';
    const h = hath.value.trim() || '0';
    const valid = /^(0|[1-9]\d{0,9})$/;
    if (!valid.test(cr) || !valid.test(h))
      return fail(!valid.test(h) ? hath : credits, ru
        ? 'Укажите целые неотрицательные числа.' : 'Use non-negative whole numbers.');
    if (Number(cr) < 25000 && Number(h) < 5)
      return fail(h === '0' ? credits : hath, minimum.textContent!);
    const selected = boxes.filter(item => item.box.checked);
    if (!selected.length)
      return fail(methods.querySelector('input')!, ru ? 'Выберите способ передачи.' : 'Choose a delivery method.');
    const file = image.files?.[0];
    if (file && (!file.size || unsafe.test(file.name) || !/\.(jpe?g|png)$/i.test(file.name) ||
        (file.type && !['image/jpeg', 'image/png'].includes(file.type))))
      return fail(image, ru ? 'Выберите файл JPG или PNG.' : 'Choose a JPG or PNG file.');

    // Snapshot the exact fields used for confirmation. No implicit submission
    // and no serialization of controls inserted by other scripts.
    const data = new FormData();
    data.set('btitle', heading);
    data.set('btext', body);
    data.set('btype', type.value);
    data.set('minrank', rank.value);
    data.set('reward_cred', cr);
    data.set('reward_hath', h);
    if (file) data.set('bimage', file);
    for (const { key } of selected) data.set(key, 'on');
    data.set('submit', 'Post Bounty');
    const confirmation = [
      ru ? 'Опубликовать задание на E-Hentai и выделить награду?' : 'Publish this bounty on E-Hentai and commit the reward?',
      (ru ? 'Общая награда — ' : 'Total reward — ') + cr + ' Credits + ' + h + ' Hath',
      (ru ? 'Название — ' : 'Title — ') + heading,
      (ru ? 'Файл — ' : 'File — ') + (file?.name ?? (ru ? 'нет' : 'none')),
    ];
    if (!window.confirm(confirmation.join('\n'))) return;
    used = true;
    button.disabled = true;
    submit(data);
  });
  return root;
}

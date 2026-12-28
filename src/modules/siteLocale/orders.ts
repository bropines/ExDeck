// Only translate period headers, structured reward columns and form labels. Row titles,
// request descriptions, claim text, account names and ranking entries are data.
export const ordersTargets = [
  '.tdo > p', '.ehx-ranking > h2',
  '#s.stuffbox table.itg td.itd:is(:nth-child(3),:nth-child(4),:nth-child(5))',
  'table[data-ehx-reward-sort] td:is(:nth-child(3),:nth-child(4),:nth-child(5))',
  '#s.stuffbox form:has(input[name=search])', '#s.stuffbox > p',
  '#t.stuffbox :is(.d4,.d5) tr:nth-child(n+3) > td:nth-child(2):not(:has(a))',
  '#t.stuffbox :is(.d4,.d5) td:first-child', '#b.stuffbox #d td:first-child',
  '#b.stuffbox > form:has(input[name=btitle]) :is(td.l,td.r > p,td.b > p)',
  '#b.stuffbox #b2 > p', '#b.stuffbox #d tr:nth-child(n+2) > td.r:not(:has(a))',
  '#b.stuffbox :is(#a,#g) > p', '#b.stuffbox :is(#a,#g) > form > p',
  '#b.stuffbox #g td:nth-child(-n+2)', '#b.stuffbox #h td.bcn[colspan]',
].join(',');

export const orders: Record<string,string> = {
  'WANTED': 'Разыскивается',
  'REWARD': 'Награда',
  'Bounty Posted By': 'Заказчик',
  'Updated': 'Обновлено',
  'Bounties that are': 'Заказы со статусами',
  'are open to be accepted and claimed. If you intent to fulfill a bounty within a reasonable amount of time, you can optionally': 'можно брать в работу и подавать по ним заявки на награду. Если планируете выполнить заказ в ближайшее время, можете заранее',
  'accept': 'взять',
  'the bounty first. These expire after a month.': 'заказ. Через месяц отметка о принятии исчезнет.',
  'After a bounty has been': 'Когда исполнитель',
  'claimed': 'запросит награду',
  ', the original poster of the bounty has seven days to accept or dispute it. If there is a dispute or the acceptance period expires, a Bounty Moderator will decide the outcome of the bounty.': ', у заказчика будет семь дней, чтобы принять или оспорить заявку. При возникновении спора или по истечении срока решение примет модератор.',
  'A rejected claim cannot be resubmitted, and will affect your rank.': 'Отклонение заявки повлияет на ваш ранг. Повторно подать эту заявку нельзя.',
  'For accepting a bounty, you can enter a short comment here. For claiming a bounty, you must enter all the necessary details for where the bounty can be found.': 'При принятии заказа можно оставить короткий комментарий. При запросе награды обязательно укажите, где найти результат работы.',
  'If you intend to claim this bounty, make sure that all necessary URLs entered above are correct, and that they match the accepted delivery methods of this bounty. Do not, for instance, submit a link to a torrent file if that delivery method is not accepted.': 'Перед запросом награды проверьте все ссылки и убедитесь, что заказчик принимает такой способ передачи. Например, не отправляйте ссылку на торрент, если этот способ не указан.',
  'All information required to validate your claim MUST be posted in the claim itself. The submitted claim MUST match all additional requirements stated in the bounty descrption': 'Укажите в самой заявке всё необходимое для её проверки. Работа должна соответствовать всем дополнительным требованиям из описания заказа.',
  'The submitted claim MUST have reasonable resolution and quality, and otherwise meet any additional quality requirements in the description.': 'Обеспечьте приемлемое разрешение и качество материалов. Соблюдайте дополнительные требования к качеству из описания.',
  'For translation bounties, if you are submitting a machine translation, this MUST be explicitly allowed in the bounty description or by direct agreement with the bounty poster.': 'Машинный перевод допускается только с явного разрешения заказчика в описании заказа или по личной договорённости.',
  'For editing bounties, the edits MUST be of reasonable quality, and you MUST use reasonable typesetting with an easily readable font.': 'При редактировании обеспечьте приемлемое качество правок, аккуратную вёрстку и удобочитаемый шрифт.',
  'In order to claim a bounty, you have to post a deposit of 1000 credits. This is returned to you if the claim is accepted, but if the claim is found to be invalid, it will be forfeit.': 'Для запроса награды внесите залог в 1 000 кредитов. Если заявку примут, залог вернётся. Если её признают недействительной, вы потеряете залог.',
  'You can add additional rewards as long as the bounty has not been accepted or claimed. Rewards lock in after 15 minutes and can then only be rescinded after a month or if the bounty is cancelled. You will have no saying in whether a claim is accepted or not.': 'Можно увеличить награду, пока никто не взял заказ и не запросил награду. Через 15 минут взнос будет зафиксирован. После этого его можно отозвать только через месяц или при отмене заказа. Вклад не даёт права решать, принимать ли заявку.',
  'You have': 'У вас',
  '. Minimum is': '. Минимум —',
  'or': 'или',
  'C +': 'кр. +',
  'Grant Date': 'Дата взноса',
  'Added By': 'Внёс',
  'Original Bounty': 'Начальная награда',
  'Claim Date': 'Дата заявки',
  'This bounty has not been accepted or claimed by anyone.': 'Пока никто не взял заказ и не запросил награду.',
  'A short one-liner consistently describing the bounty.': 'Кратко опишите заказ в одной строке.',
  'This will appear on the Bounty Overview screen.': 'Этот текст появится в списке заказов.',
  'Detailed Bounty Description': 'Подробное описание заказа',
  // The example titles are separate <em> nodes. Preserve them in both examples.
  'Remember to be specific. Bounties like "Requesting': 'Чётко опишите, что вам нужно. Если вы просто запросите хентай по',
  'Hentai" is not very specific, and any bounty claim featuring anything that matches would be accepted; bounties like "Any': 'без пояснений, подойдёт любая работа по этой теме. Если вы ищете работы по',
  "Hentai I don't have\" would require an actual list; and so on. If you have any minimum quality/resolution demands, make sure to include this as well.": 'для пополнения коллекции, перечислите то, что у вас уже есть. Укажите и минимальные требования к качеству или разрешению, если они есть.',
  'The more precise you can define your bounty, the higher the chance you will be satisfied with its result. Keep in mind that if your bounty is vague and someone technically fulfills it (as determined by a Bounty Moderator), your posted reward is forfeit.': 'Чем точнее описание, тем больше шансов получить желаемое. Если требования расплывчаты и модератор решит, что исполнитель формально их выполнил, вы лишитесь назначенной награды.',
  'Wanted Poster': 'Изображение к заказу',
  'You can optionally upload a thumbnail, cover page, an image from an incomplete collection, or any other relevant image to help further specify the bounty. (JPG/PNG)': 'При желании добавьте миниатюру, обложку, страницу из неполной подборки или другую иллюстрацию к заказу в формате JPG или PNG.',
  'Offered Reward': 'Награда',
  'The initial reward you offer for this bounty, in Credits and/or Hath. The minimum allowed is 25000 Credits or 5 Hath.': 'Начальная награда в кредитах, Hath или обеих валютах. Минимум — 25 000 кредитов или 5 Hath.',
  'If this bounty is for a translation or editing job, select the corresponding type and provide a link to the source material. Otherwise, select Standard.': 'Для перевода или редактирования выберите соответствующий тип и укажите ссылку на исходный материал. В остальных случаях выберите «Обычный».',
  'Minimum Hunter Rank': 'Минимальный ранг исполнителя',
  'The minimum rank a Bounty Hunter needs to accept or claim this bounty.': 'Ранг, с которого исполнитель может взять заказ или запросить награду.',
  'Accepted Delivery': 'Способы передачи результата',
  'These are the delivery methods you accept for this bounty. If you only want galleries posted to E-Hentai Galleries, you do not need to change this.': 'Выберите подходящие способы передачи результата. Если нужна только публикация в E-Hentai Galleries, оставьте выбор без изменений.',
  'Posted to the E-Hentai Galleries System': 'Публикация в E-Hentai Galleries',
  'Archive download at a file locker service': 'Архив на файлообменнике',
  'BitTorrent download at a public tracker': 'Раздача BitTorrent на открытом трекере',
  'Other; specify in bounty description': 'Другой способ (укажите в описании заказа)',
  'Please verify that the information is correct before you submit this bounty.': 'Перед публикацией проверьте данные заказа.',
  'Rating & Reviewing': 'Оценки и отзывы',
  'Posted Date': 'Дата публикации',
  'Min Hunter Rank': 'Мин. ранг',
  'Current Reward': 'Награда',
  'Unranked': 'Без ранга',
  'Sort this page': 'Сортировка на странице',
  'Open/Claimed': 'На проверке',
  'Closed/Completed': 'Выполнен',
  'Closed/Cancelled': 'Отменён',
  'Closed/Canceled': 'Отменён',
  'Closed/Expired': 'Истёк',
  'Open Bounties': 'Открытые заказы',
  'Closed Bounties': 'Закрытые заказы',
  'All Types': 'Все типы',
  'All Statuses': 'Все статусы',
  'All Standard Bounties': 'Все обычные заказы',
  'All Translation Bounties': 'Все переводы',
  'All Editing Bounties': 'Всё редактирование',
  'You are currently an Unranked Bounty Hunter.': 'У вас пока нет ранга исполнителя.',
  'You are currently an': 'Ваш ранг исполнителя',
  'Unranked Bounty Hunter': 'Без ранга',
};

const periods = {
  'All-Time': 'за всё время', 'Past Year': 'за год',
  'Past Month': 'за месяц', Yesterday: 'за вчера',
};
for (const [section, title] of Object.entries({
  Galleries: 'Галереи', Uploader: 'Авторы загрузок', Tagging: 'Теги',
  'Hentai@Home': 'Hentai@Home', EHTracker: 'EHTracker', Cleanup: 'Модерация',
  'Rating & Reviewing': 'Оценки и отзывы',
})) {
  orders[section + ' Toplists'] = 'Рейтинги · ' + title;
  for (const [period, suffix] of Object.entries(periods)) {
    const key = section + ' ' + period;
    orders[key] = orders['> ' + key] = title + ' · ' + suffix;
  }
}

export function orderText(source: string): string | undefined {
  const rank = /^Your rank \((Unranked|(?:Rank )?[A-Z][+-]?)\) is insufficient to accept this bounty\.$/.exec(source);
  if (rank) return rank[1] === 'Unranked' ? 'Чтобы взять этот заказ, нужно получить ранг.' :
    'Вашего ранга ' + rank[1]!.replace(/^Rank /, '') + ' недостаточно для этого заказа.';
  if (/^Rank [A-Z][+-]?$/.test(source)) return source.replace('Rank ', 'Ранг ');
  if (/^\s*[\d,]+(?:\.\d+)?[KM]?\s+credits?(?:\s*\+\s*[\d,]+\s+Hath)?\s*$/i.test(source)) {
    return source.replace(/M credits?/i,' млн кр.').replace(/K credits?/i,' тыс. кр.').replace(/credits?/i, 'кр.');
  }
  return undefined;
}

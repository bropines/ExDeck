import { siteLabels } from '@/i18n/russian';

const entries = new Map<string,string>();
function normalize(text: string) {
  return text.replace(/\s+/g,' ').trim().toLowerCase();
}
for (const [source, target] of Object.entries(siteLabels)) entries.set(normalize(source), target);

const monthNames = new Map([
  ['january','января'], ['february','февраля'], ['march','марта'], ['april','апреля'],
  ['may','мая'], ['june','июня'], ['july','июля'], ['august','августа'],
  ['september','сентября'], ['october','октября'], ['november','ноября'], ['december','декабря'],
]);

function commentStamp(key: string) {
  const stamp = /^(posted|last edited|edited) on (\d{1,2}) ([a-z]+) (\d{4}), (\d{2}:\d{2})( utc)?( by:?)?$/.exec(key);
  if (!stamp) return;
  const month = monthNames.get(stamp[3]!);
  if (!month) return;
  return (stamp[1] === 'posted' ? 'Опубликовано ' : 'Изменено ') +
    stamp[2] + ' ' + month + ' ' + stamp[4] + ', ' + stamp[5] +
    (stamp[6] ? ' UTC' : '') + (stamp[7] ? ' · Автор:' : '');
}

/** Translate whole UI labels only. Never substitute individual words in prose. */
export function translateLabel(source: string): string {
  if (!source || source.length > 512 || !/[a-z]/i.test(source)) return source;
  const text = source.trim();
  const key = normalize(text);
  let translated = entries.get(key);
  if (!translated) {
    const parts = /^(\[|←\s*|<<\s*|<\s*)?(.+?)(\s*(?:\]|:|↗|>>?|…|\(\d[\d,]*\)))?$/u.exec(text);
    if (parts) {
      const match = entries.get(normalize(parts[2]!));
      if (match) translated = (parts[1] ?? '') + match + (parts[3] ?? '');
    }
  }
  if (!translated) {
    const images = /^showing ([\d,]+)\s*[-–]\s*([\d,]+) of ([\d,]+) images$/i.exec(key);
    if (images) translated = 'Изображения ' + images[1] + '–' + images[2] + ' из ' + images[3];
    const found = /^found (about )?([\d,]+) results?\.?(?: filtered ([\d,]+) galler(?:y|ies) from this page\.?)?$/i.exec(key);
    if (found) translated = 'Найдено ' + (found[1] ? 'около ' : '') + found[2] +
      (found[3] ? ' · Скрыто на странице ' + found[3] : '');
    const filtered = /^filtered ([\d,]+) galler(?:y|ies) from this page\.?$/.exec(key);
    if (filtered) translated = 'Скрыто на странице ' + filtered[1];
    const range = /^showing ([\d,]+)\s*[-–]\s*([\d,]+) of ([\d,]+)(?: results?| galleries)?\.?$/.exec(key);
    if (range) translated = 'Показано ' + range[1] + '–' + range[2] + ' из ' + range[3];
    const comments = /^showing ([\d,]+) of ([\d,]+) comments?\.?$/.exec(key);
    if (comments) translated = 'Показано комментариев ' + comments[1] + ' из ' + comments[2];
    const ratio = /^favs \/ ratings = ([\d,]+) \/ ([\d,]+) \(([\d.]+)\)$/.exec(key);
    if (ratio) translated = 'В избранном / оценок = ' + ratio[1] + ' / ' + ratio[2] + ' (' + ratio[3] + ')';
    const score = /^score: ([+-]?\d+)$/.exec(key);
    if (score) translated = 'Оценка: ' + score[1];
    translated ??= commentStamp(key);
  }
  return translated ? source.replace(text, () => translated!) : source;
}

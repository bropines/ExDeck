export type LangCode = 'auto' | 'ru' | 'en';
export type ResolvedLang = 'ru' | 'en';

export interface Messages {
  title: string;
  close: string;
  login: string;
  password: string;
  signIn: string;
  forum: string;
  advanced: string;
  importLabel: string;
  memberId: string;
  igneous: string;
  passHash: string;
  language: string;
  langAuto: string;
  langRu: string;
  langEn: string;
  autoOpen: string;
  autoReload: string;
  syncEH: string;
  syncEx: string;
  copyJson: string;
  restore: string;
  save: string;
  updateAvailable: string;
  updateBtn: string;
  dotOk: string;
  dotWarn: string;
  alreadySignedInWarn: string;
  statusManual: string;
  statusExpired: string;
  statusNeedLogin: string;
  statusTokenRejected: string;
  statusNoToken: string;
  msgEnterCreds: string;
  msgVerifyOnForum: string;
  msgBadCreds: string;
  msgNetworkError: string;
  msgDone: string;
  msgDoneNoToken: string;
  msgImported: string;
  msgRejectedToken: string;
  msgBadId: string;
  msgBadHash: string;
  msgBadIgneous: string;
  msgSaved: string;
  msgCopied: string;
  msgRestored: string;
  menuOpen: string;
  menuRestore: string;
  menuCopyJson: string;
  menuToEH: string;
  menuToEx: string;
  menuCheckUpdates: string;
  alertUpToDate: string;
  alertUpdateFailed: string;
}

const RU: Messages = {
  title: 'ExHentai',
  close: 'Закрыть',
  login: 'Логин',
  password: 'Пароль',
  signIn: 'Войти',
  forum: 'Форум',
  advanced: 'Расширенные настройки',
  importLabel: 'Импорт (header / JSON / Netscape)',
  memberId: 'Member ID',
  igneous: 'Igneous',
  passHash: 'Pass hash',
  language: 'Язык',
  langAuto: 'Авто',
  langRu: 'RU',
  langEn: 'EN',
  autoOpen: 'Автооткрытие окна',
  autoReload: 'Автообновление страницы',
  syncEH: 'Синк с E-Hentai',
  syncEx: 'Синк с ExHentai',
  copyJson: 'JSON',
  restore: 'Сброс',
  save: 'Сохранить',
  updateAvailable: 'Доступна',
  updateBtn: 'Обновить',
  dotOk: 'ExHentai: вход выполнен',
  dotWarn: 'ExHentai: нужен вход',
  alreadySignedInWarn: 'Вход уже выполнен. На свой страх и риск.',
  statusManual: 'Вход',
  statusExpired: 'Сессия истекла',
  statusNeedLogin: 'Нужен вход',
  statusTokenRejected: 'Токен отклонён',
  statusNoToken: 'Нет токена',
  msgEnterCreds: 'Введите логин и пароль',
  msgVerifyOnForum: 'Нужна проверка на форуме',
  msgBadCreds: 'Неверный логин или пароль',
  msgNetworkError: 'Ошибка сети',
  msgDone: 'Готово',
  msgDoneNoToken: 'Вошёл, но токена нет',
  msgImported: 'Импортировано',
  msgRejectedToken: 'Отклонён',
  msgBadId: 'Некорректный ID',
  msgBadHash: 'Некорректный hash',
  msgBadIgneous: 'Недопустимый igneous',
  msgSaved: 'Сохранено',
  msgCopied: 'Скопировано',
  msgRestored: 'Восстановлено',
  menuOpen: 'Вход и настройки',
  menuRestore: 'Восстановить сессию',
  menuCopyJson: 'Копировать JSON',
  menuToEH: 'Открыть E-Hentai',
  menuToEx: 'Открыть ExHentai',
  menuCheckUpdates: 'Проверить обновления',
  alertUpToDate: 'Актуальная версия',
  alertUpdateFailed: 'Ошибка проверки обновлений',
};

const EN: Messages = {
  title: 'ExHentai',
  close: 'Close',
  login: 'Login',
  password: 'Password',
  signIn: 'Sign in',
  forum: 'Forum',
  advanced: 'Advanced',
  importLabel: 'Import (header / JSON / Netscape)',
  memberId: 'Member ID',
  igneous: 'Igneous',
  passHash: 'Pass hash',
  language: 'Language',
  langAuto: 'Auto',
  langRu: 'RU',
  langEn: 'EN',
  autoOpen: 'Auto-open dialog',
  autoReload: 'Auto-reload page',
  syncEH: 'Sync E-Hentai',
  syncEx: 'Sync ExHentai',
  copyJson: 'JSON',
  restore: 'Restore',
  save: 'Save',
  updateAvailable: 'Update',
  updateBtn: 'Install',
  dotOk: 'ExHentai: signed in',
  dotWarn: 'ExHentai: sign in required',
  alreadySignedInWarn: 'Already signed in. Use at your own risk.',
  statusManual: 'Sign in',
  statusExpired: 'Session expired',
  statusNeedLogin: 'Sign in required',
  statusTokenRejected: 'Token rejected',
  statusNoToken: 'Missing token',
  msgEnterCreds: 'Enter login and password',
  msgVerifyOnForum: 'Verify on forum',
  msgBadCreds: 'Wrong login or password',
  msgNetworkError: 'Network error',
  msgDone: 'Done',
  msgDoneNoToken: 'Signed in, no token',
  msgImported: 'Imported',
  msgRejectedToken: 'Rejected',
  msgBadId: 'Invalid ID',
  msgBadHash: 'Invalid hash',
  msgBadIgneous: 'Invalid igneous',
  msgSaved: 'Saved',
  msgCopied: 'Copied',
  msgRestored: 'Restored',
  menuOpen: 'Sign in / Settings',
  menuRestore: 'Restore session',
  menuCopyJson: 'Copy JSON',
  menuToEH: 'Open E-Hentai',
  menuToEx: 'Open ExHentai',
  menuCheckUpdates: 'Check updates',
  alertUpToDate: 'Up to date',
  alertUpdateFailed: 'Update check failed',
};

export function resolveLang(lang: LangCode): ResolvedLang {
  if (lang === 'ru' || lang === 'en') return lang;
  const nav = (navigator.language || 'en').toLowerCase();
  return nav.startsWith('ru') ? 'ru' : 'en';
}

export function getMessages(lang: LangCode): Messages {
  return resolveLang(lang) === 'ru' ? RU : EN;
}

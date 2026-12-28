# ExDeck 2.3 — исследование интеграций

## Реализовано в 2.3

| Источник | Что оказалось полезным | Реализация в ExDeck |
|---|---|---|
| [marktaiwan, Custom Shortcuts](https://gist.github.com/marktaiwan/344ed3fedaa6a767f4adfecf7ead7c86) | Переназначение действий | Восемь действий в ридере, проверка конфликтов и сброс. Физические клавиши работают при смене раскладки. |
| [cyb233, статистика избранного](https://gist.github.com/cyb233/ac48e598b22c9b258ef4d015fd815200) | Частота тегов по группам | Сводка в экспорте избранного. В каждой галерее тег учитывается один раз. Дополнительного обхода сайта нет. |
| [dnsev-h/x, Gallery Info Copy](https://github.com/dnsev-h/x/blob/master/builds/x-gallery-info-copy.user.js) и [Tag Extractor](https://openuserjs.org/scripts/rurururu/Tag_Extractor/source) | Копирование метаданных | Кнопка в заголовке копирует названия, ссылку без параметров и теги по группам. |
| [Yet Another E-hentai Viewer](https://sleazyfork.org/en/scripts/531375-yet-another-e-hentai-viewer/code) | Оглавление по комментариям | В панели ридера появляются ссылки на страницы текущей галереи. Загруженные миниатюры открываются внутри ридера, остальные ссылки со стрелкой открывают страницу отдельно. |
| [EH Quick Tag](https://github.com/Tsuyumi25/EhQuickTag) | Сортировка и визуальное управление тегами | Перетаскивание и кнопки в Saved bookmarks. Операторы и квалификаторы сохраняются. |
| [Nyaa, обработчик поиска](https://github.com/nyaadevs/nyaa/blob/master/nyaa/views/main.py) и [формат RSS](https://github.com/nyaadevs/nyaa/blob/master/nyaa/templates/rss.xml) | Поиск по заголовку, данные о раздачах | Явный анонимный GET через очередь с параметрами page=rss и q. Разрешены только выбранный домен и числовой ID раздачи. Описания из RSS не вставляются в DOM. Результаты сортируются по сидам, совпадение названий не гарантирует идентичности материалов. |

## Другие изученные проекты

| Источник | Решение |
|---|---|
| [fp555, Tags Preview](https://github.com/fp555/exh-tags-preview/blob/HEAD/src/script.js) | В компактной выдаче показывать теги по запросу. Сначала использовать DOM и кеш. Пакеты gdata отправлять через очередь только для отсутствующих данных. |
| [local-ehentai](https://github.com/firefoxchan/local-ehentai/blob/HEAD/pkg/ehloader/search_sort.go) | В 2.3 добавлены фильтрация, сортировка и сравнение локальных копий экспорта без запросов к сайту. |
| [ExHentai Helper](https://addons.mozilla.org/en-US/firefox/addon/exhentai-%E5%B0%8F%E5%B9%AB%E6%89%8B/) и [EhViewer](https://github.com/suibianqwe/Ehviewer_OHOS/blob/main/docs/USER_GUIDE_EN.md) | Быстрые действия для мобильных карточек. Существующую историю ExDeck можно дополнить фильтром незаконченных галерей. |
| [Mayriad](https://github.com/Mayriad/Mayriads-EH-Master-Script), [Better Navigation](https://sleazyfork.org/ru/scripts/389909-e-hentai-better-navigation/code), [eHunter](https://openuserjs.org/scripts/alexchen/eHunter/source) | Основные фильтры, просмотр лентой и клавиатурная навигация уже есть. Не запускать второй просмотрщик или независимую предзагрузку. |

Сторонние скрипты не устанавливались. Для каталогов изучались доступные описания, для выбранных интеграций также открывались исходники. Адреса пользовательских каталогов остаются локальными. Поиск nhentai разбирает публичную HTML-страницу по запросу. При блокировке доступна ссылка для открытия в браузере.

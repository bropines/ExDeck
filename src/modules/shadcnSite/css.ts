import { SURFACES_CSS } from './styles/surfaces';
import { EVENTS_CSS } from './styles/events';
import { DONATIONS_CSS } from './styles/donations';
import { TABLES_CSS } from './styles/tables';
import { TABS_CSS } from './styles/tabs';
import { NEWS_CSS } from './styles/news';
import { NATIVE_BOUNTY_CSS } from './styles/nativeBounty';
import { COMMENT_EDITOR_CSS } from './styles/commentEditor';
import { COMMENT_LIST_CSS } from './styles/commentList';
import { DIRECTORY_CSS } from './styles/directory';
import { OVERVIEW_CSS } from './styles/homeOverview';
import { RECORDS_CSS } from './styles/homeRecords';
import { BOUNTY_POST_CSS } from './styles/bountyPost';
import { PORTAL_LAYOUT_CSS } from './styles/portalLayout';
import { MARKET_CSS } from './styles/market';
import { PORTAL_CSS } from './styles/portal';
// Modular shadcn/ui site stylesheet barrel for ExDeck.
// Scoped onto `html[data-ehx-ui~="shadcn"]` via `scopeCss` in `./index.ts`.

import { BASE_CSS } from './styles/base';
import { EHENTAI_CSS } from './styles/ehentai';
import { FAVORITES_CSS } from './styles/favorites';
import { GALLERY_CSS } from './styles/gallery';
import { LISTS_CSS } from './styles/lists';
import { MYTAGS_CSS } from './styles/mytags';
import { NAV_CSS } from './styles/nav';
import { READER_CSS } from './styles/reader';
import { TORRENTS_CSS } from './styles/torrents';
import { UCONFIG_CSS } from './styles/uconfig';
import { UPLOADS_CSS } from './styles/uploads';

export function buildShadcnSiteCss(): string {
  return [
    BASE_CSS,
    NAV_CSS,
    LISTS_CSS,
    GALLERY_CSS,
    COMMENT_LIST_CSS,
    READER_CSS,
    FAVORITES_CSS,
    UCONFIG_CSS,
    MYTAGS_CSS,
    TORRENTS_CSS,
    UPLOADS_CSS,
    COMMENT_EDITOR_CSS,
    DIRECTORY_CSS,
    SURFACES_CSS,
    EVENTS_CSS,
    EHENTAI_CSS,
    PORTAL_CSS,
    MARKET_CSS,
    OVERVIEW_CSS,
    RECORDS_CSS,
    BOUNTY_POST_CSS,
    PORTAL_LAYOUT_CSS,
    NEWS_CSS,
    NATIVE_BOUNTY_CSS,
    TABLES_CSS,
    DONATIONS_CSS,
    TABS_CSS,
  ].join('\n');
}

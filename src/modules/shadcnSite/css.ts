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
    READER_CSS,
    FAVORITES_CSS,
    UCONFIG_CSS,
    MYTAGS_CSS,
    TORRENTS_CSS,
    UPLOADS_CSS,
    EHENTAI_CSS,
  ].join('\n');
}

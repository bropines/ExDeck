import type { DisplayMode, PageType, SiteId } from './types';

export function detectSite(hostname = location.hostname): SiteId {
  const host = hostname.toLowerCase();
  if (host === 'exhentai.org' || host.endsWith('.exhentai.org')) return 'exhentai';
  if (host === 'forums.e-hentai.org') return 'forums';
  if (host === 'e-hentai.org' || host.endsWith('.e-hentai.org')) return 'ehentai';
  return 'other';
}

const EH_PAGE_PREFIXES = [
  '/home.php',
  '/stats.php',
  '/hentaiathome.php',
  '/bitcoin.php',
  '/hathperks.php',
  '/exchange.php',
  '/logs.php',
  '/bounty.php',
  '/news.php',
];

const CATEGORY_PATHS = new Set([
  '/doujinshi',
  '/manga',
  '/artistcg',
  '/gamecg',
  '/western',
  '/non-h',
  '/imageset',
  '/cosplay',
  '/asianporn',
  '/misc',
]);

export function detectPage(
  url: Pick<Location, 'hostname' | 'pathname' | 'search'> = location,
): PageType {
  const site = detectSite(url.hostname);
  const path = url.pathname;

  if (path.includes('/bounce_login.php')) return 'bounceLogin';
  if (path.startsWith('/uconfig.php')) return 'uconfig';
  if (path.startsWith('/mytags')) return 'mytags';
  if (path.startsWith('/favorites.php')) return 'favorites';
  if (path.startsWith('/torrents.php') || path.startsWith('/gallerytorrents.php')) {
    return 'torrents';
  }
  if (path.startsWith('/toplist.php')) return 'toplist';
  if (EH_PAGE_PREFIXES.some((p) => path.startsWith(p))) return 'ehPage';

  if (site === 'forums') {
    if (/[?&]act=Login/i.test(url.search)) return 'forumLogin';
    return 'forum';
  }

  if (site === 'exhentai' || site === 'ehentai') {
    if (/^\/g\/\d+\/[a-f0-9]+/i.test(path)) return 'galleryDetail';
    if (/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(path)) return 'reader';
    if (/^\/mpv\/\d+\/[a-f0-9]+/i.test(path)) return 'mpv';
    if (
      path === '/' ||
      path === '/watched' ||
      path === '/popular' ||
      CATEGORY_PATHS.has(path.toLowerCase()) ||
      path.startsWith('/tag/') ||
      path.startsWith('/uploader/')
    ) {
      return 'galleryList';
    }
  }

  return 'other';
}

export function detectDisplayMode(doc: Document = document): DisplayMode | null {
  if (doc.querySelector('div.itg.gld')) return 't';
  if (doc.querySelector('table.itg.glte')) return 'e';
  if (doc.querySelector('table.itg.gltc')) return 'l';
  if (doc.querySelector('table.itg.gltm')) {
    const sel = doc.querySelector<HTMLOptionElement>(
      '.searchnav select option[selected], [onchange*="inline_set=dm_"] option:checked',
    );
    if (sel?.value === 'p') return 'p';
    return 'm';
  }
  return null;
}

export function isPopupPage(
  loc: Pick<Location, 'pathname'> = location,
): boolean {
  return /^\/(?:gallerypopups|gallerytorrents|archiver)\.php$/i.test(
    loc.pathname,
  );
}

export function isGalleryListLike(page: PageType): boolean {
  return page === 'galleryList' || page === 'favorites';
}

export function isAllowedOriginUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const site = detectSite(parsed.hostname);
    return site === 'exhentai' || site === 'ehentai' || site === 'forums';
  } catch {
    return false;
  }
}

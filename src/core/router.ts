import type { PageType, SiteId } from './types';

export function detectSite(hostname = location.hostname): SiteId {
  const host = hostname.toLowerCase();
  if (host === 'exhentai.org' || host.endsWith('.exhentai.org')) return 'exhentai';
  if (host === 'forums.e-hentai.org') return 'forums';
  if (host === 'e-hentai.org' || host.endsWith('.e-hentai.org')) return 'ehentai';
  return 'other';
}

export function detectPage(
  url: Pick<Location, 'hostname' | 'pathname' | 'search'> = location,
): PageType {
  const site = detectSite(url.hostname);
  const path = url.pathname;

  if (path.includes('/bounce_login.php')) return 'bounceLogin';
  if (path.startsWith('/uconfig.php')) return 'uconfig';

  if (site === 'forums') {
    if (/[?&]act=Login/i.test(url.search)) return 'forumLogin';
    return 'forum';
  }

  if (site === 'exhentai' || site === 'ehentai') {
    if (/^\/g\/\d+\/[a-f0-9]+/i.test(path)) return 'galleryDetail';
    if (/^\/s\/[a-f0-9]+\/\d+-\d+/i.test(path)) return 'reader';
    if (
      path === '/' ||
      path === '/watched' ||
      path === '/popular' ||
      path === '/favorites.php' ||
      path.startsWith('/tag/') ||
      path.startsWith('/uploader/')
    ) {
      return 'galleryList';
    }
  }

  return 'other';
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

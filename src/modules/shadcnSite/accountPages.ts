import { enhanceNews } from './news';
import { enhanceDirectory } from './directory';
import { enhanceOverview } from './homeOverview';
import { enhanceRecords } from './homeRecords';
import { enhanceMarket } from './market';
import { enhanceDonations } from './donations';

/** Same presentation and cleanup for a native document and an inert portal fragment. */
export function enhanceAccountPage(root: ParentNode, url: URL): () => void {
  switch (url.pathname) {
    case '/home.php':
    case '/stats.php':
    case '/hentaiathome.php':
      return enhanceOverview(root, url.pathname);
    case '/logs.php':
    case '/hathperks.php':
      return enhanceRecords(root, url.pathname);
    case '/bounty.php':
    case '/toplist.php':
      return enhanceDirectory(root, url);
    case '/exchange.php': return enhanceMarket(root);
    case '/bitcoin.php': return enhanceDonations(root);
    case '/news.php': return enhanceNews(root);
    default: return () => {};
  }
}

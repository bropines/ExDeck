import { detectSite } from '@/core/router';
import {
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  type AuthState,
} from './cookies';

export type FailureReason =
  | 'manual'
  | 'sad_panda'
  | 'missing_credentials'
  | 'unauthenticated_page'
  | 'igneous_mystery'
  | 'missing_igneous';

export function looksLikeSadPanda(): boolean {
  if (detectSite() !== 'exhentai') return false;
  if (!document.body) return false;

  const imgs = Array.from(document.querySelectorAll('img'));
  if (
    imgs.some((img) => {
      const src = img.src || '';
      return src.includes('kokomade') || src.includes('sadpanda');
    })
  ) {
    return true;
  }

  // Only treat an empty root/list/gallery page as Sad Panda (avoid false positives on bare pages)
  const text = (document.body.innerText || '').trim();
  const hasKnownShell = Boolean(
    document.querySelector('#nb, #toppane, .ido, #gdt, .itg, #i1'),
  );
  return !hasKnownShell && text.length === 0 && imgs.length <= 1;
}

export function looksUnauthenticatedPage(): boolean {
  const site = detectSite();
  if (site === 'forums') {
    return (document.body?.innerHTML || '').includes('Welcome Guest');
  }
  return location.pathname.includes('/bounce_login.php');
}

export function detectFailureReason(
  state: AuthState,
  currentCookies: Record<string, string>,
): FailureReason | null {
  const site = detectSite();

  if (site === 'exhentai') {
    if (looksLikeSadPanda()) return 'sad_panda';

    const hasCreds =
      (isValidMemberId(currentCookies.ipb_member_id) ||
        isValidMemberId(state.ipb_member_id)) &&
      (isValidPassHash(currentCookies.ipb_pass_hash) ||
        isValidPassHash(state.ipb_pass_hash));

    if (!hasCreds) return 'missing_credentials';

    const curIgn = (currentCookies.igneous ?? '').toLowerCase();
    if (curIgn === 'mystery' || curIgn === 'deleted') {
      if (!isValidIgneous(state.igneous)) return 'igneous_mystery';
    } else if (!curIgn && !isValidIgneous(state.igneous)) {
      return 'missing_igneous';
    }
  }

  if (looksUnauthenticatedPage()) return 'unauthenticated_page';

  return null;
}

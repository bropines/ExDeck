import { extractTagFromElement, updateBookmarkButton } from '../enhancer/tagActions';
import { bookmarkMatcher, listBookmarks, TAG_BOOKMARKS_CHANGED } from '../tagSuggest/bookmarks';

const TAG = '.gt, .gtl, .gtw, .ehx-hero-tag';
const MARK = 'data-ehx-bookmarked';

/** Decorate only the active gallery/list container. The star never enters tag text or copied queries. */
export function mountBookmarkMarkers(root: Element): () => void {
  let matches = bookmarkMatcher(listBookmarks());
  function mark(tag: Element) {
    const parsed = tag.classList.contains('ehx-hero-tag')
      ? { ns: tag.getAttribute('data-ehx-ns') ?? '', name: tag.textContent ?? '' }
      : extractTagFromElement(tag);
    const saved = !!parsed && matches(parsed.ns, parsed.name);
    tag.toggleAttribute(MARK, saved);
    const star = tag.querySelector<HTMLButtonElement>('.ehx-tag-bookmark-btn');
    if (star) updateBookmarkButton(star,saved);
  }
  function scan(node: Element) {
    if (node.matches(TAG)) mark(node);
    node.querySelectorAll(TAG).forEach(mark);
  }
  function refresh() {
    matches = bookmarkMatcher(listBookmarks());
    scan(root);
  }
  scan(root);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes' && record.target instanceof Element && record.target.matches(TAG)) {
        mark(record.target);
      }
      for (const node of record.addedNodes) if (node instanceof Element) scan(node);
    }
  });
  observer.observe(root, { subtree:true, childList:true, attributes:true, attributeFilter:['title', 'data-ehx-ns'] });
  window.addEventListener(TAG_BOOKMARKS_CHANGED, refresh);
  return () => {
    window.removeEventListener(TAG_BOOKMARKS_CHANGED, refresh);
    observer.disconnect();
    root.querySelectorAll(`[${MARK}]`).forEach(tag => tag.removeAttribute(MARK));
  };
}

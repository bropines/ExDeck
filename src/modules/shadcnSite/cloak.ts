const CLOAK_ATTR = 'data-ehx-cloak';
const READY_ATTR = 'data-ehx-ready';
const CLOAK_STYLE_ID = 'ehx-cloak-style';
const FAILSAFE_MS = 4500;

const CLOAK_CSS = [
  `html[${CLOAK_ATTR}],`,
  `html[${CLOAK_ATTR}] body {`,
  '  background-color: var(--ehx-background, #09090b) !important;',
  '  background-image: none !important;',
  '}',
  `html[${CLOAK_ATTR}] body > *:not(#ehx-root) {`,
  '  opacity: 0 !important;',
  '  visibility: hidden !important;',
  '  pointer-events: none !important;',
  '}',
  `html[${CLOAK_ATTR}]::before {`,
  '  content: "";',
  '  position: fixed;',
  '  top: 0;',
  '  left: 0;',
  '  right: 0;',
  '  height: 2px;',
  '  z-index: 2147483647;',
  '  pointer-events: none;',
  '  background-image: linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.25) 28%, var(--ehx-primary, #3b82f6) 50%, rgba(59,130,246,0.25) 72%, transparent 100%);',
  '  background-size: 200% 100%;',
  '  animation: ehx-cloak-shimmer 1s linear infinite;',
  '}',
  // Avoid animating from the site's default ink during the first themed paint.
  `html:is([${CLOAK_ATTR}], [${READY_ATTR}]) body > *:not(#ehx-root),`,
  `html:is([${CLOAK_ATTR}], [${READY_ATTR}]) body :is(a,button,input,textarea,select,td,.gt,.gtl,.gtw) {`,
  '  transition: none !important;',
  '}',
  '@keyframes ehx-cloak-shimmer {',
  '  from { background-position: 200% 0; }',
  '  to { background-position: -200% 0; }',
  '}',
].join('\n');

let failsafeTimer: ReturnType<typeof setTimeout> | null = null;
let cleanupStyleTimer: ReturnType<typeof setTimeout> | null = null;
let revealRafId: number | null = null;

function clearTimers(): void {
  if (failsafeTimer !== null) {
    clearTimeout(failsafeTimer);
    failsafeTimer = null;
  }
  if (cleanupStyleTimer !== null) {
    clearTimeout(cleanupStyleTimer);
    cleanupStyleTimer = null;
  }
  if (revealRafId !== null && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(revealRafId);
    revealRafId = null;
  }
}

function applyReveal(): void {
  clearTimers();
  const root = document.documentElement;
  if (!root) return;
  const initialReveal = root.hasAttribute(CLOAK_ATTR);
  root.removeAttribute(CLOAK_ATTR);
  root.setAttribute(READY_ATTR, '');
  // The native bounty script targets a missing #focusme during parsing.
  // Wait for the search field to become visible and never steal existing focus.
  if (initialReveal && document.location?.pathname === '/bounty.php' && !document.location.hash &&
      document.activeElement === document.body && !document.getElementById('focusme') &&
      window.matchMedia('(pointer: fine)').matches) {
    document.querySelector<HTMLInputElement>('#searchform input[name=search]')?.focus({ preventScroll:true });
  }
  cleanupStyleTimer = setTimeout(() => {
    cleanupStyleTimer = null;
    document.getElementById(CLOAK_STYLE_ID)?.remove();
  }, 180);
}

/**
 * Hides native page content before first paint when injected early at document-start.
 * Also cover cached documents that are already parsed when the userscript starts.
 */
export function cloakPage(): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (!root || root.hasAttribute(READY_ATTR)) {
    return;
  }

  root.setAttribute(CLOAK_ATTR, '');

  if (!document.getElementById(CLOAK_STYLE_ID)) {
    const style = document.createElement('style');
    style.id = CLOAK_STYLE_ID;
    style.textContent = CLOAK_CSS;
    const target = document.head ?? root;
    target.appendChild(style);
  }

  clearTimers();
  failsafeTimer = setTimeout(() => {
    // A throttled tab may have a pending animation frame indefinitely.
    failsafeTimer = null;
    applyReveal();
  }, FAILSAFE_MS);
}

/**
 * Reveals the page and marks `data-ehx-ready` on `<html>` (also releasing the optional
 * Stylus preload UserStyle). Safe to call even if `cloakPage()` never ran.
 */
export function revealPage(): void {
  if (typeof document === 'undefined') return;

  if (document.hidden || typeof requestAnimationFrame !== 'function') {
    applyReveal();
    return;
  }

  if (revealRafId !== null) return;
  // Double rAF guarantees CSSOM styles & DOM transforms commit before lifting the cloak.
  revealRafId = requestAnimationFrame(() => {
    revealRafId = requestAnimationFrame(applyReveal);
  });
}

/**
 * Removes the cloak attribute and clears any pending timers/frames for clean unmount.
 */
export function resetCloakState(): void {
  clearTimers();
  if (typeof document !== 'undefined') {
    document.documentElement?.removeAttribute(CLOAK_ATTR);
  }
}

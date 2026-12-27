import React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import styles from './styles/globals.css?inline';
import { AuthDialog } from './components/AuthDialog';
import {
  DISMISS_FLAG_KEY,
  RELOAD_FLAG_KEY,
  applySavedCookies,
  buildCookieEditorJson,
  detectFailureReason,
  fetchIgneous,
  getPendingReturnUrl,
  guardAndSync,
  hasGMCookie,
  isValidIgneous,
  loadState,
  looksLikeSadPanda,
  readCurrentCookies,
  saveState,
  setPendingReturnUrl,
  type AuthState,
  type DiagnosticSnapshot,
} from './lib/cookies';

const HOST_ID = 'exhentai-auth-guard-root';

let reactRoot: Root | null = null;
let currentState: AuthState = loadState();
let dialogOpen = false;
let currentDiagnostic: DiagnosticSnapshot = {
  reason: 'manual',
  summary: 'Sign in with your account',
  detail: 'Your session is stored locally by Tampermonkey.',
  host: location.hostname,
  gmCookieAvailable: hasGMCookie(),
  currentCookies: {},
  restoredKeys: [],
  syncedKeys: [],
};

function ensureShadowRoot(): Root {
  if (reactRoot) return reactRoot;

  let host = document.getElementById(HOST_ID);
  if (!host) {
    host = document.createElement('div');
    host.id = HOST_ID;
    host.style.position = 'fixed';
    host.style.zIndex = '2147483647';
    (document.body || document.documentElement).appendChild(host);
  }

  const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  shadow.appendChild(styleEl);

  const container = document.createElement('div');
  container.className = 'dark';
  shadow.appendChild(container);

  reactRoot = createRoot(container);
  return reactRoot;
}

function render() {
  if (!dialogOpen && !reactRoot) return;
  const root = ensureShadowRoot();
  root.render(
    <React.StrictMode>
      <AuthDialog
        open={dialogOpen}
        initialState={currentState}
        diagnostic={currentDiagnostic}
        onClose={() => {
          dialogOpen = false;
          render();
        }}
        onStateChange={(next) => {
          currentState = next;
          render();
        }}
      />
    </React.StrictMode>,
  );
}

async function openDialog(override?: DiagnosticSnapshot) {
  currentState = loadState();
  const cookies = await readCurrentCookies();
  currentDiagnostic = override || {
    reason: 'manual',
    summary: 'Sign in with your account',
    detail: 'Your session is stored locally by Tampermonkey.',
    host: location.hostname,
    gmCookieAvailable: hasGMCookie(),
    currentCookies: cookies,
    restoredKeys: [],
    syncedKeys: [],
  };
  dialogOpen = true;
  render();
}

function registerMenuCommands() {
  GM_registerMenuCommand('Sign in / Settings', () => {
    void openDialog();
  });

  GM_registerMenuCommand('Restore Session', async () => {
    await applySavedCookies();
    sessionStorage.removeItem(RELOAD_FLAG_KEY);
    sessionStorage.removeItem(DISMISS_FLAG_KEY);
    location.reload();
  });

  GM_registerMenuCommand('Copy Session JSON', () => {
    GM_setClipboard(buildCookieEditorJson(loadState()));
  });

  const isEx = location.hostname === 'exhentai.org';
  GM_registerMenuCommand(isEx ? 'Switch to E-Hentai' : 'Switch to ExHentai', () => {
    const target = isEx ? 'e-hentai.org' : 'exhentai.org';
    location.href = `https://${target}${location.pathname}${location.search}${location.hash}`;
  });
}

function boot() {
  registerMenuCommands();
  const guardPromise = guardAndSync();

  const onReady = async () => {
    const result = await guardPromise;
    currentState = result.state;

    // If the user came here via "Use browser sign-in" and is now logged in,
    // silently fetch igneous and return straight back to ExHentai.
    const returnUrl = getPendingReturnUrl();
    if (
      returnUrl &&
      (location.hostname === 'forums.e-hentai.org' ||
        location.hostname === 'e-hentai.org') &&
      result.currentCookies.ipb_member_id &&
      result.currentCookies.ipb_pass_hash
    ) {
      const memberId = result.currentCookies.ipb_member_id;
      const passHash = result.currentCookies.ipb_pass_hash;
      const igneous = await fetchIgneous(memberId, passHash);
      const patch: Partial<AuthState> = {
        ipb_member_id: memberId,
        ipb_pass_hash: passHash,
      };
      if (igneous && isValidIgneous(igneous)) patch.igneous = igneous;
      saveState(patch);
      setPendingReturnUrl(null);
      location.href = returnUrl;
      return;
    }

    // Single-shot auto reload if we restored cookies on a Sad Panda page
    if (
      result.restoredKeys.length > 0 &&
      result.state.autoReload &&
      looksLikeSadPanda() &&
      sessionStorage.getItem(RELOAD_FLAG_KEY) !== '1'
    ) {
      sessionStorage.setItem(RELOAD_FLAG_KEY, '1');
      location.reload();
      return;
    }

    if (!looksLikeSadPanda()) {
      sessionStorage.removeItem(RELOAD_FLAG_KEY);
    }

    const failure = detectFailureReason(result.state, result.currentCookies);
    if (
      failure &&
      result.state.autoOpenOnFail &&
      sessionStorage.getItem(DISMISS_FLAG_KEY) !== '1'
    ) {
      failure.restoredKeys = result.restoredKeys;
      failure.syncedKeys = result.syncedKeys;
      await openDialog(failure);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => void onReady(), {
      once: true,
    });
  } else {
    void onReady();
  }
}

boot();

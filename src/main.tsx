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
import {
  checkForUpdates,
  getCachedUpdateInfo,
  type UpdateInfo,
} from './lib/updater';
import { getMessages } from './lib/i18n';

const HOST_ID = 'exhentai-auth-guard-root';
const DARK_FALLBACK_ID = 'eh-auth-dark-fallback';

function setDarkBackdrop(active: boolean) {
  let el = document.getElementById(DARK_FALLBACK_ID);
  if (active) {
    if (!el) {
      el = document.createElement('style');
      el.id = DARK_FALLBACK_ID;
      el.textContent =
        'html, body { background: #09090b !important; color: #fafafa !important; }';
      (document.head || document.documentElement).appendChild(el);
    }
  } else if (el) {
    el.remove();
  }
}

let reactRoot: Root | null = null;
let currentState: AuthState = loadState();
let dialogOpen = false;
let hasWarning = false;
let updateInfo: UpdateInfo | null = getCachedUpdateInfo();
let currentDiagnostic: DiagnosticSnapshot = {
  reason: 'manual',
  summary: 'Вход',
  detail: '',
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
  const root = ensureShadowRoot();
  root.render(
    <React.StrictMode>
      <AuthDialog
        open={dialogOpen}
        initialState={currentState}
        diagnostic={currentDiagnostic}
        hasWarning={hasWarning}
        updateInfo={updateInfo}
        onToggle={() => {
          if (dialogOpen) {
            dialogOpen = false;
            render();
          } else {
            void openDialog();
          }
        }}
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
    summary: hasWarning ? 'Нужен вход' : 'Вход',
    detail: '',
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
  const t = getMessages(loadState().lang || 'auto');

  GM_registerMenuCommand(t.menuOpen, () => {
    void openDialog();
  });

  GM_registerMenuCommand(t.menuRestore, async () => {
    await applySavedCookies();
    sessionStorage.removeItem(RELOAD_FLAG_KEY);
    sessionStorage.removeItem(DISMISS_FLAG_KEY);
    location.reload();
  });

  GM_registerMenuCommand(t.menuCopyJson, () => {
    GM_setClipboard(buildCookieEditorJson(loadState()));
  });

  const isEx = location.hostname === 'exhentai.org';
  GM_registerMenuCommand(isEx ? t.menuToEH : t.menuToEx, () => {
    const target = isEx ? 'e-hentai.org' : 'exhentai.org';
    location.href = `https://${target}${location.pathname}${location.search}${location.hash}`;
  });

  GM_registerMenuCommand(t.menuCheckUpdates, async () => {
    const info = await checkForUpdates(true);
    updateInfo = info;
    if (info?.hasUpdate) {
      await openDialog();
    } else if (info) {
      alert(`${t.alertUpToDate}: v${info.currentVersion}`);
    } else {
      alert(t.alertUpdateFailed);
    }
  });
}

function boot() {
  registerMenuCommands();
  const guardPromise = guardAndSync();

  const onReady = async () => {
    const result = await guardPromise;
    currentState = result.state;

    // Auto-complete sign-in and bounce back when returning from browser forum login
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
    hasWarning = Boolean(failure);
    setDarkBackdrop(hasWarning && location.hostname === 'exhentai.org');

    if (
      failure &&
      result.state.autoOpenOnFail &&
      sessionStorage.getItem(DISMISS_FLAG_KEY) !== '1'
    ) {
      failure.restoredKeys = result.restoredKeys;
      failure.syncedKeys = result.syncedKeys;
      await openDialog(failure);
      return;
    }

    // Always mount the compact corner button on top of the page
    render();

    // Background update check (cached for 24h)
    void checkForUpdates(false).then((info) => {
      if (!info) return;
      updateInfo = info;
      if (info.hasUpdate) render();
    });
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

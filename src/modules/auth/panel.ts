import {
  addKitStyles,
  alert as kitAlert,
  button,
  copyButton,
  el,
  field,
  getKitRoot,
  input,
  switchControl,
  textarea,
  toast,
} from '@/ui/kit';
import { openSettingsHub } from '@/ui/settings';
import { gmCopy } from '@/core/gm';
import { getCachedUpdateInfo, type UpdateInfo } from '@/core/updater';
import { getLangPref, setLangPref, t, type LangPref } from '@/i18n';
import {
  applyAuthCookies,
  buildCookieEditorJson,
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  loadAuthState,
  parseBulkCookieInput,
  saveAuthState,
} from './cookies';
import type { FailureReason } from './detect';
import { loginViaForum, setPendingReturnUrl } from './login';

const DARK_FALLBACK_ID = 'ehx-dark-fallback';
const DISMISS_KEY = 'ehx_auth_dismissed';
const RELOAD_KEY = 'ehx_auth_reloaded';

export function setDarkBackdrop(active: boolean): void {
  let styleEl = document.getElementById(DARK_FALLBACK_ID);
  if (active) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = DARK_FALLBACK_ID;
      styleEl.textContent =
        'html, body { background: #09090b !important; color: #fafafa !important; }';
      (document.head || document.documentElement).appendChild(styleEl);
    }
  } else if (styleEl) {
    styleEl.remove();
  }
}

export function clearSessionFlags(): void {
  sessionStorage.removeItem(DISMISS_KEY);
  sessionStorage.removeItem(RELOAD_KEY);
}

export function isDismissed(): boolean {
  return sessionStorage.getItem(DISMISS_KEY) === '1';
}

export function wasReloadedOnce(): boolean {
  return sessionStorage.getItem(RELOAD_KEY) === '1';
}

export function markReloadedOnce(): void {
  sessionStorage.setItem(RELOAD_KEY, '1');
}

const AUTH_DOCK_CSS = `
.__P__-dock {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 95;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.__P__-dot {
  width: 12px;
  height: 12px;
  padding: 0;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
  transition: transform 140ms ease, opacity 140ms ease;
}

.__P__-dot:hover {
  transform: scale(1.25);
}

.__P__-dot--ok {
  background: #22c55e;
  opacity: 0.72;
}

.__P__-dot--ok:hover {
  opacity: 1;
}

.__P__-dot--warn {
  background: #f97316;
  opacity: 1;
}

.__P__-auth-panel {
  width: 304px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 44px);
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-card);
  color: var(--__P__-foreground);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.65);
  font-family: var(--__P__-font);
  font-size: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.__P__-auth-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.__P__-auth-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
}

.__P__-auth-sub {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  margin-top: 2px;
}

.__P__-auth-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, var(--__P__-warning) 45%, transparent);
  background: color-mix(in srgb, var(--__P__-warning) 14%, transparent);
  color: var(--__P__-foreground);
  font-size: 11px;
  line-height: 1.3;
}

.__P__-auth-banner--error {
  border-color: color-mix(in srgb, var(--__P__-destructive) 50%, transparent);
  background: color-mix(in srgb, var(--__P__-destructive) 16%, transparent);
}

.__P__-auth-banner--ok {
  border-color: color-mix(in srgb, var(--__P__-success) 50%, transparent);
  background: color-mix(in srgb, var(--__P__-success) 16%, transparent);
}

.__P__-auth-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-auth-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.__P__-auth-adv {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--__P__-border);
}

.__P__-auth-grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

.__P__-auth-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
}

.__P__-auth-toggles {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 60%, transparent);
}

.__P__-auth-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-auth-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.__P__-auth-actions-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.__P__-lang-group {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-lang-btn {
  height: 20px;
  padding: 0 6px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--__P__-muted-foreground);
  font-size: 10px;
  font-weight: 500;
  cursor: pointer;
}

.__P__-lang-btn--active {
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
}
`;

export interface AuthPanelController {
  setWarning(reason: FailureReason | null): void;
  setUpdateInfo(info: UpdateInfo | null): void;
  open(reason?: FailureReason): void;
  close(): void;
  rerender(): void;
}

export function createAuthDock(): AuthPanelController {
  addKitStyles('ehx-auth-dock', AUTH_DOCK_CSS);

  const root = getKitRoot();
  const dock = el('div', { className: 'ehx-dock' });
  const dot = el('button', {
    type: 'button',
    className: 'ehx-dot ehx-dot--ok',
  });

  let isOpen = false;
  let showAdvanced = false;
  let currentReason: FailureReason | null = null;
  let latestUpdate: UpdateInfo | null = getCachedUpdateInfo();
  let panelEl: HTMLElement | null = null;
  let keydownBound = false;

  function onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && isOpen) {
      sessionStorage.setItem(DISMISS_KEY, '1');
      close();
    }
  }

  function updateDot(): void {
    const warn = currentReason !== null && currentReason !== 'manual';
    dot.className = warn ? 'ehx-dot ehx-dot--warn' : 'ehx-dot ehx-dot--ok';
    dot.title = warn ? t('auth.dotWarn') : t('auth.dotOk');
    dot.setAttribute('aria-label', dot.title);
    dot.setAttribute('aria-expanded', String(isOpen));
  }

  function renderPanel(): void {
    if (panelEl) {
      panelEl.remove();
      panelEl = null;
    }
    if (!isOpen) return;

    const state = loadAuthState();
    const warn = currentReason !== null && currentReason !== 'manual';
    const lang = getLangPref();

    const userInput = input({ type: 'text', autocomplete: 'username' });
    const passInput = input({ type: 'password', autocomplete: 'current-password' });
    const idInput = input({
      value: state.ipb_member_id,
      className: 'ehx-auth-mono',
    });
    const ignInput = input({
      value: state.igneous,
      className: 'ehx-auth-mono',
    });
    const hashInput = input({
      value: state.ipb_pass_hash,
      className: 'ehx-auth-mono',
    });
    const bulkArea = textarea({
      className: 'ehx-auth-mono',
      rows: 2,
      onInput: () => {
        const parsed = parseBulkCookieInput(bulkArea.value);
        let count = 0;
        if (parsed.ipb_member_id) {
          idInput.value = parsed.ipb_member_id;
          count += 1;
        }
        if (parsed.ipb_pass_hash) {
          hashInput.value = parsed.ipb_pass_hash;
          count += 1;
        }
        if (parsed.igneous) {
          if (isValidIgneous(parsed.igneous)) {
            ignInput.value = parsed.igneous;
            count += 1;
          } else {
            toast({
              title: `${t('auth.msg.rejectedToken')}: ${parsed.igneous}`,
              variant: 'warning',
            });
            return;
          }
        }
        if (count > 0) {
          toast({ title: `${t('auth.msg.imported')}: ${count}`, variant: 'success' });
        }
      },
    });

    const swAutoOpen = switchControl({ checked: state.autoOpenOnFail });
    const swAutoReload = switchControl({ checked: state.autoReload });
    const swSyncEH = switchControl({ checked: state.autoSyncEH });
    const swSyncEx = switchControl({ checked: state.syncFromExHentai });

    const submitBtn = button({
      label: t('auth.signIn'),
      variant: 'default',
      size: 'sm',
      type: 'submit',
    });
    submitBtn.style.width = '100%';

    const form = el(
      'form',
      {
        className: 'ehx-auth-form',
        onSubmit: async (e: Event) => {
          e.preventDefault();
          submitBtn.disabled = true;
          try {
            const res = await loginViaForum(userInput.value, passInput.value);
            if (res.ok) {
              clearSessionFlags();
              setDarkBackdrop(false);
              toast({
                title: res.igneousFound
                  ? t('auth.msg.done')
                  : t('auth.msg.doneNoToken'),
                variant: res.igneousFound ? 'success' : 'warning',
              });
              window.setTimeout(() => location.reload(), 250);
              return;
            }
            toast({
              title: t(res.messageKey),
              variant: res.needsBrowserLogin ? 'warning' : 'destructive',
            });
          } finally {
            submitBtn.disabled = false;
          }
        },
      },
      [
        field({ label: t('auth.login'), control: userInput }),
        field({ label: t('auth.password'), control: passInput }),
        submitBtn,
      ],
    );

    const statusKey = currentReason
      ? (`auth.status.${currentReason}` as const)
      : ('auth.status.manual' as const);

    const children: Array<Node | null> = [
      el('div', { className: 'ehx-auth-head' }, [
        el('div', {}, [
          el('div', { className: 'ehx-auth-title' }, [t('auth.title')]),
          el('div', { className: 'ehx-auth-sub' }, [t(statusKey)]),
        ]),
        button({
          label: '',
          icon: 'x',
          variant: 'ghost',
          size: 'icon',
          ariaLabel: t('common.close'),
          onClick: () => {
            sessionStorage.setItem(DISMISS_KEY, '1');
            close();
          },
        }),
      ]),
    ];

    if (!warn) {
      children.push(
        kitAlert({
          variant: 'warning',
          description: t('auth.alreadySignedIn'),
        }),
      );
    }

    children.push(form);

    if (latestUpdate?.hasUpdate) {
      const url = latestUpdate.downloadUrl;
      children.push(
        kitAlert({
          variant: 'warning',
          description: `${t('common.updateAvailable')} v${latestUpdate.latestVersion}`,
          action: button({
            label: t('common.install'),
            variant: 'secondary',
            size: 'sm',
            onClick: () => {
              window.open(url, '_blank', 'noopener,noreferrer');
            },
          }),
        }),
      );
    }

    children.push(
      el('div', { className: 'ehx-auth-links' }, [
        button({
          label: t('auth.forum'),
          variant: 'ghost',
          size: 'sm',
          onClick: () => {
            setPendingReturnUrl(location.href);
            location.href = 'https://forums.e-hentai.org/index.php?act=Login';
          },
        }),
        button({
          label: t('settings.btn'),
          variant: 'ghost',
          size: 'sm',
          onClick: () => {
            close();
            openSettingsHub('appearance');
          },
        }),
        button({
          label: t('auth.advanced'),
          variant: 'ghost',
          size: 'sm',
          onClick: () => {
            showAdvanced = !showAdvanced;
            renderPanel();
          },
        }),
      ]),
    );

    if (showAdvanced) {
      const langGroup = el('div', { className: 'ehx-lang-group' }, [
        ...(['auto', 'ru', 'en'] as const).map((code: LangPref) =>
          el(
            'button',
            {
              type: 'button',
              className:                 lang === code
                  ? 'ehx-lang-btn ehx-lang-btn--active'
                  : 'ehx-lang-btn',
              onClick: () => {
                setLangPref(code);
                renderPanel();
              },
            },
            [t(`common.lang.${code}`)],
          ),
        ),
      ]);

      const saveBtn = button({
        label: t('common.save'),
        variant: 'default',
        size: 'sm',
        onClick: async () => {
          const cleanId = idInput.value.trim();
          const cleanHash = hashInput.value.trim();
          const cleanIgn = ignInput.value.trim();

          if (cleanId && !isValidMemberId(cleanId)) {
            toast({ title: t('auth.msg.badId'), variant: 'destructive' });
            return;
          }
          if (cleanHash && !isValidPassHash(cleanHash)) {
            toast({ title: t('auth.msg.badHash'), variant: 'destructive' });
            return;
          }
          if (cleanIgn && !isValidIgneous(cleanIgn)) {
            toast({ title: `${t('auth.msg.badIgneous')}: ${cleanIgn}`, variant: 'destructive' });
            return;
          }

          const next = saveAuthState({
            ipb_member_id: cleanId,
            ipb_pass_hash: cleanHash,
            igneous: cleanIgn,
            autoOpenOnFail: swAutoOpen.getAttribute('aria-checked') === 'true',
            autoReload: swAutoReload.getAttribute('aria-checked') === 'true',
            autoSyncEH: swSyncEH.getAttribute('aria-checked') === 'true',
            syncFromExHentai: swSyncEx.getAttribute('aria-checked') === 'true',
          });
          await applyAuthCookies(next);
          clearSessionFlags();
          setDarkBackdrop(false);
          toast({ title: t('auth.msg.saved'), variant: 'success' });
          window.setTimeout(() => location.reload(), 200);
        },
      });

      const rightBtns = el('div', { className: 'ehx-auth-actions-right' }, [
        state.ipb_member_id
          ? button({
              label: t('common.restore'),
              variant: 'secondary',
              size: 'sm',
              onClick: async () => {
                await applyAuthCookies(state);
                clearSessionFlags();
                toast({ title: t('auth.msg.restored'), variant: 'success' });
                window.setTimeout(() => location.reload(), 200);
              },
            })
          : null,
        saveBtn,
      ]);

      children.push(
        el('div', { className: 'ehx-auth-adv' }, [
          field({ label: t('auth.importLabel'), control: bulkArea }),
          el('div', { className: 'ehx-auth-grid2' }, [
            field({ label: t('auth.memberId'), control: idInput }),
            field({ label: t('auth.igneous'), control: ignInput }),
          ]),
          field({ label: t('auth.passHash'), control: hashInput }),
          el('div', { className: 'ehx-auth-row' }, [
            el('span', {}, [t('common.language')]),
            langGroup,
          ]),
          el('div', { className: 'ehx-auth-toggles' }, [
            el('div', { className: 'ehx-auth-row' }, [el('span', {}, [t('auth.autoOpen')]), swAutoOpen]),
            el('div', { className: 'ehx-auth-row' }, [el('span', {}, [t('auth.autoReload')]), swAutoReload]),
            el('div', { className: 'ehx-auth-row' }, [el('span', {}, [t('auth.syncEH')]), swSyncEH]),
            el('div', { className: 'ehx-auth-row' }, [el('span', {}, [t('auth.syncEx')]), swSyncEx]),
          ]),
          el('div', { className: 'ehx-auth-actions' }, [
            copyButton({
              text: () =>
                buildCookieEditorJson({
                  ...loadAuthState(),
                  ipb_member_id: idInput.value.trim(),
                  ipb_pass_hash: hashInput.value.trim(),
                  igneous: ignInput.value.trim(),
                }),
              label: 'JSON',
              write: (text) => {
                gmCopy(text);
              },
            }),
            rightBtns,
          ]),
        ]),
      );
    }

    panelEl = el(
      'section',
      {
        className: 'ehx-auth-panel',
        role: 'dialog',
        'aria-modal': 'false',
      },
      children,
    );
    dock.insertBefore(panelEl, dot);
  }

  function open(reason?: FailureReason): void {
    if (reason) currentReason = reason;
    isOpen = true;
    updateDot();
    renderPanel();
    if (!keydownBound) {
      window.addEventListener('keydown', onKeyDown);
      keydownBound = true;
    }
  }

  function close(): void {
    isOpen = false;
    updateDot();
    renderPanel();
    if (keydownBound) {
      window.removeEventListener('keydown', onKeyDown);
      keydownBound = false;
    }
  }

  dot.addEventListener('click', () => {
    if (isOpen) close();
    else open(currentReason ?? 'manual');
  });

  dock.appendChild(dot);
  root.appendChild(dock);
  updateDot();

  return {
    setWarning(reason) {
      currentReason = reason;
      updateDot();
      if (isOpen) renderPanel();
    },
    setUpdateInfo(info) {
      latestUpdate = info;
      if (isOpen) renderPanel();
    },
    open,
    close,
    rerender() {
      updateDot();
      if (isOpen) renderPanel();
    },
  };
}

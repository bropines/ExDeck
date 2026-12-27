import {
  addKitStyles,
  alert as kitAlert,
  badge,
  button,
  copyButton,
  el,
  field,
  getKitHost,
  getKitRoot,
  input,
  kitIcon,
  setSwitch,
  switchControl,
  textarea,
  toast,
} from '@/ui/kit';
import { openSettingsHub } from '@/ui/settings';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import { gmCopy } from '@/core/gm';
import {
  isModuleEnabled,
  onRegistryChange,
  setModuleEnabled,
} from '@/core/registry';
import { detectSite } from '@/core/router';
import { readStored, writeStored } from '@/core/storage';
import { getCachedUpdateInfo, type UpdateInfo } from '@/core/updater';
import { t } from '@/i18n';
import { SHADCN_MODULE_ID } from '@/modules/shadcnSite';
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
const DOCK_POS_KEY = 'core.dockPosition';

export type DockPosition = 'br' | 'bl' | 'tr' | 'tl';

const VALID_DOCK_POSITIONS: readonly DockPosition[] = ['br', 'bl', 'tr', 'tl'];

export function getDockPosition(): DockPosition {
  const raw = readStored<string>(DOCK_POS_KEY, 'br');
  return (VALID_DOCK_POSITIONS as readonly string[]).includes(raw)
    ? (raw as DockPosition)
    : 'br';
}

export function setDockPosition(pos: DockPosition): void {
  writeStored(DOCK_POS_KEY, pos);
}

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

.__P__-dock[data-pos="bl"] {
  left: 12px;
  right: auto;
  align-items: flex-start;
}

.__P__-dock[data-pos="tr"] {
  top: 12px;
  bottom: auto;
  flex-direction: column-reverse;
}

.__P__-dock[data-pos="tl"] {
  top: 12px;
  bottom: auto;
  left: 12px;
  right: auto;
  flex-direction: column-reverse;
  align-items: flex-start;
}

.__P__-dot {
  position: relative;
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-card) 92%, transparent);
  color: var(--__P__-muted-foreground);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 140ms ease, border-color 140ms ease, background-color 140ms ease;
}

.__P__-dot svg {
  width: 16px;
  height: 16px;
  display: block;
}

.__P__-dot:hover {
  color: var(--__P__-foreground);
  border-color: var(--__P__-ring);
  background: var(--__P__-accent);
}

.__P__-dot--ok {
  opacity: 0.88;
}

.__P__-dot--ok:hover {
  opacity: 1;
}

.__P__-dot--warn {
  border-color: var(--__P__-warning, #f59e0b);
  color: var(--__P__-warning, #f59e0b);
  opacity: 1;
}

.__P__-dot--warn::after {
  content: '';
  position: absolute;
  top: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: var(--__P__-warning, #f59e0b);
  border: 1px solid var(--__P__-background);
}

.__P__-auth-panel {
  width: 304px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 56px);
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

.__P__-auth-title-row {
  display: flex;
  align-items: center;
  gap: 6px;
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

.__P__-auth-quick {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px;
  border-radius: calc(var(--__P__-radius) - 2px);
  border: 1px solid var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 60%, transparent);
}

.__P__-auth-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.__P__-auth-relogin {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--__P__-border);
}

.__P__-auth-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px solid var(--__P__-border);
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

.__P__-auth-row--strong {
  color: var(--__P__-foreground);
  font-size: 12px;
  font-weight: 500;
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

.__P__-auth-update-slot {
  display: flex;
  flex-direction: column;
}

.__P__-auth-update-slot[hidden] {
  display: none;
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
  const dot = el(
    'button',
    {
      type: 'button',
      className: 'ehx-dot ehx-dot--ok',
    },
    [kitIcon('settings')],
  );

  let isOpen = false;
  let showAdvanced = false;
  let showRelogin = false;
  let currentReason: FailureReason | null = null;
  let latestUpdate: UpdateInfo | null = getCachedUpdateInfo();
  let panelEl: HTMLElement | null = null;
  let updateSlot: HTMLElement | null = null;
  let shadcnSwitchEl: HTMLButtonElement | null = null;
  let listenersBound = false;

  function isWarnState(): boolean {
    return currentReason !== null && currentReason !== 'manual';
  }

  function dismissAndClose(): void {
    if (isWarnState()) {
      sessionStorage.setItem(DISMISS_KEY, '1');
    }
    close();
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && isOpen) {
      dismissAndClose();
    }
  }

  function onPointerDown(e: PointerEvent): void {
    if (!isOpen) return;
    const path = e.composedPath();
    if (path.includes(dock)) return;
    const target = e.target;
    if (
      target instanceof Node &&
      (dock.contains(target) || target === getKitHost())
    ) {
      return;
    }
    close();
  }

  function updateDot(): void {
    const warn = isWarnState();
    dock.dataset.pos = getDockPosition();
    dot.className = warn ? 'ehx-dot ehx-dot--warn' : 'ehx-dot ehx-dot--ok';
    dot.title = warn ? t('auth.dotWarn') : t('auth.dotOk');
    dot.setAttribute('aria-label', dot.title);
    dot.setAttribute('aria-expanded', String(isOpen));
  }

  function renderUpdateSlot(): void {
    if (!updateSlot) return;
    if (latestUpdate?.hasUpdate) {
      const url = latestUpdate.downloadUrl;
      updateSlot.hidden = false;
      updateSlot.replaceChildren(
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
    } else {
      updateSlot.hidden = true;
      updateSlot.replaceChildren();
    }
  }

  function buildLoginForm(): HTMLFormElement {
    const userInput = input({ type: 'text', autocomplete: 'username' });
    const passInput = input({
      type: 'password',
      autocomplete: 'current-password',
    });

    const submitBtn = button({
      label: t('auth.signIn'),
      variant: 'default',
      size: 'sm',
      type: 'submit',
    });
    submitBtn.style.width = '100%';

    return el(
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
  }

  function buildAdvancedSection(): HTMLElement {
    const state = loadAuthState();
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
          toast({
            title: `${t('auth.msg.imported')}: ${count}`,
            variant: 'success',
          });
        }
      },
    });

    const swAutoOpen = switchControl({ checked: state.autoOpenOnFail });
    const swAutoReload = switchControl({ checked: state.autoReload });
    const swSyncEH = switchControl({ checked: state.autoSyncEH });
    const swSyncEx = switchControl({ checked: state.syncFromExHentai });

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
          toast({
            title: `${t('auth.msg.badIgneous')}: ${cleanIgn}`,
            variant: 'destructive',
          });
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

    return el('div', { className: 'ehx-auth-adv' }, [
      field({ label: t('auth.importLabel'), control: bulkArea }),
      el('div', { className: 'ehx-auth-grid2' }, [
        field({ label: t('auth.memberId'), control: idInput }),
        field({ label: t('auth.igneous'), control: ignInput }),
      ]),
      field({ label: t('auth.passHash'), control: hashInput }),
      el('div', { className: 'ehx-auth-toggles' }, [
        el('div', { className: 'ehx-auth-row' }, [
          el('span', {}, [t('auth.autoOpen')]),
          swAutoOpen,
        ]),
        el('div', { className: 'ehx-auth-row' }, [
          el('span', {}, [t('auth.autoReload')]),
          swAutoReload,
        ]),
        el('div', { className: 'ehx-auth-row' }, [
          el('span', {}, [t('auth.syncEH')]),
          swSyncEH,
        ]),
        el('div', { className: 'ehx-auth-row' }, [
          el('span', {}, [t('auth.syncEx')]),
          swSyncEx,
        ]),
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
    ]);
  }

  function renderPanel(): void {
    if (panelEl) {
      panelEl.remove();
      panelEl = null;
    }
    updateSlot = null;
    shadcnSwitchEl = null;

    if (!isOpen) return;

    const state = loadAuthState();
    const warn = isWarnState();
    const statusKey = currentReason
      ? (`auth.status.${currentReason}` as const)
      : ('auth.status.manual' as const);

    updateSlot = el('div', { className: 'ehx-auth-update-slot' });
    renderUpdateSlot();

    const header = el('div', { className: 'ehx-auth-head' }, [
      el('div', {}, [
        el('div', { className: 'ehx-auth-title-row' }, [
          el('div', { className: 'ehx-auth-title' }, [t('auth.title')]),
          !warn && state.ipb_member_id
            ? badge({ text: `#${state.ipb_member_id}`, variant: 'secondary' })
            : null,
        ]),
        el('div', { className: 'ehx-auth-sub' }, [
          warn ? t(statusKey) : t('auth.status.manual'),
        ]),
      ]),
      button({
        label: '',
        icon: 'x',
        variant: 'ghost',
        size: 'icon',
        ariaLabel: t('common.close'),
        onClick: dismissAndClose,
      }),
    ]);

    const children: Array<Node | null> = [header];

    if (!warn) {
      // Signed IN: Calm Quick Hub
      const isEx = detectSite() === 'exhentai';
      shadcnSwitchEl = switchControl({
        checked: isModuleEnabled(SHADCN_MODULE_ID),
        onChange: (checked) => {
          setModuleEnabled(SHADCN_MODULE_ID, checked);
        },
      });

      const switchSiteBtn = button({
        label: isEx ? t('menu.toEH') : t('menu.toEx'),
        variant: 'outline',
        size: 'sm',
        onClick: () => {
          const target = isEx ? 'e-hentai.org' : 'exhentai.org';
          location.href = `https://${target}${location.pathname}${location.search}${location.hash}`;
        },
      });
      switchSiteBtn.style.width = '100%';

      const settingsCta = button({
        label: t('settings.openHub'),
        variant: 'default',
        size: 'sm',
        onClick: () => {
          close();
          openSettingsHub('appearance');
        },
      });
      settingsCta.style.width = '100%';

      children.push(
        el('div', { className: 'ehx-auth-quick' }, [
          el('div', { className: 'ehx-auth-row ehx-auth-row--strong' }, [
            el('span', {}, [t('settings.shadcn.enable')]),
            shadcnSwitchEl,
          ]),
          switchSiteBtn,
        ]),
        settingsCta,
        updateSlot,
        el('div', { className: 'ehx-auth-links' }, [
          button({
            label: t('auth.switchAccount'),
            variant: 'ghost',
            size: 'sm',
            onClick: () => {
              showRelogin = !showRelogin;
              renderPanel();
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

      if (showRelogin) {
        const forumBtn = button({
          label: t('auth.forum'),
          variant: 'outline',
          size: 'sm',
          onClick: () => {
            setPendingReturnUrl(location.href);
            location.href = 'https://forums.e-hentai.org/index.php?act=Login';
          },
        });
        forumBtn.style.width = '100%';

        children.push(
          el('div', { className: 'ehx-auth-relogin' }, [
            buildLoginForm(),
            forumBtn,
          ]),
        );
      }

      if (showAdvanced) {
        children.push(buildAdvancedSection());
      }
    } else {
      // Signed OUT: Immediate Login Flow
      children.push(
        buildLoginForm(),
        updateSlot,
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
          state.ipb_member_id
            ? button({
                label: t('common.restore'),
                variant: 'ghost',
                size: 'sm',
                onClick: async () => {
                  await applyAuthCookies(state);
                  clearSessionFlags();
                  toast({ title: t('auth.msg.restored'), variant: 'success' });
                  window.setTimeout(() => location.reload(), 200);
                },
              })
            : null,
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
        children.push(buildAdvancedSection());
      }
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
    notifySurfaceOpen('auth-dock');
    isOpen = true;
    updateDot();
    renderPanel();
    if (!listenersBound) {
      window.addEventListener('keydown', onKeyDown);
      document.addEventListener('pointerdown', onPointerDown);
      listenersBound = true;
    }
  }

  function close(): void {
    if (!isOpen) return;
    isOpen = false;
    showAdvanced = false;
    showRelogin = false;
    updateDot();
    renderPanel();
    if (listenersBound) {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      listenersBound = false;
    }
  }

  registerSurface('auth-dock', close);

  onRegistryChange(() => {
    if (shadcnSwitchEl && shadcnSwitchEl.isConnected) {
      setSwitch(shadcnSwitchEl, isModuleEnabled(SHADCN_MODULE_ID));
    }
  });

  dot.addEventListener('click', () => {
    if (isOpen) dismissAndClose();
    else open(currentReason ?? 'manual');
  });

  dock.appendChild(dot);
  root.appendChild(dock);
  updateDot();

  return {
    setWarning(reason) {
      const changed = currentReason !== reason;
      currentReason = reason;
      updateDot();
      if (isOpen && changed) renderPanel();
    },
    setUpdateInfo(info) {
      latestUpdate = info;
      if (isOpen && updateSlot) renderUpdateSlot();
    },
    open,
    close,
    rerender() {
      updateDot();
      if (isOpen) renderPanel();
    },
  };
}

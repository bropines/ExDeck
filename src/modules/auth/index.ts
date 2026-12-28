import { detectSite, isPopupPage } from '@/core/router';
import { gmCopy } from '@/core/gm';
import type { EhxModule } from '@/core/types';
import { checkForUpdates } from '@/core/updater';
import { t } from '@/i18n';
import { toast } from '@/ui/kit';
import { openSettingsHub } from '@/ui/settings';
import {
  applyAuthCookies,
  buildCookieEditorJson,
  isAuthCookieKey,
  isValidIgneous,
  isValidMemberId,
  isValidPassHash,
  loadAuthState,
  readCurrentCookies,
  saveAuthState,
  setCookieForDomain,
} from './cookies';
import { detectFailureReason, looksLikeSadPanda } from './detect';
import {
  fetchIgneous,
  getPendingReturnUrl,
  setPendingReturnUrl,
} from './login';
import {
  clearSessionFlags,
  createAuthDock,
  isDismissed,
  markReloadedOnce,
  setDarkBackdrop,
  wasReloadedOnce,
  type AuthPanelController,
} from './panel';

let controller: AuthPanelController | null = null;
let guardTask: Promise<{
  restoredKeys: string[];
  currentCookies: Record<string, string>;
}> | null = null;

async function runCookieGuard(): Promise<{
  restoredKeys: string[];
  currentCookies: Record<string, string>;
}> {
  let state = loadAuthState();
  const currentCookies = await readCurrentCookies();
  const site = detectSite();
  const restoredKeys: string[] = [];

  // Sync valid credentials from e-hentai / forums
  if (state.autoSyncEH && (site === 'ehentai' || site === 'forums')) {
    const patch: Partial<typeof state> = {};
    if (
      isValidMemberId(currentCookies.ipb_member_id) &&
      currentCookies.ipb_member_id !== state.ipb_member_id
    ) {
      patch.ipb_member_id = currentCookies.ipb_member_id;
    }
    if (
      isValidPassHash(currentCookies.ipb_pass_hash) &&
      currentCookies.ipb_pass_hash !== state.ipb_pass_hash
    ) {
      patch.ipb_pass_hash = currentCookies.ipb_pass_hash;
    }
    if (Object.keys(patch).length > 0) {
      state = saveAuthState(patch);
    }
    // Proactively mirror valid credentials to .exhentai.org to avoid first-visit Sad Panda
    if (isValidMemberId(state.ipb_member_id)) {
      void setCookieForDomain('ipb_member_id', state.ipb_member_id, '.exhentai.org');
    }
    if (isValidPassHash(state.ipb_pass_hash)) {
      void setCookieForDomain('ipb_pass_hash', state.ipb_pass_hash, '.exhentai.org');
    }
  }

  if (site === 'exhentai') {
    if (state.syncFromExHentai) {
      const patch: Partial<typeof state> = {};
      if (
        isValidMemberId(currentCookies.ipb_member_id) &&
        currentCookies.ipb_member_id !== state.ipb_member_id
      ) {
        patch.ipb_member_id = currentCookies.ipb_member_id;
      }
      if (
        isValidPassHash(currentCookies.ipb_pass_hash) &&
        currentCookies.ipb_pass_hash !== state.ipb_pass_hash
      ) {
        patch.ipb_pass_hash = currentCookies.ipb_pass_hash;
      }
      if (Object.keys(patch).length > 0) {
        state = saveAuthState(patch);
      }
    }

    const restoreTasks: Array<Promise<{ key: string; ok: boolean }>> = [];
    const curIgn = currentCookies.igneous;
    if (isValidIgneous(curIgn)) {
      if (curIgn !== state.igneous) {
        state = saveAuthState({ igneous: curIgn });
      }
    } else if (isValidIgneous(state.igneous)) {
      restoreTasks.push(
        setCookieForDomain('igneous', state.igneous, '.exhentai.org').then(
          (ok) => ({ key: 'igneous', ok }),
        ),
      );
    }

    for (const key of ['ipb_member_id', 'ipb_pass_hash', 'nw', 'datatags'] as const) {
      const value = state[key];
      if (!value || currentCookies[key] === value) continue;
      if (key === 'ipb_member_id' && !isValidMemberId(value)) continue;
      if (key === 'ipb_pass_hash' && !isValidPassHash(value)) continue;
      restoreTasks.push(
        setCookieForDomain(key, value, '.exhentai.org').then((ok) => ({
          key,
          ok,
        })),
      );
    }

    const results = await Promise.all(restoreTasks);
    for (const res of results) {
      if (res.ok) restoredKeys.push(res.key);
    }
  }

  return { restoredKeys, currentCookies };
}

export function getAuthPanel(): AuthPanelController | null {
  return controller;
}

export const authModule: EhxModule = {
  id: 'auth',
  name: () => t('auth.moduleName'),
  description: () => t('auth.moduleDesc'),
  pages: 'any',
  defaultEnabled: true,
  locked: true,
  persistent: true,

  early() {
    guardTask = runCookieGuard();
  },

  mount() {
    const popup = isPopupPage();
    if (!popup && !controller) {
      controller = createAuthDock();
    }

    const pending = guardTask ?? runCookieGuard();
    void pending.then(async ({ restoredKeys, currentCookies }) => {
      const state = loadAuthState();
      const site = detectSite();

      // Complete browser login fallback and return straight back to ExHentai
      const returnUrl = getPendingReturnUrl();
      if (
        returnUrl &&
        (site === 'forums' || site === 'ehentai') &&
        isValidMemberId(currentCookies.ipb_member_id) &&
        isValidPassHash(currentCookies.ipb_pass_hash)
      ) {
        const memberId = currentCookies.ipb_member_id!;
        const passHash = currentCookies.ipb_pass_hash!;
        const igneous = await fetchIgneous(memberId, passHash);
        const patch: Partial<typeof state> = {
          ipb_member_id: memberId,
          ipb_pass_hash: passHash,
        };
        if (igneous && isValidIgneous(igneous)) patch.igneous = igneous;
        const next = saveAuthState(patch);
        await applyAuthCookies(next);
        setPendingReturnUrl(null);
        location.href = returnUrl;
        return;
      }

      const restoredAuthKey = restoredKeys.some(isAuthCookieKey);
      if (
        restoredAuthKey &&
        state.autoReload &&
        looksLikeSadPanda() &&
        !wasReloadedOnce()
      ) {
        markReloadedOnce();
        location.reload();
        return;
      }

      if (!looksLikeSadPanda()) {
        sessionStorage.removeItem('ehx_auth_reloaded');
      }

      const reason = detectFailureReason(state, currentCookies);
      setDarkBackdrop(reason !== null && site === 'exhentai');
      controller?.setWarning(reason);

      if (reason && state.autoOpenOnFail && !isDismissed()) {
        controller?.open(reason);
      }

      void checkForUpdates(false).then((info) => {
        if (!info) return;
        controller?.setUpdateInfo(info);
      });
    });
  },

  menuCommands() {
    const isEx = detectSite() === 'exhentai';
    return [
      {
        id: 'auth.open',
        label: () => t('menu.open'),
        action: () => controller?.open(),
      },
      {
        id: 'core.settings',
        label: () => t('menu.settings'),
        action: () => openSettingsHub('appearance'),
      },
      {
        id: 'auth.restore',
        label: () => t('menu.restore'),
        action: async () => {
          await applyAuthCookies(loadAuthState());
          clearSessionFlags();
          location.reload();
        },
      },
      {
        id: 'auth.copy',
        label: () => t('menu.copyJson'),
        action: () => {
          gmCopy(buildCookieEditorJson(loadAuthState()));
          toast({ title: t('common.copied'), variant: 'success' });
        },
      },
      {
        id: 'auth.switchSite',
        label: () => (isEx ? t('menu.toEH') : t('menu.toEx')),
        action: () => {
          const target = isEx ? 'e-hentai.org' : 'exhentai.org';
          location.href = `https://${target}${location.pathname}${location.search}${location.hash}`;
        },
      },
      {
        id: 'auth.checkUpdates',
        label: () => t('menu.checkUpdates'),
        action: async () => {
          const info = await checkForUpdates(true);
          controller?.setUpdateInfo(info);
          if (info?.hasUpdate) {
            controller?.open();
          } else if (info) {
            toast({
              title: `${t('common.upToDate')}: v${info.currentVersion}`,
              variant: 'success',
            });
          } else {
            toast({
              title: t('common.updateFailed'),
              variant: 'destructive',
            });
          }
        },
      },
    ];
  },
};

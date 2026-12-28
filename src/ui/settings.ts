import {
  addKitStyles,
  badge,
  button,
  card,
  dialog,
  el,
  input,
  paletteSwatch,
  segmented,
  settingRow,
  sideTabs,
  switchControl,
  textarea,
  toast,
  type DialogHandle,
  type SideNavNode,
  type SideTabsHandle,
} from '@/ui/kit';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import { gmCopy } from '@/core/gm';
import { clearNavCache, getNavCacheSize } from '@/core/nav';
import {
  getCooldownRemainingMs,
  getRateLimitProfile,
  onRateLimitChange,
  resetRateLimitCooldown,
  setRateLimitProfile,
  type RateLimitProfile,
} from '@/core/queue';
import {
  isModuleEnabled,
  listModules,
  onRegistryChange,
  setModuleEnabled,
} from '@/core/registry';
import { readModuleSetting, writeModuleSetting } from '@/core/storage';
import { detectPage } from '@/core/router';
import { checkForUpdates } from '@/core/updater';
import {
  getLangPref,
  onLanguageChange,
  setLangPref,
  t,
  type LangPref,
} from '@/i18n';
import { getAuthPanel } from '@/modules/auth';
import {
  getDockPosition,
  setDockPosition,
  type DockPosition,
} from '@/modules/auth/panel';
import {
  applyPerkStyles,
  loadAutopagerSettings,
  saveAutopagerSettings,
} from '@/modules/autopager';
import {
  loadEnhancerSettings,
  saveEnhancerSettings,
  type EnhancerSettings,
} from '@/modules/enhancer';
import { openFavExportModal } from '@/modules/favExport';
import {
  READER_MODULE_ID,
  LENS_RENDER_DEFAULTS,
  clearLensTranslationCache,
  clearReaderImageCache,
  getLensCacheStats,
  getReaderCacheStats,
  loadReaderSettings,
  saveReaderSettings,
  type LensEraseMode,
  type LensReflowMode,
  type LensTextAlign,
  type LensTileMode,
  type LensVerticalMode,
  type ReaderSettings,
  type ReaderViewMode,
  type ReaderWheelAction,
} from '@/modules/reader';
import {
  OPENAI_COMPATIBLE_PRESETS,
  TRANSLATION_LANGUAGES,
  loadTranslateSettings,
  saveTranslateSettings,
  type TextTranslateProvider,
} from '@/core/translateSettings';
import {
  SHADCN_ACCENT_IDS,
  SHADCN_MODULE_ID,
  SHADCN_PRESET_IDS,
  SHADCN_RADIUS_IDS,
  loadShadcnSettings,
  saveShadcnSettings,
  type ShadcnAccentId,
  type ShadcnPresetId,
  type ShadcnRadiusId,
} from '@/modules/shadcnSite';
import {
  SHADCN_ACCENT_COLOURS,
  SHADCN_THEMES,
} from '@/modules/shadcnSite/palette';
import { SHELL_MODULE_ID } from '@/modules/shell';
import {
  clearTagSuggestCache,
  exportBookmarksJson,
  getTagSuggestCacheSize,
  loadTagSuggestSettings,
  purgeExpiredTagSuggestCache,
  refreshTagSuggestUI,
  saveTagSuggestSettings,
} from '@/modules/tagSuggest';
import {
  importBookmarksJson,
  listBookmarks,
  toggleBookmark,
} from '@/modules/tagSuggest/bookmarks';
import {
  exportAllJson,
  importAllJson,
  loadTrackerSettings,
  openHistoryModal,
  refreshTrackerUI,
  saveTrackerSettings,
} from '@/modules/tracker';

const SETTINGS_CSS = `
.__P__-hub-dialog {
  width: min(1060px, 95vw) !important;
  max-width: 1060px !important;
}

.__P__-hub-sidetabs {
  height: min(680px, 76vh) !important;
  min-height: min(680px, 76vh) !important;
  max-height: min(680px, 76vh) !important;
}

.__P__-hub-sidetabs > * {
  min-height: 0;
}

.__P__-hub-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-hub-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}

@media (max-width: 720px) {
  .__P__-hub-two-col {
    grid-template-columns: 1fr;
  }
}

.__P__-hub-select {
  height: 30px;
  min-width: 128px;
  padding: 0 26px 0 10px;
  border-radius: calc(var(--__P__-radius) - 1px);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 12px;
  cursor: pointer;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 12px 12px;
}

.__P__-hub-select:hover,
.__P__-hub-select:focus {
  border-color: var(--__P__-ring);
}

.__P__-hub-example {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px dashed var(--__P__-border);
  background: color-mix(in srgb, var(--__P__-background) 80%, var(--__P__-card));
}

.__P__-hub-example-k {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-manga-bubble {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 76px;
  padding: 12px 18px;
  border-radius: 999px;
  border: 2px solid #27272a;
  background: #ffffff;
  color: #09090b;
  font-size: 14px;
  line-height: 1.25;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition: all 140ms ease;
}

.__P__-hub-swatch-row {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
}

.__P__-hub-color-chip {
  height: 24px;
  min-width: 24px;
  padding: 0 6px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.__P__-hub-color-chip[data-active="1"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-preset-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
}

.__P__-hub-preset-chip {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-hub-preset-chip:hover {
  border-color: var(--__P__-ring);
  background: var(--__P__-accent);
}

.__P__-hub-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.__P__-hub-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-foreground);
}

.__P__-hub-muted {
  font-size: 12px;
  color: var(--__P__-muted-foreground);
  margin: 0;
  line-height: 1.45;
}

.__P__-hub-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.__P__-hub-swatches {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

.__P__-hub-swatch-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 5px 8px;
  border-radius: calc(var(--__P__-radius) - 2px);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-family: var(--__P__-font);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  box-sizing: border-box;
  transition: border-color 120ms ease, background-color 120ms ease;
}

.__P__-hub-swatch-btn:hover {
  border-color: var(--__P__-ring);
}

.__P__-hub-swatch-btn[data-active="1"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-dot {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.__P__-hub-preview {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-hub-mod-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--__P__-border);
}

.__P__-hub-mod-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.__P__-hub-mod-hint-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  margin-bottom: 2px;
  border-bottom: 1px dashed var(--__P__-border);
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-mod-row[data-hidden="1"] {
  display: none;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row {
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 120ms ease;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row:hover {
  background: color-mix(in srgb, var(--__P__-accent) 45%, transparent);
}

.__P__-hub-ctrl-mode .__P__-hub-mod-row[data-hidden="1"] {
  display: flex;
  opacity: 0.6;
  border-bottom-style: dashed;
}

.__P__-hub-mod-hide-btn {
  display: none !important;
}

.__P__-hub-ctrl-mode .__P__-hub-mod-hide-btn {
  display: inline-flex !important;
}

.__P__-hub-mod-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.__P__-hub-mod-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--__P__-foreground);
}

.__P__-hub-mod-desc {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
}

.__P__-hub-mod-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.__P__-hub-num {
  width: 92px;
}

.__P__-hub-bm-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.__P__-hub-bm-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 9999px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-secondary);
  color: var(--__P__-foreground);
  font-size: 11px;
}

.__P__-hub-bm-del {
  border: none;
  background: transparent;
  color: var(--__P__-muted-foreground);
  cursor: pointer;
  padding: 0 2px;
  font-size: 13px;
  line-height: 1;
}

.__P__-hub-bm-del:hover {
  color: var(--__P__-destructive);
}
`;

export type SettingsTab =
  | 'general'
  | 'appearance'
  | 'shell'
  | 'tagSuggest'
  | 'tracker'
  | 'autopager'
  | 'enhancer'
  | 'reader'
  | 'favExport'
  | 'modules'
  | 'filters'
  | 'tools';

function normalizeTab(tab?: SettingsTab): string {
  if (!tab) return 'general';
  if (tab === 'modules') return 'general';
  if (tab === 'filters') return 'tracker';
  if (tab === 'tools') return 'enhancer';
  return tab;
}

let activeDialog: DialogHandle | null = null;
let activeTabs: SideTabsHandle | null = null;
let unsubRegistry: (() => void) | null = null;
let unsubRateLimit: (() => void) | null = null;
let unsubLang: (() => void) | null = null;
let unsubCtrl: (() => void) | null = null;
let rebuildScheduled = false;

const HIDDEN_MODULES_KEY = 'hiddenModules';

function loadHiddenModules(): Set<string> {
  const raw = readModuleSetting<string[]>('settings', HIDDEN_MODULES_KEY, []);
  return new Set(Array.isArray(raw) ? raw.filter((x) => typeof x === 'string') : []);
}

function saveHiddenModules(ids: Set<string>): void {
  writeModuleSetting('settings', HIDDEN_MODULES_KEY, Array.from(ids));
}

interface SyncRefs {
  updateAntibanStatus?: () => void;
}

function buildGeneralPanel(refs: SyncRefs): HTMLElement {
  // 1. Modules card
  const hiddenSet = loadHiddenModules();
  const hiddenCountBadge = badge({ text: '', variant: 'outline' });
  const syncHiddenCount = () => {
    hiddenCountBadge.textContent = `${t('settings.modules.hiddenCount')}: ${hiddenSet.size}`;
    hiddenCountBadge.hidden = hiddenSet.size === 0;
  };
  syncHiddenCount();

  const hintBar = el('div', { className: 'ehx-hub-mod-hint-bar' }, [
    el('span', { textContent: t('settings.modules.ctrlHint') }),
    hiddenCountBadge,
  ]);

  const modRows = listModules().map((mod) => {
    let isHidden = hiddenSet.has(mod.id);

    const hiddenBadge = badge({
      text: t('settings.modules.hidden'),
      variant: 'outline',
    });
    hiddenBadge.hidden = !isHidden;

    const statusBadge = badge({
      text: mod.locked
        ? t('settings.modules.locked')
        : mod.enabled
          ? t('settings.modules.active')
          : t('settings.modules.off'),
      variant: mod.locked ? 'secondary' : mod.enabled ? 'success' : 'outline',
    });

    const sw = switchControl({
      checked: mod.enabled,
      disabled: mod.locked,
      onChange: (checked) => {
        setModuleEnabled(mod.id, checked);
      },
    });

    let row!: HTMLElement;
    let hideBtn!: HTMLButtonElement;

    const toggleHidden = () => {
      isHidden = !isHidden;
      if (isHidden) {
        hiddenSet.add(mod.id);
      } else {
        hiddenSet.delete(mod.id);
      }
      saveHiddenModules(hiddenSet);
      row.dataset.hidden = isHidden ? '1' : '0';
      hiddenBadge.hidden = !isHidden;
      hideBtn.textContent = isHidden
        ? t('settings.modules.show')
        : t('settings.modules.hide');
      syncHiddenCount();
    };

    hideBtn = button({
      label: isHidden ? t('settings.modules.show') : t('settings.modules.hide'),
      variant: 'outline',
      size: 'sm',
      className: 'ehx-hub-mod-hide-btn',
      onClick: (e) => {
        e.stopPropagation();
        toggleHidden();
      },
    });

    row = el(
      'div',
      {
        className: 'ehx-hub-mod-row',
        dataset: { hidden: isHidden ? '1' : '0' },
        onClick: (e: MouseEvent) => {
          if (
            e.ctrlKey &&
            !(e.target as HTMLElement | null)?.closest('button, input, label')
          ) {
            e.preventDefault();
            toggleHidden();
          }
        },
      },
      [
        el('div', { className: 'ehx-hub-mod-info' }, [
          el('div', { className: 'ehx-hub-mod-name', textContent: mod.name }),
          mod.description
            ? el('div', { className: 'ehx-hub-mod-desc', textContent: mod.description })
            : null,
        ]),
        el('div', { className: 'ehx-hub-mod-right' }, [
          hiddenBadge,
          statusBadge,
          hideBtn,
          sw,
        ]),
      ],
    );

    return row;
  });

  const modulesCard = card({
    title: t('settings.tab.modules'),
    content: [hintBar, ...modRows],
  });

  // 2. General preferences card
  const langControl = segmented({
    value: getLangPref(),
    options: [
      { value: 'auto', label: t('common.lang.auto') },
      { value: 'ru', label: t('common.lang.ru') },
      { value: 'en', label: t('common.lang.en') },
    ],
    onChange: (next) => {
      setLangPref(next as LangPref);
    },
  });

  const dockControl = segmented({
    value: getDockPosition(),
    options: (['br', 'bl', 'tr', 'tl'] as const).map((pos) => ({
      value: pos,
      label: t(`settings.dockPos.${pos}`),
    })),
    onChange: (next) => {
      const pos = next as DockPosition;
      setDockPosition(pos);
      getAuthPanel()?.rerender();
    },
  });

  const updateBtn = button({
    label: t('settings.updates.check'),
    variant: 'outline',
    size: 'sm',
    onClick: async () => {
      updateBtn.disabled = true;
      try {
        const info = await checkForUpdates(true);
        if (info?.hasUpdate) {
          toast({
            title: `${t('common.updateAvailable')}: v${info.latestVersion}`,
            variant: 'success',
          });
        } else if (info) {
          toast({
            title: `${t('common.upToDate')}: v${info.currentVersion}`,
            variant: 'success',
          });
        } else {
          toast({ title: t('common.updateFailed'), variant: 'destructive' });
        }
      } finally {
        updateBtn.disabled = false;
      }
    },
  });

  const generalCard = card({
    title: t('settings.general'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({ label: t('common.language'), control: langControl }),
        settingRow({ label: t('settings.dockPos'), control: dockControl }),
        el('div', { className: 'ehx-hub-mod-right' }, [updateBtn]),
      ]),
    ],
  });

  // 3. Anti-ban Guard card
  const antibanBadge = badge({ text: t('antiban.ok'), variant: 'success' });
  const resetCooldownBtn = button({
    label: t('antiban.reset'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      resetRateLimitCooldown();
      updateAntibanStatus();
    },
  });

  const updateAntibanStatus = () => {
    const remainingMs = getCooldownRemainingMs();
    if (remainingMs > 0) {
      const secs = Math.max(1, Math.ceil(remainingMs / 1000));
      antibanBadge.textContent = `${t('antiban.cooldown')} ${secs}s`;
      antibanBadge.className = 'ehx-ui-badge ehx-ui-badge--destructive';
      resetCooldownBtn.hidden = false;
    } else {
      antibanBadge.textContent = t('antiban.ok');
      antibanBadge.className = 'ehx-ui-badge ehx-ui-badge--success';
      resetCooldownBtn.hidden = true;
    }
  };
  refs.updateAntibanStatus = updateAntibanStatus;
  updateAntibanStatus();

  const profileControl = segmented({
    value: getRateLimitProfile(),
    options: (['safe', 'balanced', 'fast'] as const).map((id) => ({
      value: id,
      label: t(`antiban.profile.${id}`),
    })),
    onChange: (next) => {
      setRateLimitProfile(next as RateLimitProfile);
    },
  });

  const antibanCard = card({
    title: t('antiban.title'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({ label: t('antiban.profile'), control: profileControl }),
        settingRow({
          label: t('antiban.status'),
          control: el('div', { className: 'ehx-hub-mod-right' }, [
            antibanBadge,
            resetCooldownBtn,
          ]),
        }),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    generalCard,
    antibanCard,
    modulesCard,
  ]);
}

function buildAppearancePanel(): HTMLElement {
  const settings = loadShadcnSettings();

  const presetWrap = el('div', { className: 'ehx-hub-grid' });
  const presetBtns = new Map<ShadcnPresetId, HTMLButtonElement>();
  const syncActivePresets = (active: ShadcnPresetId) => {
    for (const [id, btn] of presetBtns) {
      btn.dataset.active = id === active ? '1' : '0';
    }
  };
  for (const id of SHADCN_PRESET_IDS) {
    const theme = SHADCN_THEMES[id];
    const swatch = paletteSwatch({
      bg: theme.bg,
      surface: theme.surface,
      accent: theme.accent,
    });
    const btn = el(
      'button',
      {
        type: 'button',
        className: 'ehx-hub-swatch-btn',
        dataset: { active: id === settings.preset ? '1' : '0' },
        onClick: () => {
          const next = saveShadcnSettings({ preset: id });
          syncActivePresets(next.preset);
        },
      },
      [swatch, el('span', { textContent: theme.label })],
    );
    presetBtns.set(id, btn);
    presetWrap.appendChild(btn);
  }

  const accentWrap = el('div', { className: 'ehx-hub-swatches' });
  const accentBtns = new Map<ShadcnAccentId, HTMLButtonElement>();
  const syncActiveAccents = (active: ShadcnAccentId) => {
    for (const [id, btn] of accentBtns) {
      btn.dataset.active = id === active ? '1' : '0';
    }
  };
  for (const id of SHADCN_ACCENT_IDS) {
    const dotColor =
      id === 'theme'
        ? 'linear-gradient(135deg,#3b82f6,#f43f5e)'
        : id === 'zinc'
          ? '#a1a1aa'
          : SHADCN_ACCENT_COLOURS[id];
    const btn = el(
      'button',
      {
        type: 'button',
        className: 'ehx-hub-swatch-btn',
        dataset: { active: id === settings.accent ? '1' : '0' },
        onClick: () => {
          const next = saveShadcnSettings({ accent: id });
          syncActiveAccents(next.accent);
        },
      },
      [
        el('span', { className: 'ehx-hub-dot', style: { background: dotColor } }),
        el('span', { textContent: t(`settings.accent.${id}`) }),
      ],
    );
    accentBtns.set(id, btn);
    accentWrap.appendChild(btn);
  }

  const radiusControl = segmented({
    value: settings.radius,
    options: SHADCN_RADIUS_IDS.map((id) => ({
      value: id,
      label: t(`settings.radius.${id}`),
    })),
    onChange: (next) => {
      saveShadcnSettings({ radius: next as ShadcnRadiusId });
    },
  });

  const previewStrip = el('div', { className: 'ehx-hub-example' }, [
    el('span', { className: 'ehx-hub-example-k', textContent: t('settings.example') }),
    el('div', { className: 'ehx-hub-preview' }, [
      el('span', { className: 'ehx-hub-label', textContent: t('settings.preview.title') }),
      badge({ text: t('settings.preview.tag'), variant: 'secondary' }),
      badge({ text: 'female:mind control', variant: 'default' }),
      button({ label: t('settings.preview.btn'), size: 'sm', variant: 'default' }),
    ]),
  ]);

  const stylusUrl =
    'https://raw.githubusercontent.com/bropines/exhentai-auth-userscript/main/extras/ehx-preload.user.css';

  const stylusCard = card({
    title: t('stylus.title'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        el('p', { className: 'ehx-hub-muted', textContent: t('stylus.desc') }),
        el('div', { className: 'ehx-hub-mod-right' }, [
          button({
            label: t('stylus.install'),
            href: stylusUrl,
            target: '_blank',
            size: 'sm',
            variant: 'default',
          }),
          button({
            label: t('stylus.copyUrl'),
            size: 'sm',
            variant: 'outline',
            onClick: () => {
              gmCopy(stylusUrl);
              toast({ title: t('common.copied'), variant: 'success' });
            },
          }),
        ]),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('settings.shadcn.preset'),
      content: [presetWrap],
    }),
    card({
      title: t('settings.shadcn.accent'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          accentWrap,
          settingRow({ label: t('settings.shadcn.radius'), control: radiusControl }),
          previewStrip,
        ]),
      ],
    }),
    stylusCard,
  ]);
}

function buildShellPanel(): HTMLElement {
  const clearBtn = button({
    label: `${t('shell.clearCache')} (${getNavCacheSize()})`,
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      clearNavCache();
      clearBtn.textContent = `${t('shell.clearCache')} (0)`;
      toast({ title: t('shell.cacheCleared'), variant: 'success' });
    },
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('mod.app.shell.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          el('p', { className: 'ehx-hub-muted', textContent: t('mod.app.shell.desc') }),
          el('div', { className: 'ehx-hub-mod-right' }, [clearBtn]),
        ]),
      ],
    }),
  ]);
}

function buildTagSuggestPanel(): HTMLElement {
  const ts = loadTagSuggestSettings();

  const chipsSwitch = switchControl({
    checked: ts.showChips,
    onChange: (checked) => {
      saveTagSuggestSettings({ showChips: checked });
      refreshTagSuggestUI();
    },
  });

  const ttlControl = segmented({
    value: String(ts.cacheTtlDays),
    options: [
      { value: '1', label: '1d' },
      { value: '7', label: '7d' },
      { value: '30', label: '30d' },
    ],
    onChange: (next) => {
      saveTagSuggestSettings({ cacheTtlDays: Number(next) || 1 });
    },
  });

  const clearCacheBtn = button({
    label: `${t('ts.clearCache')} (${getTagSuggestCacheSize()})`,
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      clearTagSuggestCache();
      clearCacheBtn.textContent = `${t('ts.clearCache')} (0)`;
      toast({ title: t('ts.cacheCleared'), variant: 'success' });
    },
  });

  const purgeExpiredBtn = button({
    label: 'Purge expired',
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      const removed = purgeExpiredTagSuggestCache();
      clearCacheBtn.textContent = `${t('ts.clearCache')} (${getTagSuggestCacheSize()})`;
      toast({ title: `Purged: ${removed}`, variant: 'success' });
    },
  });

  const DEFAULT_NS_COLORS: Record<string, string> = {
    female: '#f472b6',
    male: '#60a5fa',
    artist: '#fbbf24',
    group: '#fbbf24',
    parody: '#a78bfa',
    character: '#a78bfa',
    language: '#34d399',
    mixed: '#fb923c',
    other: '#a1a1aa',
  };

  const colorPickers = new Map<string, HTMLInputElement>();
  const colorGrid = el('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
      gap: '6px',
    },
  });

  for (const [ns, fallback] of Object.entries(DEFAULT_NS_COLORS)) {
    const picker = document.createElement('input');
    picker.type = 'color';
    picker.value = ts.colors[ns] ?? fallback;
    picker.style.cssText =
      'width:24px;height:24px;padding:0;border:1px solid var(--ehx-border);border-radius:4px;background:transparent;cursor:pointer;';
    picker.addEventListener('change', () => {
      const cur = loadTagSuggestSettings().colors;
      saveTagSuggestSettings({ colors: { ...cur, [ns]: picker.value } });
      refreshTagSuggestUI();
    });
    colorPickers.set(ns, picker);
    colorGrid.appendChild(
      el(
        'label',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            cursor: 'pointer',
          },
        },
        [picker, el('span', { textContent: ns })],
      ),
    );
  }

  const resetColorsBtn = button({
    label: 'Reset colors',
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      saveTagSuggestSettings({ colors: {} });
      for (const [ns, picker] of colorPickers) {
        picker.value = DEFAULT_NS_COLORS[ns] ?? '#a1a1aa';
      }
      refreshTagSuggestUI();
    },
  });

  const bmListWrap = el('div', { className: 'ehx-hub-bm-list' });
  const renderBookmarks = () => {
    bmListWrap.textContent = '';
    const items = listBookmarks();
    if (items.length === 0) {
      bmListWrap.appendChild(
        el('p', { className: 'ehx-hub-muted', textContent: t('ts.noBookmarks') }),
      );
      return;
    }
    for (const bm of items) {
      const label = bm.ns ? `${bm.ns}:${bm.tn}` : bm.tn;
      const delBtn = el('button', {
        type: 'button',
        className: 'ehx-hub-bm-del',
        textContent: '×',
        title: t('ts.unpin'),
        onClick: () => {
          toggleBookmark(bm.ns, bm.tn);
          renderBookmarks();
        },
      });
      bmListWrap.appendChild(
        el('span', { className: 'ehx-hub-bm-pill' }, [
          el('span', { textContent: label }),
          delBtn,
        ]),
      );
    }
  };
  renderBookmarks();

  const importArea = textarea({
    placeholder: '[{"ns":"female","tn":"mind control"}]',
    rows: 2,
  });

  const importBtn = button({
    label: t('tracker.import'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      const count = importBookmarksJson(importArea.value);
      if (count > 0) {
        importArea.value = '';
        renderBookmarks();
        toast({ title: `${t('tracker.imported')}: ${count}`, variant: 'success' });
      }
    },
  });

  const copyBtn = button({
    label: t('ts.copyBookmarks'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      gmCopy(exportBookmarksJson());
      toast({ title: t('common.copied'), variant: 'success' });
    },
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('mod.search.tagSuggest.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          settingRow({ label: t('ts.chipsToggle'), control: chipsSwitch }),
          settingRow({ label: t('ts.cacheTtl'), control: ttlControl }),
          el('div', { className: 'ehx-hub-mod-right' }, [purgeExpiredBtn, clearCacheBtn]),
        ]),
      ],
    }),
    card({
      title: 'Tag colors',
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          colorGrid,
          el('div', { className: 'ehx-hub-mod-right' }, [resetColorsBtn]),
        ]),
      ],
    }),
    card({
      title: t('ts.bookmarksManage'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          bmListWrap,
          el('div', { className: 'ehx-hub-block' }, [
            el('span', { className: 'ehx-hub-label', textContent: t('ts.importBookmarks') }),
            importArea,
          ]),
          el('div', { className: 'ehx-hub-mod-right' }, [copyBtn, importBtn]),
        ]),
      ],
    }),
  ]);
}

function buildTrackerPanel(): HTMLElement {
  const s = loadTrackerSettings();
  const apply = (patch: Partial<typeof s>) => {
    saveTrackerSettings(patch);
    refreshTrackerUI();
  };

  const minPages = input({
    type: 'number',
    value: String(s.minPages),
    className: 'ehx-hub-num',
    onChange: () => apply({ minPages: Math.max(0, Number.parseInt(minPages.value, 10) || 0) }),
  });
  const minRating = input({
    type: 'number',
    value: String(s.minRating),
    className: 'ehx-hub-num',
    onChange: () =>
      apply({ minRating: Math.max(0, Math.min(5, Number.parseFloat(minRating.value) || 0)) }),
  });
  minRating.setAttribute('step', '0.5');

  const titleRe = textarea({ value: s.titleRegex, rows: 2, onChange: () => apply({ titleRegex: titleRe.value }) });
  const uploaderRe = textarea({ value: s.uploaderRegex, rows: 2, onChange: () => apply({ uploaderRegex: uploaderRe.value }) });
  const tagRe = textarea({ value: s.tagRegex, rows: 2, onChange: () => apply({ tagRegex: tagRe.value }) });

  const importBox = textarea({ placeholder: 'Paste exported JSON...', rows: 2 });

  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('mod.gallery.tracker.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          settingRow({
            label: t('tracker.showBar'),
            control: switchControl({ checked: s.showBar, onChange: (v) => apply({ showBar: v }) }),
          }),
          settingRow({
            label: t('tracker.softHide'),
            control: switchControl({ checked: s.softHide, onChange: (v) => apply({ softHide: v }) }),
          }),
          settingRow({
            label: t('tracker.hideVisited'),
            control: switchControl({ checked: s.hideVisited, onChange: (v) => apply({ hideVisited: v }) }),
          }),
          settingRow({
            label: t('tracker.showHidden'),
            control: switchControl({ checked: s.showHidden, onChange: (v) => apply({ showHidden: v }) }),
          }),
          settingRow({
            label: t('tracker.showRelativeTime'),
            control: switchControl({
              checked: s.showRelativeTime,
              onChange: (v) => apply({ showRelativeTime: v }),
            }),
          }),
          settingRow({
            label: t('tracker.tagPreview'),
            control: switchControl({
              checked: s.tagPreviewOnHover,
              onChange: (v) => apply({ tagPreviewOnHover: v }),
            }),
          }),
          el('div', { className: 'ehx-hub-mod-right' }, [
            button({
              label: t('tracker.openHistory'),
              size: 'sm',
              variant: 'outline',
              onClick: () => openHistoryModal('visited'),
            }),
          ]),
        ]),
      ],
    }),
    card({
      title: t('settings.tab.filters'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          settingRow({
            label: t('tracker.filtersEnabled'),
            control: switchControl({
              checked: s.filtersEnabled,
              onChange: (v) => apply({ filtersEnabled: v }),
            }),
          }),
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({ label: t('tracker.minPages'), control: minPages }),
            settingRow({ label: t('tracker.minRating'), control: minRating }),
          ]),
          el('div', { className: 'ehx-hub-block' }, [
            el('span', { className: 'ehx-hub-label', textContent: t('tracker.titleRegex') }),
            titleRe,
          ]),
          el('div', { className: 'ehx-hub-block' }, [
            el('span', { className: 'ehx-hub-label', textContent: t('tracker.uploaderRegex') }),
            uploaderRe,
          ]),
          el('div', { className: 'ehx-hub-block' }, [
            el('span', { className: 'ehx-hub-label', textContent: t('tracker.tagRegex') }),
            tagRe,
            el('div', { className: 'ehx-hub-preset-chips' }, [
              el('span', { className: 'ehx-hub-muted', textContent: t('settings.regexExamples') }),
              ...(['ai generated', 'chinese', 'sample|wip'] as const).map((sample) =>
                el('button', {
                  type: 'button',
                  className: 'ehx-hub-preset-chip',
                  textContent: sample,
                  onClick: () => {
                    const cur = tagRe.value.trim();
                    tagRe.value = cur ? `${cur}\n${sample}` : sample;
                    tagRe.dispatchEvent(new Event('change'));
                  },
                }),
              ),
            ]),
          ]),
          el('div', { className: 'ehx-hub-block' }, [importBox]),
          el('div', { className: 'ehx-hub-mod-right' }, [
            button({
              label: t('tracker.export'),
              size: 'sm',
              variant: 'outline',
              onClick: () => {
                gmCopy(exportAllJson());
                toast({ title: t('common.copied'), variant: 'success' });
              },
            }),
            button({
              label: t('tracker.import'),
              size: 'sm',
              variant: 'outline',
              onClick: () => {
                const res = importAllJson(importBox.value);
                const total = res.visited + res.hidden + res.downloaded;
                importBox.value = '';
                refreshTrackerUI();
                toast({ title: `${t('tracker.imported')}: ${total}`, variant: 'success' });
              },
            }),
          ]),
        ]),
      ],
    }),
  ]);
}

function buildAutopagerPanel(): HTMLElement {
  const makeSelect = (
    value: string,
    options: ReadonlyArray<readonly [string, string]>,
    onChange: (val: string) => void,
  ) => {
    const sel = document.createElement('select');
    sel.className = 'ehx-hub-select';
    for (const [val, lbl] of options) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = lbl;
      sel.appendChild(opt);
    }
    sel.value = value;
    sel.addEventListener('change', () => onChange(sel.value));
    return sel;
  };

  const ap = loadAutopagerSettings();
  const maxPages = makeSelect(
    String(ap.maxPages),
    [
      ['0', 'Unlimited (0)'],
      ['3', '3 pages'],
      ['5', '5 pages'],
      ['10', '10 pages'],
      ['20', '20 pages'],
      ['50', '50 pages'],
    ],
    (val) => saveAutopagerSettings({ maxPages: Number.parseInt(val, 10) || 0 }),
  );
  const delayMs = makeSelect(
    String(ap.delayMs),
    [
      ['800', '800 ms (Fast)'],
      ['1500', '1500 ms (Default)'],
      ['2500', '2500 ms (Safe)'],
      ['4000', '4000 ms (Ultra Safe)'],
    ],
    (val) => saveAutopagerSettings({ delayMs: Number.parseInt(val, 10) || 1500 }),
  );

  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('mod.gallery.autopager.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          settingRow({
            label: t('ap.infiniteList'),
            control: switchControl({ checked: ap.infiniteList, onChange: (v) => saveAutopagerSettings({ infiniteList: v }) }),
          }),
          settingRow({
            label: t('ap.moreThumbs'),
            control: switchControl({ checked: ap.moreThumbs, onChange: (v) => saveAutopagerSettings({ moreThumbs: v }) }),
          }),
          settingRow({
            label: t('ap.commentPause'),
            control: switchControl({ checked: ap.commentPauseControl, onChange: (v) => saveAutopagerSettings({ commentPauseControl: v }) }),
          }),
          settingRow({
            label: t('ap.prefetchNext'),
            control: switchControl({ checked: ap.prefetchNext, onChange: (v) => saveAutopagerSettings({ prefetchNext: v }) }),
          }),
          settingRow({
            label: t('ap.liveUrl'),
            control: switchControl({ checked: ap.liveUrlUpdate, onChange: (v) => saveAutopagerSettings({ liveUrlUpdate: v }) }),
          }),
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({ label: t('ap.maxPages'), control: maxPages }),
            settingRow({ label: t('ap.delayMs'), control: delayMs }),
          ]),
          settingRow({
            label: t('settings.fullWidth'),
            control: switchControl({
              checked: ap.fullWidth,
              onChange: (v) => {
                saveAutopagerSettings({ fullWidth: v });
                applyPerkStyles();
              },
            }),
          }),
          settingRow({
            label: t('settings.adsBeGone'),
            control: switchControl({
              checked: ap.adsBeGone,
              onChange: (v) => {
                saveAutopagerSettings({ adsBeGone: v });
                applyPerkStyles();
              },
            }),
          }),
        ]),
      ],
    }),
  ]);
}

function buildEnhancerPanel(): HTMLElement {
  const s = loadEnhancerSettings();
  const tog = (key: keyof EnhancerSettings, label: string) =>
    settingRow({
      label,
      control: switchControl({
        checked: Boolean(s[key]),
        onChange: (checked) => {
          saveEnhancerSettings({ [key]: checked } as Partial<EnhancerSettings>);
        },
      }),
    });

  const delaySel = document.createElement('select');
  delaySel.className = 'ehx-hub-select';
  for (const [val, lbl] of [
    ['0', '0 ms (Instant)'],
    ['300', '300 ms'],
    ['600', '600 ms (Default)'],
    ['1000', '1000 ms'],
  ] as const) {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = lbl;
    delaySel.appendChild(opt);
  }
  delaySel.value = String(s.hoverPreviewDelayMs);
  delaySel.addEventListener('change', () => {
    saveEnhancerSettings({ hoverPreviewDelayMs: Number.parseInt(delaySel.value, 10) || 600 });
  });

  const hideUsers = input({
    type: 'text',
    value: s.commentHideUsers,
    placeholder: 'spammer1, bot2',
    onChange: () => saveEnhancerSettings({ commentHideUsers: hideUsers.value }),
  });
  const hideKeywords = input({
    type: 'text',
    value: s.commentHideKeywords,
    placeholder: 'promo, discord.gg',
    onChange: () => saveEnhancerSettings({ commentHideKeywords: hideKeywords.value }),
  });

  const enhExamples = el('div', { className: 'ehx-hub-example' }, [
    el('span', { className: 'ehx-hub-example-k', textContent: t('settings.example') }),
    el('div', { className: 'ehx-hub-preset-chips' }, [
      badge({ text: 'Masterwork · 12.4x', variant: 'success' }),
      badge({ text: 'mind control ⧉', variant: 'secondary' }),
      badge({ text: '.torrent · Magnet', variant: 'outline' }),
    ]),
  ]);

  return el('div', { className: 'ehx-hub-stack' }, [
    enhExamples,
    card({
      title: t('mod.gallery.enhancer.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          tog('quickFavorite', t('enh.quickFav')),
          tog('betterPopups', t('enh.betterPopups')),
          tog('copyMagnet', t('enh.copyMagnet')),
          tog('quickSingleTorrent', t('enh.quickTorrent')),
          tog('torrentTableActions', t('enh.torrentTableActions')),
          tog('alternativeRating', t('enh.altRating')),
          tog('galleryTagSearch', t('enh.galleryTagSearch')),
        ]),
      ],
    }),
    card({
      title: t('enh.hoverPreview'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          tog('thumbHoverPreview', t('enh.hoverPreview')),
          settingRow({ label: t('enh.hoverDelayMs'), control: delaySel }),
        ]),
      ],
    }),
    card({
      title: t('ap.comments'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          tog('commentUrlLinks', t('enh.commentLinks')),
          el('div', { className: 'ehx-hub-block' }, [
            el('span', { className: 'ehx-hub-label', textContent: t('enh.commentHideUsers') }),
            hideUsers,
          ]),
          el('div', { className: 'ehx-hub-block' }, [
            el('span', { className: 'ehx-hub-label', textContent: t('enh.commentHideKeywords') }),
            hideKeywords,
          ]),
        ]),
      ],
    }),
    card({
      title: t('settings.general'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          tog('japaneseTabTitle', t('enh.jpTitle')),
          tog('jumpButtons', t('enh.jumpButtons')),
          tog('openInNewTab', t('enh.openNewTab')),
          tog('improvedNavBar', t('enh.improvedNav')),
          tog('collectDawnReward', t('enh.dawnReward')),
          tog('keyboardNav', t('enh.keyNav')),
          tog('mpvEnhancer', t('enh.mpv')),
        ]),
      ],
    }),
  ]);
}

function buildReaderPanel(): HTMLElement {
  const s = loadReaderSettings();
  const tog = (key: keyof ReaderSettings, label: string) =>
    settingRow({
      label,
      control: switchControl({
        checked: Boolean(s[key]),
        onChange: (checked) => {
          (s as unknown as Record<string, unknown>)[key] = checked;
          saveReaderSettings({ [key]: checked } as Partial<ReaderSettings>);
        },
      }),
    });

  const modeSeg = segmented({
    value: s.viewMode,
    options: [
      { value: 'single', label: t('reader.modeSingle') },
      { value: 'double', label: t('reader.modeDouble') },
      { value: 'scroll-v', label: t('reader.modeScrollV') },
      { value: 'scroll-h', label: t('reader.modeScrollH') },
    ],
    onChange: (val) => {
      s.viewMode = val as ReaderViewMode;
      saveReaderSettings({ viewMode: s.viewMode });
    },
  });

  const wheelSeg = segmented({
    value: s.wheelAction,
    options: [
      { value: 'zoom', label: t('reader.wheelZoom') },
      { value: 'page', label: t('reader.wheelPage') },
    ],
    onChange: (val) => {
      s.wheelAction = val as ReaderWheelAction;
      saveReaderSettings({ wheelAction: s.wheelAction });
    },
  });

  const makeLangSelect = (value: string, blankLabel: string | null, onChange: (val: string) => void) => {
    const sel = document.createElement('select');
    sel.className = 'ehx-hub-select';
    sel.style.cssText =
      'height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;';
    if (blankLabel !== null) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = blankLabel;
      sel.appendChild(opt);
    }
    for (const l of TRANSLATION_LANGUAGES) {
      if (!l.code) continue;
      const opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = `${l.name} (${l.code})`;
      sel.appendChild(opt);
    }
    sel.value = value;
    sel.addEventListener('change', () => onChange(sel.value));
    return sel;
  };

  const targetLangSel = makeLangSelect(s.lensTargetLang, null, (val) => {
    s.lensTargetLang = val || 'ru';
    saveReaderSettings({ lensTargetLang: s.lensTargetLang });
  });
  const sourceLangSel = makeLangSelect(s.lensSourceLang, t('reader.opt.auto'), (val) => {
    s.lensSourceLang = val;
    saveReaderSettings({ lensSourceLang: val });
  });
  const ocrLangSel = makeLangSelect(s.lensOcrLang, t('reader.opt.auto'), (val) => {
    s.lensOcrLang = val;
    saveReaderSettings({ lensOcrLang: val });
  });

  const tileSeg = segmented({
    value: s.lensTileLongImages,
    options: [
      { value: 'auto', label: t('reader.opt.auto') },
      { value: 'off', label: t('reader.opt.off') },
    ],
    onChange: (val) => {
      s.lensTileLongImages = val as LensTileMode;
      saveReaderSettings({ lensTileLongImages: s.lensTileLongImages });
    },
  });

  const reflowSeg = segmented({
    value: s.lensReflowHorizontal,
    options: [
      { value: 'auto', label: t('reader.opt.auto') },
      { value: 'on', label: t('reader.opt.on') },
      { value: 'off', label: t('reader.opt.off') },
    ],
    onChange: (val) => {
      s.lensReflowHorizontal = val as LensReflowMode;
      saveReaderSettings({ lensReflowHorizontal: s.lensReflowHorizontal });
    },
  });

  const verticalSeg = segmented({
    value: s.lensVerticalText,
    options: [
      { value: 'auto', label: t('reader.opt.auto') },
      { value: 'keep', label: t('reader.opt.keep') },
      { value: 'horizontal', label: t('reader.opt.horizontal') },
    ],
    onChange: (val) => {
      s.lensVerticalText = val as LensVerticalMode;
      saveReaderSettings({ lensVerticalText: s.lensVerticalText });
    },
  });

  const alignSeg = segmented({
    value: s.lensTextAlign,
    options: [
      { value: 'auto', label: t('reader.opt.auto') },
      { value: 'left', label: t('reader.opt.left') },
      { value: 'center', label: t('reader.opt.center') },
      { value: 'right', label: t('reader.opt.right') },
    ],
    onChange: (val) => {
      s.lensTextAlign = val as LensTextAlign;
      saveReaderSettings({ lensTextAlign: s.lensTextAlign });
    },
  });

  const eraseSeg = segmented({
    value: s.lensEraseMode,
    options: [
      { value: 'patch', label: t('reader.lensErasePatch') },
      { value: 'hull', label: t('reader.lensEraseHull') },
    ],
    onChange: (val) => {
      s.lensEraseMode = val as LensEraseMode;
      saveReaderSettings({ lensEraseMode: s.lensEraseMode });
    },
  });

  const ssSeg = segmented({
    value: String(s.lensSupersample),
    options: [
      { value: '1', label: '1x' },
      { value: '2', label: '2x' },
      { value: '3', label: '3x' },
    ],
    onChange: (val) => {
      s.lensSupersample = Number(val) || 2;
      saveReaderSettings({ lensSupersample: s.lensSupersample });
    },
  });

  const makePresetSelect = (
    val: string,
    options: ReadonlyArray<readonly [string, string]>,
    onChange: (next: string) => void,
  ) => {
    const sel = document.createElement('select');
    sel.className = 'ehx-hub-select';
    for (const [v, lbl] of options) {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = lbl;
      sel.appendChild(opt);
    }
    sel.value = val;
    sel.addEventListener('change', () => onChange(sel.value));
    return sel;
  };

  // Live Manga Bubble Preview updated whenever any Lens display setting changes
  const bubblePreview = el('div', {
    className: 'ehx-hub-manga-bubble',
    textContent: t('settings.bubbleSample'),
  });
  const syncBubblePreview = () => {
    bubblePreview.style.fontFamily = s.lensFontFamily || 'system-ui, -apple-system, sans-serif';
    bubblePreview.style.fontWeight = String(s.lensFontWeight);
    bubblePreview.style.lineHeight = String(s.lensLineSpacing);
    bubblePreview.style.fontSize = `${Math.max(12, Math.min(22, s.lensMangaMinPx || 14))}px`;
    bubblePreview.style.color = s.lensTextColor || '#09090b';
    bubblePreview.style.background = s.lensFillColor || '#ffffff';
    bubblePreview.style.textAlign =
      s.lensTextAlign === 'auto' ? 'center' : s.lensTextAlign;
    const outlinePx = Math.max(0, Math.min(4, s.lensOutlineScale * 0.6));
    const oc = s.lensOutlineColor || '#ffffff';
    bubblePreview.style.textShadow =
      outlinePx > 0
        ? `${outlinePx}px 0 ${oc}, -${outlinePx}px 0 ${oc}, 0 ${outlinePx}px ${oc}, 0 -${outlinePx}px ${oc}`
        : 'none';
  };
  syncBubblePreview();

  const fontSel = makePresetSelect(
    s.lensFontFamily,
    [
      ['', 'System UI (Default)'],
      ['"Comic Sans MS", "CC Wild Words", cursive', 'Comic / Manga'],
      ['"Noto Sans", sans-serif', 'Noto Sans'],
      ['Inter, system-ui, sans-serif', 'Inter'],
      ['Roboto, sans-serif', 'Roboto'],
      ['Georgia, serif', 'Georgia (Serif)'],
      ['ui-monospace, monospace', 'Monospace'],
    ],
    (val) => {
      s.lensFontFamily = val;
      saveReaderSettings({ lensFontFamily: val });
      syncBubblePreview();
    },
  );

  const colorPair = (key: 'lensTextColor' | 'lensOutlineColor' | 'lensFillColor') => {
    const presets = ['', '#000000', '#ffffff', '#18181b', '#fefce8', '#facc15'];
    const wrap = el('div', { className: 'ehx-hub-swatch-row' });
    const btns: HTMLButtonElement[] = [];
    const syncChips = () => {
      btns.forEach((b) => {
        b.dataset.active = b.dataset.color === s[key] ? '1' : '0';
      });
    };
    for (const hex of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ehx-hub-color-chip';
      btn.dataset.color = hex;
      if (!hex) {
        btn.textContent = t('settings.auto');
      } else {
        btn.style.background = hex;
        btn.title = hex;
      }
      btn.addEventListener('click', () => {
        s[key] = hex;
        saveReaderSettings({ [key]: hex } as Partial<ReaderSettings>);
        syncChips();
        syncBubblePreview();
      });
      btns.push(btn);
      wrap.appendChild(btn);
    }
    syncChips();
    return wrap;
  };

  const clearLensBtn = button({
    label: t('reader.lensClearCache'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      void clearLensTranslationCache().then(() => {
        clearLensBtn.textContent = `${t('reader.lensClearCache')} (0, 0.0 MB)`;
        toast({
          title: t('reader.lensCacheCleared'),
          variant: 'success',
        });
      });
    },
  });
  void getLensCacheStats().then((stats) => {
    const mb = (stats.bytes / (1024 * 1024)).toFixed(1);
    clearLensBtn.textContent = `${t('reader.lensClearCache')} (${stats.entries}, ${mb} MB)`;
  });

  // Text translator (comments) card state
  const tx = loadTranslateSettings();
  const txProviderSel = document.createElement('select');
  txProviderSel.style.cssText =
    'height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--ehx-border);background:var(--ehx-background);color:var(--ehx-foreground);font-size:12px;';
  for (const p of ['google', 'yandex', 'lara', 'deeplfree', 'openai', 'gemini', 'deepl', 'none'] as TextTranslateProvider[]) {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p === 'none' ? 'Disabled' : p.toUpperCase();
    txProviderSel.appendChild(opt);
  }
  txProviderSel.value = tx.provider;

  const txLangSel = makeLangSelect(tx.language, null, (val) => {
    tx.language = val || 'ru';
    saveTranslateSettings({ language: tx.language });
  });

  const txFallbackSel = makePresetSelect(
    tx.fallbackOrder,
    [
      ['yandex,lara,deeplfree', 'Yandex → Lara → DeepL Free'],
      ['yandex', 'Yandex only'],
      ['google,yandex', 'Google → Yandex'],
      ['lara,deeplfree', 'Lara → DeepL Free'],
      ['', 'No fallback'],
    ],
    (val) => {
      tx.fallbackOrder = val;
      saveTranslateSettings({ fallbackOrder: val });
    },
  );

  const txOpenaiBase = input({
    value: tx.openaiBaseUrl,
    placeholder: 'https://api.openai.com/v1',
    onChange: () => saveTranslateSettings({ openaiBaseUrl: txOpenaiBase.value }),
  });
  const txOpenaiKey = input({
    type: 'password',
    value: tx.openaiApiKey,
    onChange: () => saveTranslateSettings({ openaiApiKey: txOpenaiKey.value }),
  });
  const txOpenaiModel = input({
    value: tx.openaiModel,
    placeholder: 'gpt-4o-mini',
    onChange: () => saveTranslateSettings({ openaiModel: txOpenaiModel.value }),
  });
  const txPresetSel = document.createElement('select');
  txPresetSel.style.cssText = txProviderSel.style.cssText;
  const blankPreset = document.createElement('option');
  blankPreset.value = '';
  blankPreset.textContent = 'Custom';
  txPresetSel.appendChild(blankPreset);
  for (const p of OPENAI_COMPATIBLE_PRESETS) {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    txPresetSel.appendChild(opt);
  }
  txPresetSel.addEventListener('change', () => {
    const found = OPENAI_COMPATIBLE_PRESETS.find((p) => p.id === txPresetSel.value);
    if (!found) return;
    txOpenaiBase.value = found.baseUrl;
    txOpenaiModel.value = found.model;
    saveTranslateSettings({ openaiBaseUrl: found.baseUrl, openaiModel: found.model });
  });

  const txGeminiKey = input({
    type: 'password',
    value: tx.geminiApiKey,
    onChange: () => saveTranslateSettings({ geminiApiKey: txGeminiKey.value }),
  });
  const txGeminiModel = input({
    value: tx.geminiModel,
    placeholder: 'gemini-2.5-flash',
    onChange: () => saveTranslateSettings({ geminiModel: txGeminiModel.value }),
  });
  const txDeeplKey = input({
    type: 'password',
    value: tx.deeplApiKey,
    onChange: () => saveTranslateSettings({ deeplApiKey: txDeeplKey.value }),
  });
  const txDeeplTier = segmented({
    value: tx.deeplTier,
    options: [
      { value: 'free', label: 'Free' },
      { value: 'pro', label: 'Pro' },
    ],
    onChange: (val) => {
      tx.deeplTier = val === 'pro' ? 'pro' : 'free';
      saveTranslateSettings({ deeplTier: tx.deeplTier });
    },
  });

  const openaiBox = el('div', { className: 'ehx-hub-stack' }, [
    settingRow({ label: t('tx.openaiPreset'), control: txPresetSel }),
    settingRow({ label: t('tx.baseUrl'), control: txOpenaiBase }),
    settingRow({ label: t('tx.apiKey'), control: txOpenaiKey }),
    settingRow({ label: t('tx.model'), control: txOpenaiModel }),
  ]);
  const geminiBox = el('div', { className: 'ehx-hub-stack' }, [
    settingRow({ label: t('tx.apiKey'), control: txGeminiKey }),
    settingRow({ label: t('tx.model'), control: txGeminiModel }),
  ]);
  const deeplBox = el('div', { className: 'ehx-hub-stack' }, [
    settingRow({ label: t('tx.apiKey'), control: txDeeplKey }),
    settingRow({ label: t('tx.deeplTier'), control: txDeeplTier }),
  ]);
  const syncTxBoxes = () => {
    const p = tx.provider;
    openaiBox.style.display = p === 'openai' ? '' : 'none';
    geminiBox.style.display = p === 'gemini' ? '' : 'none';
    deeplBox.style.display = p === 'deepl' ? '' : 'none';
  };
  txProviderSel.addEventListener('change', () => {
    tx.provider = txProviderSel.value as TextTranslateProvider;
    saveTranslateSettings({ provider: tx.provider });
    syncTxBoxes();
  });
  syncTxBoxes();

  const clearImageCacheBtn = button({
    label: t('reader.clearImageCache'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      void clearReaderImageCache().then(() => {
        clearImageCacheBtn.textContent = `${t('reader.clearImageCache')} (0, 0.0 MB)`;
        toast({
          title: t('reader.imageCacheCleared'),
          variant: 'success',
        });
      });
    },
  });
  void getReaderCacheStats().then((stats) => {
    const mb = (stats.bytes / (1024 * 1024)).toFixed(1);
    clearImageCacheBtn.textContent = `${t('reader.clearImageCache')} (${stats.count}, ${mb} MB)`;
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('mod.gallery.reader.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          settingRow({ label: t('reader.viewMode'), control: modeSeg }),
          settingRow({ label: t('reader.wheelAction'), control: wheelSeg }),
          el('div', { className: 'ehx-hub-two-col' }, [
            tog('interceptThumbs', t('reader.interceptThumbs')),
            tog('rtl', t('reader.rtl')),
            tog('firstPageSingle', t('reader.firstPageSingle')),
            tog('autoWideSingle', t('reader.autoWideSingle')),
            tog('prefetchNext', t('reader.prefetchNext')),
            tog('cacheImages', t('reader.cacheImages')),
            tog('showThumbnails', t('reader.showThumbnails')),
            tog('animations', t('reader.animations')),
          ]),
          el('p', {
            className: 'ehx-hub-muted',
            textContent: t('reader.safePrefetchNote'),
          }),
          el('div', { className: 'ehx-hub-mod-right' }, [clearImageCacheBtn]),
        ]),
      ],
    }),
    card({
      title: t('reader.lensTitle'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          el('div', { className: 'ehx-hub-example' }, [
            el('span', { className: 'ehx-hub-example-k', textContent: t('settings.bubblePreview') }),
            bubblePreview,
          ]),
          el('div', { className: 'ehx-hub-two-col' }, [
            tog('lensEnabled', t('reader.lensEnabled')),
            tog('lensMangaMode', t('reader.lensMangaMode')),
            tog('lensBubbleShape', t('reader.lensBubbleShape')),
            tog('lensFitToBox', t('reader.lensFitToBox')),
            tog('lensKeepMinSize', t('reader.lensKeepMinSize')),
            tog('lensDrawBackground', t('reader.lensDrawBackground')),
            tog('lensPersistCache', t('reader.lensPersistCache')),
          ]),
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({ label: t('reader.lensTargetLang'), control: targetLangSel }),
            settingRow({ label: t('reader.lensSourceLang'), control: sourceLangSel }),
            settingRow({ label: t('reader.lensOcrLang'), control: ocrLangSel }),
            settingRow({ label: t('reader.lensTileLongImages'), control: tileSeg }),
          ]),
          settingRow({ label: t('reader.lensReflowHorizontal'), control: reflowSeg }),
          settingRow({ label: t('reader.lensVerticalText'), control: verticalSeg }),
          settingRow({ label: t('reader.lensTextAlign'), control: alignSeg }),
          settingRow({ label: t('reader.lensEraseMode'), control: eraseSeg }),
          settingRow({ label: t('reader.lensSupersample'), control: ssSeg }),
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({
              label: t('reader.lensMangaBoxGrowth'),
              control: makePresetSelect(
                String(s.lensMangaBoxGrowth),
                [
                  ['1', '1.0x (Exact)'],
                  ['1.25', '1.25x'],
                  ['1.45', '1.45x (Default)'],
                  ['1.7', '1.7x (Wide)'],
                  ['2', '2.0x (Max)'],
                ],
                (v) => {
                  s.lensMangaBoxGrowth = Number(v);
                  saveReaderSettings({ lensMangaBoxGrowth: s.lensMangaBoxGrowth });
                },
              ),
            }),
            settingRow({
              label: t('reader.lensMangaMinPx'),
              control: makePresetSelect(
                String(s.lensMangaMinPx),
                [
                  ['0', 'Off (0px)'],
                  ['12', '12 px'],
                  ['14', '14 px (Default)'],
                  ['16', '16 px'],
                  ['18', '18 px'],
                  ['22', '22 px'],
                ],
                (v) => {
                  s.lensMangaMinPx = Number(v);
                  saveReaderSettings({ lensMangaMinPx: s.lensMangaMinPx });
                  syncBubblePreview();
                },
              ),
            }),
            settingRow({
              label: t('reader.lensLineSpacing'),
              control: makePresetSelect(
                String(s.lensLineSpacing),
                [
                  ['1', '1.0x (Tight)'],
                  ['1.15', '1.15x'],
                  ['1.25', '1.25x (Default)'],
                  ['1.4', '1.4x (Loose)'],
                  ['1.6', '1.6x'],
                ],
                (v) => {
                  s.lensLineSpacing = Number(v);
                  saveReaderSettings({ lensLineSpacing: s.lensLineSpacing });
                  syncBubblePreview();
                },
              ),
            }),
            settingRow({
              label: t('reader.lensHullPadding'),
              control: makePresetSelect(
                String(s.lensHullPadding),
                [
                  ['0.2', '0.2 (Tight)'],
                  ['0.45', '0.45 (Default)'],
                  ['0.75', '0.75 (Wide)'],
                  ['1.1', '1.1 (Full)'],
                ],
                (v) => {
                  s.lensHullPadding = Number(v);
                  saveReaderSettings({ lensHullPadding: s.lensHullPadding });
                },
              ),
            }),
            settingRow({
              label: t('reader.lensPatchPadding'),
              control: makePresetSelect(
                String(s.lensPatchPadding),
                [
                  ['0.8', '0.8x'],
                  ['1', '1.0x (Default)'],
                  ['1.3', '1.3x'],
                  ['1.6', '1.6x'],
                  ['2', '2.0x'],
                ],
                (v) => {
                  s.lensPatchPadding = Number(v);
                  saveReaderSettings({ lensPatchPadding: s.lensPatchPadding });
                },
              ),
            }),
            settingRow({
              label: t('reader.lensOutlineScale'),
              control: makePresetSelect(
                String(s.lensOutlineScale),
                [
                  ['0', 'Off (0x)'],
                  ['0.5', '0.5x (Subtle)'],
                  ['1', '1.0x (Default)'],
                  ['2', '2.0x (Bold)'],
                  ['3.5', '3.5x (Heavy)'],
                ],
                (v) => {
                  s.lensOutlineScale = Number(v);
                  saveReaderSettings({ lensOutlineScale: s.lensOutlineScale });
                  syncBubblePreview();
                },
              ),
            }),
            settingRow({
              label: t('reader.lensMinReadablePx'),
              control: makePresetSelect(
                String(s.lensMinReadablePx),
                [
                  ['0', 'Off (0px)'],
                  ['10', '10 px'],
                  ['12', '12 px (Default)'],
                  ['14', '14 px'],
                  ['16', '16 px'],
                  ['20', '20 px'],
                ],
                (v) => {
                  s.lensMinReadablePx = Number(v);
                  saveReaderSettings({ lensMinReadablePx: s.lensMinReadablePx });
                },
              ),
            }),
            settingRow({
              label: t('reader.lensFontWeight'),
              control: makePresetSelect(
                String(s.lensFontWeight),
                [
                  ['300', '300 (Light)'],
                  ['400', '400 (Regular)'],
                  ['500', '500 (Medium)'],
                  ['600', '600 (Semibold)'],
                  ['700', '700 (Bold)'],
                  ['800', '800 (Extrabold)'],
                ],
                (v) => {
                  s.lensFontWeight = Number(v);
                  saveReaderSettings({ lensFontWeight: s.lensFontWeight });
                  syncBubblePreview();
                },
              ),
            }),
            settingRow({
              label: t('reader.lensJpegQuality'),
              control: makePresetSelect(
                String(s.lensJpegQuality),
                [
                  ['0.4', '0.4 (Fast)'],
                  ['0.6', '0.6 (Balanced)'],
                  ['0.8', '0.8 (High)'],
                  ['0.95', '0.95 (Max)'],
                ],
                (v) => {
                  s.lensJpegQuality = Number(v);
                  saveReaderSettings({ lensJpegQuality: s.lensJpegQuality });
                },
              ),
            }),
            settingRow({
              label: t('reader.lensMaxSide'),
              control: makePresetSelect(
                String(s.lensMaxSide),
                [
                  ['1200', '1200 px (Fast)'],
                  ['1600', '1600 px (Default)'],
                  ['2400', '2400 px (HD)'],
                  ['4000', '4000 px (Max)'],
                ],
                (v) => {
                  s.lensMaxSide = Number(v);
                  saveReaderSettings({ lensMaxSide: s.lensMaxSide });
                },
              ),
            }),
          ]),
          settingRow({ label: t('reader.lensFontFamily'), control: fontSel }),
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({ label: t('reader.lensTextColor'), control: colorPair('lensTextColor') }),
            settingRow({ label: t('reader.lensOutlineColor'), control: colorPair('lensOutlineColor') }),
            settingRow({ label: t('reader.lensFillColor'), control: colorPair('lensFillColor') }),
          ]),
          el('div', { className: 'ehx-hub-mod-right' }, [
            button({
              label: t('reader.lensResetDefaults'),
              variant: 'outline',
              size: 'sm',
              onClick: () => {
                Object.assign(s, LENS_RENDER_DEFAULTS);
                saveReaderSettings({ ...LENS_RENDER_DEFAULTS });
                syncBubblePreview();
                toast({ title: t('reader.lensResetDefaults'), variant: 'success' });
              },
            }),
            clearLensBtn,
          ]),
        ]),
      ],
    }),
    card({
      title: t('tx.title'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({ label: t('tx.provider'), control: txProviderSel }),
            settingRow({ label: t('tx.language'), control: txLangSel }),
          ]),
          settingRow({
            label: t('tx.fallback'),
            control: switchControl({
              checked: tx.fallback,
              onChange: (checked) => {
                tx.fallback = checked;
                saveTranslateSettings({ fallback: checked });
              },
            }),
          }),
          settingRow({ label: t('tx.fallbackOrder'), control: txFallbackSel }),
          openaiBox,
          geminiBox,
          deeplBox,
        ]),
      ],
    }),
  ]);
}

function buildFavExportPanel(): HTMLElement {
  const onFavPage = detectPage() === 'favorites';
  return el('div', { className: 'ehx-hub-stack' }, [
    card({
      title: t('mod.favorites.export.name'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          el('p', { className: 'ehx-hub-muted', textContent: t('mod.favorites.export.desc') }),
          onFavPage
            ? el('div', { className: 'ehx-hub-mod-right' }, [
                button({
                  label: t('fav.exportBtn'),
                  variant: 'default',
                  size: 'sm',
                  onClick: () => {
                    closeSettingsHub();
                    openFavExportModal();
                  },
                }),
              ])
            : el('p', {
                className: 'ehx-hub-muted',
                textContent: 'Open /favorites.php to launch the exporter.',
              }),
        ]),
      ],
    }),
  ]);
}

function buildNavItems(refs: SyncRefs): SideNavNode[] {
  const items: SideNavNode[] = [
    {
      value: 'general',
      label: t('settings.tab.general'),
      content: () => buildGeneralPanel(refs),
    },
  ];

  if (isModuleEnabled(SHADCN_MODULE_ID)) {
    items.push({
      value: 'appearance',
      label: t('settings.tab.appearance'),
      content: () => buildAppearancePanel(),
    });
  }
  if (isModuleEnabled(SHELL_MODULE_ID)) {
    items.push({
      value: 'shell',
      label: t('settings.tab.shell'),
      content: () => buildShellPanel(),
    });
  }
  if (isModuleEnabled('search.tagSuggest')) {
    items.push({
      value: 'tagSuggest',
      label: t('settings.tab.tagSuggest'),
      content: () => buildTagSuggestPanel(),
    });
  }
  if (isModuleEnabled('gallery.tracker')) {
    items.push({
      value: 'tracker',
      label: t('settings.tab.tracker'),
      content: () => buildTrackerPanel(),
    });
  }
  if (isModuleEnabled('gallery.autopager')) {
    items.push({
      value: 'autopager',
      label: t('settings.tab.autopager'),
      content: () => buildAutopagerPanel(),
    });
  }
  if (isModuleEnabled('gallery.enhancer')) {
    items.push({
      value: 'enhancer',
      label: t('settings.tab.enhancer'),
      content: () => buildEnhancerPanel(),
    });
  }
  if (isModuleEnabled(READER_MODULE_ID)) {
    items.push({
      value: 'reader',
      label: t('settings.tab.reader'),
      content: () => buildReaderPanel(),
    });
  }
  if (isModuleEnabled('favorites.export')) {
    items.push({
      value: 'favExport',
      label: t('settings.tab.favExport'),
      content: () => buildFavExportPanel(),
    });
  }

  return items;
}

export function closeSettingsHub(): void {
  if (!activeDialog) return;
  const d = activeDialog;
  activeDialog = null;
  activeTabs?.destroy();
  activeTabs = null;
  unsubRegistry?.();
  unsubRegistry = null;
  unsubRateLimit?.();
  unsubRateLimit = null;
  unsubLang?.();
  unsubLang = null;
  unsubCtrl?.();
  unsubCtrl = null;
  d.close();
}

export function openSettingsHub(initialTab?: SettingsTab): void {
  addKitStyles('ehx-settings-hub', SETTINGS_CSS);
  const targetTab = normalizeTab(initialTab);

  if (activeDialog) {
    activeTabs?.select(targetTab, false);
    return;
  }

  notifySurfaceOpen('settings-hub');

  const refs: SyncRefs = {};
  const mountTabs = (selected: string, container: HTMLElement) => {
    activeTabs?.destroy();
    const items = buildNavItems(refs);
    const hasSelected = items.some((n) => n.type !== 'group' && n.type !== 'separator' && n.value === selected);
    const nextVal = hasSelected ? selected : 'general';
    const handle = sideTabs({
      items,
      value: nextVal,
      className: 'ehx-hub-sidetabs',
      titles: true,
    });
    activeTabs = handle;
    container.replaceChildren(handle.element);
  };

  const bodyWrap = el('div', {});
  mountTabs(targetTab, bodyWrap);

  const handle = dialog({
    title: t('settings.title'),
    className: 'ehx-hub-dialog',
    content: bodyWrap,
    onClose: () => {
      activeDialog = null;
      activeTabs?.destroy();
      activeTabs = null;
      unsubRegistry?.();
      unsubRegistry = null;
      unsubRateLimit?.();
      unsubRateLimit = null;
      unsubLang?.();
      unsubLang = null;
      unsubCtrl?.();
      unsubCtrl = null;
    },
  });
  activeDialog = handle;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Control' || e.ctrlKey) {
      bodyWrap.classList.add('ehx-hub-ctrl-mode');
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    if (!e.ctrlKey) {
      bodyWrap.classList.remove('ehx-hub-ctrl-mode');
    }
  };
  const onBlur = () => {
    bodyWrap.classList.remove('ehx-hub-ctrl-mode');
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  unsubCtrl = () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('blur', onBlur);
    bodyWrap.classList.remove('ehx-hub-ctrl-mode');
  };

  const scheduleRebuild = () => {
    if (rebuildScheduled || !activeDialog) return;
    rebuildScheduled = true;
    queueMicrotask(() => {
      rebuildScheduled = false;
      if (!activeDialog) return;
      const cur = activeTabs?.value() || 'general';
      mountTabs(cur, bodyWrap);
    });
  };

  unsubRegistry = onRegistryChange(scheduleRebuild);
  unsubLang = onLanguageChange(scheduleRebuild);
  unsubRateLimit = onRateLimitChange(() => refs.updateAntibanStatus?.());

  handle.open();
}

registerSurface('settings-hub', closeSettingsHub);

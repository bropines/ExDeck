import {
  addKitStyles,
  badge,
  button,
  card,
  dialog,
  el,
  paletteSwatch,
  segmented,
  setSwitch,
  settingRow,
  switchControl,
  tabs,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import { gmCopy } from '@/core/gm';
import {
  isModuleEnabled,
  listModules,
  onRegistryChange,
  setModuleEnabled,
} from '@/core/registry';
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
import {
  clearTagSuggestCache,
  exportBookmarksJson,
  getTagSuggestCacheSize,
  loadTagSuggestSettings,
  refreshTagSuggestUI,
  saveTagSuggestSettings,
} from '@/modules/tagSuggest';

const SETTINGS_CSS = `
.__P__-hub-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.__P__-hub-disabled {
  opacity: 0.45;
  pointer-events: none;
  transition: opacity 150ms ease;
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

.__P__-hub-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
}

@media (max-width: 520px) {
  .__P__-hub-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.__P__-hub-tile {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  height: auto;
  min-height: 50px;
  padding: 7px 8px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.25;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
  text-align: left;
  min-width: 0;
  overflow: visible;
}

.__P__-hub-tile--accent {
  flex-direction: row;
  align-items: center;
  min-height: 30px;
  gap: 7px;
  padding: 6px 8px;
}

.__P__-hub-tile > :first-child {
  height: 16px;
  flex-shrink: 0;
}

.__P__-hub-tile--accent > :first-child {
  height: 12px;
}

.__P__-hub-tile-label {
  display: block;
  width: 100%;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.__P__-hub-tile:hover {
  background: var(--__P__-accent);
}

.__P__-hub-tile[aria-checked="true"] {
  border-color: var(--__P__-primary);
  box-shadow: 0 0 0 1px var(--__P__-primary);
}

.__P__-hub-dot {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}

.__P__-hub-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--__P__-radius);
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
}

.__P__-hub-preview-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.__P__-hub-preview-link {
  font-size: 12px;
  font-weight: 600;
  color: var(--__P__-link, var(--__P__-primary));
}

.__P__-hub-preview-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 10px;
  border-radius: var(--__P__-radius);
  background: var(--__P__-primary);
  color: var(--__P__-primary-foreground);
  font-size: 11px;
  font-weight: 500;
  flex-shrink: 0;
}

.__P__-hub-mod-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 10px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-hub-mod-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.__P__-hub-mod-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-foreground);
}

.__P__-hub-mod-desc {
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.__P__-hub-mod-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.__P__-hub-version {
  margin-right: auto;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  font-variant-numeric: tabular-nums;
}
`;

let activeDialog: DialogHandle | null = null;

registerSurface('settings-hub', () => {
  activeDialog?.close();
});

interface HubSyncRefs {
  masterSwitch: HTMLButtonElement | null;
  themeControlsWrap: HTMLElement | null;
  moduleRows: Map<
    string,
    { sw: HTMLButtonElement; badgeEl: HTMLSpanElement }
  >;
}

function updateModuleBadge(badgeEl: HTMLSpanElement, enabled: boolean): void {
  badgeEl.textContent = enabled
    ? t('settings.modules.active')
    : t('settings.modules.off');
  badgeEl.className = `ehx-ui-badge ehx-ui-badge--${enabled ? 'success' : 'outline'}`;
}

function buildAppearanceTab(refs: HubSyncRefs): HTMLElement {
  const settings = loadShadcnSettings();
  const uiEnabled = isModuleEnabled(SHADCN_MODULE_ID);

  let themeControlsWrap: HTMLElement | null = null;
  let themeAccentDot: HTMLElement | null = null;

  const masterSwitch = switchControl({
    checked: uiEnabled,
    onChange: (checked) => {
      setModuleEnabled(SHADCN_MODULE_ID, checked);
      themeControlsWrap?.classList.toggle('ehx-hub-disabled', !checked);
    },
  });

  const previewStrip = el('div', { className: 'ehx-hub-preview' }, [
    el('div', { className: 'ehx-hub-preview-left' }, [
      el('span', { className: 'ehx-hub-preview-link' }, [
        t('settings.preview.title'),
      ]),
      badge({ text: t('settings.preview.tag'), variant: 'secondary' }),
    ]),
    el('span', { className: 'ehx-hub-preview-btn' }, [
      t('settings.preview.btn'),
    ]),
  ]);

  const presetTileMap = new Map<ShadcnPresetId, HTMLButtonElement>();
  const presetTiles = el(
    'div',
    { className: 'ehx-hub-grid', role: 'radiogroup' },
    SHADCN_PRESET_IDS.map((id: ShadcnPresetId) => {
      const theme = SHADCN_THEMES[id];
      const swatch = paletteSwatch({
        bg: theme.bg,
        surface: theme.surface,
        accent: theme.accent,
      });
      const tile = el(
        'button',
        {
          type: 'button',
          className: 'ehx-hub-tile',
          onClick: () => {
            saveShadcnSettings({ preset: id });
            for (const [tileId, node] of presetTileMap) {
              node.setAttribute('aria-checked', String(tileId === id));
            }
            if (themeAccentDot) {
              themeAccentDot.style.backgroundColor = SHADCN_THEMES[id].accent;
            }
          },
        },
        [swatch, el('span', { className: 'ehx-hub-tile-label' }, [theme.label])],
      );
      tile.setAttribute('role', 'radio');
      tile.setAttribute('aria-checked', String(settings.preset === id));
      presetTileMap.set(id, tile);
      return tile;
    }),
  );

  const accentTileMap = new Map<ShadcnAccentId, HTMLButtonElement>();
  const accentTiles = el(
    'div',
    { className: 'ehx-hub-grid', role: 'radiogroup' },
    SHADCN_ACCENT_IDS.map((id: ShadcnAccentId) => {
      const dot = el('span', { className: 'ehx-hub-dot' });
      const colour =
        id === 'theme'
          ? SHADCN_THEMES[settings.preset].accent
          : id === 'zinc'
            ? '#e4e4e7'
            : SHADCN_ACCENT_COLOURS[id];
      dot.style.backgroundColor = colour;
      if (id === 'theme') themeAccentDot = dot;

      const tile = el(
        'button',
        {
          type: 'button',
          className: 'ehx-hub-tile ehx-hub-tile--accent',
          onClick: () => {
            saveShadcnSettings({ accent: id });
            for (const [tileId, node] of accentTileMap) {
              node.setAttribute('aria-checked', String(tileId === id));
            }
          },
        },
        [
          dot,
          el('span', { className: 'ehx-hub-tile-label' }, [
            t(`settings.accent.${id}`),
          ]),
        ],
      );
      tile.setAttribute('role', 'radio');
      tile.setAttribute('aria-checked', String(settings.accent === id));
      accentTileMap.set(id, tile);
      return tile;
    }),
  );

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

  const dockPosControl = segmented({
    value: getDockPosition(),
    size: 'sm',
    fullWidth: true,
    options: (['br', 'bl', 'tr', 'tl'] as const).map((pos) => ({
      value: pos,
      label: t(`settings.dockPos.${pos}`),
    })),
    onChange: (next) => {
      setDockPosition(next as DockPosition);
      getAuthPanel()?.rerender();
    },
  });

  themeControlsWrap = el(
    'div',
    {
      className: uiEnabled
        ? 'ehx-hub-stack'
        : 'ehx-hub-stack ehx-hub-disabled',
    },
    [
      previewStrip,
      el('div', { className: 'ehx-hub-block' }, [
        el('div', { className: 'ehx-hub-label' }, [t('settings.shadcn.preset')]),
        presetTiles,
      ]),
      el('div', { className: 'ehx-hub-block' }, [
        el('div', { className: 'ehx-hub-label' }, [t('settings.shadcn.accent')]),
        accentTiles,
      ]),
      settingRow({
        label: t('settings.shadcn.radius'),
        control: radiusControl,
      }),
    ],
  );

  refs.masterSwitch = masterSwitch;
  refs.themeControlsWrap = themeControlsWrap;

  const mainCard = card({
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({
          label: t('settings.shadcn.enable'),
          control: masterSwitch,
        }),
        themeControlsWrap,
        el('div', { className: 'ehx-hub-block' }, [
          el('div', { className: 'ehx-hub-label' }, [t('settings.dockPos')]),
          dockPosControl,
        ]),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [mainCard]);
}

function buildModulesTab(refs: HubSyncRefs): HTMLElement {
  refs.moduleRows.clear();
  const mods = listModules();

  const modRows = mods.map((m) => {
    const info = el('div', { className: 'ehx-hub-mod-info' }, [
      el('span', { className: 'ehx-hub-mod-name' }, [m.name]),
      m.description
        ? el('span', { className: 'ehx-hub-mod-desc' }, [m.description])
        : null,
    ]);

    if (m.locked) {
      const coreBadge = badge({
        text: t('settings.modules.locked'),
        variant: 'secondary',
      });
      return el('div', { className: 'ehx-hub-mod-row' }, [
        info,
        el('div', { className: 'ehx-hub-mod-right' }, [coreBadge]),
      ]);
    }

    const statusBadge = badge({
      text: m.enabled ? t('settings.modules.active') : t('settings.modules.off'),
      variant: m.enabled ? 'success' : 'outline',
    });

    const sw = switchControl({
      checked: m.enabled,
      onChange: (checked) => {
        setModuleEnabled(m.id, checked);
        updateModuleBadge(statusBadge, checked);
      },
    });

    refs.moduleRows.set(m.id, { sw, badgeEl: statusBadge });

    return el('div', { className: 'ehx-hub-mod-row' }, [
      info,
      el('div', { className: 'ehx-hub-mod-right' }, [statusBadge, sw]),
    ]);
  });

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

  const updateBtn = button({
    label: t('settings.updates.check'),
    variant: 'outline',
    size: 'sm',
    onClick: async () => {
      const info = await checkForUpdates(true);
      if (!info) {
        toast({ title: t('common.updateFailed'), variant: 'destructive' });
      } else if (info.hasUpdate) {
        toast({
          title: `${t('common.updateAvailable')} v${info.latestVersion}`,
          variant: 'warning',
          action: {
            label: t('common.install'),
            onClick: () =>
              window.open(info.downloadUrl, '_blank', 'noopener,noreferrer'),
          },
        });
      } else {
        toast({
          title: `${t('common.upToDate')}: v${info.currentVersion}`,
          variant: 'success',
        });
      }
    },
  });

  const modsCard = card({
    content: [el('div', { className: 'ehx-hub-stack' }, modRows)],
  });

  const tsSettings = loadTagSuggestSettings();
  const chipsSwitch = switchControl({
    checked: tsSettings.showChips,
    onChange: (checked) => {
      saveTagSuggestSettings({ showChips: checked });
      refreshTagSuggestUI();
    },
  });

  const ttlControl = segmented({
    value: String(tsSettings.cacheTtlDays),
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

  const copyBookmarksBtn = button({
    label: t('ts.copyBookmarks'),
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      gmCopy(exportBookmarksJson());
      toast({ title: t('common.copied'), variant: 'success' });
    },
  });

  const tagSuggestCard = card({
    title: t('mod.search.tagSuggest.name'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({ label: t('ts.chipsToggle'), control: chipsSwitch }),
        settingRow({ label: t('ts.cacheTtl'), control: ttlControl }),
        el('div', { className: 'ehx-hub-mod-right' }, [
          clearCacheBtn,
          copyBookmarksBtn,
        ]),
      ]),
    ],
  });

  const generalCard = card({
    title: t('settings.general'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({ label: t('common.language'), control: langControl }),
        settingRow({
          label: t('settings.updates.check'),
          control: updateBtn,
        }),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    modsCard,
    tagSuggestCard,
    generalCard,
  ]);
}

export function openSettingsHub(
  initialTab: 'appearance' | 'modules' = 'appearance',
): void {
  addKitStyles('ehx-settings-hub', SETTINGS_CSS);
  notifySurfaceOpen('settings-hub');

  if (activeDialog?.isOpen()) {
    activeDialog.close();
  }

  let currentTab: 'appearance' | 'modules' = initialTab;
  let unsubRegistry: (() => void) | null = null;
  let unsubLang: (() => void) | null = null;

  const refs: HubSyncRefs = {
    masterSwitch: null,
    themeControlsWrap: null,
    moduleRows: new Map(),
  };

  function buildTabs(): HTMLElement {
    refs.masterSwitch = null;
    refs.themeControlsWrap = null;
    refs.moduleRows.clear();

    return tabs({
      value: currentTab,
      onChange: (val) => {
        currentTab = val === 'modules' ? 'modules' : 'appearance';
      },
      items: [
        {
          value: 'appearance',
          label: t('settings.tab.appearance'),
          content: () => buildAppearanceTab(refs),
        },
        {
          value: 'modules',
          label: t('settings.tab.modules'),
          content: () => buildModulesTab(refs),
        },
      ],
    });
  }

  const versionEl = el('span', { className: 'ehx-hub-version' }, [
    `v${__EHX_VERSION__}`,
  ]);
  const closeBtn = button({
    label: t('common.close'),
    variant: 'secondary',
    size: 'sm',
    onClick: () => activeDialog?.close(),
  });

  activeDialog = dialog({
    title: t('settings.title'),
    size: 'lg',
    content: () => [buildTabs()],
    footer: [versionEl, closeBtn],
    onClose: () => {
      unsubRegistry?.();
      unsubRegistry = null;
      unsubLang?.();
      unsubLang = null;
      activeDialog = null;
    },
  });

  activeDialog.open();

  unsubRegistry = onRegistryChange(() => {
    if (!activeDialog?.isOpen()) return;
    const uiEnabled = isModuleEnabled(SHADCN_MODULE_ID);
    if (refs.masterSwitch && refs.masterSwitch.isConnected) {
      setSwitch(refs.masterSwitch, uiEnabled);
    }
    if (refs.themeControlsWrap && refs.themeControlsWrap.isConnected) {
      refs.themeControlsWrap.classList.toggle('ehx-hub-disabled', !uiEnabled);
    }
    for (const [id, row] of refs.moduleRows) {
      if (!row.sw.isConnected) continue;
      const enabled = isModuleEnabled(id);
      setSwitch(row.sw, enabled);
      updateModuleBadge(row.badgeEl, enabled);
    }
  });

  unsubLang = onLanguageChange(() => {
    if (!activeDialog?.isOpen()) return;
    const titleEl = activeDialog.element.querySelector('.ehx-ui-dialog__title');
    if (titleEl) titleEl.textContent = t('settings.title');
    const xBtn = activeDialog.element.querySelector('.ehx-ui-dialog__close');
    if (xBtn) xBtn.setAttribute('aria-label', t('common.close'));
    closeBtn.textContent = t('common.close');
    activeDialog.body.replaceChildren(buildTabs());
  });
}

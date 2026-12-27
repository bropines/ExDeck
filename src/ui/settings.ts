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
  setSwitch,
  settingRow,
  switchControl,
  tabs,
  textarea,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import { gmCopy } from '@/core/gm';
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
import {
  exportAllJson,
  importAllJson,
  loadTrackerSettings,
  openHistoryModal,
  refreshTrackerUI,
  saveTrackerSettings,
} from '@/modules/tracker';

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

.__P__-hub-grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  width: 100%;
}

@media (max-width: 520px) {
  .__P__-hub-grid,
  .__P__-hub-grid2 {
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
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.__P__-hub-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
}

.__P__-hub-num {
  width: 84px;
  height: 28px;
  font-size: 12px;
}

.__P__-hub-version {
  margin-right: auto;
  font-size: 11px;
  color: var(--__P__-muted-foreground);
  font-variant-numeric: tabular-nums;
}
`;

export type SettingsTabId = 'appearance' | 'modules' | 'filters' | 'tools';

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
  updateAntibanStatus: (() => void) | null;
}

function updateModuleBadge(badgeEl: HTMLSpanElement, enabled: boolean): void {
  badgeEl.textContent = enabled
    ? t('settings.modules.active')
    : t('settings.modules.off');
  badgeEl.className = `ehx-ui-badge ehx-ui-badge--${enabled ? 'success' : 'outline'}`;
}

function buildAppearanceTab(refs: HubSyncRefs): HTMLElement {
  const settings = loadShadcnSettings();
  const apSettings = loadAutopagerSettings();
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
    { className: 'ehx-hub-grid' },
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
  presetTiles.setAttribute('role', 'radiogroup');

  const accentTileMap = new Map<ShadcnAccentId, HTMLButtonElement>();
  const accentTiles = el(
    'div',
    { className: 'ehx-hub-grid' },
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
  accentTiles.setAttribute('role', 'radiogroup');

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

  const fullWidthSwitch = switchControl({
    checked: apSettings.fullWidth,
    onChange: (checked) => {
      saveAutopagerSettings({ fullWidth: checked });
      applyPerkStyles();
    },
  });

  const abgSwitch = switchControl({
    checked: apSettings.adsBeGone,
    onChange: (checked) => {
      saveAutopagerSettings({ adsBeGone: checked });
      applyPerkStyles();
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
        settingRow({
          label: t('settings.fullWidth'),
          control: fullWidthSwitch,
        }),
        settingRow({
          label: t('settings.adsBeGone'),
          control: abgSwitch,
        }),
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

  const generalCard = card({
    title: t('settings.general'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({ label: t('common.language'), control: langControl }),
        settingRow({ label: t('settings.updates.check'), control: updateBtn }),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [modsCard, generalCard]);
}

function buildFiltersTab(): HTMLElement {
  const s = loadTrackerSettings();

  const swFilters = switchControl({
    checked: s.filtersEnabled,
    onChange: (checked) => {
      saveTrackerSettings({ filtersEnabled: checked });
      refreshTrackerUI();
    },
  });
  const swSoftHide = switchControl({
    checked: s.softHide,
    onChange: (checked) => {
      saveTrackerSettings({ softHide: checked });
      refreshTrackerUI();
    },
  });
  const swHideVisited = switchControl({
    checked: s.hideVisited,
    onChange: (checked) => {
      saveTrackerSettings({ hideVisited: checked });
      refreshTrackerUI();
    },
  });
  const swTagPreview = switchControl({
    checked: s.tagPreviewOnHover,
    onChange: (checked) => {
      saveTrackerSettings({ tagPreviewOnHover: checked });
      refreshTrackerUI();
    },
  });

  const minPagesInput = input({
    type: 'number',
    value: String(s.minPages),
    className: 'ehx-hub-num',
    onChange: () => {
      const val = Math.max(0, Number.parseInt(minPagesInput.value, 10) || 0);
      minPagesInput.value = String(val);
      saveTrackerSettings({ minPages: val });
      refreshTrackerUI();
    },
  });
  const minRatingInput = input({
    type: 'number',
    value: String(s.minRating),
    className: 'ehx-hub-num',
    onChange: () => {
      const val = Math.max(0, Math.min(5, Number.parseFloat(minRatingInput.value) || 0));
      minRatingInput.value = String(val);
      saveTrackerSettings({ minRating: val });
      refreshTrackerUI();
    },
  });
  minRatingInput.setAttribute('step', '0.5');

  const titleRx = textarea({
    value: s.titleRegex,
    rows: 2,
    className: 'ehx-hub-mono',
    onChange: () => {
      saveTrackerSettings({ titleRegex: titleRx.value });
      refreshTrackerUI();
    },
  });
  const uploaderRx = textarea({
    value: s.uploaderRegex,
    rows: 2,
    className: 'ehx-hub-mono',
    onChange: () => {
      saveTrackerSettings({ uploaderRegex: uploaderRx.value });
      refreshTrackerUI();
    },
  });
  const tagRx = textarea({
    value: s.tagRegex,
    rows: 2,
    className: 'ehx-hub-mono',
    onChange: () => {
      saveTrackerSettings({ tagRegex: tagRx.value });
      refreshTrackerUI();
    },
  });

  let importWrap: HTMLElement | null = null;
  const importArea = textarea({ rows: 3, className: 'ehx-hub-mono' });

  const filtersCard = card({
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({ label: t('tracker.filtersEnabled'), control: swFilters }),
        settingRow({ label: t('tracker.softHide'), control: swSoftHide }),
        settingRow({ label: t('tracker.hideVisited'), control: swHideVisited }),
        settingRow({ label: t('tracker.tagPreview'), control: swTagPreview }),
        el('div', { className: 'ehx-hub-grid2' }, [
          settingRow({ label: t('tracker.minPages'), control: minPagesInput }),
          settingRow({ label: t('tracker.minRating'), control: minRatingInput }),
        ]),
        el('div', { className: 'ehx-hub-block' }, [
          el('div', { className: 'ehx-hub-label' }, [t('tracker.titleRegex')]),
          titleRx,
        ]),
        el('div', { className: 'ehx-hub-block' }, [
          el('div', { className: 'ehx-hub-label' }, [t('tracker.uploaderRegex')]),
          uploaderRx,
        ]),
        el('div', { className: 'ehx-hub-block' }, [
          el('div', { className: 'ehx-hub-label' }, [t('tracker.tagRegex')]),
          tagRx,
        ]),
      ]),
    ],
  });

  const applyImportBtn = button({
    label: t('common.save'),
    variant: 'default',
    size: 'sm',
    onClick: () => {
      const count = importAllJson(importArea.value);
      toast({ title: `${t('tracker.imported')}: ${count}`, variant: 'success' });
      importArea.value = '';
      if (importWrap) importWrap.hidden = true;
      refreshTrackerUI();
    },
  });

  importWrap = el('div', { className: 'ehx-hub-block' }, [
    importArea,
    el('div', { className: 'ehx-hub-mod-right' }, [applyImportBtn]),
  ]);
  importWrap.hidden = true;

  const dataCard = card({
    title: t('tracker.history'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        el('div', { className: 'ehx-hub-mod-right' }, [
          button({
            label: t('tracker.openHistory'),
            variant: 'secondary',
            size: 'sm',
            onClick: () => {
              activeDialog?.close();
              openHistoryModal('visited');
            },
          }),
          button({
            label: t('tracker.export'),
            variant: 'outline',
            size: 'sm',
            onClick: () => {
              gmCopy(exportAllJson());
              toast({ title: t('common.copied'), variant: 'success' });
            },
          }),
          button({
            label: t('tracker.import'),
            variant: 'outline',
            size: 'sm',
            onClick: () => {
              if (importWrap) importWrap.hidden = !importWrap.hidden;
            },
          }),
        ]),
        importWrap,
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [filtersCard, dataCard]);
}

function buildToolsTab(refs: HubSyncRefs): HTMLElement {
  // 0. Anti-ban card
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
        settingRow({
          label: t('antiban.profile'),
          control: profileControl,
        }),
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

  // 1. Tag Autocomplete card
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

  const tagCard = card({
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

  // 2. Autopager card
  const ap = loadAutopagerSettings();
  const maxPagesInput = input({
    type: 'number',
    value: String(ap.maxPages),
    className: 'ehx-hub-num',
    onChange: () => {
      const val = Math.max(0, Math.min(500, Number.parseInt(maxPagesInput.value, 10) || 0));
      maxPagesInput.value = String(val);
      saveAutopagerSettings({ maxPages: val });
    },
  });
  const delayMsInput = input({
    type: 'number',
    value: String(ap.delayMs),
    className: 'ehx-hub-num',
    onChange: () => {
      const raw = Number.parseInt(delayMsInput.value, 10);
      const val = Number.isFinite(raw)
        ? Math.max(500, Math.min(10000, raw))
        : ap.delayMs;
      delayMsInput.value = String(val);
      saveAutopagerSettings({ delayMs: val });
    },
  });
  delayMsInput.setAttribute('min', '500');
  delayMsInput.setAttribute('max', '10000');
  delayMsInput.setAttribute('step', '100');

  const apCard = card({
    title: t('mod.gallery.autopager.name'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({
          label: t('ap.infiniteList'),
          control: switchControl({
            checked: ap.infiniteList,
            onChange: (checked) => saveAutopagerSettings({ infiniteList: checked }),
          }),
        }),
        settingRow({
          label: t('ap.moreThumbs'),
          control: switchControl({
            checked: ap.moreThumbs,
            onChange: (checked) => saveAutopagerSettings({ moreThumbs: checked }),
          }),
        }),
        settingRow({
          label: t('ap.commentPause'),
          control: switchControl({
            checked: ap.commentPauseControl,
            onChange: (checked) =>
              saveAutopagerSettings({ commentPauseControl: checked }),
          }),
        }),
        settingRow({
          label: t('ap.prefetchNext'),
          control: switchControl({
            checked: ap.prefetchNext,
            onChange: (checked) => saveAutopagerSettings({ prefetchNext: checked }),
          }),
        }),
        settingRow({
          label: t('ap.liveUrl'),
          control: switchControl({
            checked: ap.liveUrlUpdate,
            onChange: (checked) => saveAutopagerSettings({ liveUrlUpdate: checked }),
          }),
        }),
        settingRow({ label: t('ap.maxPages'), control: maxPagesInput }),
        settingRow({ label: t('ap.delayMs'), control: delayMsInput }),
      ]),
    ],
  });

  // 3. Page Enhancer card
  const enh = loadEnhancerSettings();
  const enhToggle = (
    key: keyof EnhancerSettings,
    label: string,
  ): HTMLElement =>
    settingRow({
      label,
      control: switchControl({
        checked: Boolean(enh[key]),
        onChange: (checked) => {
          saveEnhancerSettings({ [key]: checked } as Partial<EnhancerSettings>);
        },
      }),
    });

  const enhCard = card({
    title: t('mod.gallery.enhancer.name'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        enhToggle('quickFavorite', t('enh.quickFav')),
        enhToggle('betterPopups', t('enh.betterPopups')),
        enhToggle('copyMagnet', t('enh.copyMagnet')),
        enhToggle('quickSingleTorrent', t('enh.quickTorrent')),
        enhToggle('japaneseTabTitle', t('enh.jpTitle')),
        enhToggle('thumbHoverPreview', t('enh.hoverPreview')),
        enhToggle('commentUrlLinks', t('enh.commentLinks')),
        enhToggle('alternativeRating', t('enh.altRating')),
        enhToggle('jumpButtons', t('enh.jumpButtons')),
        enhToggle('openInNewTab', t('enh.openNewTab')),
        enhToggle('improvedNavBar', t('enh.improvedNav')),
        enhToggle('collectDawnReward', t('enh.dawnReward')),
        enhToggle('keyboardNav', t('enh.keyNav')),
        enhToggle('mpvEnhancer', t('enh.mpv')),
        enhToggle('galleryTagSearch', t('enh.galleryTagSearch')),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [
    antibanCard,
    tagCard,
    apCard,
    enhCard,
  ]);
}

export function openSettingsHub(initialTab: SettingsTabId = 'appearance'): void {
  addKitStyles('ehx-settings-hub', SETTINGS_CSS);
  notifySurfaceOpen('settings-hub');

  if (activeDialog?.isOpen()) {
    activeDialog.close();
  }

  let currentTab: SettingsTabId = initialTab;
  let unsubRegistry: (() => void) | null = null;
  let unsubLang: (() => void) | null = null;
  let unsubRateLimit: (() => void) | null = null;

  const refs: HubSyncRefs = {
    masterSwitch: null,
    themeControlsWrap: null,
    moduleRows: new Map(),
    updateAntibanStatus: null,
  };

  function buildTabs(): HTMLElement {
    refs.masterSwitch = null;
    refs.themeControlsWrap = null;
    refs.moduleRows.clear();
    refs.updateAntibanStatus = null;

    return tabs({
      value: currentTab,
      onChange: (val) => {
        if (
          val === 'appearance' ||
          val === 'modules' ||
          val === 'filters' ||
          val === 'tools'
        ) {
          currentTab = val;
        }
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
        {
          value: 'filters',
          label: t('settings.tab.filters'),
          content: () => buildFiltersTab(),
        },
        {
          value: 'tools',
          label: t('settings.tab.tools'),
          content: () => buildToolsTab(refs),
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
      unsubRateLimit?.();
      unsubRateLimit = null;
      activeDialog = null;
    },
  });

  activeDialog.open();

  unsubRateLimit = onRateLimitChange(() => {
    if (!activeDialog?.isOpen()) return;
    refs.updateAntibanStatus?.();
  });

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

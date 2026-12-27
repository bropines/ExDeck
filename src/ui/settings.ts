import {
  addKitStyles,
  badge,
  button,
  card,
  dialog,
  el,
  paletteSwatch,
  segmented,
  settingRow,
  switchControl,
  tabs,
  toast,
  type DialogHandle,
} from '@/ui/kit';
import {
  isModuleEnabled,
  listModules,
  setModuleEnabled,
} from '@/core/registry';
import { checkForUpdates } from '@/core/updater';
import { getLangPref, setLangPref, t, type LangPref } from '@/i18n';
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
  SHADCN_RADII,
  SHADCN_THEMES,
} from '@/modules/shadcnSite/palette';

const SETTINGS_CSS = `
.__P__-hub-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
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
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 6px;
  width: 100%;
}

.__P__-hub-tile {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
  color: var(--__P__-foreground);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
  text-align: left;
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

.__P__-hub-mod-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid var(--__P__-border);
  background: var(--__P__-background);
}

.__P__-hub-mod-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.__P__-hub-mod-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--__P__-foreground);
}
`;

let activeDialog: DialogHandle | null = null;

function buildAppearanceTab(rerender: () => void): HTMLElement {
  const settings = loadShadcnSettings();
  const uiEnabled = isModuleEnabled(SHADCN_MODULE_ID);

  const masterSwitch = switchControl({
    checked: uiEnabled,
    onChange: (checked) => {
      setModuleEnabled(SHADCN_MODULE_ID, checked);
      rerender();
    },
  });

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
            rerender();
          },
        },
        [swatch, el('span', {}, [id])],
      );
      tile.setAttribute('role', 'radio');
      tile.setAttribute('aria-checked', String(settings.preset === id));
      return tile;
    }),
  );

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
      const tile = el(
        'button',
        {
          type: 'button',
          className: 'ehx-hub-tile',
          onClick: () => {
            saveShadcnSettings({ accent: id });
            rerender();
          },
        },
        [dot, el('span', {}, [id])],
      );
      tile.setAttribute('role', 'radio');
      tile.setAttribute('aria-checked', String(settings.accent === id));
      return tile;
    }),
  );

  const radiusControl = segmented({
    value: settings.radius,
    options: SHADCN_RADIUS_IDS.map((id) => ({
      value: id,
      label: `${id} (${SHADCN_RADII[id]})`,
    })),
    onChange: (next) => {
      saveShadcnSettings({ radius: next as ShadcnRadiusId });
      rerender();
    },
  });

  const mainCard = card({
    title: t('settings.tab.appearance'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        settingRow({
          label: t('settings.shadcn.enable'),
          control: masterSwitch,
        }),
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
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [mainCard]);
}

function buildModulesTab(rerender: () => void): HTMLElement {
  const mods = listModules();
  const langControl = segmented({
    value: getLangPref(),
    options: [
      { value: 'auto', label: t('common.lang.auto') },
      { value: 'ru', label: t('common.lang.ru') },
      { value: 'en', label: t('common.lang.en') },
    ],
    onChange: (next) => {
      setLangPref(next as LangPref);
      rerender();
    },
  });

  const modRows = mods.map((m) => {
    const statusBadge = badge({
      text: m.locked
        ? t('settings.modules.locked')
        : m.enabled
          ? t('settings.modules.active')
          : t('settings.modules.off'),
      variant: m.locked ? 'secondary' : m.enabled ? 'success' : 'outline',
    });

    const sw = switchControl({
      checked: m.enabled,
      disabled: m.locked,
      onChange: (checked) => {
        setModuleEnabled(m.id, checked);
        rerender();
      },
    });

    return el('div', { className: 'ehx-hub-mod-row' }, [
      el('div', { className: 'ehx-hub-mod-left' }, [
        el('span', { className: 'ehx-hub-mod-name' }, [m.name]),
        statusBadge,
      ]),
      sw,
    ]);
  });

  const updateBtn = button({
    label: `${t('settings.updates.check')} (v${__EHX_VERSION__})`,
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
    title: t('settings.tab.modules'),
    content: [
      el('div', { className: 'ehx-hub-stack' }, [
        ...modRows,
        settingRow({ label: t('common.language'), control: langControl }),
        el('div', {}, [updateBtn]),
      ]),
    ],
  });

  return el('div', { className: 'ehx-hub-stack' }, [modsCard]);
}

export function openSettingsHub(initialTab: 'appearance' | 'modules' = 'appearance'): void {
  addKitStyles('ehx-settings-hub', SETTINGS_CSS);

  if (activeDialog?.isOpen()) {
    activeDialog.close();
  }

  let currentTab: 'appearance' | 'modules' = initialTab;

  const rerender = (): void => {
    if (!activeDialog?.isOpen()) return;
    openSettingsHub(currentTab);
  };

  activeDialog = dialog({
    title: t('settings.title'),
    size: 'lg',
    content: () => [
      tabs({
        value: currentTab,
        onChange: (val) => {
          currentTab = val === 'modules' ? 'modules' : 'appearance';
        },
        items: [
          {
            value: 'appearance',
            label: t('settings.tab.appearance'),
            content: () => buildAppearanceTab(rerender),
          },
          {
            value: 'modules',
            label: t('settings.tab.modules'),
            content: () => buildModulesTab(rerender),
          },
        ],
      }),
    ],
    footer: [
      button({
        label: t('common.close'),
        variant: 'secondary',
        size: 'sm',
        onClick: () => activeDialog?.close(),
      }),
    ],
  });

  activeDialog.open();
}

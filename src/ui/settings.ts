import { serviceOrigin, endpoint } from '@/core/clients';
import { writeStored } from '@/core/storage';
import { SETTINGS_CSS } from './settingsStyles';
import { catalogueTemplates } from '@/modules/shadcnSite/catalogues';
import { exportBackup, MAX_BACKUP_BYTES, parseBackup, restoreBackup } from './settingsBackup';
import {
  addKitStyles,
  badge,
  button,
  card,
  dialog,
  el,
  input,
  kitIcon,
  paletteSwatch,
  segmented,
  settingRow,
  sideTabs,
  switchControl,
  setSwitch,
  textarea,
  toast,
  type DialogHandle,
  type SideNavNode,
  type SideTabsHandle,
} from '@/ui/kit';
import { notifySurfaceOpen, registerSurface } from '@/ui/surfaces';
import { colorPicker } from '@/ui/colorPicker';
import { settingsMatcher } from '@/i18n/settingsSearch';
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
  resolveLang,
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
import { CACHE_LIMITS } from '@/modules/reader/settings';
import { pruneReaderCache } from '@/modules/reader/cache';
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
  SHADCN_NAV_MODES,
  SHADCN_PRESET_IDS,
  SHADCN_RADIUS_IDS,
  loadShadcnSettings,
  saveShadcnSettings,
  type ShadcnAccentId,
  type ShadcnNavMode,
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
import { DEFAULT_NS_COLORS, normalizeColorNamespace } from '@/modules/tagSuggest/namespaceColors';
import {
  bookmarkPrefix,
  importBookmarksJson,
  listBookmarks,
  moveBookmarkTo,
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

function buildBackupCard(): HTMLElement {
  const file = document.createElement('input');
  file.type = 'file';
  file.hidden = true;
  file.accept = '.json,application/json';
  const save = button({
    label: t('backup.download'), variant: 'outline', size: 'sm',
    onClick: () => {
      try {
        const url = URL.createObjectURL(new Blob([exportBackup()], { type: 'application/json' }));
        const link = document.createElement('a');
        link.download = 'ExDeck-settings-' + new Date().toISOString().slice(0, 10) + '.json';
        link.href = url;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      } catch {
        toast({title:t('backup.exportError'), variant:'destructive'});
      }
    },
  });
  const load = button({
    label: t('backup.choose'), variant: 'outline', size: 'sm',
    onClick: () => file.click(),
  });
  file.addEventListener('change', async () => {
    const selected = file.files?.[0];
    file.value = '';
    if (!selected) return;
    load.disabled = true;
    try {
      if (selected.size > MAX_BACKUP_BYTES) throw new Error('size');
      const text = await selected.text();
      const parsed = parseBackup(text);
      if (!file.isConnected || !window.confirm([
        t('backup.confirm'),
        t('ts.bookmarksManage') + ' · ' + parsed.bookmarks.length,
        t('antiban.profile') + ' · ' + parsed.profile,
        t('backup.warning'),
      ].join('\n\n'))) return;
      try {
        restoreBackup(text);
        location.reload();
      } catch {
        toast({title:t('backup.restoreError'), variant:'destructive'});
      }
    } catch {
      toast({title:t('backup.invalid'), variant:'destructive'});
    } finally { load.disabled = false; }
  });
  return card({
    title: t('backup.title'),
    content: [el('div', {className:'ehx-hub-stack'}, [
      el('p', {className:'ehx-hub-muted', textContent:t('backup.hint')}),
      el('div', {className:'ehx-hub-mod-right'}, [save, load, file]),
    ])],
  });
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
    buildBackupCard(),
    antibanCard,
    modulesCard,
  ]);
}

import {libraryIndexPanel} from '@/modules/shadcnSite/libraryIndex';
function clientsCard() {
  const ru = resolveLang() === 'ru';
  const qb = input({ariaLabel:'qBittorrent',placeholder:'http://127.0.0.1:8080',autocomplete:'off'});
  const lrr = input({ariaLabel:'LANraragi',placeholder:'http://127.0.0.1:3000',autocomplete:'off'});
  qb.value = endpoint('qb');
  lrr.value = endpoint('lrr');
  const status = el('small');
  status.setAttribute('role','status');
  const save = button({label:ru ? 'Сохранить' : 'Save',size:'sm',onClick:()=>{
    try {
      const origins = [serviceOrigin(qb.value),serviceOrigin(lrr.value)];
      writeStored('clients.qb',origins[0]);
      writeStored('clients.lrr',origins[1]);
      status.textContent = ru ? 'Сохранено' : 'Saved';
    } catch { status.textContent = ru ? 'Нужен HTTPS или локальный HTTP без пути, пароля и параметров' : 'Use HTTPS or loopback HTTP without a path, credentials or parameters'; }
  }});
  return card({title:'qBittorrent · LANraragi',content:[
    el('p',{className:'ehx-hub-muted',textContent:ru
      ? 'Введите адрес доверенного сервера и войдите в него в браузере. В Torrents можно отправить magnet на паузе, в поиске по названию — найти архив. Очистите адрес для отключения.'
      : 'Enter a trusted server address and sign in through your browser. Send a stopped magnet from Torrents or search archives from Find by title. Clear an address to disable.'}),
    el('strong',{textContent:'qBittorrent Web UI'}),qb,el('strong',{textContent:'LANraragi'}),lrr,save,status,libraryIndexPanel()]});
}

function catalogueCard() {
  const ru = resolveLang() === 'ru';
  const title = ru ? 'Поиск по другим каталогам' : 'Search other catalogues';
  const field = textarea({rows:3,placeholder:'https://example.org/search?q={q}'});
  field.setAttribute('aria-label',title);
  field.value = readModuleSetting('ui.shadcn','catalogues','');
  const status = el('small');
  status.setAttribute('role','status');
  const save = button({label:ru ? 'Сохранить' : 'Save',size:'sm',onClick:() => {
    try {
      catalogueTemplates(field.value);
      writeModuleSetting('ui.shadcn','catalogues',field.value.trim());
      status.textContent = ru ? 'Сохранено' : 'Saved';
    } catch { status.textContent = ru ? 'Нужен HTTPS-адрес с параметром вида ?q={q}' : 'Use an HTTPS address with a parameter like ?q={q}'; }
  }});
  return card({title,content:[el('p',{className:'ehx-hub-muted',textContent:ru
    ? 'До 10 ссылок, каждая с новой строки. Вместо названия укажите {q}. Ссылки хранятся локально и не входят в резервную копию.'
    : 'Up to 10 links, one per line. Use {q} for the title. Links stay local and are excluded from backups.'}),field,save,status]});
}

function buildAppearancePanel(): HTMLElement {
  const settings = loadShadcnSettings();
  const navModeControl = (key: 'navMode' | 'mobileNavMode') => segmented({
    value: settings[key],
    options: SHADCN_NAV_MODES.map((id) => ({
      value: id,
      label: t(`settings.navMode.${id}`),
    })),
    onChange: (next) => {
      saveShadcnSettings({ [key]: next as ShadcnNavMode });
    },
  });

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
    'https://github.com/bropines/ExDeck/releases/latest/download/ehx-preload.user.css';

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
          settingRow({ label: t('settings.shadcn.navMode'), control: navModeControl('navMode') }),
          settingRow({ label: t('settings.shadcn.mobileNavMode'), control: navModeControl('mobileNavMode') }),
          previewStrip,
        ]),
      ],
    }),
    catalogueCard(),
    clientsCard(),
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

  const ru = resolveLang() === 'ru';
  const tagScale = segmented({
    value: String(ts.galleryTagScale),
    options: [80,100,125,150,175,200].map(n=>({value:String(n),label:n+'%'})),
    onChange: next=>{ saveTagSuggestSettings({galleryTagScale:Number(next)}); },
  });
  const tagHeight = segmented({
    value: String(ts.galleryTagHeight),
    options: [144,208,280,360].map(n=>({value:String(n),label:n+' px'})),
    onChange: next=>{ saveTagSuggestSettings({galleryTagHeight:Number(next)}); },
  });
  tagScale.classList.add('ehx-tag-scale');
  tagHeight.classList.add('ehx-tag-height');
  const customDefault = '#818cf8';
  const colorGrid = el('div', { className: 'ehx-color-grid' });
  const namespaceInput = input({
    ariaLabel: ru ? 'Пространство имён тегов' : 'Tag namespace',
    placeholder: ru ? 'Имя категории тегов' : 'New namespace',
    autocomplete: 'off',
  });
  namespaceInput.spellcheck = false;
  const colorError = el('small', { className: 'ehx-color-error' });
  colorError.setAttribute('role', 'status');
  const saveColors = (colors: Record<string, string>) => {
    saveTagSuggestSettings({ colors });
    renderBookmarks();
  };
  const addColor = (ns: string, value: string) => {
    const builtin = Object.hasOwn(DEFAULT_NS_COLORS, ns);
    const picker = colorPicker(ns, value, DEFAULT_NS_COLORS[ns] ?? customDefault, (next) => {
      const cur = loadTagSuggestSettings().colors;
      saveColors({ ...cur, [ns]: next });
    });
    const item = el('div', { className: 'ehx-color-item' }, [picker.trigger]);
    if (!builtin) {
      const remove = (ru ? 'Удалить ' : 'Remove ') + ns;
      item.append(button({
        label: '×', title: remove, ariaLabel: remove, size: 'sm', variant: 'ghost',
        onClick: () => {
          const colors = { ...loadTagSuggestSettings().colors };
          delete colors[ns];
          saveColors(colors);
          item.remove();
          namespaceInput.focus();
        },
      }));
    }
    colorGrid.append(item);
    return picker.trigger;
  };
  for (const [ns, color] of Object.entries({ ...DEFAULT_NS_COLORS, ...ts.colors })) addColor(ns, color);

  const addNamespace = () => {
    const ns = normalizeColorNamespace(namespaceInput.value);
    const colors = loadTagSuggestSettings().colors;
    if (!ns || Object.hasOwn(colors, ns) || Object.hasOwn(DEFAULT_NS_COLORS, ns)) {
      colorError.textContent = ns
        ? (ru ? 'Такая категория уже есть.' : 'This namespace already exists.')
        : (ru ? 'Начните с латинской буквы. Допустимы цифры, дефис и подчёркивание, до 48 знаков. Служебные имена заняты.'
          : 'Start with a letter. Use a–z, 0–9, - or _ (max 48). Reserved names are unavailable.');
      namespaceInput.setAttribute('aria-invalid', 'true');
      namespaceInput.focus();
      return;
    }
    saveColors({ ...colors, [ns]: customDefault });
    namespaceInput.value = '';
    colorError.textContent = '';
    namespaceInput.removeAttribute('aria-invalid');
    const trigger = addColor(ns, customDefault);
    trigger.focus();
    trigger.click();
  };
  namespaceInput.addEventListener('input', () => {
    colorError.textContent = '';
    namespaceInput.removeAttribute('aria-invalid');
  });
  namespaceInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addNamespace(); }
  });
  const addColorBtn = button({ label: ru ? 'Добавить' : 'Add', size: 'sm', onClick: addNamespace });

  const resetColorsBtn = button({
    label: ru ? 'Сбросить цвета' : 'Reset colors',
    variant: 'outline',
    size: 'sm',
    onClick: () => {
      saveColors({});
      colorGrid.replaceChildren();
      for (const [ns, color] of Object.entries(DEFAULT_NS_COLORS)) addColor(ns, color);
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
    const palette = { ...DEFAULT_NS_COLORS, ...loadTagSuggestSettings().colors };
    let dragging = -1;
    for (const [index, bm] of items.entries()) {
      const label = bookmarkPrefix(bm) + (bm.ns ? `${bm.ns}:${bm.tn}` : bm.tn);
      const move = (from: number, to: number) => {
        moveBookmarkTo(from, to);
        renderBookmarks();
        const row = bmListWrap.children[to];
        const key = to < from ? 'prev' : 'next';
        (row?.querySelector<HTMLButtonElement>(`[data-move="${key}"]:enabled`) ??
          row?.querySelector<HTMLButtonElement>('[data-move]:enabled'))?.focus();
      };
      const step = (delta: -1 | 1) => {
        const target = index + delta;
        const title = delta < 0 ? t('ts.moveEarlier') : t('ts.moveLater');
        return el('button', {
          type: 'button', className: 'ehx-hub-bm-del', title, ariaLabel: title + ' ' + label,
          textContent: delta < 0 ? '←' : '→', dataset: {move: delta < 0 ? 'prev' : 'next'},
          disabled: target < 0 || target >= items.length,
          onClick: () => move(index, target),
        });
      };
      const delBtn = el('button', {
        type: 'button',
        className: 'ehx-hub-bm-del',
        textContent: '×',
        title: t('ts.unpin'),
        ariaLabel: t('ts.unpin') + ' ' + label,
        onClick: () => {
          toggleBookmark(bm.ns, bm.tn);
          renderBookmarks();
        },
      });
      const pill = el('span', { className: 'ehx-hub-bm-pill' }, [
        el('span', { textContent: label }),
        ...(items.length > 1 ? [step(-1), step(1)] : []),
        delBtn,
      ]);
      pill.draggable = items.length > 1;
      pill.addEventListener('dragstart', e => {
        if (!e.dataTransfer) return;
        dragging = index;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application/x-exdeck-position', String(index));
        pill.dataset.dragging = '1';
      });
      pill.addEventListener('dragover', e => {
        if (dragging < 0 || dragging === index) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        pill.dataset.drop = '1';
      });
      pill.addEventListener('dragleave', e => {
        if (!(e.relatedTarget instanceof Node && pill.contains(e.relatedTarget))) delete pill.dataset.drop;
      });
      pill.addEventListener('dragend', () => {
        dragging = -1;
        delete pill.dataset.dragging;
        bmListWrap.querySelectorAll('[data-drop]').forEach(node => node.removeAttribute('data-drop'));
      });
      pill.addEventListener('drop', e => {
        if (dragging < 0 || dragging === index) return;
        e.preventDefault();
        move(dragging, index);
      });
      const ns = normalizeColorNamespace(bm.ns);
      if (ns && palette[ns]) pill.style.setProperty('--bm-tint', palette[ns]);
      bmListWrap.append(pill);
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
      title: ru ? 'Теги на странице галереи' : 'Gallery tags',
      content: [
        settingRow({label:t('ts.galleryScale'),control:tagScale}),
        settingRow({label:t('ts.galleryHeight'),control:tagHeight,
          hint:ru?'Если теги не помещаются, прокручивайте внутри блока.':'Scroll inside the panel to see more tags.'}),
      ],
    }),
    card({
      title: ru ? 'Цвета тегов' : 'Tag colors',
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          colorGrid,
          el('div', { className: 'ehx-color-add' }, [namespaceInput, addColorBtn, resetColorsBtn]),
          colorError,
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
        void refreshCacheStats();
        toast({
          title: t('reader.imageCacheCleared'),
          variant: 'success',
        });
      });
    },
  });
  const refreshCacheStats = async () => {
    const stats = await getReaderCacheStats();
    const mb = (stats.bytes / (1024 * 1024)).toFixed(1);
    clearImageCacheBtn.textContent = `${t('reader.clearImageCache')} (${stats.count}, ${mb} MiB)`;
  };
  void refreshCacheStats();

  const cacheNumber = (key: keyof typeof CACHE_LIMITS, label: string) => {
    const field = input({
      type: 'number', ariaLabel: label, value: String(s[key]), className: 'ehx-hub-num',
      ...CACHE_LIMITS[key], step: 1, disabled: !s.cacheImages,
      onChange: () => {
        const n = field.valueAsNumber;
        if (Number.isFinite(n) && field.validity.valid) {
          const previous = s[key];
          s[key] = saveReaderSettings({ [key]: n })[key];
          if (key === 'cacheSizeMB' && s[key] < previous) {
            void pruneReaderCache().then(refreshCacheStats);
          }
        }
        field.value = String(s[key]);
      },
    });
    return field;
  };
  const depth = cacheNumber('cacheAhead', t('reader.cacheAhead'));
  const sizeLimit = cacheNumber('cacheSizeMB', t('reader.cacheSizeMB'));
  const background = switchControl({
    ariaLabel: t('reader.autoCache'), checked: s.autoCache, disabled: !s.cacheImages,
    onChange: checked => {
      s.autoCache = saveReaderSettings({ autoCache: checked }).autoCache;
      setSwitch(background, s.autoCache);
    },
  });
  const imageCache = switchControl({
    ariaLabel: t('reader.cacheImages'), checked: s.cacheImages,
    onChange: checked => {
      const next = saveReaderSettings({ cacheImages: checked });
      s.cacheImages = next.cacheImages;
      s.autoCache = next.autoCache;
      setSwitch(background, next.autoCache);
      background.disabled = depth.disabled = sizeLimit.disabled = !next.cacheImages;
    },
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
            tog('showThumbnails', t('reader.showThumbnails')),
            tog('animations', t('reader.animations')),
          ]),
          tog('prefetchNext', t('reader.prefetchNext')),
        ]),
      ],
    }),
    card({
      title: t('reader.cacheTitle'),
      content: [
        el('div', { className: 'ehx-hub-stack' }, [
          el('div', { className: 'ehx-hub-two-col' }, [
            settingRow({ label: t('reader.cacheImages'), control: imageCache }),
            settingRow({ label: t('reader.autoCache'), control: background }),
            settingRow({ label: t('reader.cacheSizeMB'), control: sizeLimit, hint: t('reader.cacheSizeHint') }),
            settingRow({ label: t('reader.cacheAhead'), control: depth, hint: t('reader.cacheAheadHint') }),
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
      icon: 'settings',
      label: t('settings.tab.general'),
      content: () => buildGeneralPanel(refs),
    },
  ];

  if (isModuleEnabled(SHADCN_MODULE_ID)) {
    items.push({
      value: 'appearance',
      icon: 'pipette',
      label: t('settings.tab.appearance'),
      content: () => buildAppearancePanel(),
    });
  }
  if (isModuleEnabled(SHELL_MODULE_ID)) {
    items.push({
      value: 'shell',
      icon: 'panel-left',
      label: t('settings.tab.shell'),
      content: () => buildShellPanel(),
    });
  }
  if (isModuleEnabled('search.tagSuggest')) {
    items.push({
      value: 'tagSuggest',
      icon: 'search',
      label: t('settings.tab.tagSuggest'),
      content: () => buildTagSuggestPanel(),
    });
  }
  if (isModuleEnabled('gallery.tracker')) {
    items.push({
      value: 'tracker',
      icon: 'eye',
      label: t('settings.tab.tracker'),
      content: () => buildTrackerPanel(),
    });
  }
  if (isModuleEnabled('gallery.autopager')) {
    items.push({
      value: 'autopager',
      icon: 'chevrons-up-down',
      label: t('settings.tab.autopager'),
      content: () => buildAutopagerPanel(),
    });
  }
  if (isModuleEnabled('gallery.enhancer')) {
    items.push({
      value: 'enhancer',
      icon: 'plus',
      label: t('settings.tab.enhancer'),
      content: () => buildEnhancerPanel(),
    });
  }
  if (isModuleEnabled(READER_MODULE_ID)) {
    items.push({
      value: 'reader',
      icon: 'image',
      label: t('settings.tab.reader'),
      content: () => buildReaderPanel(),
    });
  }
  if (isModuleEnabled('favorites.export')) {
    items.push({
      value: 'favExport',
      icon: 'copy',
      label: t('settings.tab.favExport'),
      content: () => buildFavExportPanel(),
    });
  }

  return items;
}

function installSettingsSearch(dialog: DialogHandle, getItems: () => SideNavNode[]) {
  const field = input({ type: 'search', autocomplete: 'off' });
  const count = el('output', {});
  count.setAttribute('aria-live', 'polite');
  const prev = button({ label: '↑', variant: 'ghost', onClick: () => move(-1) });
  const next = button({ label: '↓', variant: 'ghost', onClick: () => move(1) });
  field.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
  const bar = el('div', { className: 'ehx-hub-search' }, [kitIcon('search'), field, count, prev, next]);
  const title = dialog.element.querySelector<HTMLElement>('.ehx-ui-dialog__title')!;
  title.after(bar);
  let matches: { tab: string; target: HTMLElement }[] = [];
  let current = -1;

  function move(delta: number) {
    matches[current]?.target.classList.remove('ehx-hub-match');
    prev.disabled = next.disabled = matches.length < 2;
    if (!matches.length) {
      count.textContent = field.value.trim() ? '0' : '';
      count.title = field.value.trim() ? t('settings.noMatch') : '';
      return;
    }
    current = (current + delta + matches.length) % matches.length;
    const { tab, target } = matches[current]!;
    activeTabs?.select(tab);
    count.textContent = `${current + 1}/${matches.length}`;
    count.title = target.textContent ?? '';
    target.classList.add('ehx-hub-match');
    target.scrollIntoView({ block: 'center', inline: 'nearest' });
  }

  function search() {
    matches[current]?.target.classList.remove('ehx-hub-match');
    current = -1;
    matches = [];
    if (field.value.trim() && activeTabs) {
      const match = settingsMatcher(field.value);
      // Only index captions, never input values, credentials or user-entered lists.
      for (const item of getItems()) {
        if (item.type === 'group' || item.type === 'separator' || !item.value) continue;
        const panel = activeTabs.panel(item.value);
        if (!panel) continue;
        const captions = panel.querySelectorAll<HTMLElement>(
          '.ehx-ui-sidetabs__title, .ehx-ui-card__title, .ehx-ui-set__label, .ehx-hub-mod-name, .ehx-ui-btn',
        );
        for (const node of captions) {
          if (node.closest('[data-hidden="1"], .ehx-hub-mod-hide-btn') || node.hidden) continue;
          let parent = node.parentElement;
          while (parent && parent !== panel && !parent.hidden && parent.style.display !== 'none') {
            parent = parent.parentElement;
          }
          if (parent !== panel) continue;
          const label = (node.textContent ?? '').replace(/ \(\d[^)]*\)$/, '');
          if (match(label)) matches.push({ tab: item.value, target: node });
        }
      }
    }
    move(1);
  }

  field.addEventListener('input', search);
  field.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      move(e.key === 'ArrowUp' || e.shiftKey ? -1 : 1);
    }
  });

  function refresh() {
    title.textContent = t('settings.title');
    field.placeholder = t('settings.search');
    field.setAttribute('aria-label', field.placeholder);
    prev.title = t('settings.previousMatch');
    next.title = t('settings.nextMatch');
    prev.setAttribute('aria-label', prev.title);
    next.setAttribute('aria-label', next.title);
    search();
  }
  refresh();
  return { refresh, field };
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
  let items: SideNavNode[] = [];
  const mountTabs = (selected: string, container: HTMLElement) => {
    activeTabs?.destroy();
    items = buildNavItems(refs);
    const hasSelected = items.some((n) => n.type !== 'group' && n.type !== 'separator' && n.value === selected);
    const nextVal = hasSelected ? selected : 'general';
    const handle = sideTabs({
      items,
      value: nextVal,
      className: 'ehx-hub-sidetabs',
      ariaLabel: t('settings.title'),
      variant: 'line',
      collapsible: true,
      titles: true,
      onChange: () => container.querySelector('.ehx-ui-sidetabs__panels')?.scrollTo(0, 0),
    });
    activeTabs = handle;
    container.replaceChildren(handle.element);
  };

  const bodyWrap = el('div', { className: 'ehx-hub-body' });
  bodyWrap.tabIndex = -1;
  mountTabs(targetTab, bodyWrap);

  const handle = dialog({
    title: t('settings.title'),
    initialFocus: bodyWrap,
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
  const search = installSettingsSearch(handle, () => items);

  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.code === 'KeyK' &&
        e.composedPath().includes(handle.element)) {
      e.preventDefault();
      search.field.focus();
      search.field.select();
      return;
    }
    // The kit dismisses dialogs at document capture, before the input sees Escape.
    if (e.key === 'Escape' && !e.isComposing && search.field.value &&
        e.composedPath().includes(search.field)) {
      e.preventDefault();
      search.field.value = '';
      search.refresh();
      return;
    }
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
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  unsubCtrl = () => {
    window.removeEventListener('keydown', onKeyDown, true);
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
      search.refresh();
    });
  };

  unsubRegistry = onRegistryChange(scheduleRebuild);
  unsubLang = onLanguageChange(scheduleRebuild);
  unsubRateLimit = onRateLimitChange(() => refs.updateAntibanStatus?.());

  handle.open();
}

registerSurface('settings-hub', closeSettingsHub);

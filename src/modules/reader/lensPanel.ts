import { t, type UiKey } from '@/i18n';
import {
  button,
  el,
  field,
  input,
  label,
  select,
  separator,
  setSliderValue,
  setSwitch,
  slider,
  switchControl,
  tooltip,
  uid,
} from '@/ui/kit';
import { notifyLensDisplayChanged, notifyLensDisplayPreview } from './lens';
import {
  LENS_RENDER_DEFAULTS,
  loadReaderSettings,
  saveReaderSettings,
  type ReaderSettings,
} from './settings';

type RenderKey = keyof typeof LENS_RENDER_DEFAULTS;

interface ControlDef {
  key: RenderKey;
  label: UiKey;
  hint?: UiKey;
  type: 'checkbox' | 'select' | 'range' | 'text';
  options?: Array<[string, string]>;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  placeholder?: string;
  activeWhen?: (s: ReaderSettings) => boolean;
}

const isManga = (s: ReaderSettings) => s.lensMangaMode;
const isErasing = (s: ReaderSettings) => s.lensDrawBackground;

const GROUPS: Array<{ title: UiKey; controls: ControlDef[] }> = [
  {
    title: 'reader.panel.group.manga',
    controls: [
      { key: 'lensMangaMode', label: 'reader.lensMangaMode', type: 'checkbox' },
      { key: 'lensBubbleShape', label: 'reader.lensBubbleShape', type: 'checkbox' },
      {
        key: 'lensMangaBoxGrowth',
        label: 'reader.lensMangaBoxGrowth',
        type: 'range',
        min: 1,
        max: 2.5,
        step: 0.05,
        unit: 'x',
        activeWhen: isManga,
      },
      {
        key: 'lensMangaMinPx',
        label: 'reader.lensMangaMinPx',
        type: 'range',
        min: 0,
        max: 32,
        step: 1,
        unit: 'px',
        activeWhen: isManga,
      },
      {
        key: 'lensVerticalText',
        label: 'reader.lensVerticalText',
        type: 'select',
        options: [
          ['auto', 'reader.opt.auto'],
          ['keep', 'reader.opt.keep'],
          ['horizontal', 'reader.opt.horizontal'],
        ],
        activeWhen: (s) => !s.lensMangaMode,
      },
    ],
  },
  {
    title: 'reader.panel.group.paragraphs',
    controls: [
      {
        key: 'lensReflowHorizontal',
        label: 'reader.lensReflowHorizontal',
        type: 'select',
        options: [
          ['auto', 'reader.opt.auto'],
          ['on', 'reader.opt.on'],
          ['off', 'reader.opt.off'],
        ],
      },
      {
        key: 'lensTextAlign',
        label: 'reader.lensTextAlign',
        type: 'select',
        options: [
          ['auto', 'reader.opt.auto'],
          ['left', 'reader.opt.left'],
          ['center', 'reader.opt.center'],
          ['right', 'reader.opt.right'],
        ],
      },
      {
        key: 'lensLineSpacing',
        label: 'reader.lensLineSpacing',
        type: 'range',
        min: 0.8,
        max: 2,
        step: 0.05,
        unit: 'x',
      },
      { key: 'lensFitToBox', label: 'reader.lensFitToBox', type: 'checkbox' },
      { key: 'lensKeepMinSize', label: 'reader.lensKeepMinSize', type: 'checkbox' },
    ],
  },
  {
    title: 'reader.panel.group.erasing',
    controls: [
      { key: 'lensDrawBackground', label: 'reader.lensDrawBackground', type: 'checkbox' },
      {
        key: 'lensEraseMode',
        label: 'reader.lensEraseMode',
        type: 'select',
        activeWhen: isErasing,
        options: [
          ['patch', 'reader.lensErasePatch'],
          ['hull', 'reader.lensEraseHull'],
        ],
      },
      {
        key: 'lensHullPadding',
        label: 'reader.lensHullPadding',
        type: 'range',
        min: 0,
        max: 2,
        step: 0.05,
        activeWhen: (s) => isErasing(s) && (s.lensEraseMode === 'hull' || s.lensMangaMode),
      },
      {
        key: 'lensPatchPadding',
        label: 'reader.lensPatchPadding',
        type: 'range',
        min: 0,
        max: 3,
        step: 0.05,
        unit: 'x',
        activeWhen: (s) => isErasing(s) && s.lensEraseMode === 'patch',
      },
      {
        key: 'lensFillColor',
        label: 'reader.lensFillColor',
        type: 'text',
        placeholder: '#ffffff',
        activeWhen: isErasing,
      },
    ],
  },
  {
    title: 'reader.panel.group.text',
    controls: [
      {
        key: 'lensFontFamily',
        label: 'reader.lensFontFamily',
        type: 'text',
        placeholder: 'system-ui',
      },
      {
        key: 'lensFontWeight',
        label: 'reader.lensFontWeight',
        type: 'select',
        options: [
          ['300', '300'],
          ['400', '400'],
          ['500', '500'],
          ['600', '600'],
          ['700', '700'],
          ['800', '800'],
        ],
      },
      {
        key: 'lensTextColor',
        label: 'reader.lensTextColor',
        type: 'text',
        placeholder: '#000000',
      },
      {
        key: 'lensOutlineColor',
        label: 'reader.lensOutlineColor',
        type: 'text',
        placeholder: '#ffffff',
      },
      {
        key: 'lensOutlineScale',
        label: 'reader.lensOutlineScale',
        type: 'range',
        min: 0,
        max: 8,
        step: 0.1,
        unit: 'x',
      },
      {
        key: 'lensMinReadablePx',
        label: 'reader.lensMinReadablePx',
        type: 'range',
        min: 0,
        max: 32,
        step: 1,
        unit: 'px',
      },
      {
        key: 'lensSupersample',
        label: 'reader.lensSupersample',
        type: 'select',
        options: [
          ['1', '1x'],
          ['2', '2x'],
          ['3', '3x'],
        ],
      },
    ],
  },
];

const SETTLE_MS = 200;

function formatValue(control: ControlDef, value: unknown): string {
  const num = Number(value);
  const digits = (control.step ?? 1) < 0.1 ? 2 : (control.step ?? 1) < 1 ? 1 : 0;
  return `${num.toFixed(digits)}${control.unit ?? ''}`;
}

function tryUiLabel(key: string): string {
  if (key.startsWith('reader.')) {
    return t(key as UiKey);
  }
  return key;
}

export function createLensPanel(onClose: () => void): HTMLElement {
  let state = loadReaderSettings();
  let settleTimer: ReturnType<typeof setTimeout> | null = null;
  const rows: Array<{ control: ControlDef; row: HTMLElement; sync: () => void }> = [];

  const refreshActive = () => {
    for (const { control, row } of rows) {
      row.classList.toggle(
        'ehx-lens-row--inactive',
        Boolean(control.activeWhen && !control.activeWhen(state)),
      );
    }
  };

  const commit = () => {
    settleTimer = null;
    state = saveReaderSettings(state);
    notifyLensDisplayChanged();
  };

  const updateKey = (key: RenderKey, value: unknown) => {
    (state as unknown as Record<string, unknown>)[key] = value;
    saveReaderSettings({ [key]: value } as Partial<ReaderSettings>);
    refreshActive();
    notifyLensDisplayPreview();
    if (settleTimer !== null) clearTimeout(settleTimer);
    settleTimer = setTimeout(commit, SETTLE_MS);
  };

  const buildRow = (control: ControlDef): HTMLElement => {
    const isNumeric = typeof LENS_RENDER_DEFAULTS[control.key] === 'number';
    const parseVal = (raw: string): unknown => (isNumeric ? Number.parseFloat(raw) : raw);

    if (control.type === 'checkbox') {
      const toggle = switchControl({
        onChange: (checked) => updateKey(control.key, checked),
      });
      const row = field({
        label: t(control.label),
        control: toggle,
        orientation: 'horizontal',
        className: 'ehx-lens-row ehx-lens-row--check',
      });
      rows.push({
        control,
        row,
        sync: () => setSwitch(toggle, Boolean(state[control.key])),
      });
      return row;
    }

    if (control.type === 'range') {
      const id = uid('ehx-lens');
      const range = slider({
        id,
        min: control.min,
        max: control.max,
        step: control.step,
        showValue: (v) => formatValue(control, v),
        onInput: (v) => updateKey(control.key, parseVal(String(v))),
      });
      const row = el('div', { className: 'ehx-lens-row ehx-lens-row--range' }, [
        label({ text: t(control.label), htmlFor: id }),
        range,
      ]);
      rows.push({
        control,
        row,
        sync: () => setSliderValue(range, Number(state[control.key])),
      });
      return row;
    }

    const box =
      control.type === 'select'
        ? select({
            options: (control.options ?? []).map(([value, lbl]) => ({
              value,
              label: tryUiLabel(lbl),
            })),
            onChange: (value) => updateKey(control.key, parseVal(value)),
          })
        : input({
            placeholder: control.placeholder ?? '',
            onInput: (value) => updateKey(control.key, value),
          });
    const row = field({
      label: t(control.label),
      control: box,
      className: 'ehx-lens-row',
    });
    rows.push({
      control,
      row,
      sync: () => {
        box.value = String(state[control.key] ?? '');
      },
    });
    return row;
  };

  const syncAll = () => {
    for (const r of rows) r.sync();
    refreshActive();
  };

  const resetBtn = tooltip(
    button({
      label: '↺',
      variant: 'ghost',
      size: 'icon',
      ariaLabel: t('reader.panel.reset'),
      className: 'ehx-lens-panel-btn',
      onClick: () => {
        state = saveReaderSettings({ ...LENS_RENDER_DEFAULTS });
        syncAll();
        notifyLensDisplayChanged();
      },
    }),
    { text: t('reader.panel.reset'), side: 'bottom' },
  );

  const closeBtn = tooltip(
    button({
      label: '×',
      variant: 'ghost',
      size: 'icon',
      ariaLabel: t('common.close'),
      className: 'ehx-lens-panel-btn',
      onClick: onClose,
    }),
    { text: t('common.close'), side: 'bottom' },
  );

  const panel = el('div', { className: 'ehx-lens-panel' }, [
    el('div', { className: 'ehx-lens-panel-header' }, [
      el('strong', { textContent: t('reader.panel.title') }),
      el('div', { className: 'ehx-lens-panel-actions' }, [resetBtn, closeBtn]),
    ]),
    ...GROUPS.map((group, idx) =>
      el('section', { className: 'ehx-lens-group' }, [
        idx > 0 ? separator() : null,
        el('h4', { textContent: t(group.title) }),
        ...group.controls.map(buildRow),
      ]),
    ),
  ]);
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', t('reader.panel.title'));
  syncAll();
  return panel;
}

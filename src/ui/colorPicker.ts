import { resolveLang, t } from '@/i18n';
import { hsvToRgb, rgbToHsv } from './colorWheel';
import { addKitStyles, button, el, input, popover, setSliderValue, slider } from './kit';

const PICKER_STYLES = `
.ehx-color-grid {
  display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,132px),1fr)); gap:8px;
}
.ehx-color-item, .ehx-color-add { display:flex; align-items:center; min-width:0; gap:4px; }
.ehx-color-item > .ehx-ui-btn { padding:0 6px; font-size:18px; }
.ehx-color-add { gap:8px; flex-wrap:wrap; }
.ehx-color-add input { flex:1 1 150px; min-width:0; }
.ehx-color-error { color:var(--ehx-destructive); }
.ehx-color-error:empty { display:none; }
.ehx-color-trigger strong { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ehx-color-trigger {
  flex:1; min-width:0;
  display:grid; grid-template-columns:26px minmax(0,1fr); align-items:center;
  column-gap:9px; row-gap:2px; padding:8px 10px; text-align:left; cursor:pointer;
  background:var(--ehx-background); color:var(--ehx-foreground);
  font:inherit; font-size:13px; border:1px solid var(--ehx-border); border-radius:var(--ehx-radius);
}
.ehx-color-trigger:is(:hover,[aria-expanded="true"]) { border-color:var(--ehx-ring); background:var(--ehx-accent); }
.ehx-color-trigger small { font:11px ui-monospace,monospace; color:var(--ehx-muted-foreground); }
.ehx-color-chip {
  grid-row:span 2; border-radius:6px; border:1px solid color-mix(in srgb,var(--ehx-foreground) 25%,transparent);
  width:26px; height:26px;
}
.ehx-color-panel { display:grid; gap:12px; overflow-wrap:anywhere; }
.ehx-color-wheel {
  position:relative; justify-self:center; width:clamp(115px,23dvh,172px); aspect-ratio:1;
  border-radius:50%; cursor:crosshair; touch-action:none; user-select:none;
  background:radial-gradient(circle closest-side,white,transparent),
    conic-gradient(red,yellow,lime,cyan,blue,magenta,red);
}
.ehx-color-wheel::before {
  content:""; position:absolute; inset:0; border-radius:inherit;
  background:black; opacity:var(--shade,0); pointer-events:none;
}
.ehx-color-wheel::after {
  content:""; position:absolute; top:var(--y); left:var(--x); transform:translate(-50%,-50%);
  width:12px; height:12px; border-radius:50%; border:2px solid white;
  box-shadow:0 0 0 1px #0009,0 1px 5px #0008; pointer-events:none;
}
.ehx-color-panel .ehx-color-brightness { font-size:12px; color:var(--ehx-muted-foreground); }
.ehx-color-brightness .ehx-ui-slider { flex:1; }
.ehx-color-row { display:flex; align-items:center; gap:10px; }
.ehx-color-row .ehx-color-chip { flex:none; width:42px; height:32px; }
.ehx-color-row input { min-width:0; }
.ehx-color-row .ehx-ui-slider { min-width:0; }
.ehx-color-row .ehx-ui-slider__input::-webkit-slider-runnable-track { background:var(--channel); }
.ehx-color-row .ehx-ui-slider__input::-moz-range-track { background:var(--channel); }
.ehx-color-presets { display:grid; grid-template-columns:repeat(8,1fr); gap:6px; }
.ehx-color-presets button { width:100%; height:24px; padding:0; cursor:pointer; grid-row:auto; }
.ehx-color-presets button:is(:hover,[aria-pressed="true"]) { box-shadow:0 0 0 1px var(--ehx-popover),0 0 0 2px var(--ehx-foreground); }
.ehx-color-trigger:focus-visible, .ehx-color-panel :is(button,input):focus-visible {
  outline:2px solid var(--ehx-ring); outline-offset:3px;
}
.ehx-color-actions { display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; }
`;

const presets = ['#f472b6', '#f87171', '#fb923c', '#fbbf24', '#a3e635', '#34d399', '#2dd4bf', '#22d3ee',
  '#60a5fa', '#818cf8', '#a78bfa', '#e879f9', '#ffffff', '#a1a1aa', '#52525b', '#000000'];

function hexOf(rgb: number[]) {
  return '#' + rgb.map(c => c.toString(16).padStart(2, '0')).join('');
}

/** Changes stay in the preview until Save. Closing the popover discards the draft. */
export function colorPicker(label: string, value: string, fallback: string, onSave: (hex: string) => void) {
  addKitStyles('ehx-color-picker', PICKER_STYLES);
  const chip = el('span', { className: 'ehx-color-chip' });
  const code = el('small');
  const trigger = el('button', { type:'button', title:label, className:'ehx-color-trigger' }, [chip, el('strong', {}, [label]), code]);
  function setValue(next: string) {
    value = next;
    chip.style.backgroundColor = next;
    code.textContent = next.toUpperCase();
  }
  setValue(value);

  let editor: ReturnType<typeof colorEditor> | undefined;
  const popup = popover({
    trigger, ariaLabel:label,
    onOpenChange:open => { if (open) editor?.render(value); },
    content:() => {
      editor = colorEditor(label, fallback, next => {
        if (next !== value) {
          onSave(next);
          setValue(next);
        }
        popup.close();
      });
      return editor.panel;
    },
  });
  return { trigger, setValue };
}

function colorEditor(label: string, fallback: string, commit: (next: string) => void) {
  const ru = resolveLang() === 'ru';
  const preview = el('span', { className:'ehx-color-chip' });
  const hex = input({ ariaLabel: label + ' HEX', placeholder:'#RRGGBB', autocomplete:'off' });
  hex.spellcheck = false;
  const rgb = [0, 0, 0];
  let hsv = rgbToHsv(0, 0, 0);
  const wheel = el('div', { className:'ehx-color-wheel' });
  wheel.title = ru ? 'Оттенок и насыщенность' : 'Hue and saturation';
  const brightnessLabel = ru ? 'Яркость' : 'Brightness';
  const brightness = slider({
    max:100, showValue:true, ariaLabel:brightnessLabel,
    onInput: n => { hsv.v = n / 100; fromWheel(); },
  });
  function fromWheel() {
    render(hexOf(hsvToRgb(hsv.h, hsv.s, hsv.v)), false, true);
  }
  function pick(e: PointerEvent) {
    const rect = wheel.getBoundingClientRect();
    const x = 2 * (e.clientX - rect.left) / rect.width - 1;
    const y = 2 * (e.clientY - rect.top) / rect.height - 1;
    hsv.h = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
    hsv.s = Math.min(1, Math.hypot(x, y));
    if (!hsv.v) hsv.v = 1;
    fromWheel();
  }
  wheel.onpointerdown = e => {
    if (e.button !== 0 || !e.isPrimary) return;
    wheel.setPointerCapture(e.pointerId);
    pick(e);
  };
  wheel.onpointermove = e => { if (wheel.hasPointerCapture(e.pointerId)) pick(e); };
  const channels = ['R', 'G', 'B'].map((name, i) => slider({
    max:255, showValue:true, ariaLabel: label + ' ' + name,
    onInput: n => { rgb[i] = n; render(hexOf(rgb)); },
  }));
  const samples = presets.map(color => el('button', {
    type:'button', className:'ehx-color-chip', title:color, ariaLabel:color,
    style:{ backgroundColor:color }, onClick:() => render(color),
  }));
  const save = button({ label:t('common.save'), size:'sm', onClick:() => commit(hexOf(rgb)) });
  const reset = button({ label:ru ? 'По умолчанию' : 'Default', variant:'outline', size:'sm', onClick:() => render(fallback) });

  function render(next: string, typing = false, preserveHsv = false) {
    const valid = /^#?[0-9a-f]{6}$/i.test(next);
    save.disabled = !valid;
    hex.setAttribute('aria-invalid', String(!valid));
    if (!valid) return;
    const digits = next.replace(/^#/, '').toLowerCase();
    if (!typing) hex.value = '#' + digits.toUpperCase();
    preview.style.backgroundColor = '#' + digits;
    rgb.forEach((_, i) => { rgb[i] = parseInt(digits.slice(i * 2, i * 2 + 2), 16); });
    if (!preserveHsv) hsv = rgbToHsv(rgb[0]!, rgb[1]!, rgb[2]!);
    const angle = hsv.h * Math.PI / 180;
    wheel.style.setProperty('--x', (50 + 50 * hsv.s * Math.sin(angle)) + '%');
    wheel.style.setProperty('--y', (50 - 50 * hsv.s * Math.cos(angle)) + '%');
    wheel.style.setProperty('--shade', String(1 - hsv.v));
    setSliderValue(brightness, Math.round(hsv.v * 100));
    brightness.style.setProperty('--channel', 'linear-gradient(to right,#000,' + hexOf(hsvToRgb(hsv.h,hsv.s,1)) + ')');
    channels.forEach((control, i) => {
      setSliderValue(control, rgb[i]!);
      const end = (n: number) => hexOf(rgb.map((v, j) => i === j ? n : v));
      control.style.setProperty('--channel', 'linear-gradient(to right,' + end(0) + ',' + end(255) + ')');
    });
    samples.forEach((swatch, i) => swatch.setAttribute('aria-pressed', String(presets[i] === '#' + digits)));
  }
  hex.addEventListener('input', () => render(hex.value.trim(), true));
  hex.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save.click(); }
  });
  const panel = el('div', { className:'ehx-color-panel' }, [
    el('strong', {}, [label]),
    el('div', { className:'ehx-color-row' }, [preview, hex]),
    wheel,
    el('div', { className:'ehx-color-row ehx-color-brightness' }, [brightnessLabel, brightness]),
    el('div', { className:'ehx-color-presets' }, samples),
    ...channels.map((control, i) => el('div', { className:'ehx-color-row' }, ['RGB'[i], control])),
    el('div', { className:'ehx-color-actions' }, [reset, save]),
  ]);
  return { panel, render };
}

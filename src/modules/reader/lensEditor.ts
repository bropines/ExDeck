import { gmCopy } from '@/core/gm';
import { resolveLang } from '@/i18n';
import { button, el, toast } from '@/ui/kit';
import { editsTag } from '@/vendor/lens/render/edits';
import { putEdits } from '@/vendor/lens/store';
import type { LensResult } from '@/vendor/lens/types';
import { correctedBlocks, correctedOcr, ocrParagraphs, transcript } from './lensText';

export function openLensEditor(root: HTMLElement, answer: LensResult, onSave: () => void, page = 1) {
  const ru = resolveLang() === 'ru';
  const dialog = document.createElement('dialog');
  const title = ru ? 'Правка перевода и OCR' : 'Edit translation and OCR';
  dialog.setAttribute('aria-label', title);
  dialog.style.cssText = 'margin:auto;padding:16px;width:min(500px,92vw);max-height:85dvh;box-sizing:border-box;border:1px solid var(--ehx-border,#414147);border-radius:12px;background:var(--ehx-card,#19191c);color:var(--ehx-foreground,#fafafa);text-align:left';
  const bar = el('div');
  bar.style.cssText = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:12px';
  const fields = el('div');
  fields.style.cssText = 'max-height:52dvh;overflow:auto;margin:12px 0;padding:2px 6px 2px 2px';
  const status = el('small');
  status.setAttribute('role','status');
  const makePane = (source: boolean, original: string[]) => {
    const panel = el('div');
    if (source) panel.append(el('small', { textContent: ru
      ? 'Правки OCR сохраняются локально. Перевод останется прежним.'
      : 'OCR edits are local. The translation stays unchanged.' }));
    const inputs = original.map((text, i) => {
      const input = document.createElement('textarea');
      input.value = (source ? answer.ocrEdits?.[i] : answer.edits?.[i]?.text) ?? text;
      input.maxLength = Math.max(source ? 10000 : 2000, input.value.length);
      input.rows = Math.min(7, Math.max(2, input.value.split('\n').length, Math.ceil(input.value.length / 45)));
      input.dir = 'auto';
      const label = (source ? 'OCR ' : ru ? 'Реплика ' : 'Paragraph ') + (i + 1);
      input.setAttribute('aria-label', label);
      input.style.cssText = 'display:block;width:100%;resize:vertical;box-sizing:border-box;border:1px solid var(--ehx-border,#444);border-radius:7px;padding:9px;background:var(--ehx-background,#111);color:inherit;font:inherit;line-height:1.45';
      const header = el('div');
      header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:6px';
      header.append(label, button({
        label: ru ? 'Сбросить' : 'Reset', variant:'ghost', size:'sm',
        onClick: () => { input.value = text; input.focus(); },
      }));
      panel.append(header, input);
      return input;
    });
    return { panel, values: () => inputs.map(input => input.value) };
  };
  const translation = makePane(false, answer.blocks.map(b => b.translation));
  const ocr = makePane(true, ocrParagraphs(answer));
  let active = answer.blocks.length ? translation : ocr;
  const tab = (label: string, pane: typeof translation) => button({
    label, variant:'secondary', size:'sm', onClick:() => { active = pane; refresh(); },
  });
  const translatedTab = tab(ru ? 'Перевод' : 'Translation', translation);
  const sourceTab = tab(ru ? 'Исходник OCR' : 'Source OCR', ocr);
  const refresh = () => {
    fields.replaceChildren(active.panel);
    fields.scrollTop = 0;
    status.textContent = '';
    for (const [btn, pane] of [[translatedTab,translation],[sourceTab,ocr]] as const) {
      btn.setAttribute('aria-pressed',String(pane === active));
      btn.style.boxShadow = pane === active ? 'inset 0 -2px currentColor' : '';
    }
  };
  if (answer.blocks.length) bar.append(translatedTab);
  if (answer.ocr.length) bar.append(sourceTab);
  refresh();
  const output = (download: boolean) => {
    const text = transcript(active.values());
    if (!text) {
      status.textContent = ru ? 'Нет текста' : 'No text';
      return;
    }
    if (download) {
      const link = document.createElement('a');
      link.download = 'exdeck-' + (active === ocr ? 'ocr-' : 'translation-') + page + '.txt';
      link.href = URL.createObjectURL(new Blob([text], {type:'text/plain;charset=utf-8'}));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      return;
    }
    void (async () => {
      try {
        if (!gmCopy(text)) await navigator.clipboard.writeText(text);
        status.textContent = ru ? 'Скопировано' : 'Copied';
      } catch {
        status.textContent = ru ? 'Нет доступа к буферу обмена' : 'Clipboard unavailable';
      }
    })();
  };
  bar.append(button({label:ru ? 'Копировать' : 'Copy', size:'sm', variant:'ghost', onClick:() => output(false)}),
    button({label:'↓ TXT', size:'sm', variant:'ghost', onClick:() => output(true)}));
  const actions = el('div');
  actions.style.cssText = 'display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap';
  const save = () => {
    const edits = correctedBlocks(answer, translation.values());
    const changed = editsTag(edits) !== editsTag(answer.edits);
    const source = correctedOcr(answer, ocr.values());
    const sourceChanged = JSON.stringify(source) !== JSON.stringify(answer.ocrEdits);
    if (source) answer.ocrEdits = source;
    else delete answer.ocrEdits;
    if (edits) answer.edits = edits;
    else delete answer.edits;
    dialog.close();
    if (changed) onSave();
    if (changed || sourceChanged) void putEdits(answer).catch(() => false).then(saved => {
      if (!saved) toast({title:ru ? 'Правки останутся только в памяти этой вкладки' : 'Edits kept in this tab only'});
    });
  };
  actions.append(status, button({label:ru ? 'Отмена' : 'Cancel', variant:'secondary', onClick:() => dialog.close()}),
    button({label:ru ? 'Сохранить' : 'Save', onClick:save}));
  dialog.append(el('strong', {textContent:title}), bar, fields, actions);
  dialog.onclose = () => dialog.remove();
  dialog.onkeydown = e => e.stopPropagation();
  root.append(dialog);
  dialog.showModal();
  return { dialog, save };
}

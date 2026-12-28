import { ICONS } from '../reader/viewerIcons';
import { svgEl } from '@/ui/kit';
import { translateText } from '@/core/translate';
import { t } from '@/i18n';
import { loadReaderSettings } from '@/modules/reader/settings';

// Use the complete article even when the visible excerpt is collapsed.
export function articleText(body: Element) {
  const parts: string[] = [];
  function collect(parent: Element) {
    for (const node of parent.childNodes) {
      if (node instanceof Text) parts.push(node.data);
      if (!(node instanceof Element) || node.matches('script,style,del,s,strike,button,[hidden]')) continue;
      if (node.matches('p,li,div')) parts.push('\n');
      collect(node);
      if (node.matches('p,li,div,br')) parts.push('\n');
    }
  }
  collect(body);
  return parts.join('').replace(/\n{3,}/g, '\n\n').trim();
}

function translationControl(getText: () => string) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ehx-news-translate';
  function setIcon(state: 'translate' | 'showOriginal' | 'translating' | 'translateError') {
    button.title = t(`comment.${state}`);
    button.setAttribute('aria-label', button.title);
    button.dataset.state = state;
    const icon = state === 'translate' ? ICONS.translate() : ICONS.reload();
    if (state === 'showOriginal') {
      icon.replaceChildren(svgEl('path', { d:'M9 4 3 10l6 6M3 10h11a6 6 0 0 1 6 6v3' }));
    }
    button.replaceChildren(icon);
  }
  const box = document.createElement('div');
  box.className = 'ehx-news-result';
  box.setAttribute('translate','no');
  box.setAttribute('role','status');
  box.hidden = true;
  let disposed = false;
  function show(visible: boolean) {
    box.hidden = !visible;
    button.setAttribute('aria-expanded', String(visible));
    setIcon(visible ? 'showOriginal' : 'translate');
  }
  show(false);
  button.onclick = async () => {
    if (button.disabled) return;
    if (!box.hidden) return show(false);
    const target = loadReaderSettings().lensTargetLang || 'ru';
    if (box.lang === target) return show(true);
    const text = getText();
    if (!text) return;
    button.disabled = true;
    setIcon('translating');
    try {
      const result = await translateText(text, target);
      if (disposed) return;
      box.textContent = result;
      box.lang = target;
      show(true);
    } catch {
      setIcon('translateError');
    } finally {
      button.disabled = false;
    }
  };
  return { button, box, dispose() {
    disposed = true;
    button.remove();
    box.remove();
  }};
}

export function bountyTranslation(body: Element, label: string) {
  const {button, box, dispose} = translationControl(() => articleText(body));
  const wrap = document.createElement('div');
  wrap.className = 'ehx-bounty-text';
  button.setAttribute('aria-description', label);
  body.before(wrap);
  wrap.append(body, button, box);
  return () => {
    dispose();
    wrap.replaceWith(body);
  };
}

export function newsTranslation(body: Element) {
  const {button, box, dispose} = translationControl(() =>
    [title?.textContent.trim(), articleText(body)].filter(Boolean).join('\n\n'));
  const title = body.parentElement?.querySelector(':scope > .newstitle');
  const date = body.parentElement?.querySelector(':scope > .newsdate');
  const header = document.createElement('header');
  if (title && date) {
    header.className = 'ehx-news-header';
    title.before(header);
    header.append(title, date, button);
  } else body.before(button);
  body.before(box);
  return () => {
    dispose();
    if (title && date) header.replaceWith(title, date);
  };
}

import { resolveLang } from '@/i18n';

/** Range links are offsets in a search, not page numbers. Keep the site's exact URLs. */
export function enhanceRangeBar(): () => void {
  const bar = document.getElementById('rangebar');
  if (!bar || bar.closest('.ehx-ranges')) return () => {};
  const ru = resolveLang() === 'ru';
  const panel = document.createElement('div');
  const details = document.createElement('details');
  const grid = document.createElement('div');
  grid.className = 'ehx-range-grid';
  const refreshGrid = () => {
    grid.replaceChildren();
    if (!details.open) return;
    for (const marker of bar.children) grid.append(marker.cloneNode(true));
  };
  details.addEventListener('toggle', refreshGrid);
  panel.className = 'ehx-ranges';
  const summary = document.createElement('summary');
  const count = document.createElement('span');
  const hint = document.createElement('p');
  summary.append(ru ? 'Диапазон поиска' : 'Search range', count);
  details.append(summary, hint, grid);

  // The native builder may run after mount. Some searches have markers without links.
  const labels: HTMLElement[] = [];
  function clearLabels() {
    for (const label of labels) label.remove();
    labels.length = 0;
  }
  const update = () => {
    clearLabels();
    const markers = bar.querySelectorAll<HTMLElement>(':scope > a > div, :scope > div');
    if (!markers.length) {
      if (panel.parentNode) panel.replaceWith(bar);
      return;
    }
    let first = 0;
    let last = 0;
    markers.forEach((marker, index) => {
      const number = index + 1;
      const active = marker.dataset.inrange === '1';
      if (active) {
        first ||= number;
        last = number;
      }
      const label = document.createElement('span');
      label.textContent = String(number);
      label.title = (ru ? 'Диапазон ' : 'Range ') + number;
      if (active) label.setAttribute('aria-current', 'location');
      marker.append(label);
      labels.push(label);
    });
    refreshGrid();
    const range = first === last ? String(first) : first + '–' + last;
    count.textContent = first ? range + ' / ' + markers.length : '';
    const linked = bar.querySelector(':scope > a[href]');
    hint.textContent = ru
      ? 'Числа обозначают участки выдачи. ' + (first ? 'Текущий выделен. ' : '') +
        (linked ? 'Нажмите на число для перехода.' : '')
      : 'Each number represents a section of the results. ' + (first ? 'Your position is highlighted. ' : '') +
        (linked ? 'Select a number to jump there.' : '');
    if (!panel.parentNode) {
      bar.before(panel);
      panel.append(bar, details);
    }
  };
  update();
  const observer = new MutationObserver(update);
  observer.observe(bar, { childList: true });
  return () => {
    observer.disconnect();
    clearLabels();
    if (panel.parentNode) panel.replaceWith(bar);
  };
}

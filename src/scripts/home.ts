import { countDone, loadState } from './progress';

function paintHomeProgress() {
  const cards = document.querySelectorAll<HTMLElement>('[data-course-card]');
  cards.forEach((card) => {
    const slug = card.dataset.courseCard || '';
    const total = Number(card.dataset.total || 0);
    const state = loadState(slug);
    const done = Math.min(countDone(state), total);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    const fill = card.querySelector<HTMLElement>('.progress-fill');
    const pctEl = card.querySelector<HTMLElement>('[data-progress-pct]');
    const detail = card.querySelector<HTMLElement>('[data-progress-detail]');
    const bar = card.querySelector<HTMLElement>('[role="progressbar"]');
    if (fill) fill.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = done === 0 ? 'Not started' : pct === 100 ? 'Complete' : `${pct}%`;
    if (detail) detail.textContent = done === 0 ? '0 of ' + total + ' steps' : `${done} of ${total} steps`;
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
  });

  // Clear all progress, only after a clear confirmation.
  document.querySelectorAll<HTMLButtonElement>('[data-reset-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.resetCourse || '';
      if (!slug) return;
      if (!window.confirm('Clear saved progress for this course in this browser?')) return;
      try {
        localStorage.removeItem('ignisia-progress:' + slug);
      } catch {
        // Nothing else to do if storage is unavailable.
      }
      paintHomeProgress();
    });
  });
}

paintHomeProgress();
window.addEventListener('pageshow', paintHomeProgress);

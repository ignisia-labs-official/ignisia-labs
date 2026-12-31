import { countDone, loadState, saveState, type ProgressState } from './progress';

const root = document.querySelector<HTMLElement>('[data-course-page]')!;

if (root) {
  const slug = root.dataset.courseSlug || '';
  let state: ProgressState = loadState(slug);

  const total = Number(root.dataset.total || 0);
  const progressBar = root.querySelector<HTMLElement>('[data-course-progressbar]');
  const progressFill = root.querySelector<HTMLElement>('[data-course-fill]');
  const progressLabel = root.querySelector<HTMLElement>('[data-course-progress-label]');

  function persist() {
    saveState(slug, state);
    paintProgress();
  }

  function paintProgress() {
    const done = Math.min(countDone(state), total);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressBar) progressBar.setAttribute('aria-valuenow', String(pct));
    if (progressLabel) {
      progressLabel.textContent = done === 0 ? `0 of ${total} steps done` : done >= total ? `Complete: ${done} of ${total} steps` : `${done} of ${total} steps done (${pct}%)`;
    }

    // A module is done when every lesson, its quiz and every exercise item is done.
    root.querySelectorAll<HTMLElement>('[data-module]').forEach((moduleEl) => {
      const moduleId = moduleEl.dataset.module || '';
      const links = root.querySelectorAll<HTMLElement>(`[data-toc-link="${moduleId}"]`);
      let moduleDone = true;
      moduleEl.querySelectorAll<HTMLInputElement>('input[data-lesson]').forEach((cb) => {
        if (!cb.checked) moduleDone = false;
      });
      moduleEl.querySelectorAll<HTMLInputElement>('input[data-exercise-key]').forEach((cb) => {
        if (!cb.checked) moduleDone = false;
      });
      if (!state.quiz[moduleId]) moduleDone = false;
      links.forEach((link) => link.classList.toggle('done', moduleDone));
    });
  }

  // Lessons: saved checkboxes.
  root.querySelectorAll<HTMLInputElement>('input[data-lesson]').forEach((cb) => {
    const id = cb.dataset.lesson || '';
    cb.checked = state.lessons[id] === true;
    cb.addEventListener('change', () => {
      state.lessons[id] = cb.checked;
      persist();
    });
  });

  // Quiz: check one answer at a time, give instant feedback and an explanation.
  root.querySelectorAll<HTMLElement>('[data-quiz-module]').forEach((quizEl) => {
    const moduleId = quizEl.dataset.quizModule || '';
    const questions = Array.from(quizEl.querySelectorAll<HTMLElement>('[data-question]'));
    const status = quizEl.querySelector<HTMLElement>('[data-quiz-status]');
    const checkBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-check]');
    const resetBtn = quizEl.querySelector<HTMLButtonElement>('[data-quiz-reset]');

    if (state.quiz[moduleId] && status) {
      status.textContent = 'Passed earlier. Try again any time.';
    }

    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        let allCorrect = true;
        let allAnswered = true;
        questions.forEach((q) => {
          const answer = Number(q.dataset.answer || 0);
          const chosen = q.querySelector<HTMLInputElement>('input[type="radio"]:checked');
          const feedback = q.querySelector<HTMLElement>('[data-q-feedback]');
          const explain = q.querySelector<HTMLElement>('[data-q-explain]');
          const correctInput = q.querySelector<HTMLInputElement>(`input[type="radio"][value="${answer}"]`);
          const correctLabel = correctInput?.closest<HTMLElement>('.quiz-option');
          const correctText = correctLabel?.querySelector<HTMLElement>('.option-text')?.textContent?.trim() || 'the highlighted option';
          const whyText = explain?.textContent?.trim() || '';
          q.querySelectorAll<HTMLElement>('.quiz-option').forEach((label) => {
            label.classList.remove('correct', 'wrong');
            label.querySelectorAll('.answer-tag').forEach((tag) => tag.remove());
          });
          const addTag = (label: HTMLElement | null | undefined, text: string) => {
            if (!label) return;
            const tag = document.createElement('span');
            tag.className = 'answer-tag';
            tag.textContent = text;
            label.appendChild(tag);
          };
          if (!chosen) {
            allAnswered = false;
            allCorrect = false;
            if (feedback) {
              feedback.className = 'quiz-feedback bad';
              feedback.textContent = 'Choose an answer first.';
            }
            if (explain) explain.hidden = true;
            return;
          }
          const isCorrect = Number(chosen.value) === answer;
          const chosenLabel = chosen.closest<HTMLElement>('.quiz-option');
          chosenLabel?.classList.add(isCorrect ? 'correct' : 'wrong');
          addTag(chosenLabel, isCorrect ? 'Correct answer' : 'Your choice');
          // Always name the right answer in text too, not by colour alone.
          if (!isCorrect) {
            correctLabel?.classList.add('correct');
            addTag(correctLabel, 'Correct answer');
          }
          if (feedback) {
            feedback.className = `quiz-feedback ${isCorrect ? 'ok' : 'bad'}`;
            feedback.textContent = isCorrect
              ? `Correct. ${whyText}`
              : `Not quite. The correct answer is "${correctText}". ${whyText} Try again when you are ready.`;
          }
          if (explain) explain.hidden = false;
          if (!isCorrect) allCorrect = false;
        });

        if (allCorrect) {
          state.quiz[moduleId] = true;
          if (status) status.textContent = 'Quiz passed. Saved in this browser.';
          persist();
        } else if (status) {
          status.textContent = allAnswered ? 'Some answers need another look.' : 'Answer every question, then check again.';
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        questions.forEach((q) => {
          q.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((input) => {
            input.checked = false;
          });
          q.querySelectorAll<HTMLElement>('.quiz-option').forEach((label) => {
            label.classList.remove('correct', 'wrong');
            label.querySelectorAll('.answer-tag').forEach((tag) => tag.remove());
          });
          const feedback = q.querySelector<HTMLElement>('[data-q-feedback]');
          const explain = q.querySelector<HTMLElement>('[data-q-explain]');
          if (feedback) {
            feedback.className = 'quiz-feedback';
            feedback.textContent = '';
          }
          if (explain) explain.hidden = true;
        });
        if (status) status.textContent = state.quiz[moduleId] ? 'Passed earlier. Try again any time.' : '';
      });
    }
  });

  // Exercise checklists.
  root.querySelectorAll<HTMLInputElement>('input[data-exercise-key]').forEach((cb) => {
    const key = cb.dataset.exerciseKey || '';
    cb.checked = state.exercise[key] === true;
    const row = cb.closest('.check-item');
    row?.classList.toggle('done', cb.checked);
    cb.addEventListener('change', () => {
      state.exercise[key] = cb.checked;
      row?.classList.toggle('done', cb.checked);
      persist();
    });
  });

  // Final project rubric.
  const rubricTotalEl = root.querySelector<HTMLElement>('[data-rubric-total]');
  const allRubricPoints = Array.from(root.querySelectorAll<HTMLInputElement>('input[data-rubric-key]'))
    .reduce((sum, i) => sum + Number(i.dataset.points || 0), 0);
  function paintRubricTotal() {
    if (!rubricTotalEl) return;
    const points = Array.from(root.querySelectorAll<HTMLInputElement>('input[data-rubric-key]'))
      .filter((i) => i.checked)
      .reduce((sum, i) => sum + Number(i.dataset.points || 0), 0);
    rubricTotalEl.textContent = `Self-score: ${points} points of ${allRubricPoints}`;
  }
  root.querySelectorAll<HTMLInputElement>('input[data-rubric-key]').forEach((cb) => {
    const key = cb.dataset.rubricKey || '';
    cb.checked = state.project[key] === true;
    cb.addEventListener('change', () => {
      state.project[key] = cb.checked;
      paintRubricTotal();
      persist();
    });
  });
  paintRubricTotal();

  // Clear this course's saved progress after a confirmation.
  root.querySelectorAll<HTMLButtonElement>('[data-reset-course]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!window.confirm('Clear saved progress for this course in this browser?')) return;
      try {
        localStorage.removeItem('ignisia-progress:' + slug);
      } catch {
        // Keep going: the in-memory state still resets below.
      }
      state = { lessons: {}, quiz: {}, exercise: {}, project: {}, notes: {} };
      root.querySelectorAll<HTMLInputElement>('input[data-lesson], input[data-exercise-key], input[data-rubric-key], input[type="radio"]').forEach((input) => {
        input.checked = false;
      });
      root.querySelectorAll<HTMLTextAreaElement>('textarea[data-note-key]').forEach((area) => {
        area.value = '';
      });
      root.querySelectorAll('.check-item').forEach((row) => row.classList.remove('done'));
      root.querySelectorAll('.quiz-option').forEach((label) => label.classList.remove('correct', 'wrong'));
      root.querySelectorAll('[data-q-explain]').forEach((el) => ((el as HTMLElement).hidden = true));
      root.querySelectorAll('[data-q-feedback]').forEach((el) => ((el as HTMLElement).textContent = ''));
      root.querySelectorAll('[data-quiz-status]').forEach((el) => ((el as HTMLElement).textContent = ''));
      paintRubricTotal();
      saveState(slug, state);
      paintProgress();
    });
  });

  // Notes in exercises: saved a moment after typing stops.
  const noteTimers = new Map<string, number>();
  root.querySelectorAll<HTMLTextAreaElement>('textarea[data-note-key]').forEach((area) => {
    const key = area.dataset.noteKey || '';
    area.value = state.notes[key] || '';
    const hint = area.parentElement?.querySelector<HTMLElement>('[data-saved-note]');
    area.addEventListener('input', () => {
      state.notes[key] = area.value;
      window.clearTimeout(noteTimers.get(key));
      noteTimers.set(
        key,
        window.setTimeout(() => {
          saveState(slug, state);
          if (hint) hint.textContent = 'Saved in this browser.';
        }, 350),
      );
    });
  });

  // Copy buttons on code samples and template links.
  root.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copy || '';
      const target = document.getElementById(targetId);
      if (!target) return;
      const text = target.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      const oldText = btn.textContent || 'Copy code';
      const oldLabel = btn.getAttribute('aria-label') || 'Copy code sample';
      const live = document.getElementById('copy-status');
      btn.textContent = 'Copied';
      btn.setAttribute('aria-label', 'Copied to clipboard');
      if (live) live.textContent = `${oldLabel.replace(/^Copy code sample:\s*/i, '')} copied to clipboard.`;
      window.setTimeout(() => {
        btn.textContent = oldText;
        btn.setAttribute('aria-label', oldLabel);
      }, 1600);
    });
  });

  paintProgress();
  window.addEventListener('pageshow', paintProgress);
}

// Browser-only progress helpers. Data stays in localStorage under ignisia-progress:<slug>.

export interface ProgressState {
  lessons: Record<string, boolean>;
  quiz: Record<string, boolean>;
  exercise: Record<string, boolean>;
  project: Record<string, boolean>;
  notes: Record<string, string>;
}

export const emptyState = (): ProgressState => ({
  lessons: {},
  quiz: {},
  exercise: {},
  project: {},
  notes: {},
});

const prefix = () => (window as any).IGNISIA_STORAGE_PREFIX || 'ignisia-progress:';
const keyFor = (slug: string) => `${prefix()}${slug}`;

export function loadState(slug: string): ProgressState {
  try {
    const raw = localStorage.getItem(keyFor(slug));
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    return {
      lessons: parsed.lessons || {},
      quiz: parsed.quiz || {},
      exercise: parsed.exercise || {},
      project: parsed.project || {},
      notes: parsed.notes || {},
    };
  } catch {
    return emptyState();
  }
}

export function saveState(slug: string, state: ProgressState): boolean {
  try {
    localStorage.setItem(keyFor(slug), JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function countDone(state: ProgressState): number {
  let n = 0;
  for (const group of [state.lessons, state.quiz, state.exercise, state.project]) {
    for (const value of Object.values(group)) {
      if (value === true) n += 1;
    }
  }
  return n;
}

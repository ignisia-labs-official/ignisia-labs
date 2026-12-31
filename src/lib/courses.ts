export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Exercise {
  id: string;
  title: string;
  intro: string;
  items: string[];
  note?: string;
}

export interface CodeSample {
  language: string;
  label: string;
  source: string;
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  body: string;
  code?: CodeSample;
  do: string;
}

export interface Module {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  exercise: Exercise;
}

export interface RubricRow {
  criterion: string;
  points: number;
  looksLike: string;
}

export interface FinalProject {
  title: string;
  brief: string;
  steps: string[];
  deliverables: string[];
  rubric: RubricRow[];
}

export interface TemplateFile {
  name: string;
  path: string;
  description: string;
}

export interface Course {
  slug: string;
  number: number;
  title: string;
  shortTitle?: string;
  promise: string;
  audience: string;
  time: string;
  outcomes: string[];
  borrowed: { name: string; pattern: string }[];
  modules: Module[];
  finalProject: FinalProject;
  recap: string[];
  glossary: { term: string; definition: string }[];
  next: string[];
  templates: TemplateFile[];
  research: { path: string; sources: number };
}

const modules = import.meta.glob<{ default: Course }>('../data/courses/*.json', { eager: true });

export const courses: Course[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.number - b.number);

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function courseUnits(course: Course): number {
  return course.modules.reduce((sum, mod) => {
    return sum + mod.lessons.length + 1 + mod.exercise.items.length;
  }, 0) + course.finalProject.rubric.length;
}

export function totalMinutes(course: Course): number {
  const reading = course.modules.reduce((sum, m) => sum + m.lessons.reduce((s, l) => s + l.minutes, 0), 0);
  return reading;
}

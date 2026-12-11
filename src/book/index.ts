import { KAPITEL_1 } from './chapters/kapitel-1';
import { KAPITEL_2 } from './chapters/kapitel-2';
import type { Chapter, Exercise, Lesson, OrderExercise } from './types';

export type * from './types';

/** Alle Kapitel in Buchreihenfolge. Neue Kapitel hier anhängen. */
export const BOOK: Chapter[] = [KAPITEL_1, KAPITEL_2];

export const ALL_LESSONS: Lesson[] = BOOK.flatMap((c) => c.lessons);

export function findLesson(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function chapterOf(lesson: Lesson): Chapter {
  return BOOK.find((c) => c.lessons.includes(lesson))!;
}

/** Die Lektion danach im Buch, falls es eine gibt. */
export function nextLesson(lesson: Lesson): Lesson | undefined {
  return ALL_LESSONS[ALL_LESSONS.indexOf(lesson) + 1];
}

/** Ab diesem Anteil richtiger Antworten gilt der Abschlusstest als bestanden. */
export const PASS_RATIO = 0.8;

export const isPassed = (correct: number, total: number) => total > 0 && correct / total >= PASS_RATIO;

export type LessonProgress = {
  lessonId: string;
  openedAt: number | null;
  /** Bester Anteil richtiger Antworten im Abschlusstest, 0 bis 1 */
  bestScore: number | null;
  passedAt: number | null;
};

/** Empfohlen ist die erste Lektion im Buch, deren Test noch nicht bestanden ist. */
export function recommendedLesson(progress: Map<string, LessonProgress>): Lesson | undefined {
  return ALL_LESSONS.find((l) => !progress.get(l.id)?.passedAt);
}

export function chapterDone(chapter: Chapter, progress: Map<string, LessonProgress>): number {
  return chapter.lessons.filter((l) => progress.get(l.id)?.passedAt).length;
}

/** Text eines gelegten Satzes; Bausteine werden ohne Leerzeichen zusammengesetzt. */
const joined = (tiles: string[]) => tiles.join('').replace(/\s+/g, '');

/** Prüft einen gelegten Satz. Gleich lautende Bausteine dürfen vertauscht sein. */
export function isOrderCorrect(ex: OrderExercise, placed: string[]): boolean {
  const given = joined(placed);
  return [ex.tiles, ...(ex.alternatives ?? [])].some((t) => joined(t) === given);
}

/** Zufällige Reihenfolge (Fisher-Yates); `random` ist austauschbar für Tests. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Eine Frage, wie sie angezeigt wird: Antworten bzw. Bausteine schon gemischt. */
export type PreparedExercise =
  | { kind: 'choice'; source: Exercise & { kind: 'choice' }; options: string[]; answer: number }
  | { kind: 'order'; source: OrderExercise; pool: string[] };

export function prepareExercise(ex: Exercise, random: () => number = Math.random): PreparedExercise {
  if (ex.kind === 'choice') {
    const order = shuffle(ex.options.map((_, i) => i), random);
    return { kind: 'choice', source: ex, options: order.map((i) => ex.options[i]), answer: order.indexOf(0) };
  }
  let pool = shuffle([...ex.tiles, ...(ex.extra ?? [])], random);
  // Nicht gleich in der richtigen Reihenfolge anzeigen, wenn es sich vermeiden lässt.
  for (let tries = 0; tries < 5 && pool.length > 1 && joined(pool.slice(0, ex.tiles.length)) === joined(ex.tiles); tries++) {
    pool = shuffle(pool, random);
  }
  return { kind: 'order', source: ex, pool };
}

/** Die Fragen für einen Durchgang: Übungen in Buchreihenfolge, der Test gemischt. */
export function buildRun(lesson: Lesson, part: 'uebung' | 'test', random: () => number = Math.random): PreparedExercise[] {
  const list = part === 'test' ? shuffle(lesson.test, random) : lesson.exercises;
  return list.map((e) => prepareExercise(e, random));
}

/** Schreibweise mit Kanji nur speichern, wenn sie sich von der Lesung unterscheidet. */
export function vocabFromWord(w: { ja: string; kana: string; de: string }) {
  return { german: w.de, kana: w.kana, written: w.ja !== w.kana ? w.ja : null, note: null };
}

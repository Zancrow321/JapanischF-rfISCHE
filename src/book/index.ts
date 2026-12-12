import { KAPITEL_1 } from './chapters/kapitel-1';
import { KAPITEL_2 } from './chapters/kapitel-2';
import { KAPITEL_3 } from './chapters/kapitel-3';
import { KAPITEL_4 } from './chapters/kapitel-4';
import { answerKey } from '@/lib/romaji';

import { numberExercises } from './numbers';
import { shuffle } from './shuffle';
import type { BookWord, Chapter, ChoiceExercise, Exercise, Lesson, OrderExercise, WriteExercise } from './types';

export type * from './types';
export { guessNumber, japaneseNumber, listenNumber, numberExercises, numberReadings, type JapaneseNumber } from './numbers';
export { shuffle };
export { DIALOGS, dialogSteps, dialogsFor, findDialog, type Dialog, type DialogLine, type DialogStep } from './dialogs';

/** Alle Kapitel in Buchreihenfolge. Neue Kapitel hier anhängen. */
export const BOOK: Chapter[] = [KAPITEL_1, KAPITEL_2, KAPITEL_3, KAPITEL_4];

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

/** Vergleich ohne lange Vokale: Anfänger schreiben oft „ju“ statt „jū“ oder „kyu“ statt „kyū“. */
const lenientKey = (s: string) => answerKey(s).replace(/uu/g, 'u').replace(/oo/g, 'o');

/** Prüft eine eingetippte Antwort (Romaji oder Kana). */
export function isWriteCorrect(ex: WriteExercise, input: string): boolean {
  if (!input.trim()) return false;
  const given = lenientKey(input);
  return ex.answers.some((a) => lenientKey(a) === given);
}

/** Eine Frage, wie sie angezeigt wird: Antworten bzw. Bausteine schon gemischt. */
export type PreparedExercise =
  | { kind: 'choice'; source: Exercise & { kind: 'choice' }; options: string[]; answer: number }
  | { kind: 'order'; source: OrderExercise; pool: string[] }
  | { kind: 'write'; source: WriteExercise };

export function prepareExercise(ex: Exercise, random: () => number = Math.random): PreparedExercise {
  if (ex.kind === 'choice') {
    const order = shuffle(ex.options.map((_, i) => i), random);
    return { kind: 'choice', source: ex, options: order.map((i) => ex.options[i]), answer: order.indexOf(0) };
  }
  if (ex.kind === 'write') return { kind: 'write', source: ex };
  let pool = shuffle([...ex.tiles, ...(ex.extra ?? [])], random);
  // Nicht gleich in der richtigen Reihenfolge anzeigen, wenn es sich vermeiden lässt.
  for (let tries = 0; tries < 5 && pool.length > 1 && joined(pool.slice(0, ex.tiles.length)) === joined(ex.tiles); tries++) {
    pool = shuffle(pool, random);
  }
  return { kind: 'order', source: ex, pool };
}

/** So viele Wortfragen kommen zusätzlich in den Abschlusstest. */
export const TEST_WORD_QUESTIONS = 3;

/** Bis zu drei falsche Antworten: zuerst aus derselben Lektion, dann aus dem ganzen Buch. */
function distractors(right: string, pick: (w: BookWord) => string, lesson: Lesson, random: () => number): string[] {
  const seen = new Set([right]);
  const out: string[] = [];
  const pools = [shuffle(lesson.words, random), shuffle(ALL_LESSONS.flatMap((l) => l.words), random)];
  for (const pool of pools) {
    for (const w of pool) {
      const v = pick(w);
      if (out.length >= 3) return out;
      if (!seen.has(v)) {
        seen.add(v);
        out.push(v);
      }
    }
  }
  return out;
}

/**
 * Wortfragen zu allen Wörtern der Lektion, abwechselnd Deutsch → Japanisch und Japanisch → Deutsch.
 * Sie entstehen aus der Wortliste, neue Wörter werden also automatisch mit abgefragt.
 */
export function wordExercises(lesson: Lesson, random: () => number = Math.random): ChoiceExercise[] {
  return lesson.words.map((w, i) => {
    const reading = w.ja !== w.kana ? ` (${w.kana})` : '';
    if (i % 2 === 0) {
      return {
        kind: 'choice',
        question: `Wie heißt „${w.de}“ auf Japanisch?`,
        options: [w.ja, ...distractors(w.ja, (x) => x.ja, lesson, random)],
        explain: `„${w.de}“ heißt ${w.ja}${reading}.`,
      };
    }
    return {
      kind: 'choice',
      question: 'Was bedeutet dieses Wort?',
      ja: w.ja,
      options: [w.de, ...distractors(w.de, (x) => x.de, lesson, random)],
      explain: `${w.ja}${reading} bedeutet „${w.de}“.`,
    };
  });
}

/**
 * Die Fragen für einen Durchgang: Übungen in Buchreihenfolge, danach alle Wörter der Lektion.
 * Der Test ist gemischt und enthält zusätzlich einige Wortfragen.
 */
export function buildRun(lesson: Lesson, part: 'uebung' | 'test', random: () => number = Math.random): PreparedExercise[] {
  const words = wordExercises(lesson, random);
  const nums = lesson.numbers;
  const list =
    part === 'test'
      ? shuffle(
          [
            ...lesson.test,
            ...shuffle(words, random).slice(0, TEST_WORD_QUESTIONS),
            ...(nums ? numberExercises(nums.range, nums.test, random) : []),
          ],
          random,
        )
      : [...lesson.exercises, ...(nums ? numberExercises(nums.range, nums.practice, random) : []), ...shuffle(words, random)];
  return list.map((e) => prepareExercise(e, random));
}

/** Anzahl der Fragen eines Durchgangs, für die Knöpfe auf der Lektionsseite. */
export function runLength(lesson: Lesson, part: 'uebung' | 'test'): number {
  const n = lesson.numbers;
  const size = n ? n.range[1] - n.range[0] + 1 : 0;
  return part === 'test'
    ? lesson.test.length + Math.min(TEST_WORD_QUESTIONS, lesson.words.length) + (n ? Math.min(n.test, size) : 0)
    : lesson.exercises.length + lesson.words.length + (n ? Math.min(n.practice, size) : 0);
}

/** Schreibweise mit Kanji nur speichern, wenn sie sich von der Lesung unterscheidet. */
export function vocabFromWord(w: { ja: string; kana: string; de: string }) {
  return { german: w.de, kana: w.kana, written: w.ja !== w.kana ? w.ja : null, note: null };
}

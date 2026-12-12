import type { SQLiteDatabase } from 'expo-sqlite';

import type { Exercise } from '@/book/types';

/** So oft hintereinander richtig, dann ist eine Frage aus der Fehlerkiste raus. */
export const MISTAKE_CLEAR_STREAK = 2;

export type MistakeSource = 'buch' | 'dialog' | 'katakana';

export type Mistake = {
  key: string;
  source: MistakeSource;
  origin: string | null;
  exercise: Exercise;
  rightStreak: number;
  wrongCount: number;
};

/** Gleiche Frage = gleicher Schlüssel, auch wenn falsche Antwortmöglichkeiten zufällig wechseln. */
export function mistakeKey(source: MistakeSource, ex: Exercise): string {
  const answer = ex.kind === 'choice' ? ex.options[0] : ex.kind === 'order' ? ex.tiles.join('|') : ex.answers.join('|');
  const ja = ex.kind === 'order' ? '' : (ex.ja ?? '');
  const listen = ex.kind === 'order' ? '' : (ex.listen ?? '');
  return [source, ex.kind, ex.question, ja, listen, answer].join('§');
}

/**
 * Antwort festhalten: jede Antwort zählt fürs Tagesziel. Falsche Antworten kommen in die Fehlerkiste,
 * richtige zählen dort nur beim Wiederholen (`review`) – zweimal in Folge richtig, und sie ist raus.
 */
export async function recordAnswer(
  db: SQLiteDatabase,
  a: { source: MistakeSource; origin?: string; exercise: Exercise; correct: boolean; review?: boolean },
  now = Date.now(),
): Promise<void> {
  await db.runAsync('INSERT INTO practice_log (source, correct, at) VALUES (?, ?, ?)', a.source, a.correct ? 1 : 0, now);
  const key = mistakeKey(a.source, a.exercise);
  if (!a.correct) {
    await db.runAsync(
      `INSERT INTO mistake (key, source, origin, exercise, right_streak, wrong_count, created_at, updated_at)
       VALUES (?, ?, ?, ?, 0, 1, ?, ?)
       ON CONFLICT(key) DO UPDATE SET right_streak = 0, wrong_count = wrong_count + 1,
         exercise = excluded.exercise, updated_at = excluded.updated_at`,
      key,
      a.source,
      a.origin ?? null,
      JSON.stringify(a.exercise),
      now,
      now,
    );
    return;
  }
  if (!a.review) return;
  const row = await db.getFirstAsync<{ right_streak: number }>('SELECT right_streak FROM mistake WHERE key = ?', key);
  if (!row) return;
  if (row.right_streak + 1 >= MISTAKE_CLEAR_STREAK) {
    await db.runAsync('DELETE FROM mistake WHERE key = ?', key);
  } else {
    await db.runAsync('UPDATE mistake SET right_streak = right_streak + 1, updated_at = ? WHERE key = ?', now, key);
  }
}

type Row = {
  key: string;
  source: MistakeSource;
  origin: string | null;
  exercise: string;
  right_streak: number;
  wrong_count: number;
};

/** Alle Fragen der Fehlerkiste, die zuletzt falsch beantworteten zuerst. */
export async function getMistakes(db: SQLiteDatabase): Promise<Mistake[]> {
  const rows = await db.getAllAsync<Row>(
    'SELECT key, source, origin, exercise, right_streak, wrong_count FROM mistake ORDER BY updated_at DESC',
  );
  return rows.map((r) => ({
    key: r.key,
    source: r.source,
    origin: r.origin,
    exercise: JSON.parse(r.exercise) as Exercise,
    rightStreak: r.right_streak,
    wrongCount: r.wrong_count,
  }));
}

export async function countMistakes(db: SQLiteDatabase): Promise<number> {
  const row = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM mistake');
  return row?.n ?? 0;
}

export async function clearMistakes(db: SQLiteDatabase): Promise<void> {
  await db.runAsync('DELETE FROM mistake');
}

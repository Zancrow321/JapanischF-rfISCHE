import type { SQLiteDatabase } from 'expo-sqlite';

import type { BookWord, LessonProgress } from '@/book';
import { vocabFromWord } from '@/book';

import { addWord, createList, getList } from './vocab';

type Row = {
  lesson_id: string;
  opened_at: number | null;
  best_score: number | null;
  passed_at: number | null;
  vocab_list_id: number | null;
};

const toProgress = (r: Row): LessonProgress & { vocabListId: number | null } => ({
  lessonId: r.lesson_id,
  openedAt: r.opened_at,
  bestScore: r.best_score,
  passedAt: r.passed_at,
  vocabListId: r.vocab_list_id,
});

export async function getAllLessonProgress(db: SQLiteDatabase): Promise<Map<string, LessonProgress>> {
  const rows = await db.getAllAsync<Row>('SELECT * FROM lesson_progress');
  return new Map(rows.map((r) => [r.lesson_id, toProgress(r)]));
}

export async function getLessonProgress(db: SQLiteDatabase, lessonId: string) {
  const row = await db.getFirstAsync<Row>('SELECT * FROM lesson_progress WHERE lesson_id = ?', lessonId);
  return row ? toProgress(row) : null;
}

/** Merkt sich, dass die Lektion geöffnet wurde (nur beim ersten Mal). */
export async function markLessonOpened(db: SQLiteDatabase, lessonId: string) {
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO lesson_progress (lesson_id, opened_at, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(lesson_id) DO UPDATE SET opened_at = COALESCE(opened_at, excluded.opened_at)`,
    lessonId,
    now,
    now,
  );
}

/** Speichert ein Testergebnis; behalten werden der beste Wert und das erste Bestehen. */
export async function saveTestResult(db: SQLiteDatabase, lessonId: string, score: number, passed: boolean) {
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO lesson_progress (lesson_id, opened_at, best_score, passed_at, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(lesson_id) DO UPDATE SET
       best_score = MAX(COALESCE(best_score, 0), excluded.best_score),
       passed_at = COALESCE(passed_at, excluded.passed_at),
       updated_at = excluded.updated_at`,
    lessonId,
    now,
    score,
    passed ? now : null,
    now,
  );
}

/** Die Vokabelliste der Lektion, falls sie übernommen wurde und noch existiert. */
export async function getLessonVocabList(db: SQLiteDatabase, lessonId: string): Promise<number | null> {
  const p = await getLessonProgress(db, lessonId);
  if (!p?.vocabListId) return null;
  return (await getList(db, p.vocabListId)) ? p.vocabListId : null;
}

/** Legt die Wörter der Lektion als Vokabelliste an. Anschalten über die Auswahl (vocabListItemId). */
export async function importLessonWords(
  db: SQLiteDatabase,
  lessonId: string,
  listName: string,
  words: BookWord[],
): Promise<number> {
  const listId = await createList(db, listName, 'builtin');
  for (const w of words) await addWord(db, listId, vocabFromWord(w));
  const now = Date.now();
  await db.runAsync(
    `INSERT INTO lesson_progress (lesson_id, vocab_list_id, updated_at) VALUES (?, ?, ?)
     ON CONFLICT(lesson_id) DO UPDATE SET vocab_list_id = excluded.vocab_list_id, updated_at = excluded.updated_at`,
    lessonId,
    listId,
    now,
  );
  return listId;
}

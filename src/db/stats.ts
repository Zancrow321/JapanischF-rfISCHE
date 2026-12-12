import type { SQLiteDatabase } from 'expo-sqlite';

/** Kalendertag in Ortszeit als Schlüssel, z. B. "2026-11-03". */
export function dayKey(time: number): string {
  const d = new Date(time);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/**
 * Lernserie: Anzahl aufeinanderfolgender Tage mit mindestens einer Übung, bis heute.
 * Wer heute noch nicht geübt hat, verliert die Serie nicht sofort: dann zählt bis gestern.
 */
export function streakFromDays(days: Set<string>, now: number): number {
  const oneDay = 86_400_000;
  let cursor = now;
  if (!days.has(dayKey(cursor))) cursor -= oneDay;
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor -= oneDay;
  }
  return streak;
}

/**
 * Lernserie mit Tagesziel: aufeinanderfolgende Tage, an denen mindestens `goal` Antworten gegeben wurden.
 * Ist das Ziel heute noch nicht erreicht, zählt die Serie bis gestern.
 */
export function goalStreak(counts: Map<string, number>, goal: number, now: number): number {
  const reached = new Set([...counts].filter(([, n]) => n >= goal).map(([day]) => day));
  return streakFromDays(reached, now);
}

/** Mögliche Tagesziele (Antworten pro Tag) */
export const DAILY_GOALS = [10, 20, 30, 50] as const;
export const DEFAULT_DAILY_GOAL = 20;
export const DAILY_GOAL_KEY = 'daily_goal';

export type LearningStats = {
  reviewsToday: number;
  correctToday: number;
  /** Tage am Stück mit erreichtem Tagesziel */
  streak: number;
  totalReviews: number;
  goal: number;
};

export async function getStats(db: SQLiteDatabase, now: number): Promise<LearningStats> {
  // Die letzten 400 Tage reichen für die Serie. Gezählt werden Lernkarten und Aufgaben ohne Karte
  // (Lernbuch, Dialoge, Katakana-Wörter).
  const since = now - 400 * 86_400_000;
  const rows = await db.getAllAsync<{ ok: number; at: number }>(
    `SELECT CASE WHEN rating >= 2 THEN 1 ELSE 0 END AS ok, reviewed_at AS at FROM review_log WHERE reviewed_at >= ?
     UNION ALL SELECT correct AS ok, at FROM practice_log WHERE at >= ?`,
    since,
    since,
  );
  const total = await db.getFirstAsync<{ n: number }>(
    'SELECT (SELECT COUNT(*) FROM review_log) + (SELECT COUNT(*) FROM practice_log) AS n',
  );
  const goalRow = await db.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', DAILY_GOAL_KEY);
  const goal = Number(goalRow?.value) > 0 ? Number(goalRow?.value) : DEFAULT_DAILY_GOAL;
  const today = dayKey(now);
  const counts = new Map<string, number>();
  let reviewsToday = 0;
  let correctToday = 0;
  for (const r of rows) {
    const key = dayKey(r.at);
    counts.set(key, (counts.get(key) ?? 0) + 1);
    if (key === today) {
      reviewsToday++;
      if (r.ok) correctToday++;
    }
  }
  return { reviewsToday, correctToday, streak: goalStreak(counts, goal, now), totalReviews: total?.n ?? 0, goal };
}

import type { SQLiteDatabase } from 'expo-sqlite';

import { SCHEMA_VERSION } from './schema';

/** Kennung der Sicherungsdatei, damit fremde JSON-Dateien abgelehnt werden. */
export const BACKUP_APP = 'japanisch-lernen';

/**
 * Alle Tabellen mit Lerndaten, Eltern vor Kindern (wegen der Fremdschlüssel).
 * Beim Löschen geht es in umgekehrter Reihenfolge.
 */
export const BACKUP_TABLES = [
  'settings',
  'item_selection',
  'study_set',
  'study_set_item',
  'review_card',
  'review_log',
  'vocab_list',
  'vocab',
  'meaning_override',
  'lesson_progress',
  'mistake',
  'practice_log',
] as const;

type Row = Record<string, unknown>;

export type Backup = {
  app: typeof BACKUP_APP;
  /** Datenbankversion beim Sichern */
  version: number;
  createdAt: string;
  tables: Partial<Record<(typeof BACKUP_TABLES)[number], Row[]>>;
};

export type BackupSummary = { lists: number; words: number; cards: number; answers: number };

export async function createBackup(db: SQLiteDatabase, now = new Date()): Promise<Backup> {
  const tables: Backup['tables'] = {};
  for (const t of BACKUP_TABLES) tables[t] = await db.getAllAsync<Row>(`SELECT * FROM ${t}`);
  return { app: BACKUP_APP, version: SCHEMA_VERSION, createdAt: now.toISOString(), tables };
}

export function summarize(b: Backup): BackupSummary {
  return {
    lists: b.tables.vocab_list?.length ?? 0,
    words: b.tables.vocab?.length ?? 0,
    cards: b.tables.review_card?.length ?? 0,
    answers: (b.tables.review_log?.length ?? 0) + (b.tables.practice_log?.length ?? 0),
  };
}

/** Prüft eine eingelesene Datei; wirft einen verständlichen Fehler, wenn sie nicht passt. */
export function parseBackup(text: string): Backup {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Die Datei ist keine Sicherung dieser App.');
  }
  const b = data as Partial<Backup>;
  if (!b || b.app !== BACKUP_APP || typeof b.version !== 'number' || typeof b.tables !== 'object' || !b.tables) {
    throw new Error('Die Datei ist keine Sicherung dieser App.');
  }
  if (b.version > SCHEMA_VERSION) {
    throw new Error('Die Sicherung stammt aus einer neueren App-Version. Bitte erst die App aktualisieren.');
  }
  return b as Backup;
}

/**
 * Ersetzt alle Lerndaten durch die Sicherung, in einer Transaktion: Geht etwas schief, bleibt alles beim Alten.
 * Spalten, die es in dieser Version nicht gibt, werden übersprungen; fehlende bekommen ihren Standardwert.
 */
export async function restoreBackup(db: SQLiteDatabase, b: Backup): Promise<void> {
  await db.withTransactionAsync(async () => {
    for (const t of [...BACKUP_TABLES].reverse()) await db.runAsync(`DELETE FROM ${t}`);
    for (const t of BACKUP_TABLES) {
      const rows = b.tables[t] ?? [];
      if (rows.length === 0) continue;
      const info = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${t})`);
      const known = new Set(info.map((c) => c.name));
      for (const row of rows) {
        const cols = Object.keys(row).filter((c) => known.has(c));
        if (cols.length === 0) continue;
        const values = cols.map((c) => row[c] as string | number | null);
        await db.runAsync(
          `INSERT INTO ${t} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`,
          ...values,
        );
      }
    }
  });
}

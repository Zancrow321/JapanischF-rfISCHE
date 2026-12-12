import { BACKUP_APP, parseBackup, summarize } from '../backup';
import { SCHEMA_VERSION } from '../schema';

describe('Sicherung', () => {
  const ok = { app: BACKUP_APP, version: SCHEMA_VERSION, createdAt: '2026-12-12T10:00:00Z', tables: { vocab: [{ id: 1 }], review_log: [{}, {}], practice_log: [{}] } };
  it('liest eine gültige Sicherung und zählt Inhalte', () => {
    const b = parseBackup(JSON.stringify(ok));
    expect(summarize(b)).toEqual({ lists: 0, words: 1, cards: 0, answers: 3 });
  });
  it('lehnt fremde Dateien ab', () => {
    expect(() => parseBackup('kein json')).toThrow('keine Sicherung');
    expect(() => parseBackup(JSON.stringify({ ...ok, app: 'andere' }))).toThrow('keine Sicherung');
  });
  it('lehnt Sicherungen aus neueren Versionen ab', () => {
    expect(() => parseBackup(JSON.stringify({ ...ok, version: SCHEMA_VERSION + 1 }))).toThrow('neueren App-Version');
  });
});

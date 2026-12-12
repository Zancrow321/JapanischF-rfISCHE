import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { isDesignId, Spacing } from '@/constants/theme';
import { createBackup, parseBackup, restoreBackup, summarize, type Backup } from '@/db/backup';
import { getSetting } from '@/db/settings';
import { DAILY_GOAL_KEY, DEFAULT_DAILY_GOAL } from '@/db/stats';
import { useDesign } from '@/hooks/use-design';
import { useSelection } from '@/hooks/use-selection';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { pickBackupFile, saveBackupFile } from '@/lib/backup-file';
import { REMINDER_KEY, scheduleDailyReminder } from '@/lib/reminder';

type State =
  | { kind: 'idle' }
  | { kind: 'busy' }
  | { kind: 'confirm'; backup: Backup }
  | { kind: 'done'; text: string }
  | { kind: 'error'; text: string };

/** Sicherung als Datei erstellen und wieder laden (z. B. beim Handywechsel). */
export function BackupSettings() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const { reload } = useSelection();
  const { setDesign } = useDesign();
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function save() {
    setState({ kind: 'busy' });
    try {
      const backup = await createBackup(db);
      await saveBackupFile(JSON.stringify(backup));
      const s = summarize(backup);
      setState({ kind: 'done', text: `Sicherung erstellt: ${s.lists} Listen, ${s.words} Wörter, ${s.answers} Antworten.` });
    } catch (e) {
      setState({ kind: 'error', text: `Sicherung fehlgeschlagen: ${(e as Error).message}` });
    }
  }

  async function pick() {
    setState({ kind: 'busy' });
    try {
      const text = await pickBackupFile();
      if (text === null) return setState({ kind: 'idle' });
      setState({ kind: 'confirm', backup: parseBackup(text) });
    } catch (e) {
      setState({ kind: 'error', text: (e as Error).message });
    }
  }

  async function restore(backup: Backup) {
    setState({ kind: 'busy' });
    try {
      await restoreBackup(db, backup);
      await reload();
      const design = await getSetting(db, 'design');
      if (isDesignId(design)) setDesign(design);
      const time = await getSetting(db, REMINDER_KEY);
      if (time) await scheduleDailyReminder(time, Number(await getSetting(db, DAILY_GOAL_KEY)) || DEFAULT_DAILY_GOAL);
      setState({ kind: 'done', text: 'Sicherung geladen. Dein Lernstand ist wiederhergestellt.' });
    } catch (e) {
      setState({ kind: 'error', text: `Laden fehlgeschlagen, es wurde nichts geändert: ${(e as Error).message}` });
    }
  }

  const busy = state.kind === 'busy';
  return (
    <View style={styles.wrap}>
      <ThemedText type="small" themeColor="textSecondary">
        Sichert Fortschritt, Vokabellisten, Zeichenauswahl, Lernbuch, Fehlerkiste und Einstellungen in einer Datei. Lege
        sie zum Beispiel in deiner Cloud ab und lade sie auf dem neuen Handy.
      </ThemedText>
      <Button label="Sicherung erstellen" onPress={save} disabled={busy} />
      <Button variant="secondary" label="Sicherung laden" onPress={pick} disabled={busy} />
      {state.kind === 'confirm' ? (
        <View style={[styles.box, windowStyle(theme, theme.accentSoft)]}>
          <ThemedText type="smallBold">Lernstand ersetzen?</ThemedText>
          <ThemedText type="small">
            Sicherung vom {new Date(state.backup.createdAt).toLocaleDateString('de-DE')}:{' '}
            {summarize(state.backup).lists} Listen, {summarize(state.backup).words} Wörter,{' '}
            {summarize(state.backup).answers} Antworten. Dein jetziger Lernstand auf diesem Gerät wird dabei
            überschrieben.
          </ThemedText>
          <Button label="Ja, Sicherung laden" onPress={() => restore(state.backup)} />
          <Button variant="secondary" label="Abbrechen" onPress={() => setState({ kind: 'idle' })} />
        </View>
      ) : null}
      {state.kind === 'done' ? (
        <ThemedText type="small" style={{ color: theme.success }}>
          ✓ {state.text}
        </ThemedText>
      ) : null}
      {state.kind === 'error' ? (
        <ThemedText type="small" style={{ color: theme.accent }}>
          {state.text}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.two },
  box: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
});

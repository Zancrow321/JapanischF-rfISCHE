import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { Segmented } from '@/components/segmented';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { getSetting, setSetting } from '@/db/settings';
import { DAILY_GOAL_KEY, DAILY_GOALS, DEFAULT_DAILY_GOAL } from '@/db/stats';
import { useTheme } from '@/hooks/use-theme';
import {
  cancelReminder,
  REMINDER_KEY,
  REMINDER_SUPPORTED,
  REMINDER_TIMES,
  scheduleDailyReminder,
} from '@/lib/reminder';

/** Tagesziel wählen und die tägliche Erinnerung ein- oder ausschalten. */
export function GoalSettings() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [goal, setGoal] = useState<number>(DEFAULT_DAILY_GOAL);
  const [time, setTime] = useState<string | null>(null);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    Promise.all([getSetting(db, DAILY_GOAL_KEY), getSetting(db, REMINDER_KEY)]).then(([g, t]) => {
      if (Number(g) > 0) setGoal(Number(g));
      setTime(t || null);
    });
  }, [db]);

  async function changeGoal(g: number) {
    setGoal(g);
    await setSetting(db, DAILY_GOAL_KEY, String(g));
    if (time) await scheduleDailyReminder(time, g);
  }

  async function changeTime(t: string | null) {
    setDenied(false);
    if (!t) {
      setTime(null);
      await setSetting(db, REMINDER_KEY, '');
      await cancelReminder();
      return;
    }
    const ok = await scheduleDailyReminder(t, goal);
    if (!ok) {
      setDenied(true);
      return;
    }
    setTime(t);
    await setSetting(db, REMINDER_KEY, t);
  }

  return (
    <View style={styles.wrap}>
      <ThemedText type="small" themeColor="textSecondary">
        Antworten pro Tag. Alle Übungen zählen mit: Karten, Lernbuch, Dialoge und Katakana-Wörter.
      </ThemedText>
      <Segmented
        value={String(goal)}
        onChange={(v) => changeGoal(Number(v))}
        options={DAILY_GOALS.map((g) => ({ value: String(g), label: String(g) }))}
      />
      {REMINDER_SUPPORTED ? (
        <>
          <View style={styles.row}>
            <ThemedText type="smallBold">Tägliche Erinnerung</ThemedText>
            <Switch value={!!time} onValueChange={(on) => changeTime(on ? REMINDER_TIMES[3] : null)} />
          </View>
          {time ? (
            <Segmented value={time} onChange={(t) => changeTime(t)} options={REMINDER_TIMES.map((t) => ({ value: t, label: t }))} />
          ) : null}
          {denied ? (
            <ThemedText type="small" style={{ color: theme.accent }}>
              Benachrichtigungen sind nicht erlaubt. Du kannst sie in den Handy-Einstellungen für diese App einschalten.
            </ThemedText>
          ) : null}
        </>
      ) : (
        <ThemedText type="small" themeColor="textSecondary">
          Die tägliche Erinnerung gibt es in der Handy-App.
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.two },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

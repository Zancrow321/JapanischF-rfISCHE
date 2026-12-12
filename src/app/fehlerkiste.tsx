import { router, Stack } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { prepareExercise, shuffle, type PreparedExercise } from '@/book';
import { Button } from '@/components/button';
import { Question } from '@/components/exercise';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { getMistakes, MISTAKE_CLEAR_STREAK, recordAnswer, type Mistake } from '@/db/mistakes';
import { useTheme, windowStyle } from '@/hooks/use-theme';

/** So viele Fragen kommen höchstens in eine Runde. */
const ROUND = 15;

type Item = { mistake: Mistake; prepared: PreparedExercise };

/** Fehlerkiste: alle falsch beantworteten Fragen gezielt wiederholen. */
export default function MistakeBoxScreen() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<Item[] | null>(null);
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);

  useEffect(() => {
    let cancelled = false;
    getMistakes(db).then((all) => {
      if (cancelled) return;
      const picked = shuffle(all).slice(0, ROUND);
      setItems(picked.map((m) => ({ mistake: m, prepared: prepareExercise(m.exercise) })));
      setIndex(0);
      setRight(0);
    });
    return () => {
      cancelled = true;
    };
  }, [db, round]);

  if (!items) return <Screen />;

  if (items.length === 0) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Fehlerkiste' }} />
        <View style={[styles.card, windowStyle(theme, theme.successSoft)]}>
          <ThemedText style={styles.big}>Die Kiste ist leer.</ThemedText>
          <ThemedText>
            Jede falsche Antwort im Lernbuch, im Dialog-Training und bei den Katakana-Wörtern landet hier. Beantwortest du
            sie {MISTAKE_CLEAR_STREAK}-mal hintereinander richtig, fliegt sie wieder raus.
          </ThemedText>
        </View>
        <Button variant="secondary" label="Zurück" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (index >= items.length) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Fehlerkiste' }} />
        <View style={[styles.card, windowStyle(theme)]}>
          <ThemedText style={styles.big}>
            {right} von {items.length} richtig
          </ThemedText>
          <ThemedText>
            Fragen, die du {MISTAKE_CLEAR_STREAK}-mal hintereinander richtig hast, sind aus der Kiste raus.
          </ThemedText>
        </View>
        <Button label="Nächste Runde" onPress={() => setRound((r) => r + 1)} />
        <Button variant="secondary" label="Fertig" onPress={() => router.back()} />
      </Screen>
    );
  }

  const current = items[index];
  return (
    <Screen>
      <Stack.Screen options={{ title: 'Fehlerkiste' }} />
      <ProgressBar value={index / items.length} />
      <ThemedText type="small" themeColor="textSecondary">
        Frage {index + 1} von {items.length} · noch {MISTAKE_CLEAR_STREAK - current.mistake.rightStreak}× richtig bis
        raus
      </ThemedText>
      <Question
        key={`${round}-${index}`}
        exercise={current.prepared}
        onDone={(ok) => {
          recordAnswer(db, {
            source: current.mistake.source,
            origin: current.mistake.origin ?? undefined,
            exercise: current.mistake.exercise,
            correct: ok,
            review: true,
          });
          if (ok) setRight((r) => r + 1);
          setIndex((i) => i + 1);
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.four, borderRadius: Spacing.three, gap: Spacing.two },
  big: { fontSize: 24, lineHeight: 32, fontWeight: 700 },
});

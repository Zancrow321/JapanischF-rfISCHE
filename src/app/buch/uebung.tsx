import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { buildRun, findLesson, isPassed, nextLesson, PASS_RATIO } from '@/book';
import { Button } from '@/components/button';
import { Question } from '@/components/exercise';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { saveTestResult } from '@/db/lessons';
import { recordAnswer } from '@/db/mistakes';
import { useTheme, windowStyle } from '@/hooks/use-theme';

type Teil = 'uebung' | 'test';

/** Übungen oder Abschlusstest einer Lektion. */
export default function LessonRunScreen() {
  const { id, teil: rawTeil } = useLocalSearchParams<{ id: string; teil?: string }>();
  const teil: Teil = rawTeil === 'test' ? 'test' : 'uebung';
  const lesson = findLesson(id ?? '');
  const db = useSQLiteContext();
  const theme = useTheme();

  const [round, setRound] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useMemo(() => (lesson ? buildRun(lesson, teil) : []), [lesson, teil, round]);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);

  const finished = run.length > 0 && index >= run.length;
  const correct = results.filter(Boolean).length;
  const passed = isPassed(correct, run.length);

  if (!lesson) {
    return (
      <Screen>
        <ThemedText>Diese Lektion gibt es nicht.</ThemedText>
      </Screen>
    );
  }

  const title = teil === 'test' ? `Test · Lektion ${lesson.number}` : `Übungen · Lektion ${lesson.number}`;

  function restart() {
    setRound((r) => r + 1);
    setIndex(0);
    setResults([]);
  }

  if (finished) {
    const next = nextLesson(lesson);
    return (
      <Screen>
        <Stack.Screen options={{ title }} />
        <View style={[styles.card, windowStyle(theme, teil === 'test' && passed ? theme.successSoft : theme.backgroundElement)]}>
          <ThemedText style={styles.score}>
            {correct} von {run.length} richtig
          </ThemedText>
          {teil === 'test' ? (
            passed ? (
              <ThemedText>Bestanden! Lektion {lesson.number} ist abgeschlossen.</ThemedText>
            ) : (
              <ThemedText>
                Zum Bestehen brauchst du {Math.round(PASS_RATIO * 100)} %. Lies dir die Erklärungen noch einmal an und
                versuche es dann erneut.
              </ThemedText>
            )
          ) : (
            <ThemedText>Gut gemacht. Wenn du dich sicher fühlst, mach den Abschlusstest.</ThemedText>
          )}
        </View>
        {teil === 'uebung' ? (
          <Button label="Zum Abschlusstest" onPress={() => router.replace({ pathname: '/buch/uebung', params: { id: lesson.id, teil: 'test' } })} />
        ) : passed && next ? (
          <Button
            label={`Weiter zu Lektion ${next.number}`}
            onPress={() => router.replace({ pathname: '/buch/[id]', params: { id: next.id } })}
          />
        ) : null}
        <Button variant="secondary" label="Nochmal" onPress={restart} />
        <Button variant="secondary" label="Zurück zur Lektion" onPress={() => router.back()} />
      </Screen>
    );
  }

  const current = run[index];
  return (
    <Screen>
      <Stack.Screen options={{ title }} />
      <ProgressBar value={run.length ? index / run.length : 0} />
      <ThemedText type="small" themeColor="textSecondary">
        Frage {index + 1} von {run.length}
      </ThemedText>
      {current ? (
        <Question
          key={`${round}-${index}`}
          exercise={current}
          onDone={(ok) => {
            recordAnswer(db, { source: 'buch', origin: lesson.id, exercise: current.source, correct: ok });
            const all = [...results, ok];
            setResults(all);
            setIndex((i) => i + 1);
            // Nach der letzten Testfrage das Ergebnis speichern.
            if (teil === 'test' && all.length === run.length) {
              const right = all.filter(Boolean).length;
              saveTestResult(db, lesson.id, right / run.length, isPassed(right, run.length));
            }
          }}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.four, borderRadius: Spacing.three, gap: Spacing.two },
  score: { fontSize: 28, lineHeight: 36, fontWeight: 700 },
});

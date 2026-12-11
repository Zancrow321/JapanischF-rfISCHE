import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { buildRun, findLesson, isOrderCorrect, isPassed, nextLesson, PASS_RATIO, type PreparedExercise } from '@/book';
import { OptionButton, Tile } from '@/components/book';
import { Button } from '@/components/button';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { saveTestResult } from '@/db/lessons';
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

/** Eine Frage mit Rückmeldung; „Weiter“ meldet das Ergebnis. */
function Question({ exercise, onDone }: { exercise: PreparedExercise; onDone: (correct: boolean) => void }) {
  const theme = useTheme();
  const [chosen, setChosen] = useState<number | null>(null);
  /** Gelegte Bausteine als Positionen im Vorrat */
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);

  const isChoice = exercise.kind === 'choice';
  const ok = isChoice
    ? chosen === exercise.answer
    : isOrderCorrect(exercise.source, placed.map((i) => exercise.pool[i]));
  const answered = isChoice ? chosen !== null : checked;

  return (
    <View style={styles.question}>
      <ThemedText type="smallBold">
        {isChoice ? exercise.source.question : 'Lege den Satz auf Japanisch:'}
      </ThemedText>
      {isChoice && exercise.source.ja ? <ThemedText style={styles.jaPrompt}>{exercise.source.ja}</ThemedText> : null}
      {!isChoice ? <ThemedText style={styles.dePrompt}>{exercise.source.question}</ThemedText> : null}

      {exercise.kind === 'choice' ? (
        <View style={styles.options}>
          {exercise.options.map((label, i) => (
            <OptionButton
              key={i}
              label={label}
              disabled={answered}
              state={!answered ? 'idle' : i === exercise.answer ? 'right' : i === chosen ? 'wrong' : 'idle'}
              onPress={() => setChosen(i)}
            />
          ))}
        </View>
      ) : (
        <>
          <View style={[styles.answerLine, { borderColor: answered ? (ok ? theme.success : theme.accent) : theme.border }]}>
            {placed.length === 0 ? (
              <ThemedText type="small" themeColor="textSecondary">
                Tippe die Bausteine in der richtigen Reihenfolge an.
              </ThemedText>
            ) : (
              placed.map((p, i) => (
                <Tile
                  key={`${p}-${i}`}
                  label={exercise.pool[p]}
                  disabled={answered}
                  onPress={() => setPlaced((list) => list.filter((x) => x !== p))}
                />
              ))
            )}
          </View>
          <View style={styles.pool}>
            {exercise.pool.map((label, i) =>
              placed.includes(i) ? null : (
                <Tile key={i} label={label} disabled={answered} onPress={() => setPlaced((list) => [...list, i])} />
              ),
            )}
          </View>
          {!answered ? (
            <Button label="Prüfen" disabled={placed.length === 0} onPress={() => setChecked(true)} />
          ) : null}
        </>
      )}

      {answered ? (
        <View style={[styles.feedback, windowStyle(theme, ok ? theme.successSoft : theme.accentSoft)]}>
          <ThemedText type="smallBold" style={{ color: ok ? theme.success : theme.accent }}>
            {ok ? 'Richtig!' : 'Leider falsch.'}
          </ThemedText>
          {!ok && exercise.kind === 'order' ? (
            <ThemedText style={styles.solution}>{exercise.source.tiles.join('')}</ThemedText>
          ) : null}
          <ThemedText type="small">{exercise.source.explain}</ThemedText>
          <Button label="Weiter" onPress={() => onDone(ok)} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.four, borderRadius: Spacing.three, gap: Spacing.two },
  score: { fontSize: 28, lineHeight: 36, fontWeight: 700 },
  question: { gap: Spacing.three },
  jaPrompt: { fontSize: 24, lineHeight: 34 },
  dePrompt: { fontSize: 20, lineHeight: 28 },
  options: { gap: Spacing.two },
  answerLine: {
    minHeight: 64,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: Spacing.three,
    padding: Spacing.two,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    alignItems: 'center',
  },
  pool: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  feedback: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
  solution: { fontSize: 20, lineHeight: 28 },
});

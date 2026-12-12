import { router, Stack } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { prepareExercise } from '@/book';
import { Button } from '@/components/button';
import { Question } from '@/components/exercise';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { recordAnswer } from '@/db/mistakes';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { katakanaRound, LOAN_WORDS } from '@/learn/katakana-words';

/** Fragen pro Runde */
const ROUND = 12;

/** Katakana-Wörter: Lehnwörter lesen, hören und aus Bausteinen legen. */
export default function KatakanaWordsScreen() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [round, setRound] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useMemo(() => katakanaRound(ROUND).map((e) => ({ source: e, prepared: prepareExercise(e) })), [round]);
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);

  const restart = () => {
    setRound((r) => r + 1);
    setIndex(0);
    setRight(0);
  };

  if (index >= run.length) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Katakana-Wörter' }} />
        <View style={[styles.card, windowStyle(theme)]}>
          <ThemedText style={styles.big}>
            {right} von {run.length} richtig
          </ThemedText>
          <ThemedText>
            Im Pool sind {LOAN_WORDS.length} Lehnwörter. Falsche Antworten findest du in der Fehlerkiste wieder.
          </ThemedText>
        </View>
        <Button label="Neue Runde" onPress={restart} />
        <Button variant="secondary" label="Fertig" onPress={() => router.back()} />
      </Screen>
    );
  }

  const current = run[index];
  return (
    <Screen>
      <Stack.Screen options={{ title: 'Katakana-Wörter' }} />
      <ProgressBar value={index / run.length} />
      <ThemedText type="small" themeColor="textSecondary">
        Frage {index + 1} von {run.length}
      </ThemedText>
      <Question
        key={`${round}-${index}`}
        exercise={current.prepared}
        onDone={(ok) => {
          recordAnswer(db, { source: 'katakana', exercise: current.source, correct: ok });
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

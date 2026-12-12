import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { dialogSteps, findDialog, prepareExercise, type DialogLine } from '@/book';
import { Button } from '@/components/button';
import { Question } from '@/components/exercise';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { recordAnswer } from '@/db/mistakes';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { speakJapanese } from '@/lib/speech';

const speak = (line: DialogLine) => speakJapanese((line.kana ?? line.ja).replace(/[「」]/g, ''));

/** Dialog-Training: eine Rolle übernehmen, die App spricht die andere. */
export default function DialogScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dialog = findDialog(id ?? '');
  const db = useSQLiteContext();
  const theme = useTheme();
  const [role, setRole] = useState<0 | 1 | null>(null);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [right, setRight] = useState(0);
  const [showDe, setShowDe] = useState(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const steps = useMemo(() => (dialog && role !== null ? dialogSteps(dialog, role) : []), [dialog, role, round]);
  const prepared = useMemo(
    () => steps.map((s) => (s.kind === 'me' ? prepareExercise(s.exercise) : null)),
    [steps],
  );
  const step = steps[index];

  // Sätze der anderen Rolle liest die App beim Erscheinen vor.
  useEffect(() => {
    if (step?.kind === 'partner') speak(step.line);
  }, [step]);

  if (!dialog) {
    return (
      <Screen>
        <ThemedText>Diesen Dialog gibt es nicht.</ThemedText>
      </Screen>
    );
  }

  const start = (r: 0 | 1) => {
    setRole(r);
    setRound((n) => n + 1);
    setIndex(0);
    setRight(0);
  };

  if (role === null) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'Dialog-Training' }} />
        <ThemedText style={styles.title}>{dialog.title}</ThemedText>
        <ThemedText themeColor="textSecondary">
          Wähle deine Rolle. Die App spricht die andere Person, du wählst jeweils deinen passenden Satz.
        </ThemedText>
        {dialog.roles.map((name, r) => (
          <Button key={name} label={`Ich bin ${name}`} variant={r === 0 ? undefined : 'secondary'} onPress={() => start(r as 0 | 1)} />
        ))}
      </Screen>
    );
  }

  const myTurns = steps.filter((s) => s.kind === 'me').length;
  const done = index >= steps.length;
  const transcript = steps.slice(0, done ? steps.length : index).map((s) => s.line);

  return (
    <Screen>
      <Stack.Screen options={{ title: dialog.title }} />
      <ProgressBar value={steps.length ? index / steps.length : 0} />
      <View style={styles.toolbar}>
        <ThemedText type="small" themeColor="textSecondary">
          Du bist {dialog.roles[role]}
        </ThemedText>
        <View style={styles.switchRow}>
          <ThemedText type="small">Deutsch</ThemedText>
          <Switch value={showDe} onValueChange={setShowDe} />
        </View>
      </View>

      {transcript.map((line, i) => (
        <Bubble key={i} line={line} mine={line.role === role} name={dialog.roles[line.role]} showDe={showDe} />
      ))}

      {done ? (
        <>
          <View style={[styles.card, windowStyle(theme, right === myTurns ? theme.successSoft : theme.backgroundElement)]}>
            <ThemedText style={styles.big}>
              {right} von {myTurns} Sätzen richtig
            </ThemedText>
            <ThemedText type="small">Falsche Sätze findest du in der Fehlerkiste wieder.</ThemedText>
          </View>
          <Button label="Andere Rolle übernehmen" onPress={() => start(role === 0 ? 1 : 0)} />
          <Button variant="secondary" label="Nochmal" onPress={() => start(role)} />
          <Button variant="secondary" label="Fertig" onPress={() => router.back()} />
        </>
      ) : step.kind === 'partner' ? (
        <>
          <Bubble line={step.line} mine={false} name={dialog.roles[step.line.role]} showDe={showDe} />
          <Button label="Weiter" onPress={() => setIndex((i) => i + 1)} />
        </>
      ) : (
        <Question
          key={`${round}-${index}`}
          exercise={prepared[index]!}
          onDone={(ok) => {
            recordAnswer(db, { source: 'dialog', origin: dialog.id, exercise: step.exercise, correct: ok });
            if (ok) setRight((n) => n + 1);
            speak(step.line);
            setIndex((i) => i + 1);
          }}
        />
      )}
    </Screen>
  );
}

/** Sprechblase; Tipp liest den Satz noch einmal vor. */
function Bubble({ line, mine, name, showDe }: { line: DialogLine; mine: boolean; name: string; showDe: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}: ${line.ja}. Vorlesen`}
      onPress={() => speak(line)}
      style={({ pressed }) => [
        styles.bubble,
        mine ? styles.mine : styles.theirs,
        { backgroundColor: mine ? theme.accentSoft : theme.backgroundElement, opacity: pressed ? 0.7 : 1 },
      ]}>
      <ThemedText type="small" themeColor="textSecondary">
        {name} 🔊
      </ThemedText>
      <ThemedText style={styles.ja}>{line.ja}</ThemedText>
      {showDe ? <ThemedText type="small">{line.de}</ThemedText> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, lineHeight: 34, fontWeight: 700 },
  toolbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  bubble: { maxWidth: '88%', borderRadius: Spacing.three, padding: Spacing.three, gap: 2 },
  mine: { alignSelf: 'flex-end' },
  theirs: { alignSelf: 'flex-start' },
  ja: { fontSize: 20, lineHeight: 28 },
  card: { padding: Spacing.four, borderRadius: Spacing.three, gap: Spacing.two },
  big: { fontSize: 24, lineHeight: 32, fontWeight: 700 },
});

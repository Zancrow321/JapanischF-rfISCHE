import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { isOrderCorrect, isWriteCorrect, type PreparedExercise } from '@/book';
import { OptionButton, Tile } from '@/components/book';
import { Button } from '@/components/button';
import { quizStyles } from '@/components/quiz';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { hasJapaneseVoice, speakJapanese } from '@/lib/speech';

/** Eine Frage mit Rückmeldung; „Weiter“ meldet das Ergebnis. */
export function Question({ exercise, onDone }: { exercise: PreparedExercise; onDone: (correct: boolean) => void }) {
  if (exercise.kind === 'choice') return <ChoiceQuestion exercise={exercise} onDone={onDone} />;
  if (exercise.kind === 'order') return <OrderQuestion exercise={exercise} onDone={onDone} />;
  return <WriteQuestion exercise={exercise} onDone={onDone} />;
}

type Props<K extends PreparedExercise['kind']> = {
  exercise: Extract<PreparedExercise, { kind: K }>;
  onDone: (correct: boolean) => void;
};

function Feedback({ ok, solution, explain, onNext }: { ok: boolean; solution?: string; explain: string; onNext: () => void }) {
  const theme = useTheme();
  return (
    <View style={[styles.feedback, windowStyle(theme, ok ? theme.successSoft : theme.accentSoft)]}>
      <ThemedText type="smallBold" style={{ color: ok ? theme.success : theme.accent }}>
        {ok ? 'Richtig!' : 'Leider falsch.'}
      </ThemedText>
      {solution ? <ThemedText style={styles.solution}>{solution}</ThemedText> : null}
      <ThemedText type="small">{explain}</ThemedText>
      <Button label="Weiter" onPress={onNext} />
    </View>
  );
}

/** Liest `text` beim Erscheinen vor; ohne japanische Stimme wird der Text angezeigt. */
function ListenPrompt({ text }: { text: string }) {
  const [voice, setVoice] = useState(true);
  useEffect(() => {
    let cancelled = false;
    hasJapaneseVoice().then((v) => {
      if (cancelled) return;
      setVoice(v);
      if (v) speakJapanese(text);
    });
    return () => {
      cancelled = true;
    };
  }, [text]);
  return (
    <>
      <Button variant="secondary" label="🔊 Nochmal anhören" onPress={() => speakJapanese(text)} />
      {!voice ? (
        <ThemedText type="small" themeColor="textSecondary">
          Auf diesem Gerät gibt es keine japanische Stimme. Lies stattdessen: {text}
        </ThemedText>
      ) : null}
    </>
  );
}

function ChoiceQuestion({ exercise, onDone }: Props<'choice'>) {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const ok = chosen === exercise.answer;
  return (
    <View style={styles.question}>
      <ThemedText type="smallBold">{exercise.source.question}</ThemedText>
      {exercise.source.ja ? <ThemedText style={styles.jaPrompt}>{exercise.source.ja}</ThemedText> : null}
      {exercise.source.listen ? <ListenPrompt text={exercise.source.listen} /> : null}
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
      {answered ? <Feedback ok={ok} explain={exercise.source.explain} onNext={() => onDone(ok)} /> : null}
    </View>
  );
}

function OrderQuestion({ exercise, onDone }: Props<'order'>) {
  const theme = useTheme();
  /** Gelegte Bausteine als Positionen im Vorrat */
  const [placed, setPlaced] = useState<number[]>([]);
  const [answered, setAnswered] = useState(false);
  const ok = isOrderCorrect(exercise.source, placed.map((i) => exercise.pool[i]));
  return (
    <View style={styles.question}>
      <ThemedText type="smallBold">{exercise.source.prompt ?? 'Lege den Satz auf Japanisch:'}</ThemedText>
      <ThemedText style={styles.dePrompt}>{exercise.source.question}</ThemedText>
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
      {!answered ? <Button label="Prüfen" disabled={placed.length === 0} onPress={() => setAnswered(true)} /> : null}
      {answered ? (
        <Feedback
          ok={ok}
          solution={ok ? undefined : exercise.source.tiles.join('')}
          explain={exercise.source.explain}
          onNext={() => onDone(ok)}
        />
      ) : null}
    </View>
  );
}

/** Antwort eintippen; bei Hörübungen wird die Lesung vorgelesen, die Lösung danach immer. */
function WriteQuestion({ exercise, onDone }: Props<'write'>) {
  const theme = useTheme();
  const ex = exercise.source;
  const [input, setInput] = useState('');
  const [answered, setAnswered] = useState(false);
  const ok = isWriteCorrect(ex, input);

  function check() {
    if (!input.trim()) return;
    setAnswered(true);
    // Zum Vergleich mit der eigenen Vermutung die richtige Lösung vorlesen.
    speakJapanese(ex.answers[0]);
  }

  return (
    <View style={styles.question}>
      <ThemedText type="smallBold">{ex.question}</ThemedText>
      {ex.ja ? <ThemedText style={styles.jaPrompt}>{ex.ja}</ThemedText> : null}
      {ex.listen ? <ListenPrompt text={ex.listen} /> : null}
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          editable={!answered}
          autoCapitalize="none"
          autoCorrect={false}
          placeholder="z. B. ichi"
          placeholderTextColor={theme.textSecondary}
          onSubmitEditing={check}
          style={[
            quizStyles.input,
            {
              color: theme.text,
              borderColor: answered ? (ok ? theme.success : theme.accent) : theme.border,
              backgroundColor: theme.background,
            },
          ]}
        />
        {!answered ? <Button label="Prüfen" disabled={!input.trim()} onPress={check} /> : null}
      </View>
      {answered ? (
        <Feedback
          ok={ok}
          solution={ex.answers.join(' oder ')}
          explain={ex.explain}
          onNext={() => onDone(ok)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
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
  inputRow: { flexDirection: 'row', gap: Spacing.two, alignItems: 'center' },
  feedback: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
  solution: { fontSize: 20, lineHeight: 28 },
});

import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { japaneseNumber, type Block, type Example } from '@/book';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { speakJapanese } from '@/lib/speech';

/** Japanischer Text ohne Hinweise wie „…“ zum Vorlesen. */
const forSpeech = (ja: string) => ja.replace(/…/g, '、');

/**
 * Aufklappbarer Kasten: Die Kopfzeile ist immer sichtbar, der Inhalt nur aufgeklappt.
 * Hält Buch-Tab und Lektionsseiten übersichtlich.
 */
export function Fold({
  title,
  meta,
  open,
  onToggle,
  children,
  tint,
}: {
  title: string;
  /** Kurzinfo rechts in der Kopfzeile, z. B. „2/5“ */
  meta?: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
  tint?: string;
}) {
  const theme = useTheme();
  return (
    <View style={[styles.fold, windowStyle(theme, tint)]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${title}${meta ? `, ${meta}` : ''}. ${open ? 'Zuklappen' : 'Aufklappen'}`}
        onPress={onToggle}
        style={({ pressed }) => [styles.foldHead, { opacity: pressed ? 0.6 : 1 }]}>
        <ThemedText type="smallBold" style={[styles.foldTitle, { color: theme.accent }]}>
          {title}
        </ThemedText>
        {meta ? (
          <ThemedText type="small" themeColor="textSecondary">
            {meta}
          </ThemedText>
        ) : null}
        <ThemedText themeColor="textSecondary">{open ? '▴' : '▾'}</ThemedText>
      </Pressable>
      {open ? <View style={styles.foldBody}>{children}</View> : null}
    </View>
  );
}

/** Beispielsatz: Tipp darauf liest ihn vor. */
export function ExampleView({ example, romaji }: { example: Example; romaji: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${example.ja}, ${example.de}. Vorlesen`}
      onPress={() => speakJapanese(forSpeech(example.kana ?? example.ja))}
      style={({ pressed }) => [styles.example, { borderLeftColor: theme.accent, opacity: pressed ? 0.6 : 1 }]}>
      <View style={styles.exampleTop}>
        <ThemedText style={styles.ja}>{example.ja}</ThemedText>
        <ThemedText themeColor="textSecondary">🔊</ThemedText>
      </View>
      {example.kana ? (
        <ThemedText type="small" themeColor="textSecondary">
          {example.kana}
        </ThemedText>
      ) : null}
      {romaji ? (
        <ThemedText type="small" themeColor="textSecondary" style={styles.romaji}>
          {example.romaji}
        </ThemedText>
      ) : null}
      <ThemedText type="small">{example.de}</ThemedText>
    </Pressable>
  );
}

export function BlockView({ block, romaji }: { block: Block; romaji: boolean }) {
  const theme = useTheme();
  if (block.kind === 'text') return <ThemedText>{block.text}</ThemedText>;
  if (block.kind === 'tip') {
    return (
      <View style={[styles.tip, windowStyle(theme, theme.accentSoft)]}>
        <ThemedText type="smallBold" style={{ color: theme.accent }}>
          Tipp
        </ThemedText>
        <ThemedText type="small">{block.text}</ThemedText>
      </View>
    );
  }
  if (block.kind === 'numberTable') return <NumberTable from={block.from} to={block.to} romaji={romaji} />;
  return <ExampleView example={block} romaji={romaji} />;
}

/** Zahlentafel: Ziffer, Kanji und Lesung; Tipp liest die Zahl vor. */
function NumberTable({ from, to, romaji }: { from: number; to: number; romaji: boolean }) {
  const theme = useTheme();
  const numbers = Array.from({ length: to - from + 1 }, (_, i) => japaneseNumber(from + i));
  return (
    <View style={styles.numbers}>
      {numbers.map((n) => (
        <Pressable
          key={n.value}
          accessibilityRole="button"
          accessibilityLabel={`${n.value}, ${n.kana}. Vorlesen`}
          onPress={() => speakJapanese(n.kana)}
          style={({ pressed }) => [
            styles.number,
            { backgroundColor: theme.background, borderColor: theme.border, opacity: pressed ? 0.6 : 1 },
          ]}>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            {n.value}
          </ThemedText>
          <ThemedText style={styles.numberKanji}>{n.kanji}</ThemedText>
          <ThemedText type="small" style={styles.numberText}>
            {n.kana}
          </ThemedText>
          {romaji ? (
            <ThemedText type="small" themeColor="textSecondary" style={[styles.numberText, styles.romaji]}>
              {n.romaji}
            </ThemedText>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
}

/** Antwort einer Auswahlfrage über die ganze Breite (die Antworten sind oft ganze Sätze). */
export function OptionButton({
  label,
  state,
  disabled,
  onPress,
}: {
  label: string;
  state: 'idle' | 'right' | 'wrong';
  disabled: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  const borderColor = state === 'right' ? theme.success : state === 'wrong' ? theme.accent : theme.border;
  const backgroundColor = state === 'right' ? theme.successSoft : state === 'wrong' ? theme.accentSoft : theme.background;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.option, { borderColor, backgroundColor, opacity: pressed ? 0.7 : 1 }]}>
      <ThemedText style={styles.optionText}>{label}</ThemedText>
    </Pressable>
  );
}

/** Ein Baustein beim Satzlegen. */
export function Tile({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        { borderColor: theme.border, backgroundColor: theme.backgroundElement, opacity: pressed ? 0.6 : 1 },
      ]}>
      <ThemedText style={styles.tileText}>{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fold: { borderRadius: Spacing.three, overflow: 'hidden' },
  foldHead: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, padding: Spacing.three },
  foldTitle: { flex: 1 },
  foldBody: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.three, gap: Spacing.three },
  example: { borderLeftWidth: 3, paddingLeft: Spacing.three, paddingVertical: Spacing.one, gap: 2 },
  exampleTop: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.two },
  ja: { fontSize: 20, lineHeight: 30, flexShrink: 1 },
  romaji: { fontStyle: 'italic' },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  number: {
    width: '30%',
    flexGrow: 1,
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.one,
    alignItems: 'center',
  },
  numberKanji: { fontSize: 18, lineHeight: 26 },
  numberText: { fontSize: 12, lineHeight: 16, textAlign: 'center' },
  tip: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.one },
  option: { borderWidth: 2, borderRadius: Spacing.three, paddingVertical: Spacing.three, paddingHorizontal: Spacing.three },
  optionText: { fontSize: 18, lineHeight: 26 },
  tile: { borderWidth: 2, borderRadius: Spacing.two, paddingVertical: Spacing.two, paddingHorizontal: Spacing.three },
  tileText: { fontSize: 20, lineHeight: 28 },
});

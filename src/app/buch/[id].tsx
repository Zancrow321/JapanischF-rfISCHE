import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { findLesson, nextLesson, runLength, type LessonProgress } from '@/book';
import { BlockView } from '@/components/book';
import { Button } from '@/components/button';
import { CharTile } from '@/components/char-tile';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { charHref } from '@/data/lookup';
import { getLessonProgress, getLessonVocabList, importLessonWords, lessonListName, markLessonOpened } from '@/db/lessons';
import { getSetting, setSetting } from '@/db/settings';
import { vocabListItemId } from '@/db/vocab';
import { useSelection } from '@/hooks/use-selection';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { speakJapanese } from '@/lib/speech';

const ROMAJI_KEY = 'book_romaji';

/** Zeichen aus der Auswahl-ID, z. B. "kana:katakana:ド" → "ド" */
const charOf = (itemId: string) => itemId.split(':').pop() ?? itemId;

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = findLesson(id ?? '');
  const db = useSQLiteContext();
  const theme = useTheme();
  const { active, toggle, setMany } = useSelection();
  const [romaji, setRomaji] = useState(true);
  const [progress, setProgress] = useState<LessonProgress | null>(null);
  const [listId, setListId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getSetting(db, ROMAJI_KEY).then((v) => setRomaji(v !== '0'));
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      if (!lesson) return;
      let cancelled = false;
      (async () => {
        await markLessonOpened(db, lesson.id);
        const [p, l] = await Promise.all([getLessonProgress(db, lesson.id), getLessonVocabList(db, lesson.id)]);
        if (!cancelled) {
          setProgress(p);
          setListId(l);
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [db, lesson]),
  );

  if (!lesson) {
    return (
      <Screen>
        <ThemedText>Diese Lektion gibt es nicht.</ThemedText>
      </Screen>
    );
  }

  const changeRomaji = (on: boolean) => {
    setRomaji(on);
    setSetting(db, ROMAJI_KEY, on ? '1' : '0');
  };

  async function importWords() {
    if (!lesson) return;
    setBusy(true);
    try {
      const newId = await importLessonWords(db, lesson.id, lessonListName(lesson), lesson.words);
      await setMany([vocabListItemId(newId)], true);
      setListId(newId);
    } finally {
      setBusy(false);
    }
  }

  const allCharsActive = lesson.chars.every((c) => active.has(c));
  const next = nextLesson(lesson);
  const passed = !!progress?.passedAt;

  const startRun = (teil: 'uebung' | 'test') =>
    router.push({ pathname: '/buch/uebung', params: { id: lesson.id, teil } });

  return (
    <Screen>
      <Stack.Screen options={{ title: `Lektion ${lesson.number}` }} />
      <ThemedText style={styles.title}>{lesson.title}</ThemedText>
      <ThemedText themeColor="textSecondary">{lesson.goal}</ThemedText>
      {passed ? (
        <ThemedText type="small" style={{ color: theme.success }}>
          ✓ Abgeschlossen · bester Test {Math.round((progress?.bestScore ?? 0) * 100)} %
        </ThemedText>
      ) : null}

      <View style={styles.switchRow}>
        <ThemedText type="small">Romaji anzeigen</ThemedText>
        <Switch value={romaji} onValueChange={changeRomaji} />
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        Tippe auf einen japanischen Satz, um ihn zu hören.
      </ThemedText>

      {lesson.sections.map((section, i) => (
        <View key={i} style={[styles.section, windowStyle(theme)]}>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            {i + 1}. {section.title}
          </ThemedText>
          {section.blocks.map((block, j) => (
            <BlockView key={j} block={block} romaji={romaji} />
          ))}
        </View>
      ))}

      <View style={[styles.section, windowStyle(theme)]}>
        <ThemedText type="smallBold" style={{ color: theme.accent }}>
          Neue Wörter
        </ThemedText>
        {lesson.words.map((w) => (
          <Pressable
            key={w.ja}
            accessibilityRole="button"
            onPress={() => speakJapanese(w.kana)}
            style={({ pressed }) => [styles.wordRow, { borderBottomColor: theme.border, opacity: pressed ? 0.6 : 1 }]}>
            <View style={styles.wordJa}>
              <ThemedText style={styles.wordText}>{w.ja}</ThemedText>
              {w.ja !== w.kana ? (
                <ThemedText type="small" themeColor="textSecondary">
                  {w.kana}
                </ThemedText>
              ) : null}
            </View>
            <ThemedText type="small" style={styles.wordDe}>
              {w.de}
            </ThemedText>
          </Pressable>
        ))}
        {listId ? (
          <>
            <ThemedText type="small" style={{ color: theme.success }}>
              ✓ Im Vokabeltrainer als Liste „Buch {lesson.number}: {lesson.title}“
            </ThemedText>
            <Button
              variant="secondary"
              label="Liste öffnen"
              onPress={() => router.push({ pathname: '/vokabeln/[id]', params: { id: String(listId) } })}
            />
          </>
        ) : (
          <Button label="In den Vokabeltrainer übernehmen" onPress={importWords} disabled={busy} />
        )}
      </View>

      {lesson.chars.length > 0 ? (
        <View style={[styles.section, windowStyle(theme)]}>
          <ThemedText type="smallBold" style={{ color: theme.accent }}>
            Neue Zeichen
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Markierte Zeichen kommen in die Abfrage und ins Schreiben. Lang drücken öffnet die Zeichenseite.
          </ThemedText>
          <View style={styles.chars}>
            {lesson.chars.map((c) => (
              <CharTile
                key={c}
                char={charOf(c)}
                active={active.has(c)}
                onPress={() => toggle(c)}
                onLongPress={() => router.push(charHref(charOf(c)))}
              />
            ))}
          </View>
          {!allCharsActive ? (
            <Button variant="secondary" label="Alle zum Lernen auswählen" onPress={() => setMany(lesson.chars, true)} />
          ) : null}
        </View>
      ) : null}

      <View style={[styles.section, windowStyle(theme, theme.accentSoft)]}>
        <ThemedText type="smallBold">Üben</ThemedText>
        <Button label={`Übungen und Wörter (${runLength(lesson, 'uebung')})`} onPress={() => startRun('uebung')} />
        <Button
          variant="secondary"
          label={`Abschlusstest (${runLength(lesson, 'test')} Fragen)`}
          onPress={() => startRun('test')}
        />
        <ThemedText type="small" themeColor="textSecondary">
          Ab 80 % richtigen Antworten ist die Lektion abgeschlossen.
        </ThemedText>
      </View>

      {next ? (
        <Button
          variant="secondary"
          label={`Weiter zu Lektion ${next.number}: ${next.title}`}
          onPress={() => router.replace({ pathname: '/buch/[id]', params: { id: next.id } })}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, lineHeight: 34, fontWeight: 700 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  section: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.three },
  wordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  wordJa: { flex: 1 },
  wordText: { fontSize: 18, lineHeight: 26 },
  wordDe: { flex: 1, textAlign: 'right' },
  chars: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
});

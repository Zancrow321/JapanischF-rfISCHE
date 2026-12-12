import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { dialogsFor, findLesson, nextLesson, runLength, type LessonProgress } from '@/book';
import { BlockView, Fold } from '@/components/book';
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
  const { active, toggle: toggleChar, setMany } = useSelection();
  const [romaji, setRomaji] = useState(true);
  const [progress, setProgress] = useState<LessonProgress | null>(null);
  const [listId, setListId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  /** Aufgeklappte Kästen: Abschnitte als Nummer, dazu „woerter“ und „zeichen“. Anfangs nur der erste Abschnitt. */
  const [open, setOpen] = useState<Set<string>>(() => new Set(['0']));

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

  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const allKeys = [...lesson.sections.map((_, i) => String(i)), 'woerter', ...(lesson.chars.length ? ['zeichen'] : [])];
  const allOpen = allKeys.every((k) => open.has(k));

  return (
    <Screen>
      <Stack.Screen options={{ title: `Lektion ${lesson.number}` }} />
      <ThemedText style={styles.title}>{lesson.title}</ThemedText>
      <ThemedText themeColor="textSecondary">{lesson.goal}</ThemedText>

      <View style={[styles.practice, windowStyle(theme, theme.accentSoft)]}>
        {passed ? (
          <ThemedText type="small" style={{ color: theme.success }}>
            ✓ Abgeschlossen · bester Test {Math.round((progress?.bestScore ?? 0) * 100)} %
          </ThemedText>
        ) : (
          <ThemedText type="small" themeColor="textSecondary">
            Erst lesen, dann üben. Ab 80 % im Test ist die Lektion geschafft.
          </ThemedText>
        )}
        <View style={styles.practiceButtons}>
          <View style={styles.flex}>
            <Button label={`Üben (${runLength(lesson, 'uebung')})`} onPress={() => startRun('uebung')} />
          </View>
          <View style={styles.flex}>
            <Button variant="secondary" label={`Test (${runLength(lesson, 'test')})`} onPress={() => startRun('test')} />
          </View>
        </View>
        {dialogsFor(lesson.id).map((d) => (
          <Button
            key={d.id}
            variant="secondary"
            label={`Dialog üben: ${d.title}`}
            onPress={() => router.push({ pathname: '/buch/dialog', params: { id: d.id } })}
          />
        ))}
      </View>

      <View style={styles.toolbar}>
        <Pressable accessibilityRole="button" onPress={() => setOpen(allOpen ? new Set() : new Set(allKeys))}>
          <ThemedText type="small" style={{ color: theme.accent }}>
            {allOpen ? 'Alle zuklappen' : 'Alle aufklappen'}
          </ThemedText>
        </Pressable>
        <View style={styles.switchRow}>
          <ThemedText type="small">Romaji</ThemedText>
          <Switch value={romaji} onValueChange={changeRomaji} />
        </View>
      </View>

      {lesson.sections.map((section, i) => (
        <Fold key={i} title={`${i + 1}. ${section.title}`} open={open.has(String(i))} onToggle={() => toggle(String(i))}>
          {section.blocks.map((block, j) => (
            <BlockView key={j} block={block} romaji={romaji} />
          ))}
        </Fold>
      ))}

      <Fold title="Neue Wörter" meta={String(lesson.words.length)} open={open.has('woerter')} onToggle={() => toggle('woerter')}>
        <ThemedText type="small" themeColor="textSecondary">
          Tippe ein Wort an, um es zu hören.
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
      </Fold>

      {lesson.chars.length > 0 ? (
        <Fold
          title="Zeichen auswählen"
          meta={`${lesson.chars.filter((c) => active.has(c)).length}/${lesson.chars.length} gewählt`}
          open={open.has('zeichen')}
          onToggle={() => toggle('zeichen')}>
          <ThemedText type="small" themeColor="textSecondary">
            Markierte Zeichen kommen in die Abfrage und ins Schreiben. Lang drücken öffnet die Zeichenseite.
          </ThemedText>
          <View style={styles.chars}>
            {lesson.chars.map((c) => (
              <CharTile
                key={c}
                char={charOf(c)}
                active={active.has(c)}
                onPress={() => toggleChar(c)}
                onLongPress={() => router.push(charHref(charOf(c)))}
              />
            ))}
          </View>
          {!allCharsActive ? (
            <Button variant="secondary" label="Alle zum Lernen auswählen" onPress={() => setMany(lesson.chars, true)} />
          ) : null}
        </Fold>
      ) : null}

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
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  toolbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  practice: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
  practiceButtons: { flexDirection: 'row', gap: Spacing.two },
  flex: { flex: 1 },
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

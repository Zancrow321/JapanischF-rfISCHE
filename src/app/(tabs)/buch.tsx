import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ALL_LESSONS, BOOK, chapterDone, recommendedLesson, type Lesson, type LessonProgress } from '@/book';
import { Button } from '@/components/button';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { countMissingBookWords, syncAllBookWords } from '@/db/lessons';
import { vocabListItemId } from '@/db/vocab';
import { useBookProgress } from '@/hooks/use-book';
import { useSelection } from '@/hooks/use-selection';
import { useTheme, windowStyle } from '@/hooks/use-theme';

const openLesson = (l: Lesson) => router.push({ pathname: '/buch/[id]', params: { id: l.id } });

/** Lernbuch: Kapitel und Lektionen, alle offen, die nächste wird empfohlen. */
export default function BookScreen() {
  const theme = useTheme();
  const { progress } = useBookProgress();
  const next = recommendedLesson(progress);

  return (
    <Screen>
      <ThemedText>
        Lerne Schritt für Schritt: Jede Lektion erklärt ein Thema, hat Übungen und einen kurzen Abschlusstest.
      </ThemedText>

      <View style={[styles.card, windowStyle(theme, theme.accentSoft)]}>
        {next ? (
          <>
            <ThemedText type="smallBold">Als Nächstes</ThemedText>
            <ThemedText>
              Lektion {next.number}: {next.title}
            </ThemedText>
            <Button label={progress.get(next.id)?.openedAt ? 'Weiterlernen' : 'Lektion starten'} onPress={() => openLesson(next)} />
          </>
        ) : (
          <ThemedText>Alle Lektionen abgeschlossen. Sehr gut! Neue Kapitel kommen dazu.</ThemedText>
        )}
      </View>

      <BookWordsCard />

      {BOOK.map((chapter) => {
        const done = chapterDone(chapter, progress);
        return (
          <View key={chapter.id} style={styles.chapter}>
            <ThemedText type="smallBold" style={{ color: theme.accent }}>
              Kapitel {chapter.number}
            </ThemedText>
            <ThemedText style={styles.chapterTitle}>{chapter.title}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {done} von {chapter.lessons.length} Lektionen abgeschlossen
            </ThemedText>
            <ProgressBar value={done / chapter.lessons.length} />
            {chapter.lessons.map((lesson) => (
              <LessonRow
                key={lesson.id}
                lesson={lesson}
                progress={progress.get(lesson.id)}
                recommended={lesson === next}
              />
            ))}
          </View>
        );
      })}
    </Screen>
  );
}

/** Übernimmt alle Wörter des Buchs in den Vokabeltrainer (eine Liste pro Lektion). */
function BookWordsCard() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const { setMany } = useSelection();
  const [missing, setMissing] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      countMissingBookWords(db, ALL_LESSONS).then((n) => {
        if (!cancelled) setMissing(n);
      });
      return () => {
        cancelled = true;
      };
    }, [db]),
  );

  async function syncAll() {
    setBusy(true);
    try {
      const ids = await syncAllBookWords(db, ALL_LESSONS);
      await setMany(ids.map(vocabListItemId), true);
      setMissing(0);
    } finally {
      setBusy(false);
    }
  }

  if (missing === null) return null;
  const total = ALL_LESSONS.reduce((n, l) => n + l.words.length, 0);
  return (
    <View style={[styles.card, windowStyle(theme)]}>
      <ThemedText type="smallBold">Vokabeln aus dem Buch</ThemedText>
      {missing === 0 ? (
        <ThemedText type="small" style={{ color: theme.success }}>
          ✓ Alle {total} Wörter sind im Vokabeltrainer (eine Liste pro Lektion).
        </ThemedText>
      ) : (
        <>
          <ThemedText type="small" themeColor="textSecondary">
            {missing} von {total} Wörtern fehlen noch im Vokabeltrainer. Ein Tipp legt für jede Lektion eine Liste an
            und schaltet sie zum Lernen an.
          </ThemedText>
          <Button label="Alle Buch-Wörter übernehmen" onPress={syncAll} disabled={busy} />
        </>
      )}
    </View>
  );
}

function LessonRow({ lesson, progress, recommended }: { lesson: Lesson; progress?: LessonProgress; recommended: boolean }) {
  const theme = useTheme();
  const passed = !!progress?.passedAt;
  const status = passed
    ? `Abgeschlossen · bester Test ${Math.round((progress?.bestScore ?? 0) * 100)} %`
    : recommended
      ? 'Empfohlen'
      : progress?.bestScore != null
        ? `Test noch nicht bestanden · ${Math.round(progress.bestScore * 100)} %`
        : progress?.openedAt
          ? 'Begonnen'
          : null;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => openLesson(lesson)}
      style={({ pressed }) => [
        styles.row,
        windowStyle(theme),
        recommended && { borderColor: theme.accent, borderWidth: 2 },
        { opacity: pressed ? 0.7 : 1 },
      ]}>
      <View
        style={[
          styles.badge,
          { backgroundColor: passed ? theme.success : theme.background, borderColor: passed ? theme.success : theme.border },
        ]}>
        <ThemedText type="smallBold" style={{ color: passed ? theme.background : theme.text }}>
          {passed ? '✓' : lesson.number}
        </ThemedText>
      </View>
      <View style={styles.rowText}>
        <ThemedText type="smallBold">{lesson.title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {lesson.goal}
        </ThemedText>
        {status ? (
          <ThemedText type="small" style={{ color: passed ? theme.success : theme.accent }}>
            {status}
          </ThemedText>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
  chapter: { gap: Spacing.two, marginTop: Spacing.two },
  chapterTitle: { fontSize: 22, lineHeight: 30, fontWeight: 700 },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1, gap: 2 },
});

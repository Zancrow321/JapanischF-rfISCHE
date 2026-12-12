import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ALL_LESSONS, BOOK, DIALOGS, chapterDone, chapterOf, recommendedLesson, type Lesson, type LessonProgress } from '@/book';
import { Fold } from '@/components/book';
import { Button } from '@/components/button';
import { LinkRow, SectionTitle } from '@/components/practice-card';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { countMissingBookWords, syncAllBookWords } from '@/db/lessons';
import { vocabListItemId } from '@/db/vocab';
import { useBookProgress } from '@/hooks/use-book';
import { useMistakeCount } from '@/hooks/use-mistakes';
import { useSelection } from '@/hooks/use-selection';
import { useTheme, windowStyle } from '@/hooks/use-theme';

const openLesson = (l: Lesson) => router.push({ pathname: '/buch/[id]', params: { id: l.id } });

/** Lernbuch: Kapitel und Lektionen, alle offen, die nächste wird empfohlen. */
export default function BookScreen() {
  const theme = useTheme();
  const { progress } = useBookProgress();
  const mistakes = useMistakeCount();
  const next = recommendedLesson(progress);
  /** Aufgeklappte Kapitel; anfangs nur das mit der empfohlenen Lektion */
  const [open, setOpen] = useState<Set<string> | null>(null);
  const current = next ? chapterOf(next)?.id : undefined;
  const isOpen = (id: string) => (open ? open.has(id) : id === current);
  const toggle = (id: string) => {
    const nextOpen = new Set(BOOK.filter((c) => isOpen(c.id)).map((c) => c.id));
    if (nextOpen.has(id)) nextOpen.delete(id);
    else nextOpen.add(id);
    setOpen(nextOpen);
  };

  return (
    <Screen>
      <View style={[styles.card, windowStyle(theme, theme.accentSoft)]}>
        {next ? (
          <>
            <ThemedText type="small" themeColor="textSecondary">
              Als Nächstes · Lektion {next.number}
            </ThemedText>
            <ThemedText type="smallBold">{next.title}</ThemedText>
            <Button label={progress.get(next.id)?.openedAt ? 'Weiterlernen' : 'Lektion starten'} onPress={() => openLesson(next)} />
          </>
        ) : (
          <ThemedText>Alle Lektionen abgeschlossen. Sehr gut! Neue Kapitel kommen dazu.</ThemedText>
        )}
      </View>

      <SectionTitle hint="Jede Lektion: Erklärung, Übungen und ein kurzer Abschlusstest.">Kapitel</SectionTitle>
      {BOOK.map((chapter) => {
        const done = chapterDone(chapter, progress);
        return (
          <Fold
            key={chapter.id}
            title={`${chapter.number}. ${chapter.title}`}
            meta={`${done}/${chapter.lessons.length}`}
            open={isOpen(chapter.id)}
            onToggle={() => toggle(chapter.id)}>
            <ProgressBar value={done / chapter.lessons.length} />
            {chapter.lessons.map((lesson) => (
              <LessonRow
                key={lesson.id}
                lesson={lesson}
                progress={progress.get(lesson.id)}
                recommended={lesson === next}
              />
            ))}
          </Fold>
        );
      })}

      <SectionTitle>Wiederholen</SectionTitle>
      <LinkRow title="Dialog-Training" subtitle={`${DIALOGS.length} Dialoge mit verteilten Rollen`} href="/buch/dialoge" />
      <LinkRow
        title="Fehlerkiste"
        subtitle={mistakes ? 'Falsch beantwortete Fragen gezielt üben' : 'Noch leer – Fehler landen automatisch hier'}
        count={mistakes ?? 0}
        href="/fehlerkiste"
      />
      <BookWordsCard />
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
          ✓ Alle {total} Wörter sind im Vokabeltrainer.
        </ThemedText>
      ) : (
        <>
          <ThemedText type="small" themeColor="textSecondary">
            {missing} von {total} Wörtern fehlen noch. Pro Lektion entsteht eine Liste.
          </ThemedText>
          <Button variant="secondary" label="Alle Buch-Wörter übernehmen" onPress={syncAll} disabled={busy} />
        </>
      )}
    </View>
  );
}

function LessonRow({ lesson, progress, recommended }: { lesson: Lesson; progress?: LessonProgress; recommended: boolean }) {
  const theme = useTheme();
  const passed = !!progress?.passedAt;
  const status = passed
    ? `Abgeschlossen · ${Math.round((progress?.bestScore ?? 0) * 100)} %`
    : recommended
      ? 'Empfohlen'
      : progress?.bestScore != null
        ? `Test: ${Math.round(progress.bestScore * 100)} %, noch nicht bestanden`
        : progress?.openedAt
          ? 'Begonnen'
          : null;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => openLesson(lesson)}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: theme.background, borderColor: theme.border },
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
        {status ? (
          <ThemedText type="small" style={{ color: passed ? theme.success : theme.accent }}>
            {status}
          </ThemedText>
        ) : null}
      </View>
      <ThemedText themeColor="textSecondary">›</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: Spacing.three, borderRadius: Spacing.three, gap: Spacing.two },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
    borderWidth: 1,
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

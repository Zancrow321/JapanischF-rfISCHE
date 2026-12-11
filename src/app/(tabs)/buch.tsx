import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { BOOK, chapterDone, recommendedLesson, type Lesson, type LessonProgress } from '@/book';
import { Button } from '@/components/button';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useBookProgress } from '@/hooks/use-book';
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

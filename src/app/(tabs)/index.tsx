import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { recommendedLesson } from '@/book';
import { Button } from '@/components/button';
import { LinkRow, PracticeCard, SectionTitle } from '@/components/practice-card';
import { ProgressBar } from '@/components/quiz';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { ALL_KANA } from '@/data/kana';
import { KANJI, kanjiItemId } from '@/data/kanji';
import { useBookProgress } from '@/hooks/use-book';
import { useKanaDue, useKanjiDue } from '@/hooks/use-kana-due';
import { useMistakeCount } from '@/hooks/use-mistakes';
import { useSelection } from '@/hooks/use-selection';
import { useStats } from '@/hooks/use-stats';
import { useTheme, windowStyle } from '@/hooks/use-theme';
import { useVocabOverview } from '@/hooks/use-vocab';
import { KANA_WRITE_MODE } from '@/learn/kana-quiz';
import { KANJI_MODE } from '@/learn/kanji-quiz';

export default function StartScreen() {
  const theme = useTheme();
  const { active } = useSelection();
  const readDue = useKanaDue();
  const writeDue = useKanaDue(KANA_WRITE_MODE);
  const kanjiDue = useKanjiDue(KANJI_MODE);
  const stats = useStats();
  const vocab = useVocabOverview();
  const book = useBookProgress();
  const mistakes = useMistakeCount();
  const nextLesson = book.loaded ? recommendedLesson(book.progress) : undefined;
  const kanaActive = ALL_KANA.filter((k) => active.has(k.id)).length;
  const kanjiActive = KANJI.filter((k) => active.has(kanjiItemId(k))).length;

  const anySelected = readDue.selected > 0 || kanjiDue.selected > 0;

  return (
    <Screen>
      <View style={styles.header}>
        <ThemedText style={[styles.logo, { color: theme.accent }]}>日本語</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.tagline}>
          Dein Begleiter zum Japanischunterricht
        </ThemedText>
      </View>

      <View style={[styles.card, windowStyle(theme)]}>
        <View style={styles.goalRow}>
          <ThemedText type="smallBold">Tagesziel</ThemedText>
          <ThemedText type="smallBold" style={{ color: stats && stats.reviewsToday >= stats.goal ? theme.success : theme.text }}>
            {stats ? `${Math.min(stats.reviewsToday, stats.goal)} / ${stats.goal}` : '–'}
            {stats && stats.reviewsToday >= stats.goal ? ' ✓' : ''}
          </ThemedText>
        </View>
        <ProgressBar value={stats ? Math.min(1, stats.reviewsToday / stats.goal) : 0} />
        <ThemedText type="small" themeColor="textSecondary">
          {stats
            ? `Serie: ${stats.streak} ${stats.streak === 1 ? 'Tag' : 'Tage'} mit erreichtem Ziel${
                stats.reviewsToday > 0 ? ` · heute ${Math.round((stats.correctToday / stats.reviewsToday) * 100)} % richtig` : ''
              }`
            : ' '}
        </ThemedText>
      </View>

      {nextLesson ? (
        <>
          <SectionTitle>Weiterlernen</SectionTitle>
          <View style={[styles.card, windowStyle(theme, theme.accentSoft)]}>
            <ThemedText type="small" themeColor="textSecondary">
              Lernbuch · Lektion {nextLesson.number}
            </ThemedText>
            <ThemedText type="smallBold">{nextLesson.title}</ThemedText>
            <Button
              label={book.progress.get(nextLesson.id)?.openedAt ? 'Weiterlernen' : 'Lektion starten'}
              onPress={() => router.push({ pathname: '/buch/[id]', params: { id: nextLesson.id } })}
            />
          </View>
        </>
      ) : null}

      <SectionTitle>Heute üben</SectionTitle>
      <PracticeCard
        title="Vokabeln"
        href={{ pathname: '/uebung/vokabeln', params: { richtung: 'de-ja' } }}
        emptyHint="Im Tab Vokabeln oder im Buch eine Liste anlegen."
        {...vocab.deJa}
      />
      {anySelected ? (
        <>
          {readDue.selected > 0 ? <PracticeCard title="Kana lesen" href="/uebung/kana" emptyHint="" {...readDue} /> : null}
          {readDue.selected > 0 ? (
            <PracticeCard title="Kana schreiben" href="/uebung/schreiben" emptyHint="" {...writeDue} />
          ) : null}
          {kanjiDue.selected > 0 ? <PracticeCard title="Kanji" href="/uebung/kanji" emptyHint="" {...kanjiDue} /> : null}
        </>
      ) : (
        <PracticeCard
          title="Schriftzeichen"
          href="/einstellungen"
          emptyHint="Wähle in den Einstellungen die Zeichen aus, die du gerade lernst."
          {...readDue}
        />
      )}
      {mistakes ? (
        <LinkRow title="Fehlerkiste" subtitle="Falsch beantwortete Fragen wiederholen" count={mistakes} href="/fehlerkiste" />
      ) : null}
      <ThemedText type="small" themeColor="textSecondary" style={styles.footer}>
        Ausgewählt: {kanaActive} Kana, {kanjiActive} Kanji · {stats?.totalReviews ?? 0} Antworten insgesamt
      </ThemedText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.three, flexWrap: 'wrap' },
  logo: { fontSize: 32, lineHeight: 42, fontWeight: 700 },
  tagline: { flexShrink: 1 },
  footer: { textAlign: 'center', marginTop: Spacing.two },
  card: { borderRadius: Spacing.three, padding: Spacing.three, gap: Spacing.two },
  goalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

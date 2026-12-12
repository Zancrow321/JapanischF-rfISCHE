import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { recommendedLesson } from '@/book';
import { Button } from '@/components/button';
import { PracticeCard, SectionTitle } from '@/components/practice-card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { ALL_KANA } from '@/data/kana';
import { KANJI, kanjiItemId } from '@/data/kanji';
import { useBookProgress } from '@/hooks/use-book';
import { useKanaDue, useKanjiDue } from '@/hooks/use-kana-due';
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

      <View style={styles.statsRow}>
        <Stat label="Lernserie" value={stats ? `${stats.streak} ${stats.streak === 1 ? 'Tag' : 'Tage'}` : '–'} />
        <Stat label="Heute geübt" value={stats ? String(stats.reviewsToday) : '–'} />
        <Stat
          label="Heute richtig"
          value={stats && stats.reviewsToday > 0 ? `${Math.round((stats.correctToday / stats.reviewsToday) * 100)} %` : '–'}
        />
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
      <ThemedText type="small" themeColor="textSecondary" style={styles.footer}>
        Ausgewählt: {kanaActive} Kana, {kanjiActive} Kanji · {stats?.totalReviews ?? 0} Antworten insgesamt
      </ThemedText>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.stat, windowStyle(theme, theme.backgroundElement)]}>
      <ThemedText style={styles.statValue}>{value}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.three, flexWrap: 'wrap' },
  logo: { fontSize: 32, lineHeight: 42, fontWeight: 700 },
  tagline: { flexShrink: 1 },
  footer: { textAlign: 'center', marginTop: Spacing.two },
  card: { borderRadius: Spacing.three, padding: Spacing.three, gap: Spacing.one },
  statsRow: { flexDirection: 'row', gap: Spacing.two },
  stat: { flex: 1, borderRadius: Spacing.three, paddingVertical: Spacing.two, paddingHorizontal: Spacing.one, alignItems: 'center', gap: 2 },
  statValue: { fontSize: 20, lineHeight: 26, fontWeight: 700 },
});

import { LinkRow, PracticeCard, SectionTitle } from '@/components/practice-card';
import { Screen } from '@/components/screen';
import { SelectedChars } from '@/components/selected-chars';
import { useKanaDue, useKanjiDue } from '@/hooks/use-kana-due';
import { KANJI_MODE } from '@/learn/kanji-quiz';

/** Schriftzeichen lesen lernen: nur die in den Einstellungen gewählten Zeichen. */
export default function CharactersScreen() {
  const kana = useKanaDue();
  const kanji = useKanjiDue(KANJI_MODE);
  return (
    <Screen>
      <SectionTitle>Lesen üben</SectionTitle>
      <PracticeCard
        title="Kana lesen"
        href="/uebung/kana"
        emptyHint="Noch keine Kana ausgewählt (Einstellungen)."
        {...kana}
      />
      <PracticeCard
        title="Kanji: Bedeutung und Lesung"
        href="/uebung/kanji"
        emptyHint="Noch keine Kanji ausgewählt (Einstellungen)."
        {...kanji}
      />
      <LinkRow title="Katakana-Wörter" subtitle="Lehnwörter wie コーヒー lesen, hören und legen" href="/uebung/katakana-woerter" />
      <SelectedChars title="Deine Zeichen" hint="Tippe ein Zeichen an: Lesung, Bedeutung, Strichreihenfolge und Beispiele." />
    </Screen>
  );
}

import { PracticeCard, SectionTitle } from '@/components/practice-card';
import { Screen } from '@/components/screen';
import { SelectedChars } from '@/components/selected-chars';
import { useKanaDue, useKanjiDue } from '@/hooks/use-kana-due';
import { KANA_WRITE_MODE } from '@/learn/kana-quiz';
import { KANJI_WRITE_MODE } from '@/learn/kanji-quiz';

/** Schriftzeichen schreiben: Abfrage aus dem Kopf und freies Nachzeichnen der gewählten Zeichen. */
export default function WritingScreen() {
  const kana = useKanaDue(KANA_WRITE_MODE);
  const kanji = useKanjiDue(KANJI_WRITE_MODE);
  return (
    <Screen>
      <SectionTitle>Aus dem Kopf schreiben</SectionTitle>
      <PracticeCard
        title="Kana schreiben"
        href="/uebung/schreiben"
        emptyHint="Noch keine Kana ausgewählt (Einstellungen)."
        {...kana}
      />
      <PracticeCard
        title="Kanji schreiben"
        href={{ pathname: '/uebung/schreiben', params: { art: 'kanji' } }}
        emptyHint="Noch keine Kanji ausgewählt (Einstellungen)."
        {...kanji}
      />
      <SelectedChars title="Nachzeichnen" hint="Tippe ein Zeichen an, um es mit Strichreihenfolge nachzuzeichnen." mode="nachzeichnen" />
    </Screen>
  );
}

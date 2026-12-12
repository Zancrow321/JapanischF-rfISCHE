import { useState } from 'react';

import { Fold } from '@/components/book';
import { DesignPicker } from '@/components/design-picker';
import { KanaPicker } from '@/components/pickers/kana-picker';
import { KanjiPicker } from '@/components/pickers/kanji-picker';
import { SectionTitle } from '@/components/practice-card';
import { Screen } from '@/components/screen';
import { Segmented } from '@/components/segmented';
import { DESIGN_LABELS } from '@/constants/theme';
import { useDesign } from '@/hooks/use-design';

type Tab = 'hiragana' | 'katakana' | 'kanji';

export default function SettingsScreen() {
  const [tab, setTab] = useState<Tab>('hiragana');
  const [designOpen, setDesignOpen] = useState(false);
  const { design } = useDesign();
  return (
    <Screen>
      <Fold title="Design" meta={DESIGN_LABELS[design]} open={designOpen} onToggle={() => setDesignOpen((o) => !o)}>
        <DesignPicker />
      </Fold>
      <SectionTitle>Welche Zeichen lernst du gerade?</SectionTitle>
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: 'hiragana', label: 'Hiragana' },
          { value: 'katakana', label: 'Katakana' },
          { value: 'kanji', label: 'Kanji' },
        ]}
      />
      {tab === 'kanji' ? <KanjiPicker /> : <KanaPicker script={tab} />}
    </Screen>
  );
}

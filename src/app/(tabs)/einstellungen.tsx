import { useState } from 'react';

import { BackupSettings } from '@/components/backup-settings';
import { Fold } from '@/components/book';
import { DesignPicker } from '@/components/design-picker';
import { GoalSettings } from '@/components/goal-settings';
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
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (k: string) => setOpen((o) => (o === k ? null : k));
  const { design } = useDesign();
  return (
    <Screen>
      <Fold title="Design" meta={DESIGN_LABELS[design]} open={open === 'design'} onToggle={() => toggle('design')}>
        <DesignPicker />
      </Fold>
      <Fold title="Tagesziel und Erinnerung" open={open === 'ziel'} onToggle={() => toggle('ziel')}>
        <GoalSettings />
      </Fold>
      <Fold title="Sicherung" open={open === 'sicherung'} onToggle={() => toggle('sicherung')}>
        <BackupSettings />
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

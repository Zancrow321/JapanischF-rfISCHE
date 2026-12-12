import { Stack } from 'expo-router';

import { chapterOf, DIALOGS, findLesson } from '@/book';
import { LinkRow, SectionTitle } from '@/components/practice-card';
import { Screen } from '@/components/screen';

/** Alle Dialoge zum Üben mit verteilten Rollen, in Buchreihenfolge. */
export default function DialogListScreen() {
  return (
    <Screen>
      <Stack.Screen options={{ title: 'Dialog-Training' }} />
      <SectionTitle hint="Du übernimmst eine Rolle, die App spricht die andere.">Dialoge</SectionTitle>
      {DIALOGS.map((d) => {
        const lesson = findLesson(d.lessonId);
        return (
          <LinkRow
            key={d.id}
            title={d.title}
            subtitle={lesson ? `Kapitel ${chapterOf(lesson).number} · Lektion ${lesson.number}: ${lesson.title}` : ''}
            href={{ pathname: '/buch/dialog', params: { id: d.id } }}
          />
        );
      })}
    </Screen>
  );
}

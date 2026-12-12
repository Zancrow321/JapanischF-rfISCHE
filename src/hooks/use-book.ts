import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import type { LessonProgress } from '@/book';
import { getAllLessonProgress } from '@/db/lessons';

/** Lernstand aller Lektionen; wird bei jedem Öffnen des Bildschirms neu geladen. */
export function useBookProgress(): { progress: Map<string, LessonProgress>; loaded: boolean } {
  const db = useSQLiteContext();
  const [state, setState] = useState<{ progress: Map<string, LessonProgress>; loaded: boolean }>({
    progress: new Map(),
    loaded: false,
  });

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      getAllLessonProgress(db).then((progress) => {
        if (!cancelled) setState({ progress, loaded: true });
      });
      return () => {
        cancelled = true;
      };
    }, [db]),
  );

  return state;
}

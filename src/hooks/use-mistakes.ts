import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';

import { countMistakes } from '@/db/mistakes';

/** Anzahl Fragen in der Fehlerkiste; wird bei jedem Öffnen des Bildschirms neu geladen. */
export function useMistakeCount(): number | null {
  const db = useSQLiteContext();
  const [count, setCount] = useState<number | null>(null);
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      countMistakes(db).then((n) => {
        if (!cancelled) setCount(n);
      });
      return () => {
        cancelled = true;
      };
    }, [db]),
  );
  return count;
}

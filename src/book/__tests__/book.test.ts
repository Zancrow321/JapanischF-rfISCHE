import { ALL_KANA } from '@/data/kana';
import { KANJI, kanjiItemId } from '@/data/kanji';

import {
  ALL_LESSONS,
  BOOK,
  buildRun,
  isOrderCorrect,
  isPassed,
  prepareExercise,
  recommendedLesson,
  runLength,
  vocabFromWord,
  wordExercises,
  type LessonProgress,
  type OrderExercise,
} from '..';

/** Fester Zufall, damit die Tests immer gleich laufen. */
function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const KNOWN_CHARS = new Set([...ALL_KANA.map((k) => k.id), ...KANJI.map(kanjiItemId)]);

describe('Inhalte des Lernbuchs', () => {
  it('hat eindeutige IDs und fortlaufende Nummern', () => {
    const ids = ALL_LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ALL_LESSONS.map((l) => l.number)).toEqual(ALL_LESSONS.map((_, i) => i + 1));
    expect(BOOK.map((c) => c.number)).toEqual(BOOK.map((_, i) => i + 1));
  });

  it.each(ALL_LESSONS.map((l) => [l.id, l] as const))('%s ist vollständig', (_, lesson) => {
    expect(lesson.sections.length).toBeGreaterThan(0);
    expect(lesson.words.length).toBeGreaterThan(0);
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(3);
    expect(lesson.test.length).toBeGreaterThanOrEqual(5);
    for (const w of lesson.words) {
      expect(w.ja && w.kana && w.de).toBeTruthy();
      // Die Lesung besteht nur aus Kana (und Langvokalstrich).
      expect(w.kana).toMatch(/^[぀-ヿ]+$/);
    }
    for (const c of lesson.chars) expect(KNOWN_CHARS.has(c)).toBe(true);
    for (const e of [...lesson.exercises, ...lesson.test]) {
      expect(e.explain).toBeTruthy();
      if (e.kind === 'choice') {
        expect(e.options.length).toBeGreaterThanOrEqual(2);
        expect(new Set(e.options).size).toBe(e.options.length);
      } else {
        expect(e.tiles.length).toBeGreaterThanOrEqual(2);
      }
    }
    for (const s of lesson.sections) {
      for (const b of s.blocks) {
        if (b.kind === 'example') {
          expect(b.romaji && b.de).toBeTruthy();
          // Mit Kanji braucht ein Beispiel die Lesung in Kana.
          if (/[一-鿿]/.test(b.ja)) expect(b.kana).toBeTruthy();
        }
      }
    }
  });
});

describe('Antworten prüfen', () => {
  const ex: OrderExercise = {
    kind: 'order',
    question: 'Ich bin Student/in.',
    tiles: ['わたし', 'は', 'がくせい', 'です'],
    extra: ['か'],
    explain: '',
  };

  it('erkennt die richtige Reihenfolge', () => {
    expect(isOrderCorrect(ex, ['わたし', 'は', 'がくせい', 'です'])).toBe(true);
    expect(isOrderCorrect(ex, ['がくせい', 'は', 'わたし', 'です'])).toBe(false);
    expect(isOrderCorrect(ex, ['わたし', 'は', 'がくせい', 'です', 'か'])).toBe(false);
  });

  it('nimmt andere richtige Reihenfolgen an', () => {
    const alt = { ...ex, alternatives: [['がくせい', 'です']] };
    expect(isOrderCorrect(alt, ['がくせい', 'です'])).toBe(true);
  });

  it('mischt Auswahlantworten und merkt sich die richtige', () => {
    const p = prepareExercise({ kind: 'choice', question: '?', options: ['A', 'B', 'C', 'D'], explain: '' }, seeded(3));
    if (p.kind !== 'choice') throw new Error();
    expect([...p.options].sort()).toEqual(['A', 'B', 'C', 'D']);
    expect(p.options[p.answer]).toBe('A');
  });

  it('legt Bausteine samt Ablenkung in den Vorrat', () => {
    const p = prepareExercise(ex, seeded(5));
    if (p.kind !== 'order') throw new Error();
    expect([...p.pool].sort()).toEqual([...ex.tiles, 'か'].sort());
  });

  it('besteht ab 80 %', () => {
    expect(isPassed(8, 8)).toBe(true);
    expect(isPassed(7, 8)).toBe(true);
    expect(isPassed(6, 8)).toBe(false);
    expect(isPassed(0, 0)).toBe(false);
  });

});

describe('Empfehlung', () => {
  const passed = (id: string): LessonProgress => ({ lessonId: id, openedAt: 1, bestScore: 1, passedAt: 1 });

  it('empfiehlt die erste nicht bestandene Lektion', () => {
    expect(recommendedLesson(new Map())?.id).toBe(ALL_LESSONS[0].id);
    const p = new Map([[ALL_LESSONS[0].id, passed(ALL_LESSONS[0].id)]]);
    expect(recommendedLesson(p)?.id).toBe(ALL_LESSONS[1].id);
  });

  it('springt über bestandene Lektionen, auch wenn davor eine offen ist', () => {
    const p = new Map([[ALL_LESSONS[1].id, passed(ALL_LESSONS[1].id)]]);
    expect(recommendedLesson(p)?.id).toBe(ALL_LESSONS[0].id);
  });

  it('empfiehlt nichts, wenn alles bestanden ist', () => {
    expect(recommendedLesson(new Map(ALL_LESSONS.map((l) => [l.id, passed(l.id)])))).toBeUndefined();
  });
});

describe('Wörter in den Vokabeltrainer', () => {
  it('speichert Kanji nur, wenn es welche gibt', () => {
    expect(vocabFromWord({ ja: '日本', kana: 'にほん', de: 'Japan' }).written).toBe('日本');
    expect(vocabFromWord({ ja: 'くるま', kana: 'くるま', de: 'Auto' }).written).toBeNull();
  });
});

describe('Wortfragen', () => {
  it('fragt jedes Wort der Lektion ab, mit vier verschiedenen Antworten', () => {
    for (const lesson of ALL_LESSONS) {
      const qs = wordExercises(lesson, seeded(7));
      expect(qs.length).toBe(lesson.words.length);
      qs.forEach((q, i) => {
        const w = lesson.words[i];
        expect(q.options[0]).toBe(i % 2 === 0 ? w.ja : w.de);
        expect(q.options.length).toBe(4);
        expect(new Set(q.options).size).toBe(4);
      });
    }
  });

  it('nimmt alle Wörter in die Übungen und einige in den Test', () => {
    const lesson = ALL_LESSONS[0];
    expect(buildRun(lesson, 'uebung', seeded()).length).toBe(runLength(lesson, 'uebung'));
    expect(buildRun(lesson, 'test', seeded()).length).toBe(runLength(lesson, 'test'));
    expect(runLength(lesson, 'uebung')).toBe(lesson.exercises.length + lesson.words.length);
  });
});

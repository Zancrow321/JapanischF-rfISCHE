import { ALL_KANA } from '@/data/kana';
import { KANJI, kanjiItemId } from '@/data/kanji';

import {
  ALL_LESSONS,
  BOOK,
  buildRun,
  DIALOGS,
  dialogSteps,
  findLesson,
  isOrderCorrect,
  isPassed,
  isWriteCorrect,
  listenNumber,
  guessNumber,
  numberReadings,
  japaneseNumber,
  numberExercises,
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
  it('liest bei Hörfragen nur Kana vor', () => {
    for (const lesson of ALL_LESSONS) {
      for (const e of [...lesson.exercises, ...lesson.test]) {
        if (e.kind === 'order' || !e.listen) continue;
        expect(e.listen).toMatch(/^[\u3040-\u30ff、]+$/);
      }
    }
  });

  it('liest Telefonnummern Ziffer für Ziffer', () => {
    const k4 = ALL_LESSONS.find((l) => l.id === 'k4-l3')!;
    const first = k4.exercises.find((e) => e.kind === 'choice' && e.options[0] === '823-6170');
    expect(first && first.kind === 'choice' && first.listen).toBe('はちにさんのろくいちななゼロ');
  });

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
      } else if (e.kind === 'order') {
        expect(e.tiles.length).toBeGreaterThanOrEqual(2);
      } else {
        expect(e.answers.length).toBeGreaterThan(0);
        for (const a of e.answers) expect(isWriteCorrect(e, a)).toBe(true);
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

describe('Zahlen', () => {
  it('liest Zahlen richtig', () => {
    const r = (n: number) => japaneseNumber(n);
    expect(r(0).kana).toBe('ゼロ');
    expect(r(4).kana).toBe('よん');
    expect(r(10).kana).toBe('じゅう');
    expect(r(11).kana).toBe('じゅういち');
    expect(r(20).kana).toBe('にじゅう');
    expect(r(47)).toMatchObject({ kana: 'よんじゅうなな', kanji: '四十七', romaji: 'yonjūnana' });
    expect(r(99).kanji).toBe('九十九');
    expect(r(100)).toMatchObject({ kana: 'ひゃく', kanji: '百' });
    expect(() => r(101)).toThrow();
  });

  it('hat für alle Zahlen von 1 bis 100 eine eigene Lesung und Schreibweise', () => {
    const all = Array.from({ length: 100 }, (_, i) => japaneseNumber(i + 1));
    expect(new Set(all.map((n) => n.kana)).size).toBe(100);
    expect(new Set(all.map((n) => n.kanji)).size).toBe(100);
  });

  it('baut gültige Zufallsfragen in jedem Bereich', () => {
    for (const range of [[0, 10], [11, 99], [1, 100]] as [number, number][]) {
      for (let seed = 1; seed < 30; seed++) {
        for (const e of numberExercises(range, 12, seeded(seed))) {
          if (e.kind === 'choice') {
            expect(e.options.length).toBe(4);
            expect(new Set(e.options).size).toBe(4);
          } else if (e.kind === 'order') {
            expect(isOrderCorrect(e, e.tiles)).toBe(true);
          } else {
            expect(isWriteCorrect(e, e.answers[0])).toBe(true);
          }
        }
      }
    }
  });

  it('nimmt Zahlenfragen in Übungen und Test der Zahlenlektionen', () => {
    for (const lesson of ALL_LESSONS.filter((l) => l.numbers)) {
      expect(buildRun(lesson, 'uebung', seeded()).length).toBe(runLength(lesson, 'uebung'));
      expect(buildRun(lesson, 'test', seeded()).length).toBe(runLength(lesson, 'test'));
    }
  });
});

describe('Eintippen und Hören', () => {
  it('nimmt Romaji mit und ohne lange Vokale und Kana an', () => {
    const ex = listenNumber(10);
    for (const ok of ['jū', 'juu', 'ju', 'JU', 'じゅう']) expect(isWriteCorrect(ex, ok)).toBe(true);
    expect(isWriteCorrect(ex, 'ichi')).toBe(false);
    expect(isWriteCorrect(ex, '')).toBe(false);
  });

  it('kennt die zweiten Lesungen von 0, 4, 7 und 9', () => {
    expect(numberReadings(4)).toEqual(['よん', 'し']);
    expect(numberReadings(9)).toEqual(['きゅう', 'く']);
    expect(numberReadings(0)).toEqual(['ゼロ', 'れい']);
    expect(numberReadings(17)).toEqual(['じゅうなな', 'じゅうしち']);
    expect(numberReadings(40)).toEqual(['よんじゅう']);
    for (const ok of ['yon', 'shi', 'si']) expect(isWriteCorrect(listenNumber(4), ok)).toBe(true);
    expect(isWriteCorrect(listenNumber(4), 'yong')).toBe(false);
    expect(isWriteCorrect(listenNumber(6), 'roku')).toBe(true);
    for (const ok of ['kyu', 'kyū', 'ku']) expect(isWriteCorrect(listenNumber(9), ok)).toBe(true);
  });

  it('prüft Vermutungen für zusammengesetzte Zahlen', () => {
    expect(isWriteCorrect(guessNumber(23), 'nijuusan')).toBe(true);
    expect(isWriteCorrect(guessNumber(45), 'yonjugo')).toBe(true);
    expect(isWriteCorrect(guessNumber(78), 'nanajuuhachi')).toBe(true);
    expect(isWriteCorrect(guessNumber(99), 'kyuujuukyuu')).toBe(true);
    expect(isWriteCorrect(guessNumber(99), 'kyujuku')).toBe(true);
  });
});

describe('Dialog-Training', () => {
  it('gehört zu vorhandenen Lektionen und hat eindeutige IDs', () => {
    const ids = DIALOGS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const d of DIALOGS) expect(findLesson(d.lessonId)).toBeDefined();
  });

  it('lässt beide Rollen etwas sagen und kann alles vorlesen', () => {
    for (const d of DIALOGS) {
      expect(d.lines.some((l) => l.role === 0)).toBe(true);
      expect(d.lines.some((l) => l.role === 1)).toBe(true);
      for (const l of d.lines) {
        const spoken = l.kana ?? l.ja;
        // Vorgelesen wird nur Kana (plus Satzzeichen), sonst braucht der Satz eine Lesung.
        expect(spoken).toMatch(/^[\u3040-\u30ff、。？！…・「」 ]+$/);
      }
    }
  });

  it('bietet für eigene Sätze drei verschiedene Möglichkeiten, die erste ist richtig', () => {
    const random = seeded(5);
    for (const d of DIALOGS) {
      for (const role of [0, 1] as const) {
        for (const step of dialogSteps(d, role, random)) {
          if (step.kind !== 'me') continue;
          expect(step.exercise.options).toHaveLength(3);
          expect(new Set(step.exercise.options).size).toBe(3);
          expect(step.exercise.options[0]).toBe(step.line.ja);
        }
      }
    }
  });
});

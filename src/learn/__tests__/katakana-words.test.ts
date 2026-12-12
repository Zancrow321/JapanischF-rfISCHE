import { isOrderCorrect } from '@/book';

import { buildExercise, hearExercise, katakanaRound, loanRomaji, LOAN_WORDS, nearMisses, readExercise, syllables } from '../katakana-words';

/** Fester Zufall, damit die Tests wiederholbar sind. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe('Katakana-Wörter', () => {
  it('enthält die Buchwörter und keine doppelten', () => {
    const kana = LOAN_WORDS.map((w) => w.kana);
    expect(new Set(kana).size).toBe(kana.length);
    expect(kana).toEqual(expect.arrayContaining(['コーヒー', 'ハンバーガー', 'ドイツ']));
    for (const w of LOAN_WORDS) expect(w.kana).toMatch(/^[゠-ヿ]+$/);
  });

  it('teilt Wörter in Silben', () => {
    expect(syllables('コンピューター')).toEqual(['コ', 'ン', 'ピュ', 'ー', 'タ', 'ー']);
    expect(syllables('シャワー')).toEqual(['シャ', 'ワ', 'ー']);
  });

  it('schreibt Romaji mit Längestrichen', () => {
    expect(loanRomaji('ハンバーガー')).toBe('hanbāgā');
  });

  it('erzeugt ähnliche, aber falsche Schreibungen', () => {
    const misses = nearMisses('コーヒー');
    expect(misses).not.toContain('コーヒー');
    expect(misses).toContain('コヒー');
  });

  it('baut gültige Fragen für jedes Wort', () => {
    const random = seeded(7);
    for (const w of LOAN_WORDS) {
      for (const ex of [readExercise(w, random), hearExercise(w, random)]) {
        expect(ex.options.length).toBe(4);
        expect(new Set(ex.options).size).toBe(4);
      }
      const b = buildExercise(w, random);
      expect(isOrderCorrect(b, b.tiles)).toBe(true);
      for (const t of b.extra ?? []) expect(b.tiles).not.toContain(t);
    }
  });

  it('mischt die Fragearten in einer Runde', () => {
    const kinds = katakanaRound(9, seeded(3)).map((e) => e.kind);
    expect(kinds).toContain('choice');
    expect(kinds).toContain('order');
  });
});

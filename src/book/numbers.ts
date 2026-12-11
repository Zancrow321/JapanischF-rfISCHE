import { shuffle } from './shuffle';
import type { ChoiceExercise, Exercise, OrderExercise, WriteExercise } from './types';

/**
 * Japanische Zahlen von 0 bis 100: Lesung, Romaji und Kanji werden aus den Ziffern gebaut,
 * damit Zahlentafel und Zufallsfragen alle Zahlen abdecken.
 */

type Digit = { kana: string; romaji: string; kanji: string };

/** Lesungen der Ziffern; bei 4, 7 und 9 die heute übliche (よん, なな, きゅう). */
const DIGITS: Digit[] = [
  { kana: 'ゼロ', romaji: 'zero', kanji: '〇' },
  { kana: 'いち', romaji: 'ichi', kanji: '一' },
  { kana: 'に', romaji: 'ni', kanji: '二' },
  { kana: 'さん', romaji: 'san', kanji: '三' },
  { kana: 'よん', romaji: 'yon', kanji: '四' },
  { kana: 'ご', romaji: 'go', kanji: '五' },
  { kana: 'ろく', romaji: 'roku', kanji: '六' },
  { kana: 'なな', romaji: 'nana', kanji: '七' },
  { kana: 'はち', romaji: 'hachi', kanji: '八' },
  { kana: 'きゅう', romaji: 'kyū', kanji: '九' },
];

export type JapaneseNumber = {
  value: number;
  /** Bausteine der Lesung, z. B. 47 → よん · じゅう · なな */
  parts: string[];
  kana: string;
  romaji: string;
  kanji: string;
};

/** Zahl von 0 bis 100 auf Japanisch. */
export function japaneseNumber(n: number): JapaneseNumber {
  if (!Number.isInteger(n) || n < 0 || n > 100) throw new Error(`Zahl außerhalb von 0–100: ${n}`);
  if (n === 100) return { value: n, parts: ['ひゃく'], kana: 'ひゃく', romaji: 'hyaku', kanji: '百' };
  if (n < 10) {
    const d = DIGITS[n];
    return { value: n, parts: [d.kana], kana: d.kana, romaji: d.romaji, kanji: d.kanji };
  }
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  const parts: string[] = [];
  const romaji: string[] = [];
  let kanji = '';
  if (tens > 1) {
    parts.push(DIGITS[tens].kana);
    romaji.push(DIGITS[tens].romaji);
    kanji += DIGITS[tens].kanji;
  }
  parts.push('じゅう');
  romaji.push('jū');
  kanji += '十';
  if (ones > 0) {
    parts.push(DIGITS[ones].kana);
    romaji.push(DIGITS[ones].romaji);
    kanji += DIGITS[ones].kanji;
  }
  return { value: n, parts, kana: parts.join(''), romaji: romaji.join(''), kanji };
}

/** Weitere übliche Lesungen der Einer (0, 4, 7, 9) */
const OTHER_READINGS: Record<number, string[]> = { 0: ['れい'], 4: ['し'], 7: ['しち'], 9: ['く'] };

/** Alle akzeptierten Lesungen einer Zahl in Kana, die übliche zuerst. */
export function numberReadings(n: number): string[] {
  const j = japaneseNumber(n);
  const out = [j.kana];
  if (n === 100) return out;
  const ones = n % 10;
  if (n < 10 || ones !== 0) {
    const prefix = n < 10 ? '' : j.parts.slice(0, -1).join('');
    for (const alt of OTHER_READINGS[ones] ?? []) out.push(prefix + alt);
  }
  return out;
}

/** Hörübung: Zahl wird vorgelesen und in lateinischen Buchstaben mitgeschrieben. */
export function listenNumber(n: number): WriteExercise {
  const j = japaneseNumber(n);
  return {
    kind: 'write',
    question: 'Hör zu und schreib die Aussprache in lateinischen Buchstaben.',
    listen: j.kana,
    answers: numberReadings(n),
    explain: `${n} = ${j.kana} (${j.romaji}).`,
  };
}

/** Vermutung: Wie lautet die Zahl wohl? Danach wird die Lösung vorgelesen. */
export function guessNumber(n: number): WriteExercise {
  const j = japaneseNumber(n);
  return {
    kind: 'write',
    question: `Wie lautet wohl ${n}? Schreib deine Vermutung in lateinischen Buchstaben.`,
    answers: numberReadings(n),
    explain: `${n} = ${j.kanji} = ${j.kana} (${j.romaji}).`,
  };
}

/** Ähnliche Zahlen als falsche Antworten: vertauschte Ziffern, Nachbarn, andere Zehner. */
function similarNumbers(n: number, [from, to]: [number, number], random: () => number): number[] {
  const candidates = new Set<number>();
  const flipped = Number(String(n).split('').reverse().join(''));
  for (const c of [flipped, n + 1, n - 1, n + 10, n - 10, n + 2, n - 2, (n % 10) * 10 + Math.floor(n / 10)]) {
    if (c !== n && c >= Math.max(from, 0) && c <= Math.min(to, 100)) candidates.add(c);
  }
  // Notfalls irgendeine andere Zahl aus dem Bereich.
  while (candidates.size < 3) {
    const c = from + Math.floor(random() * (to - from + 1));
    if (c !== n) candidates.add(c);
  }
  return shuffle([...candidates], random).slice(0, 3);
}

/**
 * Zufallsfragen zu Zahlen aus einem Bereich: Lesung erkennen, Zahl erkennen,
 * Kanji erkennen und die Lesung aus Bausteinen legen.
 */
export function numberExercises(range: [number, number], count: number, random: () => number = Math.random): Exercise[] {
  const [from, to] = range;
  const all = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const picked = shuffle(all, random).slice(0, Math.min(count, all.length));
  return picked.map((n, i): Exercise => {
    const j = japaneseNumber(n);
    const others = similarNumbers(n, range, random).map(japaneseNumber);
    const explain = `${n} = ${j.kanji} = ${j.kana} (${j.romaji}).`;
    switch (i % 6) {
      case 4:
        return listenNumber(n);
      case 5:
        return guessNumber(n);
      case 0:
        return {
          kind: 'choice',
          question: `Wie liest man ${n}?`,
          options: [j.kana, ...others.map((o) => o.kana)],
          explain,
        } satisfies ChoiceExercise;
      case 1:
        return {
          kind: 'choice',
          question: 'Welche Zahl ist das?',
          ja: j.kana,
          options: [String(n), ...others.map((o) => String(o.value))],
          explain,
        } satisfies ChoiceExercise;
      case 2:
        return {
          kind: 'choice',
          question: `Wie schreibt man ${n} mit Kanji?`,
          options: [j.kanji, ...others.map((o) => o.kanji)],
          explain,
        } satisfies ChoiceExercise;
      default:
        if (j.parts.length < 2) {
          return {
            kind: 'choice',
            question: 'Welche Zahl ist das?',
            ja: j.kanji,
            options: [String(n), ...others.map((o) => String(o.value))],
            explain,
          } satisfies ChoiceExercise;
        }
        return {
          kind: 'order',
          question: `Lege die Lesung von ${n}.`,
          tiles: j.parts,
          extra: [others[0].parts[0] === j.parts[0] ? 'ひゃく' : others[0].parts[0]],
          explain,
        } satisfies OrderExercise;
    }
  });
}

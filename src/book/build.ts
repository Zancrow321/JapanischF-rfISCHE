import type { Block, BookWord, ChoiceExercise, OrderExercise, WriteExercise } from './types';

export { guessNumber, listenNumber } from './numbers';

/** Kurzschreibweisen, damit die Lektionsdateien gut lesbar bleiben. */

export const text = (t: string): Block => ({ kind: 'text', text: t });
export const tip = (t: string): Block => ({ kind: 'tip', text: t });

/** Beispielsatz: japanisch, Romaji, deutsch und bei Kanji die Lesung. */
export const ex = (ja: string, romaji: string, de: string, kana?: string): Block => ({
  kind: 'example',
  ja,
  romaji,
  de,
  ...(kana ? { kana } : null),
});

export const word = (ja: string, kana: string, de: string): BookWord => ({ ja, kana, de });

/** Auswahlfrage: die erste Antwort ist die richtige. */
export const choice = (question: string, options: string[], explain: string, ja?: string): ChoiceExercise => ({
  kind: 'choice',
  question,
  options,
  explain,
  ...(ja ? { ja } : null),
});

/** Hören und mitschreiben: `kana` wird vorgelesen und muss eingetippt werden. */
export const hearWrite = (kana: string, explain: string): WriteExercise => ({
  kind: 'write',
  question: 'Hör zu und schreib das Wort (Romaji oder Kana).',
  listen: kana,
  answers: [kana],
  explain,
});

/** Hörfrage: `listen` wird vorgelesen, die erste Option ist richtig. */
export const hear = (question: string, listen: string, options: string[], explain: string): ChoiceExercise => ({
  kind: 'choice',
  question,
  listen,
  options,
  explain,
});

export const order = (
  question: string,
  tiles: string[],
  explain: string,
  more: { extra?: string[]; alternatives?: string[][] } = {},
): OrderExercise => ({ kind: 'order', question, tiles, explain, ...more });

export const hira = (chars: string) => Array.from(chars).map((c) => `kana:hiragana:${c}`);
export const kata = (chars: string) => Array.from(chars).map((c) => `kana:katakana:${c}`);
export const kanji = (chars: string) => Array.from(chars).map((c) => `kanji:${c}`);

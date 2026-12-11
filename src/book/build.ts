import type { Block, BookWord, ChoiceExercise, OrderExercise } from './types';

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

export const order = (
  question: string,
  tiles: string[],
  explain: string,
  more: { extra?: string[]; alternatives?: string[][] } = {},
): OrderExercise => ({ kind: 'order', question, tiles, explain, ...more });

export const hira = (chars: string) => Array.from(chars).map((c) => `kana:hiragana:${c}`);
export const kata = (chars: string) => Array.from(chars).map((c) => `kana:katakana:${c}`);
export const kanji = (chars: string) => Array.from(chars).map((c) => `kanji:${c}`);

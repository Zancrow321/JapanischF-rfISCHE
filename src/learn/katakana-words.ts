import { ALL_LESSONS, shuffle } from '@/book';
import type { ChoiceExercise, Exercise, OrderExercise } from '@/book/types';
import { kanaToRomaji } from '@/lib/romaji';

export type LoanWord = { kana: string; de: string };

/** Häufige Lehnwörter für Anfänger, eigene Auswahl. Wörter aus dem Lernbuch kommen automatisch dazu. */
const EXTRA_WORDS: LoanWord[] = [
  { kana: 'テレビ', de: 'Fernseher' },
  { kana: 'ケーキ', de: 'Kuchen' },
  { kana: 'ジュース', de: 'Saft' },
  { kana: 'ビール', de: 'Bier' },
  { kana: 'ワイン', de: 'Wein' },
  { kana: 'レストラン', de: 'Restaurant' },
  { kana: 'ホテル', de: 'Hotel' },
  { kana: 'カメラ', de: 'Kamera' },
  { kana: 'コンピューター', de: 'Computer' },
  { kana: 'スマホ', de: 'Smartphone' },
  { kana: 'バス', de: 'Bus' },
  { kana: 'タクシー', de: 'Taxi' },
  { kana: 'トイレ', de: 'Toilette' },
  { kana: 'シャワー', de: 'Dusche' },
  { kana: 'ノート', de: 'Heft' },
  { kana: 'ペン', de: 'Stift' },
  { kana: 'テスト', de: 'Test, Prüfung' },
  { kana: 'ニュース', de: 'Nachrichten' },
  { kana: 'サッカー', de: 'Fußball' },
  { kana: 'テニス', de: 'Tennis' },
  { kana: 'ピアノ', de: 'Klavier' },
  { kana: 'ギター', de: 'Gitarre' },
  { kana: 'アイスクリーム', de: 'Speiseeis' },
  { kana: 'チョコレート', de: 'Schokolade' },
  { kana: 'ピザ', de: 'Pizza' },
  { kana: 'サラダ', de: 'Salat' },
  { kana: 'ミルク', de: 'Milch' },
  { kana: 'バナナ', de: 'Banane' },
  { kana: 'トマト', de: 'Tomate' },
  { kana: 'イギリス', de: 'Großbritannien' },
  { kana: 'フランス', de: 'Frankreich' },
  { kana: 'イタリア', de: 'Italien' },
  { kana: 'ヨーロッパ', de: 'Europa' },
  { kana: 'ベルリン', de: 'Berlin' },
  { kana: 'ウィーン', de: 'Wien' },
];

const isKatakanaWord = (s: string) => /^[゠-ヿ]+$/.test(s);

/** Alle Lehnwörter: Buchwörter in Katakana zuerst, dann die Zusatzliste; jedes Wort nur einmal. */
export const LOAN_WORDS: LoanWord[] = (() => {
  const seen = new Set<string>();
  const out: LoanWord[] = [];
  const book = ALL_LESSONS.flatMap((l) => l.words).filter((w) => isKatakanaWord(w.kana) && w.ja === w.kana);
  for (const w of [...book.map((b) => ({ kana: b.kana, de: b.de })), ...EXTRA_WORDS]) {
    if (seen.has(w.kana)) continue;
    seen.add(w.kana);
    out.push(w);
  }
  return out;
})();

/** Romaji mit Längestrichen, z. B. „hanbāgā“. */
export function loanRomaji(kana: string): string {
  return kanaToRomaji(kana)
    .replace(/aa/g, 'ā')
    .replace(/ii/g, 'ī')
    .replace(/uu/g, 'ū')
    .replace(/ee/g, 'ē')
    .replace(/oo/g, 'ō');
}

const SMALL = new Set([...'ャュョァィゥェォ']);

/** Silben als Bausteine: kleine Zeichen gehören zum Zeichen davor, ッ und ー sind eigene Bausteine. */
export function syllables(kana: string): string[] {
  const out: string[] = [];
  for (const ch of kana) {
    if (SMALL.has(ch) && out.length > 0) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
}

const DAKUTEN: Record<string, string> = Object.fromEntries(
  [...'カキクケコサシスセソタチツテトハヒフヘホ'].map((c) => [c, String.fromCharCode(c.charCodeAt(0) + 1)]),
);
const UNDAKUTEN = Object.fromEntries(Object.entries(DAKUTEN).map(([a, b]) => [b, a]));

/** Ähnlich klingende Falschschreibungen: ohne Dehnungsstrich, mit/ohne ッ, ゛ an- oder abgeschaltet. */
export function nearMisses(kana: string): string[] {
  const out = new Set<string>();
  if (kana.includes('ー')) out.add(kana.replace('ー', ''));
  else {
    const i = Math.max(1, Math.floor(kana.length / 2));
    out.add(kana.slice(0, i) + 'ー' + kana.slice(i));
  }
  if (kana.includes('ッ')) out.add(kana.replace('ッ', ''));
  const chars = [...kana];
  const j = chars.findIndex((c) => DAKUTEN[c] || UNDAKUTEN[c]);
  if (j >= 0) {
    const c = chars[j];
    chars[j] = DAKUTEN[c] ?? UNDAKUTEN[c];
    out.add(chars.join(''));
  }
  out.delete(kana);
  return [...out];
}

function otherWords(word: LoanWord, random: () => number): LoanWord[] {
  return shuffle(
    LOAN_WORDS.filter((w) => w.kana !== word.kana && w.de !== word.de),
    random,
  );
}

/** Lesen: Katakana-Wort sehen, Bedeutung wählen. */
export function readExercise(word: LoanWord, random: () => number = Math.random): ChoiceExercise {
  return {
    kind: 'choice',
    question: 'Was bedeutet dieses Wort?',
    ja: word.kana,
    options: [word.de, ...otherWords(word, random).slice(0, 3).map((w) => w.de)],
    explain: `${word.kana} (${loanRomaji(word.kana)}) = ${word.de}.`,
  };
}

/** Hören: das Wort wird vorgelesen, die richtige Schreibung wählen. */
export function hearExercise(word: LoanWord, random: () => number = Math.random): ChoiceExercise {
  const options = [word.kana];
  for (const w of [...nearMisses(word.kana), ...otherWords(word, random).map((o) => o.kana)]) {
    if (options.length >= 4) break;
    if (!options.includes(w)) options.push(w);
  }
  return {
    kind: 'choice',
    question: `Wie schreibt man das Wort, das du hörst? (${word.de})`,
    listen: word.kana,
    options,
    explain: `${word.kana} = ${loanRomaji(word.kana)}. Achte auf ー, ッ und die Striche ゛.`,
  };
}

/** Legen: das Wort aus Katakana-Bausteinen zusammensetzen. */
export function buildExercise(word: LoanWord, random: () => number = Math.random): OrderExercise {
  const tiles = syllables(word.kana);
  const extraPool = otherWords(word, random).flatMap((w) => syllables(w.kana)).filter((t) => !tiles.includes(t));
  return {
    kind: 'order',
    prompt: 'Lege das Wort in Katakana:',
    question: `${word.de} (${loanRomaji(word.kana)})`,
    tiles,
    extra: [...new Set(extraPool)].slice(0, 2),
    explain: `${word.de} schreibt man ${word.kana}.`,
  };
}

/** Eine Runde: zufällige Wörter, die Fragearten wechseln sich ab. */
export function katakanaRound(count: number, random: () => number = Math.random): Exercise[] {
  const words = shuffle(LOAN_WORDS, random).slice(0, count);
  return words.map((w, i) =>
    i % 3 === 0 ? readExercise(w, random) : i % 3 === 1 ? hearExercise(w, random) : buildExercise(w, random),
  );
}

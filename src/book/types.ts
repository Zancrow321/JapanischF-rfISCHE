/**
 * Das Lernbuch: Kapitel mit Lektionen, die aufeinander aufbauen.
 * Die Inhalte liegen als TypeScript-Dateien in `src/book/chapters/`, neue Lektionen kommen dort dazu.
 */

/** Ein japanischer Beispielsatz mit Lesung und Übersetzung. Ein Tipp darauf liest ihn vor. */
export type Example = {
  /** So, wie er geschrieben wird (mit Kanji, falls es welche gibt) */
  ja: string;
  /** Lesung in Kana, nur nötig, wenn `ja` Kanji enthält */
  kana?: string;
  romaji: string;
  de: string;
};

export type Block =
  | { kind: 'text'; text: string }
  | ({ kind: 'example' } & Example)
  /** Hervorgehobener Hinweis, z. B. eine Ausnahme oder ein typischer Fehler */
  | { kind: 'tip'; text: string }
  /** Tafel der Zahlen von `from` bis `to` mit Kanji und Lesung */
  | { kind: 'numberTable'; from: number; to: number };

export type Section = { title: string; blocks: Block[] };

export type BookWord = {
  /** Schreibweise (mit Kanji, falls üblich) */
  ja: string;
  /** Lesung in Kana */
  kana: string;
  de: string;
};

/**
 * Auswahlfrage. Die richtige Antwort steht beim Schreiben immer an erster Stelle,
 * die Übung mischt die Antworten vor dem Anzeigen.
 */
export type ChoiceExercise = {
  kind: 'choice';
  question: string;
  /** Japanischer Satz zur Frage; „＿＿“ markiert eine Lücke */
  ja?: string;
  /** Kana, die vorgelesen werden (Hörübung: Gehörtes auswählen) */
  listen?: string;
  options: string[];
  explain: string;
};

/** Satz aus Bausteinen legen. `tiles` ist die richtige Reihenfolge. */
export type OrderExercise = {
  kind: 'order';
  /** Der deutsche Satz, der übersetzt werden soll */
  question: string;
  /** Aufforderung über dem Satz; Standard „Lege den Satz auf Japanisch:“ */
  prompt?: string;
  tiles: string[];
  /** Bausteine, die nicht in den Satz gehören (Ablenkung) */
  extra?: string[];
  /** Andere richtige Reihenfolgen */
  alternatives?: string[][];
  explain: string;
};

/**
 * Antwort eintippen (Romaji oder Kana). Mit `listen` wird die Lesung vorgelesen und muss
 * mitgeschrieben werden („Hören und notieren“).
 */
export type WriteExercise = {
  kind: 'write';
  question: string;
  /** Japanischer Text zur Frage */
  ja?: string;
  /** Kana, die vorgelesen werden (Hörübung) */
  listen?: string;
  /** Richtige Lesungen in Kana; Romaji-Schreibweisen werden daraus abgeleitet */
  answers: string[];
  explain: string;
};

export type Exercise = ChoiceExercise | OrderExercise | WriteExercise;

export type Lesson = {
  /** Dauerhafte ID für den Lernstand, z. B. "k1-l2". Nie ändern. */
  id: string;
  /** Fortlaufende Nummer im ganzen Buch */
  number: number;
  title: string;
  /** Ein Satz: was man nach der Lektion kann */
  goal: string;
  sections: Section[];
  words: BookWord[];
  /** IDs der Zeichen, die die Lektion neu einführt (wie in der Auswahl, z. B. "kana:katakana:ド", "kanji:日") */
  chars: string[];
  /** Übungen zum Ausprobieren */
  exercises: Exercise[];
  /** Fragen des Abschlusstests */
  test: Exercise[];
  /** Zufallsfragen zu Zahlen: Bereich und Anzahl in Übungen und Test */
  numbers?: { range: [number, number]; practice: number; test: number };
};

export type Chapter = { id: string; number: number; title: string; lessons: Lesson[] };

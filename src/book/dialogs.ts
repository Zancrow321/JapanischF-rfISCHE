import { shuffle } from './shuffle';
import type { ChoiceExercise } from './types';

/**
 * Kurze Dialoge zu den Lektionen für das Dialog-Training, in eigenen Worten.
 * Wer eine Rolle übernimmt, wählt deren Sätze aus; die App spricht die andere Rolle.
 */
export type DialogLine = {
  /** 0 oder 1: wer spricht */
  role: 0 | 1;
  ja: string;
  /** Lesung zum Vorlesen, wenn `ja` Kanji enthält */
  kana?: string;
  de: string;
};

export type Dialog = {
  id: string;
  lessonId: string;
  title: string;
  /** Wer die beiden Rollen sind, z. B. ["Gast", "Kellnerin"] */
  roles: [string, string];
  lines: DialogLine[];
};

const l = (role: 0 | 1, ja: string, de: string, kana?: string): DialogLine => ({ role, ja, de, ...(kana ? { kana } : null) });

export const DIALOGS: Dialog[] = [
  {
    id: 'd-k1-l1',
    lessonId: 'k1-l1',
    title: 'Im Zug',
    roles: ['Fahrgast', 'Sitznachbarin'],
    lines: [
      l(0, 'すみません。', 'Entschuldigung.'),
      l(1, 'はい。', 'Ja?'),
      l(0, 'ここ、いいですか。', 'Ist hier frei?'),
      l(1, 'はい、どうぞ。', 'Ja, bitte.'),
    ],
  },
  {
    id: 'd-k1-l2',
    lessonId: 'k1-l2',
    title: 'Im Kurs',
    roles: ['Lena', 'Herr Kato'],
    lines: [
      l(1, 'こんにちは。かとうです。', 'Guten Tag. Ich bin Kato.'),
      l(0, 'こんにちは。レナです。', 'Guten Tag. Ich bin Lena.'),
      l(1, 'わたしは きょうしです。', 'Ich bin Lehrer.'),
      l(0, 'わたしは がくせいです。', 'Ich bin Studentin.'),
    ],
  },
  {
    id: 'd-k1-l3',
    lessonId: 'k1-l3',
    title: 'Wer ist das?',
    roles: ['Jonas', 'Frau Mori'],
    lines: [
      l(0, 'すみません、もりさんですか。', 'Entschuldigung, sind Sie Frau Mori?'),
      l(1, 'はい、そうです。', 'Ja, genau.'),
      l(0, 'せんせいですか。', 'Sind Sie Lehrerin?'),
      l(1, 'いいえ、かいしゃいんです。', 'Nein, ich bin Firmenangestellte.'),
      l(0, 'そうですか。', 'Ach so.'),
    ],
  },
  {
    id: 'd-k1-l4',
    lessonId: 'k1-l4',
    title: 'Beim Arzt am Empfang',
    roles: ['Empfang', 'Patientin'],
    lines: [
      l(0, 'こんばんは。おなまえは…。', 'Guten Abend. Ihr Name, bitte?'),
      l(1, 'ベッカーです。', 'Becker.'),
      l(0, 'ベッカーさん、おしごとは…。', 'Frau Becker, was machen Sie beruflich?'),
      l(1, 'かんごしです。', 'Ich bin Krankenpflegerin.'),
      l(0, 'はい、どうぞ。', 'Gut, bitte (kommen Sie).'),
    ],
  },
  {
    id: 'd-k1-l5',
    lessonId: 'k1-l5',
    title: 'Was ist das?',
    roles: ['Kind', 'Vater'],
    lines: [
      l(0, 'かさですか。', 'Ist das ein Regenschirm?'),
      l(1, 'はい、かさです。', 'Ja, ein Regenschirm.'),
      l(0, 'さかなですか。', 'Ist das ein Fisch?'),
      l(1, 'いいえ、はなです。', 'Nein, eine Blume.'),
    ],
  },
  {
    id: 'd-k2-l1',
    lessonId: 'k2-l1',
    title: 'Woher kommst du?',
    roles: ['Tim', 'Yuki'],
    lines: [
      l(1, 'ティムさんは ドイツ人ですか。', 'Tim, bist du Deutscher?', 'ティムさんは ドイツじんですか。'),
      l(0, 'いいえ、スイス人です。', 'Nein, ich bin Schweizer.', 'いいえ、スイスじんです。'),
      l(1, 'あ、そうですか。', 'Ach so.'),
      l(0, 'ゆきさんは 日本人ですか。', 'Yuki, bist du Japanerin?', 'ゆきさんは にほんじんですか。'),
      l(1, 'はい、日本人です。', 'Ja, ich bin Japanerin.', 'はい、にほんじんです。'),
    ],
  },
  {
    id: 'd-k2-l2',
    lessonId: 'k2-l2',
    title: 'Auf der Messe',
    roles: ['Besucher', 'Frau Ueda'],
    lines: [
      l(0, 'あの…、すみません。日本の かたですか。', 'Ähm, Entschuldigung. Sind Sie aus Japan?', 'あの、すみません。にほんの かたですか。'),
      l(1, 'はい、日本人です。うえだです。', 'Ja, ich bin Japanerin. Ich heiße Ueda.', 'はい、にほんじんです。うえだです。'),
      l(0, 'うえださんは がくせいですか。', 'Frau Ueda, sind Sie Studentin?'),
      l(1, 'いいえ、くるまの かいしゃの エンジニアです。', 'Nein, ich bin Ingenieurin bei einer Autofirma.'),
    ],
  },
  {
    id: 'd-k2-l3',
    lessonId: 'k2-l3',
    title: 'Wo wohnst du?',
    roles: ['Mia', 'Ken'],
    lines: [
      l(0, 'けんさん、どこに すんでいますか。', 'Ken, wo wohnst du?'),
      l(1, 'いま ハンブルクに すんでいます。', 'Ich wohne jetzt in Hamburg.'),
      l(0, 'そうですか。日本人ですか。', 'Ach so. Bist du Japaner?', 'そうですか。にほんじんですか。'),
      l(1, 'はい。でも、ははは ドイツ人です。', 'Ja. Aber meine Mutter ist Deutsche.', 'はい。でも、ははは ドイツじんです。'),
    ],
  },
  {
    id: 'd-k3-l1',
    lessonId: 'k3-l1',
    title: 'Eine Verwechslung',
    roles: ['Kunde', 'Frau Hara'],
    lines: [
      l(0, 'すみません、はらださんですね。', 'Entschuldigung, Sie sind Frau Harada, oder?'),
      l(1, 'いいえ、はらだじゃないです。はらです。', 'Nein, nicht Harada. Hara.'),
      l(0, 'あ、どうも すみません。', 'Oh, das tut mir sehr leid.'),
      l(1, 'いいえ。パン屋の はらです。', 'Keine Ursache. Ich bin Hara von der Bäckerei.', 'いいえ。パンやの はらです。'),
      l(0, 'あ、パン屋さんですか。', 'Ach, Sie sind die Bäckerin!', 'あ、パンやさんですか。'),
    ],
  },
  {
    id: 'd-k3-l2',
    lessonId: 'k3-l2',
    title: 'Neue Kollegin',
    roles: ['Frau Wolf', 'Herr Ito'],
    lines: [
      l(0, 'はじめまして。シーメンスの ヴォルフです。', 'Freut mich. Ich bin Wolf von Siemens.'),
      l(1, 'いとうです。どうぞ よろしく おねがいします。', 'Ich bin Ito. Auf gute Zusammenarbeit.'),
      l(0, 'こちらこそ、よろしく おねがいします。', 'Ganz meinerseits.'),
    ],
  },
  {
    id: 'd-k3-l3',
    lessonId: 'k3-l3',
    title: 'Was isst du gern?',
    roles: ['Sara', 'Herr Endo'],
    lines: [
      l(1, 'サラさん、おすしが すきですか。', 'Sara, magst du Sushi?'),
      l(0, 'いいえ、あまり すきじゃないです。', 'Nein, nicht so sehr.'),
      l(1, 'そうですか。何が すきですか。', 'Verstehe. Was magst du denn?', 'そうですか。なにが すきですか。'),
      l(0, 'うどんが すきです。', 'Ich mag Udon.'),
      l(1, 'そうですか。わたしは そばが すきです。', 'Ach so. Ich mag Soba.'),
    ],
  },
  {
    id: 'd-k3-l4',
    lessonId: 'k3-l4',
    title: 'Wie heißt das?',
    roles: ['Paul', 'Frau Sato'],
    lines: [
      l(0, 'すみません、「Gemüse」は 日本語で 何ですか。', 'Entschuldigung, was heißt „Gemüse“ auf Japanisch?', 'すみません、ゲミューゼは にほんごで なんですか。'),
      l(1, 'やさいです。', 'Yasai.'),
      l(0, 'じゃ、「Hobby」は？', 'Und „Hobby“?', 'じゃ、ホビーは？'),
      l(1, 'しゅみです。ポールさんの しゅみは 何ですか。', 'Shumi. Was ist dein Hobby, Paul?', 'しゅみです。ポールさんの しゅみは なんですか。'),
      l(0, 'どくしょです。', 'Lesen.'),
      l(1, 'では、また。', 'Also dann, bis bald!'),
    ],
  },
  {
    id: 'd-k4-l3',
    lessonId: 'k4-l3',
    title: 'Telefonnummer',
    roles: ['Nina', 'Herr Abe'],
    lines: [
      l(0, 'あべさん、でんわばんごうは なんばんですか。', 'Herr Abe, wie ist Ihre Telefonnummer?'),
      l(1, '〇九〇の 三一二の 八八五です。', '090-312-885.', 'ゼロきゅうゼロの さんいちにの はちはちごです。'),
      l(0, '〇九〇の 三一二の 八八五ですね。', '090-312-885, richtig?', 'ゼロきゅうゼロの さんいちにの はちはちごですね。'),
      l(1, 'はい、そうです。', 'Ja, genau.'),
    ],
  },
];

export const dialogsFor = (lessonId: string) => DIALOGS.filter((d) => d.lessonId === lessonId);
export const findDialog = (id: string) => DIALOGS.find((d) => d.id === id);

/** Ein Schritt im Dialog: Die App spricht, oder du wählst deinen Satz. */
export type DialogStep =
  | { kind: 'partner'; line: DialogLine }
  | { kind: 'me'; line: DialogLine; exercise: ChoiceExercise };

/** Falsche Antworten: zuerst andere Sätze aus demselben Dialog, dann aus anderen Dialogen. */
function wrongLines(dialog: Dialog, line: DialogLine, random: () => number): string[] {
  const same = shuffle(dialog.lines.filter((x) => x !== line), random).map((x) => x.ja);
  const other = shuffle(DIALOGS.filter((d) => d !== dialog).flatMap((d) => d.lines), random).map((x) => x.ja);
  const out: string[] = [];
  for (const ja of [...same, ...other]) {
    if (out.length >= 2) break;
    if (ja !== line.ja && !out.includes(ja)) out.push(ja);
  }
  return out;
}

/** Ablauf für die gewählte Rolle: Partnersätze werden vorgelesen, für eigene Sätze gibt es drei Möglichkeiten. */
export function dialogSteps(dialog: Dialog, role: 0 | 1, random: () => number = Math.random): DialogStep[] {
  return dialog.lines.map((line) =>
    line.role === role
      ? {
          kind: 'me',
          line,
          exercise: {
            kind: 'choice',
            question: `Du sagst: „${line.de}“`,
            options: [line.ja, ...wrongLines(dialog, line, random)],
            explain: `${line.ja} – ${line.de}`,
          },
        }
      : { kind: 'partner', line },
  );
}

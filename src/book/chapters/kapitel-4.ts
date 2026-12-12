import { choice, ex, guessNumber, hear, kanji, listenNumber, order, text, tip, word } from '../build';
import { japaneseNumber } from '../numbers';
import type { Chapter } from '../types';

/** Telefonnummer Ziffer für Ziffer vorlesen, der Bindestrich wird zu の. */
function phone(number: string) {
  return number
    .split('-')
    .map((part) => [...part].map((d) => japaneseNumber(Number(d)).kana).join(''))
    .join('の');
}

/** Hörfrage zu einer Telefonnummer; die erste Option ist richtig. */
const hearPhone = (options: string[]) =>
  hear('Welche Telefonnummer hörst du?', phone(options[0]), options, `Richtig ist ${options[0]}. Jede Ziffer einzeln, der Strich klingt wie の.`);

/** Zwei Zahlen hören und das richtige Paar wählen. */
const hearPair = (a: number, b: number, options: string[]) =>
  hear('Du hörst zwei Zahlen. Welche sind es?', `${japaneseNumber(a).kana}、${japaneseNumber(b).kana}`, [`${a} und ${b}`, ...options], `${japaneseNumber(a).kana} = ${a}, ${japaneseNumber(b).kana} = ${b}.`);

/** Kapitel 4: Zahlen von 0 bis 100. Die Zufallsfragen decken alle Zahlen ab (siehe numbers.ts). */
export const KAPITEL_4: Chapter = {
  id: 'k4',
  number: 4,
  title: 'Zahlen',
  lessons: [
    {
      id: 'k4-l1',
      number: 13,
      title: 'Zahlen von 0 bis 10',
      goal: 'Du kannst von 0 bis 10 zählen und die Kanji dafür lesen.',
      sections: [
        {
          title: 'Hören und mitschreiben',
          blocks: [
            text('Tippe die Zahlen von 1 bis 10 mehrmals an und hör genau hin. Schreib dir die Aussprache in lateinischen Buchstaben so auf, dass du sie danach selbst aussprechen kannst. Zähl dann ein paar Mal laut von 1 bis 10.'),
            { kind: 'numberTable', from: 0, to: 10 },
            tip('Typische Stolperstellen beim Mitschreiben: 4 ist „yon“ (ohne g), 6 ist „roku“, 9 ist „kyū“ (oder „ku“), 10 ist „jū“ und 0 ist „zero“. Ein Strich über dem Vokal (ū) bedeutet, dass er lang gesprochen wird.'),
          ],
        },
        {
          title: 'Zwei Lesungen bei 4, 7 und 9',
          blocks: [
            text('Für 4, 7 und 9 gibt es je zwei Lesungen. Beim Zählen und in Zahlen hört man meist よん, なな und きゅう.'),
            ex('よん／し', 'yon / shi', '4'),
            ex('なな／しち', 'nana / shichi', '7'),
            ex('きゅう／く', 'kyū / ku', '9'),
            tip('し klingt wie das Wort für „Tod“ (死), deshalb sagt man für 4 lieber よん. Für 0 hört man ゼロ und れい.'),
          ],
        },
        {
          title: 'Zahlen als Kanji',
          blocks: [
            text('Neben den arabischen Ziffern (1, 2, 3 …) schreibt man Zahlen auch mit Kanji. 一, 二 und 三 bestehen einfach aus ein, zwei und drei Strichen.'),
            ex('一、二、三', 'ichi, ni, san', 'eins, zwei, drei', 'いち、に、さん'),
            ex('十', 'jū', 'zehn', 'じゅう'),
          ],
        },
      ],
      words: [
        word('ゼロ', 'ゼロ', 'null'),
        word('一', 'いち', 'eins'),
        word('二', 'に', 'zwei'),
        word('三', 'さん', 'drei'),
        word('四', 'よん', 'vier (auch し)'),
        word('五', 'ご', 'fünf'),
        word('六', 'ろく', 'sechs'),
        word('七', 'なな', 'sieben (auch しち)'),
        word('八', 'はち', 'acht'),
        word('九', 'きゅう', 'neun (auch く)'),
        word('十', 'じゅう', 'zehn'),
      ],
      chars: kanji('一二三四五六七八九十'),
      exercises: [
        ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(listenNumber),
        choice('Welche Lesung für 4 hört man beim Zählen meistens?', ['よん', 'し', 'しち', 'く'], 'し klingt wie „Tod“, darum meist よん.'),
        choice('Wie viele Striche hat das Kanji für 3?', ['drei', 'einen', 'zwei', 'vier'], '三 besteht aus drei waagerechten Strichen.'),
        choice('Welche zwei Lesungen hat 7?', ['なな und しち', 'なな und はち', 'し und しち', 'く und きゅう'], '7 = なな oder しち.'),
      ],
      test: [
        choice('Was bedeutet ろく?', ['sechs', 'fünf', 'acht', 'neun'], 'ろく = 6.'),
        choice('Was bedeutet 八?', ['acht', 'sechs', 'zehn', 'zwei'], '八 = はち = 8.'),
        choice('Wie liest man 九 meistens?', ['きゅう', 'く', 'きゅ', 'ここ'], 'Meist きゅう, in manchen Wörtern く.'),
        choice('Wie sagt man 0?', ['ゼロ oder れい', 'いち', 'じゅう', 'まる'], '0 = ゼロ oder れい.'),
        order('Zähle von 1 bis 3.', ['いち', 'に', 'さん'], 'いち, に, さん.', { extra: ['し'] }),
      ],
      numbers: { range: [0, 10], practice: 8, test: 4 },
    },
    {
      id: 'k4-l2',
      number: 14,
      title: 'Zahlen von 11 bis 99',
      goal: 'Du kannst jede Zahl bis 99 sagen, lesen und schreiben.',
      sections: [
        {
          title: 'Selbst herausfinden: die Regel',
          blocks: [
            text('Hör dir die Zahlen von 11 bis 20 an. Nach welcher Regel werden sie gebildet? Überleg dann, wie wohl 23, 45, 56, 78 und 99 heißen. In den Übungen kannst du deine Vermutung eintippen und hörst danach die Lösung. Lies erst danach weiter.'),
            { kind: 'numberTable', from: 11, to: 20 },
          ],
        },
        {
          title: 'Zehn plus …',
          blocks: [
            text('Ab 11 setzt man die Zahlen wie mit Bausteinen zusammen: erst じゅう (10), dann die Einer. Anders als im Deutschen kommen die Zehner zuerst – wie beim Schreiben der Ziffern.'),
            ex('十一', 'jūichi', '11 (zehn-eins)', 'じゅういち'),
            ex('十五', 'jūgo', '15 (zehn-fünf)', 'じゅうご'),
            ex('十九', 'jūkyū', '19 (zehn-neun)', 'じゅうきゅう'),
          ],
        },
        {
          title: 'Die Zehner',
          blocks: [
            text('Die Zehner sind „zwei-zehn“, „drei-zehn“ und so weiter: Zahl + じゅう.'),
            ex('二十', 'nijū', '20', 'にじゅう'),
            ex('四十', 'yonjū', '40', 'よんじゅう'),
            ex('七十', 'nanajū', '70', 'ななじゅう'),
            ex('九十', 'kyūjū', '90', 'きゅうじゅう'),
            tip('Bei 40, 70 und 90 nimmt man よん, なな und きゅう.'),
          ],
        },
        {
          title: 'Alles zusammen',
          blocks: [
            text('Zehner + Einer ergibt jede Zahl bis 99. Die Kanji folgen genau derselben Reihenfolge.'),
            ex('二十三', 'nijūsan', '23', 'にじゅうさん'),
            ex('四十七', 'yonjūnana', '47', 'よんじゅうなな'),
            ex('六十八', 'rokujūhachi', '68', 'ろくじゅうはち'),
            ex('九十九', 'kyūjūkyū', '99', 'きゅうじゅうきゅう'),
          ],
        },
      ],
      words: [
        word('二十', 'にじゅう', 'zwanzig'),
        word('三十', 'さんじゅう', 'dreißig'),
        word('四十', 'よんじゅう', 'vierzig'),
        word('五十', 'ごじゅう', 'fünfzig'),
        word('六十', 'ろくじゅう', 'sechzig'),
        word('七十', 'ななじゅう', 'siebzig'),
        word('八十', 'はちじゅう', 'achtzig'),
        word('九十', 'きゅうじゅう', 'neunzig'),
      ],
      chars: [],
      exercises: [
        ...[23, 45, 56, 78, 99].map(guessNumber),
        choice('Was kommt bei japanischen Zahlen zuerst?', ['die Zehner', 'die Einer', 'egal', 'じゅう immer am Ende'], '23 = にじゅう (20) + さん (3).'),
        choice('Wie heißt 14?', ['じゅうよん', 'よんじゅう', 'じゅうし', 'よんじゅういち'], '14 = じゅう + よん; よんじゅう wäre 40.'),
        choice('Was ist さんじゅう?', ['30', '13', '3', '33'], 'さん + じゅう = drei Zehner.'),
      ],
      test: [
        choice('Wie liest man 十二?', ['じゅうに', 'にじゅう', 'じゅういち', 'にじゅうに'], '十二 = 10 + 2.'),
        choice('Wie liest man 二十?', ['にじゅう', 'じゅうに', 'にじゅうに', 'じゅう'], '二十 = 2 × 10.'),
        choice('Welche Lesung nimmt man für 70?', ['ななじゅう', 'しちじゅう', 'じゅうなな', 'ななじゅうなな'], 'Bei 70 meist なな.'),
        choice('Wie schreibt man 55?', ['五十五', '五五', '十五五', '五十'], 'Zehner 五十 + Einer 五.'),
        order('Lege die Lesung von 38.', ['さん', 'じゅう', 'はち'], 'さんじゅう + はち.', { extra: ['ろく'] }),
      ],
      numbers: { range: [11, 99], practice: 12, test: 5 },
    },
    {
      id: 'k4-l3',
      number: 15,
      title: '100 und Zahlen im Alltag',
      goal: 'Du kannst bis 100 zählen, Preise nennen und nach einer Telefonnummer fragen.',
      sections: [
        {
          title: '100 – ひゃく',
          blocks: [
            text('100 heißt ひゃく, als Kanji 百. Hier die ganze Tafel von 1 bis 100 zum Nachschlagen; tippe auf eine Zahl, um sie zu hören.'),
            { kind: 'numberTable', from: 1, to: 100 },
          ],
        },
        {
          title: 'Preise',
          blocks: [
            text('えん ist die japanische Währung Yen. Die Zahl steht davor, wie im Deutschen.'),
            ex('ひゃくえんです。', 'hyaku en desu', 'Das kostet 100 Yen.'),
            ex('なんえんですか。', 'nan en desu ka', 'Wie viel Yen kostet das?'),
          ],
        },
        {
          title: 'Telefonnummern',
          blocks: [
            text('Telefonnummern liest man Ziffer für Ziffer. Den Bindestrich spricht man wie die Partikel の. なん bedeutet „was, wie viel“, ばん „Nummer“.'),
            ex('でんわばんごうは なんばんですか。', 'denwa bangō wa nanban desu ka', 'Wie ist Ihre Telefonnummer?'),
            ex('〇三の一二三四の五六七八です。', 'zero san no ichi ni san yon no go roku nana hachi desu', '03-1234-5678.', 'ゼロさんの いちにさんよんの ごろくななはちです。'),
          ],
        },
      ],
      words: [
        word('百', 'ひゃく', 'hundert'),
        word('えん', 'えん', 'Yen'),
        word('なん', 'なん', 'was; wie viel'),
        word('でんわ', 'でんわ', 'Telefon'),
        word('ばんごう', 'ばんごう', 'Nummer'),
        word('でんわばんごう', 'でんわばんごう', 'Telefonnummer'),
      ],
      chars: kanji('百'),
      exercises: [
        choice('Wie sagt man 100?', ['ひゃく', 'じゅうじゅう', 'いちひゃく', 'ひゃくいち'], '100 = ひゃく.'),
        choice('Wie spricht man den Bindestrich in einer Telefonnummer?', ['の', 'は', 'か', 'に'], 'Der Bindestrich wird zu の.'),
        order('Das kostet 100 Yen.', ['ひゃく', 'えん', 'です'], 'Zahl + えん + です.', { extra: ['か'] }),
        hearPhone(['823-6170', '823-1670', '832-6170', '823-6107']),
        hearPhone(['0471-58-29', '0417-58-29', '0471-85-29', '0471-58-92']),
        hearPair(16, 60, ['60 und 16', '16 und 66', '6 und 16']),
        hearPair(47, 74, ['44 und 77', '47 und 77', '74 und 47']),
        hearPair(29, 92, ['92 und 29', '29 und 99', '22 und 92']),
      ],
      test: [
        choice('Was bedeutet 百?', ['hundert', 'zehn', 'tausend', 'eins'], '百 = ひゃく = 100.'),
        choice('Was bedeutet なんえんですか。?', ['Wie viel Yen kostet das?', 'Das kostet 100 Yen.', 'Wie ist Ihre Nummer?', 'Ist das Yen?'], 'なん = wie viel, えん = Yen.'),
        choice('Wie liest man Telefonnummern?', ['Ziffer für Ziffer', 'als ganze Zahl', 'nur mit Kanji', 'rückwärts'], 'Jede Ziffer einzeln.'),
        choice('Was bedeutet でんわばんごう?', ['Telefonnummer', 'Telefon', 'Hausnummer', 'Preis'], 'でんわ = Telefon, ばんごう = Nummer.'),
        order('Wie ist Ihre Telefonnummer?', ['でんわばんごう', 'は', 'なんばん', 'ですか'], 'Thema + は + なんばんですか.'),
        hearPhone(['356-9014', '365-9014', '356-9041', '536-9014']),
        hearPair(38, 83, ['83 und 38', '38 und 88', '33 und 83']),
      ],
      numbers: { range: [1, 100], practice: 12, test: 6 },
    },
  ],
};

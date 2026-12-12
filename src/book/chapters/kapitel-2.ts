import { choice, ex, hear, hira, kanji, kata, order, text, tip, word } from '../build';
import type { Chapter } from '../types';

/**
 * Kapitel 2: Woher kommst du?
 * Themen nach dem Lehrbuch aus dem Unterricht, Erklärungen und Übungen in eigenen Worten.
 */
export const KAPITEL_2: Chapter = {
  id: 'k2',
  number: 2,
  title: 'Woher kommst du?',
  lessons: [
    {
      id: 'k2-l1',
      number: 6,
      title: 'Länder und ～人',
      goal: 'Du kannst Länder nennen, auf einer Karte zeigen und sagen, welche Nationalität jemand hat.',
      sections: [
        {
          title: 'Hier ist Japan – ここです',
          blocks: [
            text('ここ ist im Japanischen ein Nomen: „dieser Ort“. Deshalb kann man einfach ここです sagen – „(Es) ist hier“.'),
            ex('日本は ここです。', 'Nihon wa koko desu', 'Japan ist hier.', 'にほんは ここです。'),
            ex('ドイツは ここです。', 'Doitsu wa koko desu', 'Deutschland ist hier.'),
          ],
        },
        {
          title: 'Länder',
          blocks: [
            text('Die meisten Ländernamen sind Lehnwörter und stehen in Katakana. Nur wenige, etwa Japan, China oder Korea, haben eigene japanische Namen.'),
            ex('日本', 'Nihon', 'Japan', 'にほん'),
            ex('ドイツ', 'Doitsu', 'Deutschland'),
            ex('スイス', 'Suisu', 'Schweiz'),
            ex('オーストリア', 'Ōsutoria', 'Österreich'),
            ex('かんこく', 'Kankoku', 'Südkorea'),
            ex('アメリカ', 'Amerika', 'USA'),
          ],
        },
        {
          title: 'Kanji: 日本',
          blocks: [
            text('Ein Kanji hat mindestens eine Bedeutung, oft mehrere. Viele Wörter entstehen erst, wenn man mehrere Kanji zusammensetzt. 日 bedeutet „Sonne, Tag“, 本 „Ursprung, Buch“ – zusammen 日本, „Ursprung der Sonne“: Japan.'),
            tip('日本 liest man meist にほん, feierlich auch にっぽん. Bei にっぽん hält man vor dem „p“ kurz die Luft an.'),
            text('Schreibtipp: 日 hat vier Striche, 本 fünf. Bei beiden kommt der waagerechte Strich vor dem senkrechten, und 日 wird unten mit dem letzten waagerechten Strich geschlossen.'),
          ],
        },
        {
          title: 'Nationalität mit 人',
          blocks: [
            text('Hängt man 人 an ein Land, bedeutet es „Person aus diesem Land“. Als Anhang liest man 人 じん, allein heißt es ひと, „Mensch“.'),
            ex('日本人', 'Nihonjin', 'Japaner/in', 'にほんじん'),
            ex('ドイツ人', 'Doitsujin', 'Deutsche/r', 'ドイツじん'),
            ex('スイス人', 'Suisujin', 'Schweizer/in', 'スイスじん'),
            ex('ドイツ人です。', 'Doitsujin desu', '(Ich bin) Deutsche/r.', 'ドイツじんです。'),
            text('Mit 語 (ご) statt 人 wird daraus die Sprache: 日本語 ist Japanisch.'),
            ex('日本語で どうぞ。', 'Nihongo de dōzo', 'Auf Japanisch, bitte!', 'にほんごで どうぞ。'),
          ],
        },
        {
          title: 'Kurze Antworten',
          blocks: [
            text('Was schon in der Frage stand, muss man in der Antwort nicht wiederholen. Es genügt die neue Information plus です.'),
            ex('ミュラーさんは ドイツ人ですか。', 'Myurā-san wa Doitsujin desu ka', 'Ist Herr/Frau Müller Deutsche/r?', 'ミュラーさんは ドイツじんですか。'),
            ex('いいえ、スイス人です。', 'iie, Suisujin desu', 'Nein, Schweizer/in.', 'いいえ、スイスじんです。'),
          ],
        },
        {
          title: 'Neue Zeichen',
          blocks: [
            text('In dieser Lektion neu: die Katakana ト (to), ド (do), イ (i), ツ (tsu), ス (su), ズ (zu) und die Kanji 日, 本 und 人. Unten kannst du sie mit einem Tipp zum Lernen auswählen.'),
          ],
        },
      ],
      words: [
        word('日本', 'にほん', 'Japan'),
        word('ドイツ', 'ドイツ', 'Deutschland'),
        word('スイス', 'スイス', 'Schweiz'),
        word('オーストリア', 'オーストリア', 'Österreich'),
        word('かんこく', 'かんこく', 'Südkorea'),
        word('アメリカ', 'アメリカ', 'USA'),
        word('日本人', 'にほんじん', 'Japaner/in'),
        word('ドイツ人', 'ドイツじん', 'Deutsche/r'),
        word('スイス人', 'スイスじん', 'Schweizer/in'),
        word('かんこく人', 'かんこくじん', 'Südkoreaner/in'),
        word('人', 'ひと', 'Mensch; Person'),
        word('日本語', 'にほんご', 'Japanisch (Sprache)'),
      ],
      chars: [...hira('ちやくぐ'), 'kana:hiragana:しゃ', ...kata('トドイツスズ'), ...kanji('日本人')],
      exercises: [
        choice('Was bedeutet ドイツ人?', ['Deutsche/r', 'Deutschland', 'Japaner/in', 'in Deutschland'], 'Land + 人 = Person aus dem Land.'),
        choice('Wie liest man 人 in 日本人?', ['じん', 'ひと', 'にん', 'と'], 'Als Anhang an ein Land liest man じん.'),
        choice('Du zeigst auf der Karte auf Japan. Was sagst du?', ['日本は ここです。', 'ここは 日本人です。', '日本ですか。', 'ここ、いいですか。'], 'ここ ist ein Nomen: „Japan ist (an diesem Ort) hier.“'),
        choice('Frage: スミスさんは ドイツ人ですか。 Smith kommt aus den USA. Kurze Antwort?', ['いいえ、アメリカ人です。', 'はい、アメリカ人です。', 'いいえ、アメリカです。', 'アメリカ人ですか。'], 'Nur die neue Information plus です.'),
        order('(Ich bin) Schweizer/in.', ['スイス', '人', 'です'], 'Land + 人 + です.', { extra: ['ここ'] }),
        hear('Welches Zeichen hörst du?', 'ち', ['ち', 'し', 'さ', 'き'], 'ち = chi, し = shi.'),
        hear('Was hörst du?', 'しゃ', ['しゃ', 'や', 'しや', 'じゃ'], 'しゃ = sha: し mit kleinem ゃ ist eine Silbe.'),
        hear('Welches Zeichen hörst du?', 'ぐ', ['ぐ', 'く', 'ず', 'ご'], 'ぐ = gu, く = ku.'),
        choice('Wie schreibt man „Japan“ mit Kanji?', ['日本', '本日', '日人', '人本'], '日 + 本 = Japan.'),
        order('Meine Mutter ist Südkoreanerin.', ['はは', 'は', 'かんこく人', 'です'], 'はは + は + Land + 人 + です.'),
      ],
      test: [
        choice('Was bedeutet 日本?', ['Japan', 'Japaner/in', 'Deutschland', 'Sonne'], '日本 = Japan.'),
        choice('Wie liest man 日本人?', ['にほんじん', 'にほんひと', 'にっぽん', 'ひのもとじん'], '日本 にほん + 人 じん.'),
        choice('Was bedeutet かんこく?', ['Südkorea', 'China', 'Japan', 'Österreich'], 'かんこく = Südkorea.'),
        choice('Warum kann man ここです sagen?', ['ここ ist ein Nomen („dieser Ort“).', 'ここ ist ein Verb.', 'です bedeutet „hier“.', 'Weil か fehlt.'], 'ここ ist im Japanischen ein Nomen.'),
        choice('Was bedeutet 人 allein, gelesen ひと?', ['Mensch', 'Land', 'Sonne', 'Buch'], '人 ひと = Mensch.'),
        choice('Frage: たなかさんは 日本人ですか。 Es stimmt. Was antwortest du?', ['はい、日本人です。', 'いいえ、日本人です。', 'はい、日本です。', '日本人ですか。'], 'はい + die bestätigte Information.'),
        order('Deutschland ist hier.', ['ドイツ', 'は', 'ここ', 'です'], 'Thema ドイツ + は, dann ここです.'),
        order('Ist Herr/Frau Müller Deutsche/r?', ['ミュラーさん', 'は', 'ドイツ人', 'です', 'か'], 'Frage mit か am Ende.'),
        choice('Wie schreibt man „Deutschland“?', ['ドイツ', 'ドイシ', 'トイツ', 'ドイス'], 'ド-イ-ツ, in Katakana.'),
        choice('Wie schreibt man かいしゃいん richtig?', ['かいしゃいん', 'かいしやいん', 'かいしゅいん', 'かいさいん'], 'Das ゃ ist klein: しゃ = sha.'),
        hear('Welches Zeichen hörst du?', 'や', ['や', 'しゃ', 'ち', 'よ'], 'や = ya.'),
      ],
    },
    {
      id: 'k2-l2',
      number: 7,
      title: 'A の B und かた',
      goal: 'Du kannst Nomen mit の verbinden und höflich fragen, woher jemand kommt.',
      sections: [
        {
          title: 'A の B',
          blocks: [
            text('Die Partikel の verbindet zwei Nomen. Das erste Nomen beschreibt das zweite näher. Die Reihenfolge ist also umgekehrt zum Deutschen: Was genauer bestimmt, steht vorne.'),
            ex('ちちの なまえ', 'chichi no namae', 'der Name meines Vaters'),
            ex('日本の だいがく', 'Nihon no daigaku', 'eine Universität in Japan', 'にほんの だいがく'),
            ex('くるまの かいしゃ', 'kuruma no kaisha', 'eine Autofirma'),
            ex('ドイツの くるま', 'Doitsu no kuruma', 'ein deutsches Auto'),
            tip('の hat im Deutschen viele Übersetzungen: „von“, „aus“, „in“, ein Genitiv oder ein zusammengesetztes Wort.'),
          ],
        },
        {
          title: 'かた – die höfliche Person',
          blocks: [
            text('かた heißt „Person“ und ist höflich. Es steht nie allein, sondern immer mit einer Bestimmung davor: 日本の かた ist „eine Person aus Japan“. Für sich selbst und die eigene Familie benutzt man かた nicht.'),
            ex('日本の かたですか。', 'Nihon no kata desu ka', 'Sind Sie Japaner/in?', 'にほんの かたですか。'),
            ex('はい、日本人です。', 'hai, Nihonjin desu', 'Ja, ich bin Japaner/in.', 'はい、にほんじんです。'),
            ex('東京の かたですか。', 'Tōkyō no kata desu ka', 'Kommen Sie aus Tokyo?', 'とうきょうの かたですか。'),
            tip('Gefragt wird höflich mit の かた, geantwortet über sich selbst mit 人.'),
          ],
        },
        {
          title: 'あの… – höflich anfangen',
          blocks: [
            text('あの… sagt man zögernd, bevor man jemanden anspricht. Es zeigt: „Ich möchte nicht stören, aber …“. So wird die folgende Frage freundlicher.'),
            ex('あの…、すみません。日本の かたですか。', 'ano …, sumimasen. Nihon no kata desu ka', 'Ähm … Entschuldigung. Sind Sie Japaner/in?', 'あの…、すみません。にほんの かたですか。'),
          ],
        },
        {
          title: 'Name statt „Sie“',
          blocks: [
            text('Wörter wie „Sie“, „du“, „er“ oder „sie“ benutzt man im Japanischen selten. Stattdessen sagt man den Namen mit さん – auch, wenn man die Person direkt anspricht.'),
            ex('きむらさんは がくせいですか。', 'Kimura-san wa gakusei desu ka', '(Zu Kimura:) Sind Sie Student/in?'),
          ],
        },
        {
          title: 'Neue Zeichen',
          blocks: [
            text('In dieser Lektion neu: die Hiragana の (no), に (ni), た (ta), も (mo), だ (da), る (ru) und あ (a).'),
          ],
        },
      ],
      words: [
        word('の', 'の', 'Partikel: von, aus (verbindet Nomen)'),
        word('かた', 'かた', 'Person (höflich)'),
        word('あの…', 'あの', 'ähm … (zögernd, höflich)'),
        word('くるま', 'くるま', 'Auto'),
        word('だいがく', 'だいがく', 'Universität; Hochschule'),
        word('かいしゃ', 'かいしゃ', 'Firma'),
      ],
      chars: hira('のにたもだるあ'),
      exercises: [
        choice('Welche Partikel fehlt?', ['の', 'は', 'か', 'さん'], 'の verbindet zwei Nomen: der Name meines Vaters.', 'ちち＿＿なまえ'),
        choice('Was bedeutet 日本の だいがく?', ['eine Universität in Japan', 'eine japanische Firma', 'Japan ist eine Universität', 'die Universität heißt Japan'], 'Das erste Nomen bestimmt das zweite.'),
        choice('Wie fragst du höflich, ob jemand Japaner/in ist?', ['日本の かたですか。', '日本の 人ですか。', '日本の かたです。', 'かたは 日本ですか。'], 'Höflich fragt man mit の かた.'),
        choice('Jemand fragt dich: ドイツの かたですか。 Du bist Deutsche/r. Was antwortest du?', ['はい、ドイツ人です。', 'はい、ドイツの かたです。', 'いいえ、ドイツ人です。', 'ドイツの かたですか。'], 'Für dich selbst nie かた.'),
        order('ein deutsches Auto', ['ドイツ', 'の', 'くるま'], 'Das Bestimmende zuerst.', { extra: ['は'] }),
        choice('人 oder の かた? Du fragst höflich.', ['の かた', '人'], 'In der Frage an andere: の かた.', 'ブラウンさんは、イギリス＿＿ですか。'),
        choice('人 oder の かた? Du antwortest über dich.', ['人', 'の かた'], 'Über sich selbst: 人.', 'はい、イギリス＿＿です。'),
        choice('人 oder の かた? Du sprichst höflich über jemand Fremdes.', ['の かた', '人'], 'Höflich über andere: の かた.', 'あの…、すみません。かんこく＿＿ですか。'),
      ],
      test: [
        choice('Was bedeutet くるまの かいしゃ?', ['eine Autofirma', 'das Auto der Firma', 'Die Firma ist ein Auto.', 'ein Firmenwagen'], 'くるま bestimmt かいしゃ näher.'),
        choice('Was bedeutet かた?', ['Person (höflich)', 'Land', 'Name', 'Firma'], 'かた ist das höfliche Wort für Person.'),
        choice('Wann benutzt man あの…?', ['zögernd, bevor man jemanden höflich anspricht', 'am Satzende als Frage', 'um „ja“ zu sagen', 'für die eigene Familie'], 'あの… macht den Einstieg freundlicher.'),
        choice('Wie sagt man auf Japanisch meistens „Sie“ zu Frau Sato?', ['さとうさん', 'あなた', 'わたし', 'かた'], 'Man benutzt den Namen mit さん.'),
        choice('Was bedeutet だいがく?', ['Universität', 'Auto', 'Firma', 'Student'], 'だいがく = Universität, Hochschule.'),
        choice('Welche Partikel fehlt?', ['の', 'は', 'か', 'です'], 'Höflich: 東京 + の + かた.', '東京＿＿かたですか。'),
        order('der Name meines Vaters', ['ちち', 'の', 'なまえ'], 'ちち bestimmt なまえ näher.'),
        order('Ähm … Sind Sie Japaner/in?', ['あの…', '日本', 'の', 'かた', 'ですか'], 'あの… vorne, dann die höfliche Frage.'),
        choice('人 oder の かた?', ['人', 'の かた'], 'In der Antwort über dich selbst: 人.', 'いいえ、ドイツ＿＿です。'),
        order('Herr Klein ist Ingenieur bei einer Autofirma.', ['クラインさんは', 'くるまの', 'かいしゃの', 'エンジニアです。'], 'Das Bestimmende steht immer vorne, の verbindet.'),
      ],
    },
    {
      id: 'k2-l3',
      number: 8,
      title: 'Wohnen und でも',
      goal: 'Du kannst sagen, wo du wohnst, und zwei Aussagen mit „aber“ verbinden.',
      sections: [
        {
          title: '～に すんでいます',
          blocks: [
            text('Um den Wohnort zu nennen, sagt man Ort + に + すんでいます. Die Partikel に zeigt den Ort, an dem man wohnt.'),
            ex('ベルリンに すんでいます。', 'Berurin ni sunde imasu', '(Ich) wohne in Berlin.'),
            ex('どこに すんでいますか。', 'doko ni sunde imasu ka', 'Wo wohnen Sie?'),
            ex('いま、ハンブルクに すんでいます。', 'ima, Hanburuku ni sunde imasu', 'Jetzt wohne ich in Hamburg.'),
            tip('すんでいます beschreibt, wo man derzeit wohnt. いま (jetzt) steht meist am Satzanfang.'),
          ],
        },
        {
          title: 'でも – aber',
          blocks: [
            text('でも bedeutet „aber“. Im Japanischen bleiben die beiden Aussagen getrennte Sätze: Der erste endet mit 。, der zweite beginnt mit でも. Ein Komma wie im Deutschen gibt es hier nicht.'),
            ex('ドイツ人です。でも、いま 日本に すんでいます。', 'Doitsujin desu. demo, ima Nihon ni sunde imasu', 'Ich bin Deutsche/r. Aber jetzt wohne ich in Japan.', 'ドイツじんです。でも、いま にほんに すんでいます。'),
            ex('ちちは 日本人です。でも、ははは ドイツ人です。', 'chichi wa Nihonjin desu. demo, haha wa Doitsujin desu', 'Mein Vater ist Japaner. Aber meine Mutter ist Deutsche.', 'ちちは にほんじんです。でも、ははは ドイツじんです。'),
          ],
        },
        {
          title: 'あ – ach, oh',
          blocks: [
            text('あ drückt aus, dass einem etwas auffällt oder man etwas verstanden hat.'),
            ex('あ、そうですか。', 'a, sō desu ka', 'Ach so!'),
          ],
        },
      ],
      words: [
        word('すんでいます', 'すんでいます', '(derzeit) wohnen'),
        word('に', 'に', 'Partikel: in (beim Wohnort)'),
        word('いま', 'いま', 'jetzt'),
        word('でも', 'でも', 'aber (am Satzanfang)'),
        word('どこ', 'どこ', 'wo'),
        word('あ', 'あ', 'ach; oh'),
        word('そうですか', 'そうですか', 'Ach so? / Ist das so?'),
      ],
      chars: [],
      exercises: [
        choice('Welche Partikel fehlt?', ['に', 'は', 'の', 'か'], 'Beim Wohnort steht に.', 'ミュンヘン＿＿すんでいます。'),
        choice('Wo steht でも?', ['am Anfang des zweiten Satzes', 'am Ende des ersten Satzes', 'nach は', 'ganz am Ende'], 'でも beginnt einen eigenen Satz.'),
        choice('Wie fragst du, wo jemand wohnt?', ['どこに すんでいますか。', 'どこは すんでいますか。', 'ここに すんでいますか。', 'どこですか。'], 'どこ + に + すんでいますか.'),
        order('(Ich) wohne in Berlin.', ['ベルリン', 'に', 'すんでいます'], 'Ort + に + すんでいます.', { extra: ['は'] }),
        order('Jetzt wohne ich in Japan.', ['いま', '日本', 'に', 'すんでいます'], 'いま kommt an den Anfang.'),
        order('Meine Mutter ist Schweizerin. Aber sie wohnt jetzt in Japan.', ['ははは', 'スイス人です。', 'でも、', 'いま', '日本に', 'すんでいます。'], 'Erster Satz, dann でも, いま und der Wohnort.'),
        order('Ich bin Student/in an einer Universität in Wien.', ['ウィーンの', 'だいがくの', 'がくせいです。'], 'Ort の Universität の Student/in.'),
      ],
      test: [
        choice('Was bedeutet いま?', ['jetzt', 'hier', 'aber', 'wo'], 'いま = jetzt.'),
        choice('Was bedeutet でも?', ['aber', 'und', 'auch', 'jetzt'], 'でも = aber.'),
        choice('Welcher Satz ist richtig?', ['ドイツ人です。でも、日本に すんでいます。', 'ドイツ人です、でも 日本に すんでいます。', 'でも ドイツ人です、日本に すんでいます。', 'ドイツ人でも です。'], 'Zwei Sätze, der zweite beginnt mit でも.'),
        choice('Was bedeutet どこ?', ['wo', 'hier', 'jetzt', 'wer'], 'どこ = wo.'),
        choice('Was bedeutet あ、そうですか。?', ['Ach so!', 'Ja, genau.', 'Wo ist das?', 'Entschuldigung!'], 'あ zeigt, dass man etwas verstanden hat.'),
        choice('Welche Partikel zeigt den Wohnort?', ['に', 'の', 'は', 'か'], 'Ort + に + すんでいます.'),
        order('Wo wohnen Sie?', ['どこ', 'に', 'すんでいます', 'か'], 'Frage mit か am Ende.'),
        order('Mein Vater ist Japaner. Aber meine Mutter ist Deutsche.', ['ちちは', '日本人です。', 'でも、', 'ははは', 'ドイツ人です。'], 'Zwei Sätze, verbunden mit でも am Anfang des zweiten.'),
        order('Ich heiße Mori. Ich wohne jetzt in Deutschland.', ['もりです。', 'いま', 'ドイツに', 'すんでいます。'], 'Name, dann いま + Ort に + すんでいます.'),
      ],
    },
  ],
};

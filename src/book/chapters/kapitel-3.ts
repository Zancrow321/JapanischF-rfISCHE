import { choice, ex, hira, kanji, kata, order, text, tip, word } from '../build';
import type { Chapter } from '../types';

/**
 * Kapitel 3: Was magst du?
 * Themen nach dem Lehrbuch aus dem Unterricht, Erklärungen und Übungen in eigenen Worten.
 */
export const KAPITEL_3: Chapter = {
  id: 'k3',
  number: 3,
  title: 'Was magst du?',
  lessons: [
    {
      id: 'k3-l1',
      number: 8,
      title: 'じゃないです und ね',
      goal: 'Du kannst etwas verneinen, dich mit ね vergewissern und Berufe wie Zahnarzt oder Bäcker nennen.',
      sections: [
        {
          title: 'Verneinen: じゃないです',
          blocks: [
            text('Die verneinte Form von です ist じゃないです: „ist nicht“. Sie steht immer direkt hinter einem Nomen.'),
            ex('がくせいじゃないです。', 'gakusei ja nai desu', '(Ich bin) kein Student / keine Studentin.'),
            ex('ドイツ人じゃないです。', 'Doitsujin ja nai desu', '(Ich bin) kein/e Deutsche/r.', 'ドイツじんじゃないです。'),
            text('Etwas förmlicher klingt ではないです. Das は darin ist die Partikel und wird „wa“ gesprochen; じゃ ist die lockere Kurzform von では.'),
            ex('いしゃではないです。', 'isha de wa nai desu', '(Ich bin) kein Arzt / keine Ärztin.'),
          ],
        },
        {
          title: 'Sich vergewissern mit ね',
          blocks: [
            text('Mit ね am Satzende und leicht steigender Stimme prüft man, ob eine Annahme stimmt – wie „…, oder?“ oder „…, nicht wahr?“.'),
            ex('たなかさんですね。', 'Tanaka-san desu ne', 'Sie sind Herr/Frau Tanaka, richtig?'),
            ex('いいえ、たなかじゃないです。なかたです。', 'iie, Tanaka ja nai desu. Nakata desu', 'Nein, nicht Tanaka. Nakata.'),
            ex('あ、どうも すみません。', 'a, dōmo sumimasen', 'Oh, das tut mir sehr leid.'),
            tip('どうも verstärkt: どうも すみません ist eine besonders höfliche Entschuldigung.'),
          ],
        },
        {
          title: 'Ach so! – か mit fallender Stimme',
          blocks: [
            text('か kann auch mit fallender Stimme stehen. Dann ist es keine Frage, sondern zeigt: „Ach, das wusste ich nicht.“ Mit あ davor klingt es wie „Ach so, jetzt weiß ich es“.'),
            ex('あ、はいしゃさんですか。', 'a, haisha-san desu ka', 'Ach, Sie sind Zahnarzt/-ärztin!'),
          ],
        },
        {
          title: 'Berufe mit さん und 屋',
          blocks: [
            text('Über den Beruf anderer spricht man oft höflich mit さん: おいしゃさん, はいしゃさん, めいしゃさん. Bei かいしゃいん hängt man nie さん an.'),
            ex('はいしゃ', 'haisha', 'Zahnarzt/-ärztin (は = Zahn)'),
            ex('めいしゃ', 'meisha', 'Augenarzt/-ärztin (め = Auge)'),
            text('屋 (や) hinter einer Ware bedeutet „Laden“ oder auch die Person, die ihn führt. Für die Person sagt man gern noch さん dazu.'),
            ex('はな屋', 'hanaya', 'Blumenladen; Blumenhändler/in', 'はなや'),
            ex('パン屋さんです。', 'pan’ya-san desu', '(Er/Sie) ist Bäcker/in.', 'パンやさんです。'),
          ],
        },
        {
          title: 'Lange Vokale',
          blocks: [
            text('Lange Vokale schreibt man in Hiragana mit einem zusätzlichen Zeichen: bei a, i und u mit あ, い und う. Bei e kommt meist い dazu, bei o meist う.'),
            ex('せんせい', 'sensei', 'langes e: せ + い'),
            ex('どうぞ', 'dōzo', 'langes o: ど + う'),
          ],
        },
        {
          title: 'Neue Zeichen',
          blocks: [text('Neu: じゃ, う, ね, ど und die Katakana ハ, バ, パ, ン sowie das Kanji 屋.')],
        },
      ],
      words: [
        word('じゃないです', 'じゃないです', 'ist nicht (Verneinung von です)'),
        word('ではないです', 'ではないです', 'ist nicht (förmlicher)'),
        word('ね', 'ね', 'Schlusspartikel: …, nicht wahr?'),
        word('どうも', 'どうも', 'sehr; aufrichtig'),
        word('どうも すみません', 'どうもすみません', 'Es tut mir sehr leid.'),
        word('おいしゃさん', 'おいしゃさん', 'Arzt/Ärztin (höflich)'),
        word('は', 'は', 'Zahn'),
        word('はいしゃ', 'はいしゃ', 'Zahnarzt/-ärztin'),
        word('め', 'め', 'Auge'),
        word('めいしゃ', 'めいしゃ', 'Augenarzt/-ärztin'),
        word('はな', 'はな', 'Blume'),
        word('はな屋', 'はなや', 'Blumenladen; Blumenhändler/in'),
        word('パン', 'パン', 'Brot'),
        word('パン屋', 'パンや', 'Bäckerei; Bäcker/in'),
      ],
      chars: [...hira('うねど'), 'kana:hiragana:じゃ', ...kata('ハバパン'), ...kanji('屋')],
      exercises: [
        choice('Wie verneint man がくせいです?', ['がくせいじゃないです。', 'がくせいですじゃない。', 'じゃないがくせいです。', 'がくせいでないか。'], 'じゃないです ersetzt です.'),
        choice('Du bist dir fast sicher, dass die Person Frau Ono ist. Was fragst du?', ['おのさんですね。', 'おのさんですか。（↘）', 'おのさんじゃないです。', 'おのですね。'], 'Mit ね vergewisserst du dich.'),
        choice('Was ist eine はいしゃ?', ['Zahnarzt/-ärztin', 'Augenarzt/-ärztin', 'Blumenhändler/in', 'Bäcker/in'], 'は = Zahn.'),
        choice('Welches Wort bekommt kein さん?', ['かいしゃいん', 'いしゃ', 'パン屋', 'はいしゃ'], 'かいしゃいん steht nie mit さん.'),
        order('Nein, (ich bin) kein/e Deutsche/r.', ['いいえ', 'ドイツ人', 'じゃないです'], 'Nomen + じゃないです.', { extra: ['です'] }),
      ],
      test: [
        choice('Was bedeutet ではないです?', ['ist nicht (förmlich)', 'ist (höflich)', 'nicht wahr?', 'ach so'], 'では ist förmlicher als じゃ.'),
        choice('Wie spricht man das は in ではないです?', ['wa', 'ha', 'ba', 'he'], 'Es ist die Partikel は.'),
        choice('Was bedeutet ね am Satzende?', ['…, nicht wahr?', 'Frage nach dem Namen', 'Verneinung', 'Höflichkeitspräfix'], 'ね holt Bestätigung ein.'),
        choice('Was heißt パン屋さん?', ['Bäcker/in', 'Brot', 'Blumenladen', 'Sushi-Restaurant'], '屋 = Laden bzw. die Person, さん = höflich.'),
        choice('Was drückt あ、～ですか mit fallender Stimme aus?', ['Ach so, das wusste ich nicht.', 'eine Ja-Nein-Frage', 'eine Verneinung', 'eine Begrüßung'], 'Fallendes か zeigt neue Information.'),
        choice('Wie schreibt man ein langes o nach ど?', ['どう', 'どお', 'どー', 'どお う'], 'Bei o kommt meist う dazu.'),
        order('Oh, das tut mir sehr leid.', ['あ', 'どうも', 'すみません'], 'どうも verstärkt すみません.'),
        order('(Er/Sie) ist kein Augenarzt.', ['めいしゃ', 'じゃないです'], 'Nomen + じゃないです.', { extra: ['ね'] }),
      ],
    },
    {
      id: 'k3-l2',
      number: 9,
      title: 'どうぞ よろしく',
      goal: 'Du kannst dich beim ersten Treffen höflich vorstellen und deine Firma nennen.',
      sections: [
        {
          title: 'Das erste Treffen',
          blocks: [
            text('Beim ersten Kennenlernen sagt man はじめまして („Freut mich, Sie kennenzulernen“). Danach nennt man seinen Namen und schließt mit よろしく おねがいします.'),
            ex('はじめまして。ミュラーです。', 'hajimemashite. Myurā desu', 'Freut mich. Ich bin Müller.'),
            ex('どうぞ よろしく おねがいします。', 'dōzo yoroshiku onegai shimasu', 'Ich freue mich auf gute Zusammenarbeit. / Bitte seien Sie freundlich zu mir.'),
            ex('こちらこそ。', 'kochira koso', 'Ganz meinerseits.'),
            text('よろしく おねがいします hat keine genaue deutsche Entsprechung. Es drückt den Wunsch nach einem guten Miteinander aus. どうぞ verstärkt es, kurz und locker sagt man auch どうぞ よろしく.'),
          ],
        },
        {
          title: 'Firma mit の',
          blocks: [
            text('Mit の zeigt man auch, wozu jemand gehört – etwa zu einer Firma. Die Firma kommt zuerst.'),
            ex('BMWの ミュラーです。', 'BMW no Myurā desu', 'Ich bin Müller von (der Firma) BMW.'),
            ex('トヨタの やまだです。', 'Toyota no Yamada desu', 'Ich bin Yamada von Toyota.'),
          ],
        },
        {
          title: 'Stimmt genau: そうです',
          blocks: [
            text('そう heißt „so“. はい、そうです bestätigt eine Frage: „Ja, so ist es.“'),
            ex('日本の かたですか。', 'Nihon no kata desu ka', 'Sind Sie Japaner/in?', 'にほんの かたですか。'),
            ex('はい、そうです。はじめまして。', 'hai, sō desu. hajimemashite', 'Ja, genau. Freut mich.'),
          ],
        },
        {
          title: 'Neue Zeichen',
          blocks: [text('Neu: そ, ぞ, ら und ろ.')],
        },
      ],
      words: [
        word('はじめまして', 'はじめまして', 'Freut mich (beim ersten Treffen)'),
        word('どうぞ よろしく', 'どうぞよろしく', 'Freut mich (kurz)'),
        word('よろしく', 'よろしく', 'gut; wohlwollend'),
        word('おねがいします', 'おねがいします', 'ich bitte Sie'),
        word('どうぞ よろしく おねがいします', 'どうぞよろしくおねがいします', 'Auf gute Zusammenarbeit!'),
        word('こちらこそ', 'こちらこそ', 'ganz meinerseits'),
        word('そう', 'そう', 'so'),
      ],
      chars: hira('そぞらろ'),
      exercises: [
        choice('Was sagst du beim ersten Treffen zuerst?', ['はじめまして。', 'こちらこそ。', 'ではまた。', 'どうも すみません。'], 'はじめまして eröffnet die Vorstellung.'),
        choice('Jemand sagt: どうぞ よろしく おねがいします。 Was antwortest du?', ['こちらこそ。', 'はじめまして。', 'そうですか。', 'いいえ。'], 'こちらこそ = ganz meinerseits.'),
        choice('Was bedeutet トヨタの やまだです。?', ['Ich bin Yamada von Toyota.', 'Yamada fährt Toyota.', 'Toyota ist Yamada.', 'Ist das Yamadas Toyota?'], 'の zeigt die Zugehörigkeit zur Firma.'),
        order('Ich bin Müller von BMW.', ['BMWの', 'ミュラー', 'です'], 'Firma + の + Name + です.'),
      ],
      test: [
        choice('Was bedeutet こちらこそ?', ['ganz meinerseits', 'freut mich', 'bis bald', 'Entschuldigung'], 'Antwort auf よろしく おねがいします.'),
        choice('Was bedeutet はい、そうです。?', ['Ja, so ist es.', 'Nein, so nicht.', 'Ach so?', 'Ja, bitte.'], 'そう = so.'),
        choice('Wozu dient どうぞ in どうぞ よろしく?', ['Es verstärkt die Bitte.', 'Es verneint.', 'Es macht eine Frage.', 'Es ist ein Name.'], 'どうぞ verstärkt.'),
        choice('Welche Reihenfolge stimmt bei der Vorstellung?', ['はじめまして → Name です → よろしく おねがいします', 'よろしく → はじめまして → Name', 'こちらこそ → はじめまして', 'Name です → はじめまして → こちらこそ'], 'Erst はじめまして, dann der Name, dann よろしく.'),
        order('Freut mich. Ich bin Yamada.', ['はじめまして。', 'やまだ', 'です'], 'はじめまして, dann Name + です.'),
        order('Auf gute Zusammenarbeit!', ['どうぞ', 'よろしく', 'おねがいします'], 'どうぞ よろしく おねがいします.'),
      ],
    },
    {
      id: 'k3-l3',
      number: 10,
      title: '～が すきです',
      goal: 'Du kannst sagen und fragen, was du magst und was nicht so sehr.',
      sections: [
        {
          title: 'Mögen: ～が すきです',
          blocks: [
            text('すきです bedeutet „mögen, gern haben“. Was man mag, steht davor und bekommt die Partikel が.'),
            ex('おすしが すきです。', 'osushi ga suki desu', 'Ich mag Sushi.'),
            ex('うどんが すきですか。', 'udon ga suki desu ka', 'Magst du Udon?'),
            ex('ええ、すきです。', 'ee, suki desu', 'Ja, mag ich.'),
            tip('ええ ist ein lockeres „ja“. Wenn man aufgerufen wird (zum Beispiel bei der Anwesenheit), sagt man aber immer はい.'),
          ],
        },
        {
          title: 'Nicht mögen – lieber abschwächen',
          blocks: [
            text('Verneint wird mit じゃないです. Dabei wird が zu は.'),
            ex('おすしは すきじゃないです。', 'osushi wa suki ja nai desu', 'Sushi mag ich nicht.'),
            text('Ein klares Nein wirkt in Japan schnell hart. Deshalb schwächt man gern mit あまり ab: „nicht so sehr“. あまり steht nur in verneinten Sätzen.'),
            ex('いいえ、あまり すきじゃないです。', 'iie, amari suki ja nai desu', 'Nein, ich mag es nicht so sehr.'),
          ],
        },
        {
          title: 'Was magst du? – 何',
          blocks: [
            text('何 (なに) heißt „was“. Das Fragewort steht dort, wo die Antwort stehen würde.'),
            ex('アメリカの りょうりが すきですか。', 'Amerika no ryōri ga suki desu ka', 'Magst du amerikanisches Essen?'),
            ex('何が すきですか。', 'nani ga suki desu ka', 'Was magst du (da)?', 'なにが すきですか。'),
            ex('ハンバーガーが すきです。', 'hanbāgā ga suki desu', 'Ich mag Hamburger.'),
            ex('そうですか。', 'sō desu ka', 'Ach so. / Verstehe.'),
          ],
        },
        {
          title: 'Katakana: Dehnungsstrich und Namen',
          blocks: [
            text('In Katakana schreibt man lange Vokale mit dem Strich ー: ハンバーガー, コーヒー. Bei ausländischen Namen steht zwischen Vor- und Nachname ein Punkt ・.'),
            ex('アンナ・シュミット', 'Anna Shumitto', 'Anna Schmidt'),
            tip('Wird der Text senkrecht geschrieben, steht auch der Strich ー senkrecht.'),
          ],
        },
        {
          title: 'Neue Zeichen',
          blocks: [text('Neu: き, ぎ, り, りょ, die Katakana カ, ガ, マ, der Strich ー und das Kanji 何.')],
        },
      ],
      words: [
        word('すきです', 'すきです', 'mögen; gern haben'),
        word('が', 'が', 'Partikel: (das, was man mag)'),
        word('あまり', 'あまり', 'nicht so sehr (nur verneint)'),
        word('すし', 'すし', 'Sushi'),
        word('おすし', 'おすし', 'Sushi (höflich)'),
        word('すし屋', 'すしや', 'Sushi-Restaurant'),
        word('ええ', 'ええ', 'ja (locker)'),
        word('りょうり', 'りょうり', 'Essen; Küche; Kochen'),
        word('うどん', 'うどん', 'Udon (Weizennudeln)'),
        word('そば', 'そば', 'Soba (Buchweizennudeln)'),
        word('ハンバーガー', 'ハンバーガー', 'Hamburger'),
        word('何', 'なに', 'was'),
      ],
      chars: [...hira('きぎり'), 'kana:hiragana:りょ', ...kata('カガマ'), ...kanji('何')],
      exercises: [
        choice('Welche Partikel fehlt?', ['が', 'は', 'の', 'に'], 'Was man mag, bekommt が.', 'そば＿＿すきです。'),
        choice('Welche Partikel steht bei der Verneinung?', ['は', 'が', 'の', 'か'], 'Verneint wird が zu は.', 'うどん＿＿すきじゃないです。'),
        choice('Wie sagst du höflich, dass du etwas nicht so magst?', ['あまり すきじゃないです。', 'あまり すきです。', 'すきじゃない。', 'すきですね。'], 'あまり schwächt ab und steht nur verneint.'),
        choice('Wie fragst du „Was magst du?“', ['何が すきですか。', 'すきですか何。', '何は すきです。', '何ですか すき。'], 'Das Fragewort steht an der Stelle der Antwort.'),
        order('Ich mag Sushi.', ['おすし', 'が', 'すきです'], 'Sache + が + すきです.', { extra: ['は'] }),
        order('Nein, ich mag es nicht so sehr.', ['いいえ', 'あまり', 'すきじゃないです'], 'あまり vor der Verneinung.'),
      ],
      test: [
        choice('Was bedeutet りょうり?', ['Essen, Küche', 'Reis', 'Fisch', 'Gemüse'], 'りょうり = Gerichte, Küche, Kochen.'),
        choice('Wann sagt man nicht ええ, sondern immer はい?', ['wenn man namentlich aufgerufen wird', 'wenn man Sushi mag', 'am Abend', 'nie'], 'Beim Aufruf immer はい.'),
        choice('In welchen Sätzen steht あまり?', ['nur in verneinten', 'nur in Fragen', 'nur mit ね', 'in allen'], 'あまり = nicht so sehr.'),
        choice('Wie schreibt man den langen Vokal in Katakana?', ['mit dem Strich ー', 'mit う', 'mit あ', 'gar nicht'], 'Katakana nutzen den Dehnungsstrich.'),
        choice('Was bedeutet そうですか。 mit fallender Stimme?', ['Verstehe. / Ach so.', 'Ist das so?', 'Nein.', 'Gern geschehen.'], 'Fallend: Ich verstehe.'),
        order('Was magst du?', ['何', 'が', 'すきですか'], '何 + が + すきですか.'),
        order('Udon mag ich nicht.', ['うどん', 'は', 'すきじゃないです'], 'Verneint mit は.', { extra: ['が'] }),
      ],
    },
    {
      id: 'k3-l4',
      number: 11,
      title: '日本語で 何ですか',
      goal: 'Du kannst fragen, wie etwas auf Japanisch heißt, und über Hobbys sprechen.',
      sections: [
        {
          title: 'Auf Japanisch: で',
          blocks: [
            text('Die Partikel で nennt das Mittel oder den Weg: „mit“, „auf“. Auch die Sprache, in der man etwas sagt, bekommt で.'),
            ex('日本語で', 'Nihongo de', 'auf Japanisch', 'にほんごで'),
            ex('ドイツ語で', 'Doitsugo de', 'auf Deutsch', 'ドイツごで'),
            text('語 (ご) hinter einem Land bezeichnet die Sprache: 日本語, ドイツ語, 英語 (Englisch).'),
          ],
        },
        {
          title: 'Wie heißt das? – 何ですか',
          blocks: [
            text('何 hat zwei Lesungen: vor です liest man なん, sonst oft なに. Das Fragewort ersetzt einfach das gesuchte Wort; die Wortstellung bleibt.'),
            ex('「Fisch」は 日本語で 何ですか。', 'Fisch wa Nihongo de nan desu ka', 'Was heißt „Fisch“ auf Japanisch?', '「Fisch」は にほんごで なんですか。'),
            ex('さかなです。', 'sakana desu', '(Das heißt) さかな.'),
            text('です steht hier für „heißen“: Wenn klar ist, was gemeint ist, kann です ein anderes Verb ersetzen.'),
            ex('英語では fish です。', 'Eigo de wa fish desu', 'Auf Englisch heißt es „fish“.', 'えいごでは fish です。'),
            tip('Mit では statt で hebt man den Unterschied hervor: „Auf Englisch dagegen …“.'),
          ],
        },
        {
          title: 'Essen und Dinge',
          blocks: [
            ex('ごはん', 'gohan', 'gekochter Reis; Mahlzeit'),
            ex('やさい', 'yasai', 'Gemüse'),
            ex('しょうゆ', 'shōyu', 'Sojasoße'),
            ex('いす', 'isu', 'Stuhl'),
          ],
        },
        {
          title: 'Hobbys',
          blocks: [
            ex('しゅみは 何ですか。', 'shumi wa nan desu ka', 'Was ist dein Hobby?', 'しゅみは なんですか。'),
            ex('どくしょです。', 'dokusho desu', 'Lesen.'),
            ex('じょうばが すきです。', 'jōba ga suki desu', 'Ich reite gern.'),
          ],
        },
        {
          title: 'Verabschieden',
          blocks: [
            text('では heißt „also, dann“, また „wieder“. Zusammen: „Also dann, bis bald!“ Locker sagt man じゃ、また.'),
            ex('では、また。', 'de wa, mata', 'Also dann, bis bald!'),
          ],
        },
        {
          title: 'Neue Zeichen',
          blocks: [text('Neu: ゆ, しゅ, しょ, じょ und die Kanji 英 und 語.')],
        },
      ],
      words: [
        word('で', 'で', 'Partikel: auf (Sprache), mit (Mittel)'),
        word('日本語', 'にほんご', 'Japanisch (Sprache)'),
        word('ドイツ語', 'ドイツご', 'Deutsch (Sprache)'),
        word('英語', 'えいご', 'Englisch (Sprache)'),
        word('何ですか', 'なんですか', 'Was ist das? / Wie heißt …?'),
        word('さかな', 'さかな', 'Fisch'),
        word('やさい', 'やさい', 'Gemüse'),
        word('ごはん', 'ごはん', 'gekochter Reis; Mahlzeit'),
        word('しょうゆ', 'しょうゆ', 'Sojasoße'),
        word('せいと', 'せいと', 'Schüler/in; Kursteilnehmer/in'),
        word('いす', 'いす', 'Stuhl'),
        word('しゅみ', 'しゅみ', 'Hobby'),
        word('どくしょ', 'どくしょ', 'Lesen (von Büchern)'),
        word('じょうば', 'じょうば', 'Reiten'),
        word('では', 'では', 'also; dann'),
        word('また', 'また', 'wieder'),
        word('では、また', 'ではまた', 'Also dann, bis bald!'),
      ],
      chars: [...hira('ゆ'), 'kana:hiragana:しゅ', 'kana:hiragana:しょ', 'kana:hiragana:じょ', ...kanji('英語')],
      exercises: [
        choice('Welche Partikel fehlt?', ['で', 'は', 'が', 'の'], 'Die Sprache bekommt で.', '日本語＿＿何ですか。'),
        choice('Wie liest man 何 in 何ですか?', ['なん', 'なに', 'か', 'いつ'], 'Vor です liest man なん.'),
        choice('Was bedeutet 英語?', ['Englisch', 'England', 'Deutsch', 'Japanisch'], '英 = England, 語 = Sprache.'),
        choice('Wie fragst du nach einem Hobby?', ['しゅみは 何ですか。', 'しゅみが 何ですか。', '何は しゅみです。', 'しゅみで 何ですか。'], 'Thema しゅみ + は, dann 何ですか.'),
        order('Was heißt „Stuhl“ auf Japanisch?', ['「Stuhl」は', '日本語', 'で', '何ですか'], 'Thema, Sprache + で, 何ですか.'),
      ],
      test: [
        choice('Was bedeutet しょうゆ?', ['Sojasoße', 'Fisch', 'Reis', 'Gemüse'], 'しょうゆ = Sojasoße.'),
        choice('Was bedeutet では、また。?', ['Also dann, bis bald!', 'Guten Abend!', 'Freut mich!', 'Noch einmal, bitte!'], 'では = also, また = wieder.'),
        choice('Was ist どくしょ?', ['Lesen', 'Reiten', 'Kochen', 'Schreiben'], 'どくしょ = Bücherlesen.'),
        choice('Wo steht das Fragewort 何 im Satz?', ['dort, wo die Antwort stehen würde', 'immer am Anfang', 'immer am Ende', 'vor は'], 'Die Wortstellung bleibt.'),
        choice('Was bedeutet 英語では…?', ['Auf Englisch dagegen …', 'Mit Englisch …', 'Englisch ist …', 'Kein Englisch …'], 'では hebt den Unterschied hervor.'),
        order('Auf Deutsch heißt es „Fisch“.', ['ドイツ語', 'で', 'は', '「Fisch」', 'です'], 'Sprache + で + は, dann das Wort + です.'),
      ],
    },
  ],
};

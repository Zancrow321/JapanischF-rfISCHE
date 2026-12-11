import { choice, ex, order, text, tip, word } from '../build';
import type { Chapter } from '../types';

/**
 * Kapitel 1: Sich vorstellen.
 * Themen nach dem Lehrbuch aus dem Unterricht, Erklärungen und Übungen in eigenen Worten.
 */
export const KAPITEL_1: Chapter = {
  id: 'k1',
  number: 1,
  title: 'Sich vorstellen',
  lessons: [
    {
      id: 'k1-l1',
      number: 1,
      title: 'Erste Ausdrücke',
      goal: 'Du kannst grüßen, dich entschuldigen, ja und nein sagen und fragen, ob ein Platz frei ist.',
      sections: [
        {
          title: 'Grüßen',
          blocks: [
            text('Im Japanischen hängt der Gruß von der Tageszeit ab. Tagsüber sagt man こんにちは, ab dem frühen Abend こんばんは.'),
            ex('こんにちは。', 'konnichiwa', 'Guten Tag! / Hallo!'),
            ex('こんばんは。', 'konbanwa', 'Guten Abend!'),
            ex('おはようございます。', 'ohayō gozaimasu', 'Guten Morgen!'),
            tip('Das letzte は in こんにちは und こんばんは spricht man „wa“. Es war ursprünglich die Partikel は, und die wird immer „wa“ gesprochen. Geschrieben wird es aber weiter mit は.'),
          ],
        },
        {
          title: 'すみません – das Allzweckwort',
          blocks: [
            text('すみません passt in vielen Lagen: Man entschuldigt sich damit, spricht Fremde an oder ruft im Restaurant die Bedienung. Auch für ein kleines „Danke, dass Sie sich die Mühe machen“ hört man es oft.'),
            ex('すみません。', 'sumimasen', 'Entschuldigung! / Entschuldigen Sie bitte!'),
          ],
        },
        {
          title: 'Ja und nein',
          blocks: [
            ex('はい。', 'hai', 'Ja.'),
            ex('いいえ。', 'iie', 'Nein.'),
            text('Statt いいえ hört man im Gespräch auch das kürzere いえ.'),
          ],
        },
        {
          title: 'Darf ich? – いいですか',
          blocks: [
            text('いい heißt „gut“. Mit いいですか fragt man, ob etwas für den anderen in Ordnung ist – zum Beispiel, ob man sich auf einen freien Platz setzen darf. ここ bedeutet „hier“, genauer „dieser Ort“.'),
            ex('ここ、いいですか。', 'koko, ii desu ka', 'Ist hier frei? / Darf ich mich hierher setzen?'),
            ex('はい、どうぞ。', 'hai, dōzo', 'Ja, bitte (setzen Sie sich).'),
            tip('Wer auf den Platz zeigt und nur いいですか fragt, wird auch verstanden.'),
          ],
        },
      ],
      words: [
        word('こんにちは', 'こんにちは', 'Guten Tag; Hallo'),
        word('こんばんは', 'こんばんは', 'Guten Abend'),
        word('おはようございます', 'おはようございます', 'Guten Morgen'),
        word('すみません', 'すみません', 'Entschuldigung'),
        word('はい', 'はい', 'ja'),
        word('いいえ', 'いいえ', 'nein'),
        word('いえ', 'いえ', 'nein (kurz, im Gespräch)'),
        word('いい', 'いい', 'gut'),
        word('ここ', 'ここ', 'hier; dieser Ort'),
        word('どうぞ', 'どうぞ', 'bitte (beim Anbieten)'),
      ],
      chars: [],
      exercises: [
        choice('Es ist 20 Uhr. Du triffst eine Bekannte. Wie grüßt du?', ['こんばんは', 'こんにちは', 'おはようございます', 'すみません'], 'Am Abend grüßt man mit こんばんは.'),
        choice('Wie spricht man das letzte Zeichen von こんにちは aus?', ['wa', 'ha', 'ho', 'ba'], 'Das は am Ende war ursprünglich die Partikel は und klingt deshalb wie „wa“.'),
        choice('Du willst im Restaurant die Bedienung rufen. Was sagst du?', ['すみません', 'いいえ', 'どうぞ', 'こんばんは'], 'Mit すみません spricht man jemanden höflich an.'),
        choice('Du zeigst im Zug auf einen freien Platz. Was fragst du?', ['ここ、いいですか。', 'ここです。', 'はい、どうぞ。', 'こんにちは。'], 'ここ、いいですか fragt, ob der Platz frei ist.'),
        order('Ist hier frei?', ['ここ', 'いい', 'です', 'か'], 'Erst der Ort ここ, dann いいですか.'),
      ],
      test: [
        choice('Was bedeutet いいえ?', ['nein', 'ja', 'bitte', 'gut'], 'いいえ heißt „nein“, はい heißt „ja“.'),
        choice('Was bedeutet はい?', ['ja', 'nein', 'hier', 'Guten Tag'], 'はい heißt „ja“.'),
        choice('Welcher Gruß passt am Mittag?', ['こんにちは', 'こんばんは', 'おはようございます', 'いいですか'], 'Tagsüber grüßt man mit こんにちは.'),
        choice('Jemand fragt dich: ここ、いいですか。 Der Platz ist frei. Was antwortest du?', ['はい、どうぞ。', 'いいえ。', 'すみません。', 'こんばんは。'], 'Mit はい、どうぞ bietest du den Platz an.'),
        choice('Was bedeutet ここ?', ['hier, dieser Ort', 'gut', 'bitte', 'Entschuldigung'], 'ここ ist „dieser Ort“, also „hier“.'),
        choice('Du hast jemanden aus Versehen angerempelt. Was sagst du?', ['すみません', 'どうぞ', 'はい', 'こんにちは'], 'すみません ist auch die Entschuldigung.'),
        choice('Wie liest man こんばんは?', ['konbanwa', 'konbanha', 'konnichiwa', 'kobanwa'], 'Das は am Ende klingt „wa“.'),
        order('Guten Morgen!', ['おはよう', 'ございます'], 'おはようございます ist die höfliche Form von „Guten Morgen“.', { extra: ['こんばんは'] }),
      ],
    },
    {
      id: 'k1-l2',
      number: 2,
      title: 'A は B です',
      goal: 'Du kannst sagen, wer du bist und was jemand ist.',
      sections: [
        {
          title: 'Nomen ohne Artikel und Mehrzahl',
          blocks: [
            text('Japanische Nomen haben nur eine Form. Es gibt keine Artikel, kein Geschlecht und keine eigene Mehrzahl: がくせい kann „ein Student“, „eine Studentin“ oder „die Studierenden“ heißen.'),
            text('Welche Rolle ein Wort im Satz spielt, zeigen kleine Wörter, die dahinter stehen. Sie heißen Partikeln.'),
          ],
        },
        {
          title: 'Das Thema mit は',
          blocks: [
            text('Die Partikel は (gesprochen „wa“) markiert das Thema des Satzes, also das, worüber man spricht. Wörtlich: „Was A betrifft …“. Das Thema steht meist vorne.'),
            text('です steht am Satzende und macht die Aussage höflich. Zusammen ergibt A は B です: „Was A betrifft, so ist es B“ – meistens einfach „A ist B“.'),
            ex('わたしは がくせいです。', 'watashi wa gakusei desu', 'Ich bin Student/in.'),
            ex('さとうさんは かいしゃいんです。', 'Satō-san wa kaishain desu', 'Herr/Frau Satō ist Firmenangestellte/r.'),
            tip('Nicht immer passt „ist“: Im Café bedeutet わたしは コーヒーです „Ich nehme einen Kaffee“ – was mich betrifft: Kaffee.'),
          ],
        },
        {
          title: 'Namen mit さん',
          blocks: [
            text('Über andere spricht man mit Name + さん. さん entspricht „Herr“ oder „Frau“ und steht hinter dem Namen. Für sich selbst benutzt man さん nie.'),
            ex('シュミットです。', 'Shumitto desu', '(Ich bin) Schmidt.'),
            ex('シュミットさんです。', 'Shumitto-san desu', '(Das ist) Herr/Frau Schmidt.'),
            text('Wenn klar ist, um wen es geht, lässt man das Thema einfach weg. Darum reicht シュミットです für „Ich heiße Schmidt“.'),
          ],
        },
        {
          title: 'せんせい – ein Wort mit Respekt',
          blocks: [
            text('せんせい heißt „Lehrer/in“, drückt aber Respekt aus. Man nennt damit andere – auch Ärztinnen oder Ärzte. Über den eigenen Beruf sagt man es nicht.'),
            ex('やまださんは せんせいです。', 'Yamada-san wa sensei desu', 'Herr/Frau Yamada ist Lehrer/in.'),
            tip('Bist du selbst Lehrer/in, sagst du わたしは きょうしです.'),
          ],
        },
      ],
      words: [
        word('わたし', 'わたし', 'ich'),
        word('は', 'は', 'Themapartikel (gesprochen wa)'),
        word('です', 'です', 'ist; bin; sind (höflich)'),
        word('さん', 'さん', 'Herr/Frau (hinter dem Namen)'),
        word('がくせい', 'がくせい', 'Student/in; Schüler/in'),
        word('せんせい', 'せんせい', 'Lehrer/in (respektvoll, für andere)'),
        word('きょうし', 'きょうし', 'Lehrer/in (für sich selbst)'),
        word('かいしゃいん', 'かいしゃいん', 'Firmenangestellte/r'),
        word('コーヒー', 'コーヒー', 'Kaffee'),
      ],
      chars: [],
      exercises: [
        choice('Welche Partikel fehlt?', ['は', 'か', 'さん', 'です'], 'は markiert das Thema わたし.', 'わたし＿＿がくせいです。'),
        choice('Wie spricht man die Partikel は aus?', ['wa', 'ha', 'ba', 'he'], 'Als Partikel klingt は immer „wa“.'),
        choice('Du heißt Weber und stellst dich vor. Was sagst du?', ['ウェーバーです。', 'ウェーバーさんです。', 'ウェーバーさんですか。', 'わたしさんは ウェーバーです。'], 'Für sich selbst benutzt man nie さん.'),
        order('Herr/Frau Satō ist Student/in.', ['さとうさん', 'は', 'がくせい', 'です'], 'Thema + は, dann die Aussage + です.'),
        order('Ich bin Firmenangestellte/r.', ['わたし', 'は', 'かいしゃいん', 'です'], 'わたし ist das Thema.', { extra: ['さん'] }),
      ],
      test: [
        choice('Was bedeutet わたしは がくせいです。?', ['Ich bin Student/in.', 'Bist du Student/in?', 'Das ist Herr Gakusei.', 'Ich bin Lehrer/in.'], 'わたし = ich, がくせい = Student/in.'),
        choice('Du bist Lehrerin. Welcher Satz passt?', ['わたしは きょうしです。', 'わたしは せんせいです。', 'わたしは せんせいさんです。', 'きょうしは わたしさんです。'], 'せんせい ist respektvoll und nur für andere.'),
        choice('Welches Wort steht hinter dem Namen anderer Personen?', ['さん', 'は', 'です', 'か'], 'さん entspricht „Herr/Frau“.'),
        choice('Wie sagt man „die Studenten“?', ['がくせい', 'がくせいたち', 'がくせいず', 'ががくせい'], 'Nomen haben keine eigene Mehrzahl.'),
        choice('Wo steht です im Satz?', ['am Ende', 'am Anfang', 'direkt nach は', 'nach dem Namen'], 'です schließt den Satz höflich ab.'),
        choice('Was bedeutet わたしは コーヒーです。 im Café?', ['Ich nehme einen Kaffee.', 'Ich bin ein Kaffee.', 'Ist das Kaffee?', 'Kaffee ist gut.'], 'Was mich betrifft: Kaffee. „ist“ passt nicht immer.'),
        order('Herr/Frau Yamada ist Lehrer/in.', ['やまださん', 'は', 'せんせい', 'です'], 'Über andere benutzt man せんせい.'),
        order('Ich bin Student/in.', ['わたし', 'は', 'がくせい', 'です'], 'わたし + は + がくせい + です.'),
      ],
    },
    {
      id: 'k1-l3',
      number: 3,
      title: 'Fragen mit か',
      goal: 'Du kannst Ja-Nein-Fragen stellen und darauf antworten.',
      sections: [
        {
          title: 'か macht aus einer Aussage eine Frage',
          blocks: [
            text('Hängt man か an das Ende eines Satzes, wird daraus eine Frage. Die Wörter bleiben dabei, wo sie sind – anders als im Deutschen wird nichts umgestellt.'),
            ex('がくせいです。', 'gakusei desu', '(Ich) bin Student/in.'),
            ex('がくせいですか。', 'gakusei desu ka', 'Sind (Sie) Student/in?'),
            text('か ist eine Schlusspartikel. Statt eines Fragezeichens schreibt man meist den normalen Punkt 。'),
          ],
        },
        {
          title: 'Die Satzmelodie',
          blocks: [
            text('Die Stimme geht nur auf dem か leicht nach oben, nicht schon vorher. Der Rest des Satzes klingt wie eine Aussage. Hör dir die Beispiele an und sprich sie nach.'),
            ex('やまださんですか。', 'Yamada-san desu ka', 'Sind Sie Herr/Frau Yamada?'),
            ex('せんせいですか。', 'sensei desu ka', 'Sind Sie Lehrer/in?'),
          ],
        },
        {
          title: 'Antworten',
          blocks: [
            text('Stimmt die Frage, antwortet man mit はい. Stimmt sie nicht, sagt man いいえ und gleich das Richtige dazu.'),
            ex('はい、そうです。', 'hai, sō desu', 'Ja, genau.'),
            ex('はい、やまだです。', 'hai, Yamada desu', 'Ja, (ich bin) Yamada.'),
            ex('いいえ、すずきです。', 'iie, Suzuki desu', 'Nein, (ich bin) Suzuki.'),
            tip('In der Antwort über dich selbst fällt さん weg: auf やまださんですか antwortest du はい、やまだです.'),
          ],
        },
      ],
      words: [
        word('か', 'か', 'Fragepartikel am Satzende'),
        word('そうです', 'そうです', 'so ist es; genau'),
      ],
      chars: [],
      exercises: [
        choice('Was fehlt, damit der Satz eine Frage wird?', ['か', 'は', 'さん', 'ここ'], 'か am Satzende macht die Frage.', 'がくせいです＿＿。'),
        choice('Wo geht die Stimme bei einer Frage mit か nach oben?', ['nur auf か', 'auf dem ganzen Satz', 'am Satzanfang', 'gar nicht'], 'Nur das か steigt leicht an.'),
        choice('Jemand fragt: やまださんですか。 Du heißt Suzuki. Was antwortest du?', ['いいえ、すずきです。', 'はい、すずきです。', 'いいえ、すずきさんです。', 'すずきですか。'], 'Erst いいえ, dann das Richtige – ohne さん, weil es um dich geht.'),
        order('Sind Sie Lehrer/in?', ['せんせい', 'です', 'か'], 'か kommt ganz ans Ende.'),
        order('Ist das Herr/Frau Kimura?', ['きむらさん', 'です', 'か'], 'Über andere mit さん, Frage mit か.', { extra: ['は'] }),
      ],
      test: [
        choice('Was bedeutet がくせいですか。?', ['Sind Sie Student/in?', 'Ich bin Student/in.', 'Das ist kein Student.', 'Student, bitte!'], 'か macht aus der Aussage eine Frage.'),
        choice('Wie heißen kleine Wörter wie か oder は?', ['Partikeln', 'Präfixe', 'Kanji', 'Verben'], 'Kleine, unveränderliche Wörter mit grammatischer Aufgabe heißen Partikeln.'),
        choice('Was ändert sich an der Wortstellung, wenn man eine Frage stellt?', ['nichts, nur か kommt dazu', 'das Verb kommt nach vorne', 'は fällt weg', 'です fällt weg'], 'Die Reihenfolge bleibt gleich.'),
        choice('Jemand fragt: かいしゃいんですか。 Das stimmt. Was antwortest du?', ['はい、そうです。', 'いいえ、そうです。', 'そうですか。', 'はい、かいしゃいんさんです。'], 'はい、そうです heißt „Ja, genau“.'),
        choice('Welches Satzzeichen steht meist am Ende einer Frage mit か?', ['。', '？', '！', '、'], 'Man schreibt meist den normalen Punkt.'),
        choice('Was antwortest du auf シュミットさんですか。, wenn du Schmidt heißt?', ['はい、シュミットです。', 'はい、シュミットさんです。', 'いいえ、シュミットです。', 'シュミットさんですか。'], 'Über dich selbst ohne さん.'),
        order('Sind Sie Student/in?', ['がくせい', 'です', 'か'], 'か am Ende.'),
        order('Nein, (ich bin) Satō.', ['いいえ', 'さとう', 'です'], 'Erst いいえ, dann das Richtige.', { extra: ['さん'] }),
      ],
    },
    {
      id: 'k1-l4',
      number: 4,
      title: 'Name und Beruf',
      goal: 'Du kannst höflich nach Name und Beruf fragen und über deine Familie sprechen.',
      sections: [
        {
          title: 'Das höfliche お',
          blocks: [
            text('Vor manche Nomen setzt man お, um höflich zu sein. Das macht man bei Dingen, die zum Gesprächspartner oder zu einer anderen Person gehören – nie bei den eigenen.'),
            ex('おなまえ', 'onamae', '(Ihr) Name'),
            ex('おしごと', 'oshigoto', '(Ihr) Beruf, (Ihre) Arbeit'),
            tip('Über dich selbst sagst du nur なまえ oder しごと, ohne お.'),
          ],
        },
        {
          title: 'Die offene Frage: おなまえは…？',
          blocks: [
            text('Man kann eine Frage nur mit dem Thema und は stellen und den Rest offen lassen. Der Zusammenhang zeigt, was gemeint ist. Die Stimme bleibt am Ende in der Schwebe; das klingt weniger direkt als eine vollständige Frage.'),
            ex('おなまえは…。', 'onamae wa …', 'Wie heißen Sie? (Was Ihren Namen betrifft …?)'),
            ex('おしごとは…。', 'oshigoto wa …', 'Was machen Sie beruflich?'),
            text('In einem Satz können mehrere Themen mit は hintereinander stehen:'),
            ex('すずきさんは、おしごとは…。', 'Suzuki-san wa, oshigoto wa …', 'Und Sie, Herr/Frau Suzuki, was machen Sie beruflich?'),
          ],
        },
        {
          title: 'Berufe',
          blocks: [
            ex('かいしゃいんです。', 'kaishain desu', '(Ich bin) Firmenangestellte/r.'),
            ex('いしゃです。', 'isha desu', '(Ich bin) Arzt/Ärztin.'),
            ex('やくざいしです。', 'yakuzaishi desu', '(Ich bin) Apotheker/in.'),
            text('Moderne Berufe kommen oft aus dem Englischen. Sie werden in Katakana geschrieben und japanisch ausgesprochen:'),
            ex('エンジニアです。', 'enjinia desu', '(Ich bin) Ingenieur/in.'),
            ex('プログラマーです。', 'puroguramā desu', '(Ich bin) Programmierer/in.'),
            ex('パイロットです。', 'pairotto desu', '(Ich bin) Pilot/in.'),
          ],
        },
        {
          title: 'Die eigene Familie',
          blocks: [
            text('Für die eigenen Eltern gibt es schlichte Wörter: ちち (mein Vater) und はは (meine Mutter).'),
            ex('ちちは かいしゃいんです。', 'chichi wa kaishain desu', 'Mein Vater ist Firmenangestellter.'),
            ex('ははは やくざいしです。', 'haha wa yakuzaishi desu', 'Meine Mutter ist Apothekerin.'),
            tip('ははは liest man „haha wa“: zweimal „ha“ für die Mutter, dann die Partikel „wa“.'),
          ],
        },
      ],
      words: [
        word('お', 'お', 'Höflichkeitspräfix'),
        word('なまえ', 'なまえ', 'Name'),
        word('おなまえ', 'おなまえ', '(Ihr) Name'),
        word('しごと', 'しごと', 'Beruf; Arbeit'),
        word('おしごと', 'おしごと', '(Ihr) Beruf'),
        word('いしゃ', 'いしゃ', 'Arzt; Ärztin'),
        word('やくざいし', 'やくざいし', 'Apotheker/in'),
        word('エンジニア', 'エンジニア', 'Ingenieur/in'),
        word('プログラマー', 'プログラマー', 'Programmierer/in'),
        word('パイロット', 'パイロット', 'Pilot/in'),
        word('ちち', 'ちち', '(mein) Vater'),
        word('はは', 'はは', '(meine) Mutter'),
      ],
      chars: [],
      exercises: [
        choice('Wie fragst du höflich nach dem Namen?', ['おなまえは…。', 'なまえは…。', 'おなまえです。', 'なまえさんですか。'], 'Mit お und der offenen Frage mit は.'),
        choice('Wann setzt man お vor なまえ?', ['wenn es um den Namen des anderen geht', 'wenn es um den eigenen Namen geht', 'immer', 'nie'], 'お gilt nur für andere.'),
        choice('Wie liest man ははは?', ['haha wa', 'ha ha ha', 'wa wa wa', 'haha ha'], 'はは = Mutter, は = Partikel „wa“.'),
        choice('Jemand fragt: おしごとは…。 Was antwortest du als Ingenieur/in?', ['エンジニアです。', 'おエンジニアです。', 'エンジニアさんです。', 'しごとです。'], 'Über sich selbst ohne お und ohne さん.'),
        order('Mein Vater ist Arzt.', ['ちち', 'は', 'いしゃ', 'です'], 'ちち ist der eigene Vater.', { extra: ['お'] }),
      ],
      test: [
        choice('Was bedeutet おしごとは…。?', ['Was machen Sie beruflich?', 'Wie heißen Sie?', 'Ich arbeite.', 'Wo arbeiten Sie?'], 'しごと = Arbeit, Beruf.'),
        choice('Was bedeutet はは?', ['(meine) Mutter', '(mein) Vater', 'Name', 'ja'], 'はは ist die eigene Mutter.'),
        choice('Welches Wort ist ein Lehnwort aus dem Englischen?', ['パイロット', 'いしゃ', 'かいしゃいん', 'やくざいし'], 'Lehnwörter schreibt man in Katakana.'),
        choice('Du stellst dich vor. Was ist richtig?', ['なまえは ミュラーです。', 'おなまえは ミュラーです。', 'おなまえは ミュラーさんです。', 'ミュラーさんです。'], 'Für dich selbst ohne お und ohne さん.'),
        choice('Was bedeutet やくざいし?', ['Apotheker/in', 'Arzt/Ärztin', 'Lehrer/in', 'Student/in'], 'やくざいし = Apotheker/in.'),
        choice('Warum klingt おなまえは…。 höflich?', ['Die Frage bleibt offen und ist dadurch nicht so direkt.', 'Weil か fehlt.', 'Weil man laut spricht.', 'Weil なまえ ein Lehnwort ist.'], 'Die offene Frage wirkt zurückhaltend.'),
        order('Meine Mutter ist Apothekerin.', ['はは', 'は', 'やくざいし', 'です'], 'はは + は + やくざいし + です.'),
        order('Und Sie, Herr/Frau Suzuki, was machen Sie beruflich?', ['すずきさん', 'は', 'おしごと', 'は'], 'Zwei Themen hintereinander, jeweils mit は.'),
      ],
    },
  ],
};

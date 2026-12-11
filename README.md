# Japanisch lernen

App zum Unterricht: Vokabeln, Hiragana, Katakana und Kanji lesen, aussprechen und schreiben.
Läuft als App auf Android und iOS und im Browser am PC (Expo / React Native).

## Starten

```bash
npm install
npm start        # danach QR-Code mit der App „Expo Go“ scannen, oder „w“ für den Browser
```

## Aufs iPhone

Über Expo und TestFlight, ohne Mac: siehe [docs/iphone-testflight.md](docs/iphone-testflight.md).

## Prüfen

```bash
npm run typecheck
npm run lint
npm test
npm run build:web
```

## Aufbau

| Ordner | Inhalt |
| --- | --- |
| `src/app/` | Bildschirme (Expo Router), Tabs unter `(tabs)/` |
| `src/data/` | Kana-Tabellen, Zugriff auf Kanji und Strichdaten |
| `src/book/` | Lernbuch: Kapitel und Lektionen (Inhalte in `chapters/`), Prüfen der Übungen |
| `src/db/` | SQLite-Datenbank für Auswahl und Lernstand, mit Migrationen |
| `scripts/data/` | Skript, das die Lerndaten aus den Quelldaten erzeugt |
| `assets/data/` | Erzeugte Lerndaten (nicht von Hand bearbeiten) |

## Lerndaten

`npm run data` lädt die Quelldaten und schreibt `assets/data/` sowie `src/data/generated/` neu.
Auf GitHub läuft das automatisch über den Workflow „Lerndaten erzeugen“.

## Quellen und Lizenzen

- **KanjiVG** – Strichreihenfolge, © Ulrich Apel, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), <https://kanjivg.tagaini.net>
- **KANJIDIC2** – Lesungen und Bedeutungen der Kanji, © Electronic Dictionary Research and Development Group, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), <https://www.edrdg.org/>
- **JMdict** – deutsch-japanisches Wörterbuch für die Vokabel-Vorschläge, © Electronic Dictionary Research and Development Group, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), <https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project>
- **JLPT-N5-Wortliste** – aus [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks) (MIT), basierend auf den Listen von Jonathan Waller (tanos.co.uk, CC BY); die deutschen Bedeutungen stammen aus JMdict
- **Yuji Syuku** – Pinselschrift des あ im App-Symbol, © The Yuji Project Authors, [SIL Open Font License 1.1](https://openfontlicense.org)
- **DotGothic16** – Pixelschrift des Retro-Designs, © Fontworks Inc., [SIL Open Font License 1.1](https://openfontlicense.org), über [@expo-google-fonts/dotgothic16](https://github.com/expo/google-fonts)

Die erzeugten Daten in `assets/data/` stehen unter denselben Lizenzen.

# `plugin.json`

Die Form steht in [`plugin.schema.json`](../schnittstelle/plugin.schema.json), ein Beispiel in der [Vorlage](../vorlage/plugin.json). Unbekannte Felder sind ein Fehler. `node werkzeug/pruefen.mjs <ordner>` prüft beides, dazu Dateien und Grössen.

| Feld                | Inhalt                                                                                                                                                         |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `format`            | Immer `"tech-exam/plugin"`                                                                                                                                     |
| `schnittstelle`     | Mit welcher [Schnittstelle](anleitung.md#wie-lange-eine-schnittstelle-gilt) es gebaut ist: `1`                                                                 |
| `id`                | Kennung, bleibt für immer gleich: Kleinbuchstaben, Ziffern und `-`, 3 bis 50 Zeichen                                                                           |
| `version`           | Drei Zahlen, etwa `1.2.0`                                                                                                                                      |
| `name`              | In `de`, `en`, `fr` und `it`, je höchstens 60 Zeichen                                                                                                          |
| `description`       | In vier Sprachen, je höchstens 300 Zeichen: was man damit macht und wie die Antwort aussieht                                                                   |
| `publisher`         | `name`, dazu `url` (mit `https`) und `contact` (E-Mail) oder `null`. tech-exam zeigt es als deine eigene Angabe                                                |
| `license`           | Eine Kennung aus [`grenzen.json`](../schnittstelle/grenzen.json). Der Text in `LICENSE` muss dazu passen                                                       |
| `network`           | Siehe [unten](#network)                                                                                                                                        |
| `needsSharedMemory` | `true` nur, wenn es ohne `SharedArrayBuffer` nicht läuft. Den gibt es im Safe Exam Browser auf dem Mac nicht ([was tun](anleitung.md#was-für-ein-plugin-gilt)) |
| `grader`            | `true`, wenn das Plugin [selbst bewertet](anleitung.md#automatisch-bewerten). Dann liegt `grader.js` neben `plugin.json`. Ohne `true` zählt die Datei nicht    |
| `settings`          | Siehe [unten](#settings)                                                                                                                                       |
| `examples`          | Eine bis fünf fertige Beispielaufgaben, mindestens eine ist Pflicht. Siehe [unten](#examples)                                                                  |

## `network`

```json
"network": {
  "level": "start",
  "hosts": ["cdn.example.org"],
  "sendsAnswers": false,
  "purpose": { "de": "Lädt die Wörterbücher.", "en": "…", "fr": "…", "it": "…" }
}
```

| Feld           | Inhalt                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `level`        | Wann es andere Server braucht. `none`: nie. `start`: nur beim Start, danach darf das Netz ausfallen. `always`: die ganze Zeit        |
| `hosts`        | Bis zu 10 Servernamen, klein, ohne `https://`, Port und Pfad. `["*"]` heisst beliebige Server; das steht beim Hinzufügen deutlich da |
| `sendsAnswers` | Gehen Antworten oder Teile davon an einen dieser Server? Auch zum Übersetzen, Ausführen oder Bewerten                                |
| `purpose`      | Wofür, in vier Sprachen                                                                                                              |

Bei `none` ist `hosts` leer, `sendsAnswers` `false` und `purpose` `null`. Bei `start` und `always` braucht es mindestens einen Server und den Zweck. Deine eigenen Dateien in `dist/` zählen nicht.

## `settings`

Felder, die die Lehrperson ausfüllt, höchstens 30. Lernende können die Werte einsehen: Verlang nichts Geheimes, auch keine Lösung.

| Feld      | Inhalt                                                                                     |
| --------- | ------------------------------------------------------------------------------------------ |
| `key`     | Unter diesem Namen steht der Wert in `settings`, etwa `rows`. Jeder nur einmal             |
| `label`   | Beschriftung in vier Sprachen                                                              |
| `help`    | Erklärung in vier Sprachen oder `null`                                                     |
| `scope`   | `task`: für jede Aufgabe einzeln. `teacher`: einmal für alle neuen Aufgaben der Lehrperson |
| `type`    | `text`, `number`, `boolean` oder `select`                                                  |
| `default` | Der Wert, wenn niemand etwas ändert. Muss zum Feld passen                                  |

Dazu bei `text`: `maxLength` und wahlweise `multiline`. Bei `number`: `min`, `max` und wahlweise `step`. Bei `select`: `options` mit `value` und `label`.

## `examples`

Eine bis fünf [fertige Aufgaben](anleitung.md#die-beispielaufgabe), die Lehrpersonen in ihre Fragensammlung übernehmen. Mindestens eine ist Pflicht.

```json
"examples": [
  {
    "title": { "de": "Hauptstadt der Schweiz", "en": "…", "fr": "…", "it": "…" },
    "description": { "de": "Nenne die Hauptstadt der Schweiz.", "en": "…", "fr": "…", "it": "…" },
    "maxPoints": 1,
    "settings": { "rows": 2 },
    "starter": null,
    "solution": { "data": { "text": "Bern" }, "text": "Bern" }
  }
]
```

| Feld          | Inhalt                                                                                                   |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `title`       | In vier Sprachen, je höchstens 100 Zeichen, ohne Zeilenumbruch                                           |
| `description` | Die Aufgabenstellung in Markdown, in vier Sprachen, je höchstens 4000 Zeichen. Bilder sind nicht erlaubt |
| `maxPoints`   | Mindestens `0.5`, höchstens zwei Nachkommastellen                                                        |
| `settings`    | Werte zu Feldern mit `scope: "task"`. Was fehlt, bekommt seinen `default`                                |
| `starter`     | Womit die Aufgabe beginnt, als `{ "data", "text" }`, oder `null`                                         |
| `solution`    | Die Musterlösung in derselben Form. `data` ist Pflicht: Nur daraus stellt dein Plugin sie wieder her     |

Für `starter` und `solution` gelten dieselben Grenzen wie für eine [Antwort](anleitung.md#die-antwort). `plugin.json` darf mit allem zusammen 64 KB gross sein.

## Dateien

| Grenze                  | Wert                             |
| ----------------------- | -------------------------------- |
| Dateien in `dist/`      | 100                              |
| Eine Datei              | 5 MB                             |
| `grader.js`             | 256 000 Bytes                    |
| Das ganze Paket         | 10 MB, ab 5 MB mit einem Hinweis |
| Das ganze Repo, gepackt | 40 MB                            |

Genau und vollständig, mit allen erlaubten Endungen: [`grenzen.json`](../schnittstelle/grenzen.json). `LICENSE`, `NOTICE` und `COPYING` gehen auch ohne Endung.

## Was nur tech-exam prüft

Das Werkzeug hier kennt die Form und die Grenzen. Beim Hinzufügen kommt dazu:

- Die Hilfsbibliothek ist das [erste Skript](anleitung.md#was-im-ordner-liegt) in `dist/index.html`.
- Der Text in `LICENSE` gehört zur genannten Lizenz.
- Die Regeln zwischen den Feldern, wie sie oben stehen, und öffentliche Servernamen in `hosts`.
- In `examples` passen die Einstellungen zu ihren Feldern, `data` ist nie `null`, und die Lösung ist nicht gleich dem Anfangsstand. `maxPoints` hat höchstens zwei Nachkommastellen, und in den Aufgabenstellungen kommt kein Bild vor (`![`).
- Dateinamen in `dist/` bestehen aus Buchstaben ohne Umlaute, Ziffern, `_`, `@`, `-` und `.` und beginnen nicht mit einem Punkt. Keine zwei unterscheiden sich nur in Gross- und Kleinschreibung.
- Keine Datei ist leer oder liegt in Git LFS, und `.gitattributes` benutzt kein `export-subst`.

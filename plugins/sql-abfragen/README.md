# SQL-Abfragen

[English](#sql-queries)

Lernende schreiben SQL und führen es gleich aus, auf einer kleinen Datenbank, die zur Aufgabe gehört. Links stehen die Tabellen mit Spalten, Schlüsseln und Verweisen, unten das Ergebnis. Darunter läuft [SQLite](https://sqlite.org) im Browser, mit [sql.js](https://github.com/sql-js/sql.js). Andere Server braucht es nicht.

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen und unter «Datenbank (SQL)» die Tabellen und ihren Inhalt eintragen, mit `CREATE TABLE` und `INSERT` für SQLite. Vorbereitet ist ein Veloverleih.
2. Festlegen, was zählt.
3. Soll die Aufgabe mit einem Anfang beginnen, diesen in der Vorschau schreiben und als Vorgabe übernehmen. Ebenso die Musterlösung.

| Einstellung                  | Wirkung                                                                                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Datenbank (SQL)              | Damit beginnt jeder Lauf, höchstens 20 000 Zeichen. Lernende können sie einsehen                                                           |
| Was zählt                    | Das Ergebnis der letzten Abfrage, für `SELECT`. Oder der Inhalt aller Tabellen danach, für `INSERT`, `UPDATE`, `DELETE` und `CREATE TABLE` |
| Reihenfolge der Zeilen zählt | Für Aufgaben mit `ORDER BY`                                                                                                                |

Wer die Datenbank ändert oder festlegt, dass etwas anderes zählt, übernimmt danach die Musterlösung neu. Bis dahin bewertet die Lehrperson.

## Bedienung

- «Ausführen» oder Ctrl+Enter (Cmd+Enter) führt alle Anweisungen aus. Jeder Lauf beginnt wieder mit der ursprünglichen Datenbank: Kaputtmachen lässt sich nichts.
- Fehler meldet SQLite, auf Englisch.
- Dauert ein Lauf über 5 Sekunden, bricht er ab.
- Nach dem Laden läuft alles ohne Netz weiter.
- Vorschläge beim Tippen gibt es mit Absicht nicht.

## Die automatische Bewertung

Das Plugin führt das SQL nach einer kurzen Tipppause auch von selbst aus. Niemand verliert Punkte, weil am Schluss der Druck auf «Ausführen» fehlte.

- Dasselbe Ergebnis wie die Musterlösung: volle Punkte. Der Weg dorthin zählt nicht, auch nicht, wie die Spalten im Ergebnis heissen. Ihre Reihenfolge zählt.
- Nichts eingegeben: keine Punkte.
- Alles andere bewertet die Lehrperson, denn auch eine falsche Abfrage kann Punkte wert sein. Dazu gehören eine Musterlösung, die nichts liefert oder an den Tabellen nichts ändert, und eine Abfrage, die aus keiner Tabelle liest.

Zum Inhalt aller Tabellen gehören auch Name und Typ der Spalten, `NOT NULL`, Primär- und Fremdschlüssel. `UNIQUE`, `CHECK`, Vorgabewerte, Sichten, Trigger und Indizes vergleicht der Bewerter nicht; schau dort selbst nach.

Das Ergebnis kommt vom Gerät der Lernenden und ist kein Beweis. Stell Daten zusammen, bei denen eine falsche Abfrage auch ein falsches Ergebnis liefert. Punkte lassen sich immer ändern.

Für eine eigene Bewertungsfunktion steht in `data`:

```json
{
  "sql": "SELECT name FROM kunde",
  "run": { "from": "732fd76c", "error": null, "outcome": [{ "columns": ["name"], "rows": [["Amsler"]], "fromTable": true }] }
}
```

| Feld        | Inhalt                                                                                                                                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `run`       | `null`, wenn genau dieses SQL nicht zu Ende lief                                                                                                                                                                      |
| `from`      | Kennzeichen der Datenbank und davon, was zählt                                                                                                                                                                        |
| `error`     | Die Meldung von SQLite oder `null`                                                                                                                                                                                    |
| `outcome`   | Das letzte Ergebnis, mit `fromTable`, ob es aus einer Tabelle stammt. Oder alle Tabellen mit `name` und Aufbau (`structure`). `null` bei einem Fehler, oder wenn es zu gross ist; dann steht daneben `tooLarge: true` |
| `unchanged` | Nur bei allen Tabellen: ob das SQL nichts daran geändert hat                                                                                                                                                          |

## Grenzen

- Ein Ergebnis mit mehr als 1000 Zeilen oder 25 000 Zeichen wird nicht verglichen.
- Das SQL darf 10 000 Zeichen lang sein.
- Es gilt der Dialekt von SQLite. Fremdschlüssel sind eingeschaltet, `ATTACH` und `VACUUM` gibt es nicht.

## Bauen

`node plugins/sql-abfragen/bauen.mjs` schreibt `dist/` aus `src/`, mit den Bibliotheken aus `src/package-lock.json`. Von Hand wird in `dist/` nichts geändert.

| Datei             | Aufgabe                                                         |
| ----------------- | --------------------------------------------------------------- |
| `src/app.js`      | Oberfläche: Tabellen, Editor, Ergebnis                          |
| `src/engine.js`   | Startet den Worker und hält ihn an, wenn ein Lauf zu lange geht |
| `src/worker.js`   | Führt die Aufträge im Worker aus                                |
| `src/database.js` | Baut die Datenbank auf und führt das SQL aus                    |
| `src/answer.js`   | Form der Antwort und ihr Text                                   |

## Lizenz

MIT. Die mitgelieferten Bibliotheken stehen in `dist/LIZENZEN.txt`, SQLite ist gemeinfrei.

---

# SQL queries

Students write SQL and run it right away on a small database that belongs to the task. The tables with columns, keys and references are on the left, the result below. It uses [SQLite](https://sqlite.org) in the browser through [sql.js](https://github.com/sql-js/sql.js), so no other servers are needed.

## Creating a task

1. Choose the plugin in the task and enter the tables and their contents under “Database (SQL)”, using `CREATE TABLE` and `INSERT` for SQLite. A bike rental shop is prepared as an example.
2. Set what counts: the result of the last query (for `SELECT`), or the contents of all tables afterwards (for `INSERT`, `UPDATE`, `DELETE` and `CREATE TABLE`). For tasks with `ORDER BY`, also turn on “Order of the rows counts”.
3. Write a starting point and the sample solution in the preview and adopt them.

Students can look at the database. After changing it or what counts, adopt the sample solution again; until then, the teacher grades.

## Using the editor

“Run” or Ctrl+Enter (Cmd+Enter) runs all statements. Every run starts with the original database, so nothing can be broken. Error messages come from SQLite, in English. A run stops after 5 seconds. There are no suggestions while typing, on purpose.

## Automatic grading

The plugin also runs the SQL by itself after a short pause in typing, so nobody loses points for not pressing “Run” at the end.

- Same result as the sample solution: full points, whatever the way there and whatever the result columns are called. Their order counts.
- Nothing entered: no points.
- The teacher grades everything else, including when the sample solution returns no rows or leaves the tables unchanged, or when a query reads from no table.

The contents of all tables include column names and types, `NOT NULL`, primary and foreign keys. `UNIQUE`, `CHECK`, defaults, views, triggers and indexes are not compared; check those yourself.

The result comes from the student’s device and proves nothing. Choose data for which a wrong query also gives a wrong result. Points can always be changed.

For your own grading function, `data` is `{ "sql": "…", "run": { "from": "…", "error": null, "outcome": [{ "columns": […], "rows": [[…]] }] } }`. `run` is `null` if exactly this SQL did not finish. `outcome` is the last result, or all tables with their `name`; it is `null` after an error or if it is too large (`tooLarge: true`).

## Limits

- Results with more than 1000 rows or 25,000 characters are not compared.
- The SQL may be 10,000 characters long.
- The dialect is SQLite. Foreign keys are enforced; `ATTACH` and `VACUUM` are not available.

## Building

`node plugins/sql-abfragen/bauen.mjs` writes `dist/` from `src/` with the libraries in `src/package-lock.json`. Do not edit `dist/` by hand.

## License

MIT. The bundled libraries are listed in `dist/LIZENZEN.txt`; SQLite is in the public domain.

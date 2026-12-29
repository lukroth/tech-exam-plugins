# Bottom Python Editor

[English](#bottom-python-editor-english)

Lernende schreiben Python und führen es gleich aus, auf Wunsch mit Turtle oder in einer kleinen Welt nach der Idee von Kara. Darunter steckt der [Bottom Python Editor](https://github.com/tkilla77/python_editor_wasm) von Tom Hofmann. Python läuft im Browser und wird mitgeliefert: Andere Server braucht es nicht.

Der Editor selbst ist auf Englisch.

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen und einstellen, was neben dem Programm steht.
2. Bei Kara die Welt am Anfang eintragen. Schreib sie zuerst in einem Texteditor fertig und füg sie dann ein: Die Vorschau startet nach jeder Änderung neu und lädt Python nochmals.
3. Soll die Aufgabe mit einem Programm beginnen, dieses in der Vorschau schreiben und als Vorgabe übernehmen.
4. Die Musterlösung schreiben, **ausführen** und dann übernehmen. Ohne Lauf kann das Plugin eine Kara-Aufgabe nicht bewerten.

| Einstellung        | Wirkung                                                               |
| ------------------ | --------------------------------------------------------------------- |
| Neben dem Programm | Nur die Ausgabe, eine Zeichenfläche für Turtle oder die Welt mit Kara |
| Welt am Anfang     | Nur für Kara. Ein Zeichen pro Feld, alle Zeilen gleich lang           |

Wer die Welt ändert, führt danach die Musterlösung nochmals aus und übernimmt sie neu. Bis dahin bewertet die Lehrperson.

### Die Welt

| Zeichen         | Bedeutung                                                        |
| --------------- | ---------------------------------------------------------------- |
| `#`             | Baum                                                             |
| `L`             | Kleeblatt                                                        |
| `M`             | Pilz                                                             |
| `.`             | Leer                                                             |
| `>` `v` `b` `^` | Kara, schaut nach rechts, unten, links, oben                     |
| `e` `s` `w` `n` | Kara auf einem Kleeblatt, schaut nach rechts, unten, links, oben |

### Befehle für Kara

| Befehl                                                    | Wirkung                         |
| --------------------------------------------------------- | ------------------------------- |
| `kara.move()`                                             | Ein Feld vorwärts               |
| `kara.turnLeft()`, `kara.turnRight()`                     | Drehen                          |
| `kara.putLeaf()`, `kara.removeLeaf()`                     | Kleeblatt ablegen, aufnehmen    |
| `kara.onLeaf()`                                           | Steht Kara auf einem Kleeblatt? |
| `kara.treeFront()`, `kara.treeLeft()`, `kara.treeRight()` | Steht dort ein Baum?            |
| `kara.mushroomFront()`                                    | Steht vor Kara ein Pilz?        |

## Die automatische Bewertung

Nur Aufgaben mit Kara bewerten sich selbst. Verglichen wird die Welt nach dem letzten Lauf mit der Musterlösung:

- Gleiche Welt: volle Punkte. Wohin Kara schaut, zählt nicht.
- Andere Welt oder nichts eingegeben: keine Punkte.
- Das Programm lief seit der letzten Änderung nicht zu Ende, oder die Musterlösung gehört zu einer anderen Welt: Die Lehrperson bewertet.

Schreib in die Aufgabe, dass die Lernenden ihr Programm am Schluss nochmals ausführen. Verglichen wird das Ergebnis, nicht der Weg dorthin. Die Welt kommt vom Gerät der Lernenden und ist kein Beweis, und die Punkte lassen sich immer ändern.

Für eine eigene Bewertungsfunktion steht in `data`:

```json
{ "code": "kara.move()\n", "run": { "from": "#>.#", "to": "#.>#" } }
```

`run` enthält die Welt vor und nach dem Lauf. Es ist `null`, wenn genau dieses Programm nicht zu Ende lief, und immer bei Aufgaben ohne Kara.

## Grenzen

- `input()` geht nur ausserhalb von Funktionen.
- Mitgeliefert ist die Standardbibliothek von Python. Pakete wie `numpy` gibt es nicht.
- Nach fünf Minuten bricht ein Programm ab, die Zeit vor `input()` eingerechnet. «Stop» geht jederzeit.
- In älteren Browsern springt Kara ohne Animation ans Ziel. Das Ergebnis ist gleich.
- Jede Aufgabe lädt Python für sich, rund 6,5 MB. Nimm darum nur wenige in eine Prüfung.

## Bauen

```bash
node plugins/bottom-python-editor/bauen.mjs
```

Das Skript holt den Editor beim Commit aus [`herkunft.json`](herkunft.json), ändert ihn mit `original.patch` und den Dateien aus `src/`, baut ihn und schreibt `dist/`. Von Hand wird in `dist/` nichts geändert.

| Datei                    | Aufgabe                                                                                |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `original.patch`         | Sperren, `input()`, Start erst nach dem Laden, begrenzte Ausgabe, Python aus dem Paket |
| `src/app.js`             | Startet den Editor, lädt und meldet die Antwort                                        |
| `src/answer.js`          | Form der Antwort und ihr Text                                                          |
| `src/kara.js`            | Stellt die Welt auf und liest sie nach dem Lauf                                        |
| `src/python-worker.ts`   | Ersetzt die Datei im Editor: lädt Python und startet es                                |
| `src/storage-manager.ts` | Ersetzt die Datei im Editor: kein Speichern in der Cloud                               |

## Lizenz und Herkunft

MIT. Der Editor von Tom Hofmann und alle mitgelieferten Teile, darunter Pyodide (MPL-2.0) und Python (PSF), stehen in [`LICENSE`](LICENSE).

Kara, der programmierbare Marienkäfer, ist eine Idee von Raimond Reichert, Jürg Nievergelt, Werner Hartmann, Markus Brändle und Tobias Schlatter, entstanden an der ETH Zürich und veröffentlicht auf [SwissEduc](https://www.swisseduc.ch/informatik/karatojava/). Dieses Plugin enthält keine Bilder, Texte oder Programme daraus und ist nicht mit SwissEduc verbunden.

---

# Bottom Python Editor (English)

Students write Python and run it right away, optionally with turtle or in a small world based on the idea of Kara. It is built on the [Bottom Python Editor](https://github.com/tkilla77/python_editor_wasm) by Tom Hofmann. Python runs in the browser and is included, so no other servers are needed.

## Creating a task

1. Choose the plugin in the task and set what is shown next to the program.
2. For Kara, enter the world at the start. Finish it in a text editor first, then paste it: the preview restarts after every change and loads Python again.
3. If the task should begin with a program, write it in the preview and adopt it as the starting point.
4. Write the sample solution, **run it** and then adopt it. Without a run, the plugin cannot grade a Kara task.

| Setting             | Effect                                                            |
| ------------------- | ----------------------------------------------------------------- |
| Next to the program | The output only, a canvas for turtle or the world with Kara       |
| World at the start  | Only for Kara. One character per field, all lines the same length |

After changing the world, run the sample solution again and adopt it anew. Until then, the teacher grades.

In the world, `#` is a tree, `L` a leaf, `M` a mushroom and `.` an empty field. Kara is `>`, `v`, `b` or `^`, facing right, down, left or up, and `e`, `s`, `w` or `n` when on a leaf.

Kara understands `move()`, `turnLeft()`, `turnRight()`, `putLeaf()`, `removeLeaf()`, `onLeaf()`, `treeFront()`, `treeLeft()`, `treeRight()` and `mushroomFront()`, each written as `kara.move()`.

## Automatic grading

Only tasks with Kara grade themselves, by comparing the world after the last run with the sample solution:

- Same world: full points. Where Kara faces does not matter.
- Different world or nothing entered: no points.
- The program has not run to the end since the last change, or the sample solution belongs to another world: the teacher grades.

Tell students in the task to run their program once more at the end. Only the result is compared, not the way there. The world comes from the student’s device and proves nothing, and points can always be changed.

For your own grading function, `data` is `{ "code": "…", "run": { "from": "…", "to": "…" } }`, with the world before and after the run. `run` is `null` if exactly this program did not run to the end, and always in tasks without Kara.

## Limits

- `input()` only works outside functions.
- Python’s standard library is included. Packages such as `numpy` are not available.
- A program is stopped after five minutes, including the time spent waiting at `input()`. “Stop” always works.
- In older browsers, Kara jumps to the end without animation. The result is the same.
- Every task loads Python separately, about 6.5 MB, so use only a few per exam.

## Building

`node plugins/bottom-python-editor/bauen.mjs` fetches the editor at the commit in [`herkunft.json`](herkunft.json), applies `original.patch` and the files in `src/`, builds it and writes `dist/`. Do not edit `dist/` by hand.

## License and origin

MIT. Tom Hofmann’s editor and all bundled parts, including Pyodide (MPL-2.0) and Python (PSF), are listed in [`LICENSE`](LICENSE).

Kara, the programmable ladybird, is an idea by Raimond Reichert, Jürg Nievergelt, Werner Hartmann, Markus Brändle and Tobias Schlatter, created at ETH Zurich and published on [SwissEduc](https://www.swisseduc.ch/informatik/karatojava/). This plugin contains no images, texts or programs from it and is not affiliated with SwissEduc.

# Blockly

[English](#english)

Lernende setzen Programme aus Blöcken zusammen und führen sie aus. Es ist [Blockly](https://www.blockly.com), wie es ist, mit allen Standardblöcken. Dieses Plugin fügt es nur in tech-exam ein.

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen.
2. Gehören Blöcke zur Aufgabe, etwa ein Programm mit Fehlern, sie in der Vorschau zusammensetzen und als Vorgabe übernehmen. Lernende können daran alles ändern.
3. Die Musterlösung zusammensetzen und übernehmen.

Mit **Code zeigen** steht unter der Ausgabe, was die Blöcke in Python oder JavaScript ergeben.

## Ausführen

«Ausführen» startet das Programm, «Anhalten» beendet es, auch eine Schleife ohne Ende. «gib aus» schreibt in die Ausgabe, «frage nach» öffnet ein Fenster.

Es läuft das JavaScript, das Blockly aus den Blöcken macht. Der Python-Code ist zum Lesen da und verhält sich in Einzelheiten anders, etwa beim Zusammenzählen von Text und Zahlen.

## Bewertung

Die Lehrperson bewertet. Sie sieht die Blöcke, kann sie ausführen und verändern; die Abgabe bleibt, wie sie ist. Der Text der Antwort ist der Code in Python, oder in JavaScript, wenn die Aufgabe dieses zeigt.

Für eine eigene Bewertungsfunktion steht in `data` das Programm, wie Blockly es speichert ([Serialisierung](https://developers.google.com/blockly/guides/configure/web/serialization)).

## Bauen

`node plugins/blockly/bauen.mjs` baut `dist/` aus `src/`.

| Datei            | Aufgabe                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `src/app.js`     | Verbindung zwischen Blockly und tech-exam                                                                                  |
| `src/run.js`     | Ausführen mit dem [JS-Interpreter](https://github.com/NeilFraser/JS-Interpreter), wie in Blocklys eigener Demo             |
| `src/toolbox.js` | Werkzeugkasten aus den [Beispielen von Blockly](https://github.com/google/blockly-samples/tree/master/examples/sample-app) |
| `src/answer.js`  | Daten und Text der Antwort                                                                                                 |

## Lizenz

[MIT](LICENSE). Blockly, der JS-Interpreter und der Werkzeugkasten stehen unter Apache-2.0, siehe `dist/LIZENZEN.txt`.

---

# English

Students build programs from blocks and run them. This is [Blockly](https://www.blockly.com) as it is, with all its standard blocks; the plugin only puts it into tech-exam.

Choose the plugin in a task. If blocks belong to the task, such as a program with mistakes, build them in the preview and adopt them as the starting point; students can change everything in it. Then build a sample solution and adopt it. **Show code** displays what the blocks produce in Python or JavaScript.

“Run” starts the program and “Stop” ends it, even an endless loop. What runs is the JavaScript Blockly makes from the blocks; the Python code is for reading and differs in details.

The teacher grades. The answer text is the code in Python, or in JavaScript if the task shows that. For your own grading function, `data` holds the program as Blockly [saves it](https://developers.google.com/blockly/guides/configure/web/serialization).

License: [MIT](LICENSE). Blockly, the JS-Interpreter and the toolbox are Apache-2.0, see `dist/LIZENZEN.txt`.

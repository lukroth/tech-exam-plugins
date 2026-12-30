# Automaten

[English](#automata)

Lernende zeichnen endliche Automaten und Kellerautomaten: Zustände setzen, Übergänge ziehen, Start- und Endzustände wählen. Wer darf, lässt den Automaten Schritt für Schritt über ein Wort laufen. Der Editor stammt von [WebWriter](https://github.com/webwriter-app/automaton).

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen, dann Art und Alphabet einstellen.
2. In der Vorschau die Musterlösung zeichnen und übernehmen. Für Aufgaben wie «Ergänze …» oder «Finde den Fehler» ebenso eine Vorgabe.

| Einstellung                        | Wirkung                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------ |
| Art                                | DEA, NEA (auch mit ε) oder Kellerautomat                                 |
| Alphabet                           | Nur beim DEA: Dann stehen genau diese Zeichen zur Auswahl                |
| Wörter ausprobieren                | Lernende sehen, ob ihr Automat ein Wort akzeptiert                       |
| Auf Fehler hinweisen               | Markiert etwa fehlende Übergänge. Ob die Sprache stimmt, verrät es nicht |
| Nicht mehr Zustände als die Lösung | Für Aufgaben wie «mit möglichst wenig Zuständen»                         |

## Bedienung

- **Zustand:** Doppelklick auf eine freie Stelle, lange tippen, oder das Plus unten links ziehen.
- **Übergang:** Zustand antippen und von einem der Punkte am Rand zum Ziel ziehen, für eine Schleife zu sich selbst.
- **Zeichen ändern, löschen, Start und Ende:** Zustand oder Übergang antippen, dann unten rechts.
- Ein DEA läuft erst, wenn zu jedem Zeichen in jedem Zustand ein Übergang da ist.

## Die automatische Bewertung

- Erkennt ein DEA oder NEA dieselbe Sprache wie die Musterlösung, gibt es volle Punkte, egal wie er aussieht und wie die Zustände heissen. Geprüft werden dafür alle Wörter, nicht nur Beispiele.
- Nichts gezeichnet: keine Punkte.
- Alles andere bewertet die Lehrperson, dazu gehören:
  - jeder Kellerautomat
  - ein DEA mit mehreren Startzuständen, mit ε oder mit zwei Übergängen zum selben Zeichen
  - ein unvollständiger DEA, wenn die Musterlösung vollständig ist
  - zu viele Zustände, falls ihre Zahl zählt
  - sehr grosse Automaten, deren Vergleich zu lange dauert

Für eine eigene Bewertungsfunktion steht in `data` der Automat, wie der Editor ihn speichert:

```json
{
  "format": "webwriter-automaton",
  "version": 1,
  "type": "dfa",
  "states": [{ "id": 0, "label": "q0", "x": 0, "y": 0, "initial": true, "final": true }],
  "transitions": [{ "id": 0, "from": 0, "to": 0, "rules": [{ "read": "a" }] }]
}
```

`"read": ""` ist ε. Bei einem Kellerautomaten steht in der Regel dazu `stack`.

## Grenzen

- Turingmaschinen gibt es nicht.
- Der Keller heisst im Editor «Stapel».

## Bauen

`node plugins/automaten/bauen.mjs` schreibt `dist/` und `grader.js` aus `src/`. Es passt den Editor an ein paar Stellen an; welche und warum, steht dort. Von Hand wird in `dist/` und `grader.js` nichts geändert.

| Datei            | Aufgabe                                  |
| ---------------- | ---------------------------------------- |
| `src/app.js`     | Verbindet den Editor mit tech-exam       |
| `src/history.js` | Rückgängig und Wiederholen               |
| `src/answer.js`  | Der Automat als Text                     |
| `src/machine.js` | Alphabet, deterministisch, vollständig   |
| `src/compare.js` | Vergleicht die Sprachen zweier Automaten |
| `src/grade.js`   | Der Bewerter                             |

## Lizenz

MIT. Der Editor von WebWriter ist ebenfalls MIT, alle weiteren Bibliotheken stehen in `dist/LIZENZEN.txt`.

---

# Automata

Students draw finite automata and pushdown automata: place states, drag transitions, choose start and final states. If allowed, they run the automaton step by step on a word. The editor comes from [WebWriter](https://github.com/webwriter-app/automaton).

## Creating a task

Choose the plugin, set the type (DFA, NFA with ε, or pushdown automaton) and, for a DFA, the alphabet. Draw the sample solution in the preview and adopt it; for tasks such as “Complete …” also a starting point. Other settings: whether students may try out words, whether errors such as missing transitions are marked, and whether the number of states counts.

## Using the editor

- **State:** double-click or long-press an empty spot, or drag the plus at the bottom left.
- **Transition:** tap a state and drag from one of the dots on its edge to the target, or to itself for a loop.
- **Change symbols, delete, start and final:** tap a state or transition, then use the bar at the bottom right.
- A DFA only runs once every state has a transition for every symbol.

## Automatic grading

A DFA or NFA that recognises the same language as the sample solution gets full points, whatever it looks like. All words are checked, not just examples. Nothing drawn gives no points. The teacher grades everything else: every pushdown automaton, a DFA that is not deterministic, an incomplete DFA if the sample solution is complete, too many states if their number counts, and very large automata.

For your own grading function, `data` is the automaton as the editor stores it; see the example above. `"read": ""` is ε.

## Limits

There are no Turing machines.

## Building

`node plugins/automaten/bauen.mjs` writes `dist/` and `grader.js` from `src/` and adapts the editor in a few places, explained there. Do not edit either by hand.

## License

MIT, as is the WebWriter editor. All other libraries are listed in `dist/LIZENZEN.txt`.

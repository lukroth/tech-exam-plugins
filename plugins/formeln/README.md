# Formeln und Rechenweg

[English](#formulas-and-working)

Lernende schreiben Formeln, wie sie im Heft stehen: Brüche, Wurzeln, Potenzen, Indizes. Der Rechenweg steht Zeile für Zeile da, darunter das Resultat. Geschrieben wird mit der Tastatur oder, auf dem iPad, mit eingeblendeten Tasten. Darunter steckt [MathLive](https://mathlive.io).

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen und die Einstellungen anpassen.
2. In der Vorschau Rechenweg und Resultat schreiben und als Musterlösung übernehmen.

| Einstellung           | Wirkung                                                                                                     |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| Rechenweg             | «Möglich»: Das Resultat zählt. «Verlangt»: Du bewertest immer selbst. «Ohne»: Nur ein Feld für das Resultat |
| Richtig ist           | «Dieselbe Form wie die Lösung» oder «Alles Gleichwertige»                                                   |
| Abweichung in Prozent | Für gerundete Zahlen. Gilt nur, wenn das Resultat eine einzelne Zahl ist, auch mit Einheit                  |

**Dieselbe Form** ist richtig für Kürzen, Ausmultiplizieren und Faktorisieren. `2(x+1)` ist dann nicht `2x+2`. Reihenfolge und Malpunkte zählen nicht, und `x/2` ist dasselbe wie `½x`. Alles andere muss dastehen wie in der Musterlösung: Doppelbrüche, `−(−x)`, `x^(-1)` statt `1/x` oder `x^(1/2)` statt `√x` schaust du selbst an.

**Alles Gleichwertige** vergleicht die Werte an vielen Stellen. Damit wäre bei «Vereinfache …» auch die abgeschriebene Aufgabe richtig; nimm es für Gleichungen, Funktionsterme oder Ableitungen. Ist die Musterlösung aufgelöst, etwa `x = 3`, muss es auch das Resultat sein: `2x = 6` genügt nicht.

## Schreiben

| Tasten            | Ergibt                                        |
| ----------------- | --------------------------------------------- |
| `/`               | Bruch                                         |
| `^` und `_`       | Potenz und Index                              |
| `sqrt`, `pi`      | Wurzel, π                                     |
| `*`               | Malpunkt                                      |
| `log_2`           | Logarithmus zur Basis 2, mit dem Pfeil hinaus |
| Pfeil nach rechts | Aus dem Bruch oder der Potenz hinaus          |
| Enter             | Neue Zeile im Rechenweg                       |

⧉ kopiert eine Zeile darunter, um sie dort umzuformen.

Lösungsmengen stehen als `{1; 2}` oder `1; 2`, Punkte und Vektoren als `(1|2)` oder `(1; 2)`. Dezimalzahlen haben einen Punkt.

## Die automatische Bewertung

- Resultat wie die Musterlösung: volle Punkte. Ob ein Weg dasteht, spielt nur bei «Verlangt» eine Rolle.
- Nichts eingegeben: keine Punkte.
- Alles andere bewertet die Lehrperson, auch jedes falsche Resultat und alles, was der Bewerter nicht sicher versteht: ein Komma als Dezimalzeichen, Integrale, Matrizen, Intervalle, `±`.

`x = 3` und `3` gelten als dasselbe, ebenso `f(x) = 2x` und `2x`. `x = 3` und `y = 3` nicht. Bei mehreren Unbekannten, `x = 1; y = 2`, müssen die Namen dastehen.

Buchstaben stehen einzeln: `ab` heisst a mal b. Einheiten vergleicht der Bewerter buchstabenweise und rechnet sie nicht um.

Für eine eigene Bewertungsfunktion steht in `data` LaTeX: `{ "steps": ["(x-2)(x-3)=0"], "result": "\\left\\lbrace2;3\\right\\rbrace" }`.

## Grenzen

- Höchstens 30 Zeilen mit je 1000 Zeichen LaTeX.
- Text zwischen den Formeln gibt es nicht.

## Bauen

`node plugins/formeln/bauen.mjs` schreibt `dist/` und `grader.js` aus `src/`. Von Hand wird in beiden nichts geändert.

| Datei             | Aufgabe                                         |
| ----------------- | ----------------------------------------------- |
| `src/app.js`      | Oberfläche: Rechenweg und Resultat              |
| `src/keyboard.js` | Eingeblendete Tasten                            |
| `src/answer.js`   | Form der Antwort und ihr Text                   |
| `src/parse.js`    | Liest LaTeX in einen Baum                       |
| `src/compare.js`  | Vergleicht zwei Formeln nach Form und nach Wert |
| `src/grade.js`    | Der Bewerter                                    |

## Lizenz

MIT, wie MathLive. Die Schriften von KaTeX stehen unter der SIL Open Font License 1.1. Beide Texte sind in `dist/LIZENZEN.txt`.

---

# Formulas and working

Students write formulas as on paper: fractions, roots, powers, indices. The working goes line by line, with the result below. They type on the keyboard or, on an iPad, on keys shown on the screen. It uses [MathLive](https://mathlive.io).

## Creating a task

Choose the plugin, adjust the settings, write the working and result in the preview and adopt them as the sample solution.

- **Working:** “Optional” (the result counts), “Required” (you always grade) or “None” (only a result field).
- **What is right:** “Same form as the solution” for simplifying, expanding and factoring: `2(x+1)` is then not `2x+2`, but order and multiplication dots do not count, and `x/2` is the same as `½x`. Anything else must look like the sample solution; you grade double fractions, `−(−x)`, `x^(-1)` for `1/x` or `x^(1/2)` for `√x`. “Anything equivalent” compares values at many points; with it, the copied question would also be right in “Simplify …”, so use it for equations, functions or derivatives. If the sample solution is solved, such as `x = 3`, the result must be too: `2x = 6` is not enough.
- **Deviation in percent:** for rounded numbers. Only applies if the result is a single number, with or without a unit.

## Typing

`/` makes a fraction, `^` a power, `_` an index, `sqrt` a root, `*` a multiplication dot, `log_2` a logarithm to base 2. The right arrow leaves a fraction or power, Enter starts a new line, ⧉ copies a line below. Write solution sets as `{1; 2}` or `1; 2`, points and vectors as `(1|2)` or `(1; 2)`, decimals with a point.

## Automatic grading

A result matching the sample solution gets full points, an empty answer none. The teacher grades everything else, including every wrong result and anything the grader does not understand for sure: a decimal comma, integrals, matrices, intervals, `±`. `x = 3` and `3` count as the same. With several unknowns, `x = 1; y = 2`, the names must be there. Letters stand alone: `ab` means a times b. Units are compared letter by letter and not converted.

For your own grading function, `data` holds LaTeX: `{ "steps": ["(x-2)(x-3)=0"], "result": "\\left\\lbrace2;3\\right\\rbrace" }`.

## Limits

At most 30 lines of 1000 characters of LaTeX each. There is no text between formulas.

## Building

`node plugins/formeln/bauen.mjs` writes `dist/` and `grader.js` from `src/`. Do not edit either by hand.

## License

MIT, like MathLive. The KaTeX fonts are under the SIL Open Font License 1.1. Both texts are in `dist/LIZENZEN.txt`.

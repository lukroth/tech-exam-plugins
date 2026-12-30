# Graphen und Konstruktionen

[English](#graphs-and-constructions)

Lernende zeichnen ins Koordinatensystem, von der Geraden bis zur Sinuskurve, oder konstruieren mit Zirkel und Lineal. Was von einem Punkt abhängt, bewegt sich mit ihm. Darunter steckt [JSXGraph](https://jsxgraph.org).

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen, Werkzeuge und Ausschnitt einstellen.
2. Gehört etwas zur Aufgabe, etwa ein Dreieck, es in der Vorschau zeichnen und als Vorgabe übernehmen. Lernende können es weder verschieben noch löschen.
3. Die Musterlösung zeichnen und übernehmen.

| Einstellung                    | Wirkung                                                                                            |
| ------------------------------ | -------------------------------------------------------------------------------------------------- |
| Werkzeuge                      | Graphen und Vektoren, Konstruktionen oder alles                                                    |
| Koordinatensystem zeigen       | Achsen und Gitter                                                                                  |
| x von, x bis, y von, y bis     | Der Ausschnitt. Bei Konstruktionen sind beide Achsen gleich lang geteilt, damit ein Kreis rund ist |
| Neue Punkte einrasten          | Auf ganze Zahlen, auf Halbe oder frei                                                              |
| Vorgegebene Funktionen         | Graphen im Hintergrund, eine Funktion je Zeile, siehe unten                                        |
| Bewertung                      | Von selbst oder durch dich                                                                         |
| Erlaubte Abweichung in Prozent | Von der Breite und Höhe des Ausschnitts: Reicht x von 0 bis 10, sind 2 Prozent 0.2                 |

**Vorgegebene Funktionen** schreibst du wie im Heft: `0.5x^2 - 2`, `f(x) = 2sin(pi*x)`, `e^(-x)`, `x(x-1)`, `|x|`. Es gibt `sin`, `cos`, `tan`, `arcsin`, `arccos`, `arctan`, `exp`, `ln`, `log` (Zehnerlogarithmus), `lg`, `sqrt` und `abs`, immer mit Klammern. Winkel sind im Bogenmass. Was das Plugin nicht versteht, meldet es unter der Zeichnung.

## Werkzeuge

| Werkzeug                                  | Antippen                                                       |
| ----------------------------------------- | -------------------------------------------------------------- |
| Punkt, Gerade, Strecke, Vektor            | Die Punkte                                                     |
| Parabel                                   | Scheitel, dann ein weiterer Punkt                              |
| Sinus                                     | Punkt auf der Mittellinie, dann nächster Hoch- oder Tiefpunkt  |
| Exponential                               | Zwei Punkte. Die Kurve nähert sich der x-Achse                 |
| Kurve von Hand                            | Beliebig viele Punkte. «Kurve fertig» beginnt eine neue        |
| Kreis                                     | Mittelpunkt, dann ein Punkt auf dem Kreis                      |
| Zirkel                                    | Zwei Punkte für den Radius, dann der Mittelpunkt               |
| Schnittpunkt                              | Die Stelle, wo sich zwei Geraden, Strecken oder Kreise treffen |
| Mittelpunkt, Mittelsenkrechte             | Zwei Punkte                                                    |
| Senkrechte, Parallele                     | Gerade oder Strecke, dann der Punkt                            |
| Winkelhalbierende                         | Punkt auf dem Schenkel, Scheitel, Punkt auf dem anderen        |
| Bewegen, Löschen, Rückgängig, Wiederholen |                                                                |

## Die automatische Bewertung

Verglichen wird, was am Schluss dasteht, nicht wie es entstand. Eine Gerade ist dieselbe, durch welche ihrer Punkte sie auch gezeichnet ist.

- Dasselbe wie in der Musterlösung und sonst nichts: volle Punkte.
- Nichts gezeichnet: keine Punkte.
- Alles andere bewertet die Lehrperson, auch eine Zeichnung mit etwas zu viel und jede Kurve von Hand.

Konstruktionen lassen verschiedene Wege zu, mit verschiedenen Hilfslinien. Stell die Bewertung dort auf «Du bewertest».

Für eine eigene Bewertungsfunktion steht in `data` die Liste der Objekte. Ein freier Punkt hat `x` und `y`, alles andere nennt in `of`, worauf es beruht:

```json
{
  "objects": [
    { "id": 1, "type": "point", "x": 0, "y": -1, "name": "A" },
    { "id": 2, "type": "point", "x": 1, "y": 1, "name": "B" },
    { "id": 3, "type": "line", "of": [1, 2] }
  ]
}
```

## Grenzen

- Höchstens 300 Objekte.
- Punkte, die auf einer Linie gleiten, gibt es nicht, ebenso wenig Schnittpunkte mit einer Parabel oder Sinuskurve.

## Bauen

`node plugins/graphen/bauen.mjs` schreibt `dist/` und `grader.js` aus `src/`. Von Hand wird in beiden nichts geändert.

| Datei             | Aufgabe                                            |
| ----------------- | -------------------------------------------------- |
| `src/app.js`      | Oberfläche und Zeichnen                            |
| `src/tools.js`    | Die Werkzeuge und was sie verlangen                |
| `src/model.js`    | Objekte hinzufügen, verschieben, löschen           |
| `src/geometry.js` | Wo jedes Objekt liegt, für Oberfläche und Bewerter |
| `src/outline.js`  | Formen als Linienzug                               |
| `src/function.js` | Liest vorgegebene Funktionen                       |
| `src/ticks.js`    | Runde Zahlen für die Achsen                        |
| `src/compare.js`  | Vergleicht zwei Zeichnungen                        |
| `src/answer.js`   | Die Zeichnung als Text                             |

## Lizenz

MIT. JSXGraph wird unter der MIT-Lizenz verwendet, siehe `dist/LIZENZEN.txt`.

---

# Graphs and constructions

Students draw in a coordinate system, from straight lines to sine curves, or construct with ruler and compass. Whatever depends on a point moves with it. It uses [JSXGraph](https://jsxgraph.org).

## Creating a task

Choose the plugin, then the tools and the visible section. If something belongs to the task, such as a triangle, draw it in the preview and adopt it as the starting point; students can neither move nor delete it. Then draw the sample solution and adopt it. New points can snap to whole numbers or halves. “Given functions” draws graphs in the background, one per line, such as `0.5x^2 - 2`, `2sin(pi*x)` or `e^(-x)`. Functions need parentheses, angles are in radians, `log` is to base 10.

## Automatic grading

What counts is what is there at the end, not how it was made. A line is the same whichever of its points it was drawn through. The same as the sample solution, within the allowed deviation in percent of the width and height shown, and nothing else gets full points, nothing drawn gets none. The teacher grades everything else, including a drawing with something extra and every freehand curve. Constructions can be done in different ways with different auxiliary lines: set the grading to “You grade” there.

For your own grading function, `data` is the list of objects; see the example above. A free point has `x` and `y`; everything else lists in `of` what it depends on.

## Limits

At most 300 objects. There are no points that slide along a line and no intersections with a parabola or sine curve.

## Building

`node plugins/graphen/bauen.mjs` writes `dist/` and `grader.js` from `src/`. Do not edit either by hand.

## License

MIT. JSXGraph is used under the MIT License, see `dist/LIZENZEN.txt`.

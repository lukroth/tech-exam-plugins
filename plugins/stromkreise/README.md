# Stromkreise

[English](#circuits)

Lernende bauen elektrische Schaltungen und messen darin. Der Simulator rechnet sofort mit: Ströme fliessen sichtbar, Lampen leuchten, Messgeräte zeigen Werte, Oszilloskope den Verlauf. Er heisst [CircuitJS1](https://github.com/pfalstad/circuitjs1) und stammt von Paul Falstad und Iain Sharp.

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen und die Einstellungen anpassen.
2. Gehört eine Schaltung zur Aufgabe, sie in der Vorschau bauen und als Vorgabe übernehmen. Lernende können alles daran ändern.
3. Eine Musterlösung bauen und übernehmen.

| Einstellung                  | Wirkung                                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Bauteile                     | Schulphysik: Quellen, Widerstände, Lampen, Schalter, Kondensatoren, Spulen, Dioden und Messgeräte. Alle: dazu Transistoren, Operationsverstärker, Gatter und vieles mehr |
| Ströme und Spannungen zeigen | Ausgeschaltet zeigen nur eingebaute Messgeräte Werte. So lässt sich nach Strömen und Spannungen fragen, ohne dass der Simulator sie verrät                               |

Lampen leuchten nach wenigen Sekunden, weil der Draht sich erst erwärmt. Schneller geht es mit dem Regler für die Simulationsgeschwindigkeit.

## Bedienen

- Bauteil aus der Leiste ziehen, oder antippen und auf der Fläche aufziehen.
- Mit der Maus anklicken, um Werte zu ändern. Mit dem Finger lange drücken und «Bearbeiten» wählen.
- Schalter antippen legt ihn um.
- Leitungen verbinden sich nur an ihren Enden.

## Bewertung

Die Lehrperson bewertet. Sie sieht die Schaltung laufen und kann Schalter umlegen, ohne die Antwort zu ändern.

Im Text der Antwort steht jedes Bauteil mit seinen Knoten und den Messwerten. Bauteile am selben Knoten sind verbunden. Die Werte sind die eines Augenblicks; bei Wechselstrom sagen sie darum wenig. Sind Ströme und Spannungen ausgeblendet, stehen statt der Messwerte die eingestellten Werte da, und nur Messgeräte nennen, was sie anzeigen.

Für eine eigene Bewertungsfunktion steht in `data.circuit` die Schaltung im XML-Format des Simulators:

```xml
<cir f="1" ts="0.00005" ic="20" cb="50" pb="50" vr="5" mts="5e-11">
  <v x="160 320 160 160" f="0" wf="0" maxv="9"/>
  <r x="160 160 160 320" f="0" r="100"/>
</cir>
```

`x` sind Anfang und Ende des Bauteils, `r` der Widerstand in Ohm, `maxv` die Spannung in Volt.

## Bauen

`node plugins/stromkreise/bauen.mjs` holt den Simulator von GitHub, bündelt ihn mit `src/` und schreibt `dist/`. Der Commit und die Prüfsumme seines Quelltexts stehen in `herkunft.json`. Für eine neue Version den Commit dort und in `LICENSE` ersetzen, mit `--neu` bauen und das Plugin durchspielen.

| Datei              | Aufgabe                          |
| ------------------ | -------------------------------- |
| `src/app.js`       | Verbindung zu tech-exam          |
| `src/simulator.js` | Alles, was den Simulator anfasst |
| `src/parts.js`     | Was Lernende benutzen dürfen     |
| `src/describe.js`  | Die Schaltung als Text           |

## Lizenz

GPL, Version 2 oder später, wie der Simulator. Fremde Teile und ihre Lizenzen stehen in [LICENSE](LICENSE).

---

# Circuits

Students build electric circuits and measure in them. The simulator calculates at once: currents flow visibly, lamps light up, meters show values, oscilloscopes the course. It is [CircuitJS1](https://github.com/pfalstad/circuitjs1) by Paul Falstad and Iain Sharp.

## Creating a task

Choose the plugin and adjust the settings. If a circuit belongs to the task, build it in the preview and adopt it as the starting point; students can change everything in it. Then build a sample solution and adopt it.

- **Parts**: school physics (sources, resistors, lamps, switches, capacitors, coils, diodes, meters), or everything including transistors, op-amps and gates.
- **Show currents and voltages**: switched off, only meters built into the circuit show values, so you can ask for currents and voltages without the simulator giving them away.

Lamps take a few seconds to light up because the filament has to warm up; the simulation speed slider makes it faster.

## Using it

Drag a part from the toolbar, or tap it and draw it on the canvas. Click a part to change its values; with a finger, press and hold and choose “Edit”. Tap a switch to flip it. Wires connect only at their ends.

## Grading

The teacher grades. They see the circuit running and can flip switches without changing the answer. The answer text lists every part with its nodes and measured values; parts at the same node are connected. The values are those of one moment and say little for alternating current. With currents and voltages hidden, the set values take the place of the measured ones, and only meters state what they show. For your own grading function, `data.circuit` holds the circuit in the simulator's XML format, see the example above.

## Building

`node plugins/stromkreise/bauen.mjs` fetches the simulator from GitHub, bundles it with `src/` and writes `dist/`. Its commit and the checksum of its source are in `herkunft.json`. For a new version, replace the commit there and in `LICENSE`, build with `--neu` and try the plugin.

## License

GPL, version 2 or later, like the simulator. Third-party parts and their licenses are listed in [LICENSE](LICENSE).

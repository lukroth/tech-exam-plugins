# Logikschaltungen

[English](#logic-circuits)

Lernende bauen eine Schaltung aus Gattern, Addierern, Flipflops und anderen Bausteinen und probieren sie gleich aus. Darunter steckt der [Logic Circuit Simulator](https://github.com/jppellet/logic-circuit-simulator), unverändert.

Den Simulator gibt es auf Englisch und Französisch. Wer tech-exam auf Französisch benutzt, bekommt ihn auf Französisch, alle anderen auf Englisch.

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen und die Einstellungen setzen.
2. Soll die Aufgabe mit einer Schaltung beginnen, diese in der Vorschau bauen und als Vorgabe übernehmen. Ebenso die Musterlösung.
3. Dürfen Lernende nur verdrahten oder nur Eingänge schalten, die Vorgabe zuerst mit «Bauen und verdrahten» erstellen und den Modus danach umstellen.

| Einstellung               | Wirkung                                                            |
| ------------------------- | ------------------------------------------------------------------ |
| Was Lernende tun können   | Bauen und verdrahten, nur verdrahten oder nur Eingänge schalten    |
| Gatter im Menü            | Alle, die üblichen sieben, nur NOT/AND/OR, nur NAND oder nur NOR   |
| Anzeigen und mehrere Bits | 7-Segment- und andere Anzeigen, Ampel, Ein- und Ausgänge mit 4 Bit |
| Rechnen                   | Halb- und Volladdierer, Vergleicher, ALU                           |
| Multiplexer und Decoder   | Multiplexer, Demultiplexer, Decoder                                |
| Speicher und Takt         | Taktgeber, Latches, Flipflops, Register, Zähler, RAM, ROM          |

Eingänge, Ausgänge und Beschriftungen stehen immer im Menü. Die Einstellungen beschränken, was Lernende hinzufügen und umwandeln, nicht die Vorgabe: Was darin steht, können sie bei «Bauen und verdrahten» kopieren. Bei «Nur verdrahten» lassen sich Bausteine verschieben, drehen und benennen, aber weder hinzufügen noch ändern oder löschen.

## Bedienung

- Einen Baustein aus dem Menü links auf die Fläche ziehen, von Anschluss zu Anschluss verbinden.
- Benennen: Zeiger auf den Baustein und Enter, oder das Kontextmenü (rechte Maustaste, auf dem Tablet lange drücken).
- Rückgängig mit Ctrl+Z, kopieren und einfügen mit Ctrl+C und Ctrl+V. Kopieren geht nur innerhalb des Editors, einfügen und gruppieren nur im Hauptschaltplan.
- Dateien öffnen, exportieren und teilen gibt es nicht.

## Die Antwort

Gespeichert wird der Schaltplan im Format des Simulators, dazu eine deutsche Liste aller Bausteine und Verbindungen. An ihr lässt sich die Antwort auch ohne Plugin lesen und korrigieren. Als vollständig gilt eine Antwort mit mindestens einer Verbindung, in der an keinem Gatter und keinem Ausgang ein Eingang offen ist.

Beim Ansehen einer Abgabe lassen sich die Eingänge schalten, um die Schaltung auszuprobieren. An der Abgabe ändert das nichts.

Eine Antwort darf 64 000 Zeichen lang sein, das reicht für einige hundert Bausteine. Ein grosser Speicherinhalt (RAM, ROM) braucht am meisten davon.

## Bauen

```bash
node plugins/logikschaltungen/bauen.mjs
```

Das Skript holt den Simulator beim Commit aus [`herkunft.json`](herkunft.json), baut ihn, holt das Stylesheet von Bootstrap dazu und vergleicht beides mit den Prüfsummen dort. Dann legt es alles mit den Dateien aus `src/` nach `dist/`. Von Hand wird in `dist/` nichts geändert.

| Datei               | Aufgabe                                                   |
| ------------------- | --------------------------------------------------------- |
| `src/adapt.js`      | Hält den Editor an die Einstellungen der Aufgabe          |
| `src/app.js`        | Startet den Simulator, lädt und meldet die Antwort        |
| `src/components.js` | Übersetzt die Einstellungen in das Menü des Simulators    |
| `src/describe.js`   | Schreibt den Schaltplan als Liste                         |
| `src/dialogs.js`    | Dialog in der Seite für alles, wonach der Simulator fragt |

## Lizenz

MIT. Die Urheber des Simulators, seines Vorgängers und der mitgelieferten Bibliotheken stehen in [`LICENSE`](LICENSE).

---

# Logic circuits

Students build a circuit from gates, adders, flip-flops and other components and try it out right away. It is based on the unmodified [Logic Circuit Simulator](https://github.com/jppellet/logic-circuit-simulator).

The simulator is available in English and French. Anyone using tech-exam in French gets the French version, everyone else the English one.

## Creating a task

1. Choose the plugin in the task and set its options.
2. If the task should begin with a circuit, build it in the preview and adopt it as the starting point. The same goes for the sample solution.
3. If students may only wire or only switch inputs, create the starting circuit with “Build and wire” first and change the mode afterwards.

| Setting                    | Effect                                                                |
| -------------------------- | --------------------------------------------------------------------- |
| What students can do       | Build and wire, wire only, or switch inputs only                      |
| Gates in the menu          | All, the usual seven, NOT/AND/OR only, NAND only or NOR only          |
| Displays and multiple bits | 7-segment and other displays, traffic light, 4-bit inputs and outputs |
| Arithmetic                 | Half and full adder, comparator, ALU                                  |
| Multiplexers and decoders  | Multiplexers, demultiplexers, decoders                                |
| Memory and clock           | Clock, latches, flip-flops, registers, counters, RAM, ROM             |

Inputs, outputs and labels are always in the menu. The settings restrict what students can add and convert, not the starting circuit: with “Build and wire”, they can copy whatever it contains. With “Wire only”, components can be moved, rotated and named, but not added, changed or deleted.

## Using the editor

- Drag a component from the menu on the left, then connect pin to pin.
- To name a component, point at it and press Enter, or use the context menu (right-click, or press and hold on a tablet).
- Undo with Ctrl+Z, copy and paste with Ctrl+C and Ctrl+V. Copying only works inside the editor, pasting and grouping only in the main circuit.
- Opening files, exporting and sharing are not available.

## The answer

The answer is the circuit in the simulator’s format, plus a list of all components and connections in German, so it can be read and graded without the plugin. An answer counts as complete if it has at least one connection and no gate or output has an open input.

When viewing a submission or the sample solution, you can switch inputs and change the circuit to try things out. The submission does not change, and tech-exam brings back the original at any time.

An answer may be up to 64,000 characters long, enough for a few hundred components. Large memory contents (RAM, ROM) take up the most space.

## Building

`node plugins/logikschaltungen/bauen.mjs` fetches the simulator at the commit in [`herkunft.json`](herkunft.json), builds it, adds the Bootstrap stylesheet, compares both with the checksums there and writes `dist/`. Do not edit `dist/` by hand.

## License

MIT. The authors of the simulator, its predecessor and all bundled libraries are listed in [`LICENSE`](LICENSE).

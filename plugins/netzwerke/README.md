# Netzwerke

[English](#networks)

Lernende zeichnen Computernetze oder stellen vorgegebene ein: PCs, Server, Switches und Router, IP-Adressen, Subnetzmasken, Gateways, Routen und DNS. Mit einem Ping oder einer Webseite probieren sie aus, ob es klappt.

## Eine Aufgabe erstellen

1. In der Aufgabe das Plugin wählen und die Einstellungen anpassen.
2. Gehört ein Netz zur Aufgabe, es in der Vorschau zeichnen und als Vorgabe übernehmen. Einstellen können Lernende daran alles. Löschen oder umbenennen können sie die Geräte nicht.
3. Das Netz fertig einstellen und als Musterlösung übernehmen.

| Einstellung                 | Wirkung                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| Geräte und Kabel hinzufügen | Ausgeschaltet stellen Lernende nur ein, was du vorgibst                                    |
| DNS und Webseiten           | Server liefern Webseiten und beantworten DNS-Anfragen                                      |
| Testen                      | Nicht möglich, nur ob es klappt, oder mit Begründung: bei welchem Gerät es woran scheitert |
| Bewertung                   | Von selbst, mit denselben Netzadressen oder mit freien, oder durch dich                    |

Für eine Aufgabe «Finde die Fehler» gibst du ein Netz mit Fehlern vor und wählst bei «Testen», wie viel Hilfe es gibt.

## Bedienen

- Gerät antippen und einstellen, ziehen verschiebt es.
- Kabel: nacheinander zwei Geräte antippen oder vom einen zum anderen ziehen.
- Löschen: Gerät oder Kabel antippen, dann ✕.
- Mit der Tastatur: Enter auf einem Werkzeug setzt ein Gerät an einen freien Platz, die Pfeiltasten verschieben es. Enter wählt ein Gerät oder Kabel aus, Delete löscht es.

Die Subnetzmaske geht als `255.255.255.0` oder `/24`. Rot ist, was keine Adresse ist. Ob sie passt, sagt die Farbe nicht.

## Die automatische Bewertung

Volle Punkte gibt es, wenn das Netz dasselbe leistet wie die Musterlösung:

- gleich viele Geräte jeder Art,
- PCs und Server mit denselben Namen,
- alles gleich verkabelt, auch die Switches und Router,
- jeder erreicht dieselben Geräte und dieselben Webseiten,
- bei «gleiche Netzadressen» liegen PCs, Server und die Anschlüsse der Router auch im selben Netz, mit derselben Maske.

Welche Adresse ein Gerät in seinem Netz hat, ist frei. Verlangst du bestimmte, etwa «der Router bekommt die erste», prüft das niemand von selbst. Nichts gezeichnet gibt keine Punkte, alles andere bewertet die Lehrperson.

Neue Geräte heissen in jeder Sprache gleich: `PC 1`, `Server 1`, `Switch 1`, `Router 1`. Wer sie umbenennen soll, braucht die Namen in der Aufgabe.

Für eine eigene Bewertungsfunktion steht in `data` das Netz, mit allen Adressen so, wie sie getippt wurden:

```json
{
  "devices": [
    { "id": 1, "type": "pc", "name": "PC 1", "x": 90, "y": 120, "ip": "10.0.0.5", "mask": "/24", "gateway": "10.0.0.1", "dns": "" },
    { "id": 2, "type": "router", "name": "Router 1", "x": 400, "y": 120, "ports": { "1": { "ip": "10.0.0.1", "mask": "/24" } }, "routes": [] }
  ],
  "cables": [{ "id": 1, "of": [1, 2] }]
}
```

Die Schlüssel in `ports` sind die Nummern der Kabel.

## Was das Modell weglässt

- Ein Ping kommt an oder nicht. MAC-Adressen, ARP, VLANs, DHCP, NAT und Firewalls gibt es nicht, IPv6 auch nicht.
- Ein PC und ein Server haben einen Anschluss, ein Router sechs, ein Switch 24.
- Höchstens 30 Geräte, je Router acht Routen und je Server acht DNS-Einträge.

## Bauen

`node plugins/netzwerke/bauen.mjs` schreibt `dist/` und `grader.js` aus `src/`. Von Hand wird in beiden nichts geändert.

| Datei            | Aufgabe                                            |
| ---------------- | -------------------------------------------------- |
| `src/app.js`     | Oberfläche                                         |
| `src/drawing.js` | Bilder der Geräte                                  |
| `src/model.js`   | Geräte und Kabel hinzufügen und löschen            |
| `src/network.js` | Was im Netz geschieht, für Oberfläche und Bewerter |
| `src/ip.js`      | Adressen und Masken                                |
| `src/answer.js`  | Das Netz als Text                                  |

## Lizenz

MIT. Das Plugin bringt keine fremden Bibliotheken mit.

---

# Networks

Students draw computer networks or configure given ones: PCs, servers, switches and routers, IP addresses, subnet masks, gateways, routes and DNS. A ping or a web page shows whether it works.

## Creating a task

Choose the plugin and adjust the settings. If a network belongs to the task, draw it in the preview and adopt it as the starting point; students can configure everything in it but neither delete nor rename its devices. Then finish the configuration and adopt it as the sample solution. For a “find the mistakes” task, provide a network with mistakes and choose under “Testing” how much help there is.

## Using it

Tap a device to configure it, drag to move it. For a cable, tap two devices or drag from one to the other. To delete, tap a device or cable, then ✕. With the keyboard, Enter on a tool puts a device in a free place and the arrow keys move it; Enter selects a device or cable, Delete removes it. Subnet masks can be `255.255.255.0` or `/24`.

## Automatic grading

Full points if the network does the same as the sample solution: the same number of devices of each type, PCs and servers with the same names, the same cabling including switches and routers, everyone reaches the same devices and web pages, and, with “same network addresses”, every PC, server and router port is in the same network with the same mask. Which address a device has within its network is up to the student. An empty answer gets none; the teacher grades everything else. New devices have the same names in every language.

For your own grading function, `data` holds the network with all addresses as typed; see the example above. The keys in `ports` are cable numbers.

## What the model leaves out

There are no MAC addresses, ARP, VLANs, DHCP, NAT, firewalls or IPv6. PCs and servers have one port, routers six, switches 24. At most 30 devices, eight routes per router and eight DNS records per server.

## Building

`node plugins/netzwerke/bauen.mjs` writes `dist/` and `grader.js` from `src/`. Do not edit either by hand.

## License

MIT. The plugin bundles no third-party libraries.

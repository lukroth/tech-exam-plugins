# Ein Plugin bauen

Ein Plugin ersetzt den Antwortbereich einer Aufgabe, sonst nichts. Titel, Aufgabenstellung, Zeit, Speichern und Abgabe bleiben bei tech-exam.

## In wenigen Minuten zum ersten Plugin

Du brauchst [Node](https://nodejs.org) 24 oder neuer und diesen Klon.

```bash
npm ci
cp -r vorlage ../mein-plugin
node werkzeug/pruefen.mjs ../mein-plugin
```

Ausprobieren lässt es sich noch nicht: Die Probe (`werkzeug/probe.mjs`) braucht die Adresse, von der tech-exam die Hilfsbibliothek ausliefert. Sie steht hier, sobald sich Plugins auf tech-exam.ch hinzufügen lassen.

Danach:

1. In `plugin.json` Kennung, Name, Beschreibung und Herausgeber eintragen ([alle Felder](plugin-json.md)), in `LICENSE` deinen Namen ergänzen.
2. Den Ordner in ein öffentliches Repo auf GitHub legen, als Ganzes oder als Unterordner.
3. In tech-exam unter «Einstellungen → Aufgabentypen und Plugins» auf «Plugin hinzufügen» gehen und die Adresse eintragen: `github.com/konto/name` oder `github.com/konto/name/tree/main/ordner`.

tech-exam baut nichts. Hat dein Plugin einen Bauschritt, committest du auch das Ergebnis in `dist/`.

## Was im Ordner liegt

| Datei             | Inhalt                                                                        |
| ----------------- | ----------------------------------------------------------------------------- |
| `plugin.json`     | Angaben zum Plugin                                                            |
| `LICENSE`         | Der Text der Lizenz, die `plugin.json` nennt                                  |
| `dist/index.html` | Die Seite, die startet. Alles andere in `dist/` lädt sie mit relativen Pfaden |

Das erste Skript in `dist/index.html` ist immer die Hilfsbibliothek, ohne `async`, `defer` oder `type="module"`. Sonst nimmt tech-exam das Plugin nicht an.

```html
<script src="/_runtime/v1/techexam.js"></script>
```

Die `1` darin ist die Zahl aus `"schnittstelle"` in `plugin.json`.

## Mit tech-exam sprechen

Die Hilfsbibliothek stellt `window.TechExam` bereit. Alle Typen stehen in [`schnittstelle.d.ts`](../schnittstelle/schnittstelle.d.ts); für Plugins zählen `TechExamApi`, `TechExamContext` und `EditorAnswer`.

```js
const { TechExam } = window;

TechExam.onInit(({ settings, answer, starter, mode, readOnly, locale }) => {
  editor.load(answer ?? starter?.data ?? null);
  editor.lock(readOnly);
});
TechExam.onReadOnly(readOnly => editor.lock(readOnly));
```

| In `onInit` | Bedeutung                                                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `settings`  | Die Einstellungen der Aufgabe, ein Wert zu jedem Feld aus `plugin.json`                                                       |
| `answer`    | Die gespeicherte Antwort: genau das `data` aus `saveAnswer`. `null`: noch keine                                               |
| `starter`   | Womit die Aufgabe beginnt, als `{ data, text }`. Gilt nur, solange `answer` `null` ist                                        |
| `mode`      | `exam`: Lernende arbeiten. `preview`: Die Lehrperson probiert aus. `review`: Abgabe ansehen. `solution`: Musterlösung ansehen |
| `readOnly`  | Eingaben sind gesperrt. Ändert sich im Lauf, dann kommt `onReadOnly`                                                          |
| `locale`    | Sprache der Oberfläche: `de`, `en`, `fr` oder `it`                                                                            |

Sperre die Eingabe, wenn `readOnly` gilt: So glaubt nach dem Ende niemand, es zähle noch, und beim Korrigieren verändert niemand aus Versehen, was zu sehen ist. Die Abgabe selbst schützt tech-exam: Nach dem Ende nimmt es nichts mehr an. Lässt sich dein Editor nicht sperren, läuft er trotzdem.

Vorgabe und Musterlösung entstehen im Plugin selbst: Die Lehrperson arbeitet in der Vorschau und übernimmt den Stand. Du musst dafür nichts tun.

Die Höhe richtet sich nach dem Inhalt. Hat er selbst keine, etwa eine Zeichenfläche, gib ihm im CSS eine feste. `onFullscreen` sagt, wann das Plugin den ganzen Bildschirm füllt.

## Die Antwort

```js
TechExam.saveAnswer(data, { text, complete });
```

- **`data`** versteht nur dein Plugin: alles, was sich als JSON schreiben lässt. Damit muss es den Stand ganz wiederherstellen.
- **`text`** ist dieselbe Antwort, wie ein Mensch sie liest. Er steht beim Korrigieren, im Ausdruck und überall dort, wo das Plugin gerade nicht läuft. Schreib ihn so, dass sich allein damit korrigieren lässt.
- **`complete`** sagt, ob die Aufgabe fertig aussieht. Weisst du es nicht, lass es weg.

Melde die Antwort bei jeder Änderung, immer als Ganzes. Hat jemand alles gelöscht, sind das `data: null` und `text: ''`. Nur geladen oder angeschaut ist keine Änderung: Dann nichts melden.

Eine Antwort darf 64 000 Zeichen lang sein, `text` davon höchstens 20 000. Eine grössere übernimmt tech-exam nicht und behält die letzte davor; die Lernenden sehen einen Hinweis.

### Verzögert speichern

Bei einem Textfeld oder einer Zeichnung meldest du erst nach einer kurzen Pause, sonst entsteht bei jedem Zeichen eine Antwort. Damit vor der Abgabe nichts fehlt, fragt tech-exam nach dem Stand von jetzt:

```js
let timer;
editor.onChange(() => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const { data, ...options } = currentAnswer();
    TechExam.saveAnswer(data, options);
  }, 400);
});

TechExam.onRequestAnswer(currentAnswer); // gibt { data, text, complete } zurück
```

Die Funktion antwortet sofort, ein Promise gilt nicht. Sie kommt auch dann noch dran, wenn die Eingabe schon gesperrt ist.

## Was für ein Plugin gilt

- **Speichern geht nur mit `saveAnswer`.** `localStorage`, `sessionStorage` und Cookies lassen sich benutzen, damit bestehende Editoren laufen, sind nach dem Neuladen aber leer. `indexedDB` gibt es nicht.
- **Es lädt nur seine eigenen Dateien und von den Servern in `plugin.json`.** Schriften und Bibliotheken von einem CDN legst du in `dist/` oder nennst den Server.
- **Lade beim Start alles, was du brauchst.** In einer Prüfung kann das Netz ausfallen.
- **Es öffnet kein Fenster und keinen Dialog des Browsers** (`alert`, `confirm`, `prompt`), bettet keine weiteren Seiten ein, verlässt seine Seite nicht und startet keinen Download. Auf `navigator.clipboard` ist kein Verlass. Kamera, Mikrofon und Standort gibt es nicht.
- **Es schickt keine Formulare ab, und auf `submit` ist kein Verlass.** Nimm einen Knopf mit `type="button"` und `click`.
- **Einen Worker startest du aus einem `Blob`**, als klassisches Skript ohne `type: 'module'`. Eigene Dateien holt er mit `importScripts` und ganzer Adresse (`new URL('datei.js', document.baseURI)`). Weitere Worker startet er keine. Daten schickst du ihm als `ArrayBuffer`, nicht als `Blob` oder Blob-Adresse, und WebAssembly übersetzt er selbst. Einen `SharedWorker` gibt es nicht. So läuft es auf allen Geräten.
- **Verlass dich nicht auf `SharedArrayBuffer`.** Im Safe Exam Browser gibt es ihn unter Windows und auf dem iPad, auf dem Mac nicht, und auch das nur mit `needsSharedMemory: true`. Service Worker gibt es nirgends. Wer damit einen Worker anhält, bis jemand etwas eingibt (`Atomics.wait`, etwa für `input()` in Python), braucht darum einen zweiten Weg: die Eingaben vor dem Start abfragen oder das Programm so übersetzen, dass es asynchron auf eine Nachricht wartet. Ob er da ist, sagt `typeof SharedArrayBuffer`. Geht es gar nicht ohne, schreib in die `description`, dass das Plugin auf dem Mac nicht läuft: tech-exam sagt es den Lehrpersonen nicht.
- **Es erfährt nichts über die Person**: weder Namen noch Prüfung noch Punkte.
- **Es läuft auf dem Tablet**, mit dem Finger und der Bildschirmtastatur, und lässt sich mit der Tastatur bedienen.

Die Probe auf deinem Rechner ist nachsichtiger als tech-exam. Ob sich dein Plugin an alles hält, zeigt sich, wenn du es in tech-exam hinzufügst und dort in einer Aufgabe und einer Prüfung ausprobierst.

## Andere Server

Ohne Netz ist ein Plugin am einfachsten: für die Klasse mit schwachem WLAN und für die Schule, die es zulassen soll. Braucht es doch einen Server, nennt `plugin.json` ihn mit Zweck, und auch, ob Antworten dorthin gehen ([`network`](plugin-json.md#network)). Lehrperson und Lernende sehen diese Angaben.

## Was Lehrpersonen, Lernende und Schulen sehen

- **Lehrpersonen** sehen vor dem Hinzufügen das GitHub-Konto, aus dem das Plugin kommt, dazu deine Angaben zu Herausgeber, Lizenz und Netz. Ausprobieren können sie es danach in der Vorschau einer Aufgabe.
- **Lernende** lesen vor der Prüfung, dass ein externer Editor vorkommt, wie er heisst, von welchem Konto er stammt und von welchen Servern er lädt, und dass er ihre Antworten auf seine Aufgaben sehen und verschicken kann.
- **Schulen** können alle Plugins zulassen, nur geprüfte, nur bestimmte oder keine.

Korrigiert wird von Hand, mit deinem Plugin in der Ansicht `review` und dem `text` daneben.

**Geprüft** heisst: tech-exam hat genau dieses Paket angeschaut und [ins Verzeichnis aufgenommen](einreichen.md). Für jede neue Version braucht es das wieder.

## Eine neue Version

Zähl `version` in `plugin.json` hoch und bring den Stand auf den Haupt-Branch. Lehrpersonen finden ihn mit «Nach neuer Version suchen» und entscheiden selbst, ob sie wechseln. Bestehende Aufgaben behalten ihre Version, auch wenn du im Repo etwas änderst. Antworten älterer Versionen sollte dein Plugin trotzdem noch lesen: Wechselt eine Aufgabe die Version, kommen ihre Vorgabe und ihre Musterlösung mit.

## Wie lange eine Schnittstelle gilt

`"schnittstelle": 1` ist eine ganze Zahl und hat mit der Version deines Plugins nichts zu tun. Kommt etwas dazu, bleibt die Zahl; dein Plugin läuft weiter, ohne dass du etwas tust. Eine neue Zahl gibt es nur, wenn etwas wegfällt oder anders gemeint ist. Dann laufen alte und neue nebeneinander, und eine alte geht in Stufen:

| Stufe       | Was noch geht                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Aktuell     | Alles                                                                                                                               |
| Angekündigt | Alles läuft weiter, neu hinzufügen lässt sich das Plugin nicht mehr. Wer es benutzt, sieht das Datum; hier steht, was zu ändern ist |
| Ausgelaufen | Keine neuen Prüfungen mehr. Abgaben bleiben lesbar, mit ihrem `text`                                                                |

Zwischen Ankündigung und Ende liegt mindestens ein ganzes Schuljahr. Solange dieses Repo eine Vorabversion ist, kann sich auch die `1` noch ändern.

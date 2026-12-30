# Ein Plugin bauen

Ein Plugin ersetzt den Antwortbereich einer Aufgabe, sonst nichts. Titel, Aufgabenstellung, Zeit, Speichern und Abgabe bleiben bei tech-exam.

## In wenigen Minuten zum ersten Plugin

Du brauchst [Node](https://nodejs.org) 24 oder neuer und diesen Klon.

```bash
npm ci
cp -r vorlage ../mein-plugin
node werkzeug/pruefen.mjs ../mein-plugin
node werkzeug/probe.mjs ../mein-plugin
```

`pruefen.mjs` prüft die Dateien. `probe.mjs` öffnet die Probe unter `http://localhost:4173`: Dort läuft dein Plugin mit Einstellungen, Ansicht und Sprache nach Wahl, und du siehst, was es speichert.

Danach:

1. In `plugin.json` Kennung, Name, Beschreibung und Herausgeber eintragen ([alle Felder](plugin-json.md)), in `LICENSE` deinen Namen ergänzen. Speichert dein Editor andere Daten als die Vorlage, brauchst du auch eine eigene [Beispielaufgabe](#die-beispielaufgabe) und einen eigenen [Bewerter](#automatisch-bewerten) oder keinen.
2. Den Ordner in ein öffentliches Repo auf GitHub legen, als Ganzes oder als Unterordner.
3. In tech-exam unter «Einstellungen → Aufgabentypen und Plugins» auf «Plugin hinzufügen» gehen und die Adresse eintragen: `github.com/konto/name` oder `github.com/konto/name/tree/main/ordner`.

tech-exam baut nichts. Hat dein Plugin einen Bauschritt, committest du auch das Ergebnis in `dist/`.

## Was im Ordner liegt

| Datei             | Inhalt                                                                        |
| ----------------- | ----------------------------------------------------------------------------- |
| `plugin.json`     | Angaben zum Plugin                                                            |
| `LICENSE`         | Der Text der Lizenz, die `plugin.json` nennt                                  |
| `dist/index.html` | Die Seite, die startet. Alles andere in `dist/` lädt sie mit relativen Pfaden |
| `grader.js`       | Nur wenn dein Plugin [selbst bewertet](#automatisch-bewerten)                 |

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

| In `onInit` | Bedeutung                                                                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `settings`  | Die Einstellungen der Aufgabe, ein Wert zu jedem Feld aus `plugin.json`                                                                           |
| `answer`    | Die gespeicherte Antwort: genau das `data` aus `saveAnswer`. `null`: noch keine                                                                   |
| `starter`   | Womit die Aufgabe beginnt, als `{ data, text }`. Gilt nur, solange `answer` `null` ist                                                            |
| `mode`      | `exam`: Lernende arbeiten. `preview`: Die Lehrperson probiert aus. `review`: Abgabe ansehen und ausprobieren. `solution`: ebenso die Musterlösung |
| `readOnly`  | Eingaben sind gesperrt. Ändert sich im Lauf, dann kommt `onReadOnly`                                                                              |
| `locale`    | Sprache der Oberfläche: `de`, `en`, `fr` oder `it`                                                                                                |

Sperre die Eingabe, wenn `readOnly` gilt: So glaubt nach dem Ende niemand, es zähle noch. Die Abgabe selbst schützt tech-exam: Nach dem Ende nimmt es nichts mehr an. Lässt sich dein Editor nicht sperren, läuft er trotzdem.

Sperre nur nach `readOnly`, nicht nach `mode`: Eine Abgabe (`review`) und die Musterlösung (`solution`) sollen sich verändern und ausführen lassen. So findet die Lehrperson beim Korrigieren heraus, was falsch ist, und Lernende probieren mit ihrer korrigierten Abgabe weiter. Melde Änderungen auch dort mit `saveAnswer`. Gespeichert werden sie nicht, aber tech-exam sieht daran, dass nicht mehr das Original dasteht, und bietet an, es zurückzuholen.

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

## Die Beispielaufgabe

Jedes Plugin bringt unter [`examples`](plugin-json.md#examples) in `plugin.json` mindestens eine fertige Aufgabe mit, samt Lösung. Ohne sie nimmt tech-exam es nicht an. Lehrpersonen übernehmen sie in ihre Fragensammlung und sehen so, was sich mit deinem Plugin machen lässt.

1. **Ersetze das Beispiel der Vorlage**, sobald dein Editor andere Daten speichert. Was in `data` steht, versteht nur dein Plugin: Weder das Werkzeug hier noch tech-exam merken, wenn es nicht mehr passt.
2. Bau in der Probe zuerst den Anfangsstand, dann die Lösung, und kopiere beide nach `starter` und `solution`. Unten rechts steht die Antwort in genau dieser Form. Beginnt die Aufgabe leer, bleibt `starter` `null`. Lade danach die Seite neu und schau dir beides mit «Beispiel laden» an.
3. Hast du das Plugin in tech-exam hinzugefügt, übernimm das Beispiel in die Fragensammlung, öffne es und drück bei der Musterlösung «Im Plugin zeigen». Bewertet dein Plugin selbst, drückst du danach «Jetzt bewerten»: **Es muss die volle Punktzahl geben.**

Einstellungen und Anfangsstand einer Aufgabe können Lernende einsehen, schreib also keine Lösung hinein. Das Beispiel selbst ist samt Lösung öffentlich, es liegt ja in deinem Repo.

## Automatisch bewerten

Von sich aus bewertet tech-exam die Antworten eines Plugins nicht, das macht die Lehrperson. Dein Plugin kann es übernehmen: mit `"grader": true` in `plugin.json` und einer Datei `grader.js` daneben. Sie läuft von selbst nach der Abgabe. Die der Vorlage vergleicht mit der Musterlösung:

```js
function grade(seed, answer, params, maxPoints) {
  const { key } = params;
  if (answer === null || key === null) return { manual: true };
  return normalized(answer.text) === normalized(key.text) ? { points: maxPoints } : { manual: true };
}
```

| Argument          | Inhalt                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------- |
| `seed`            | Für Plugins ohne Bedeutung, immer `0`                                                  |
| `answer`          | Das `data` der Abgabe. `null`: nichts eingegeben                                       |
| `params.key`      | Das `data` der Musterlösung. `null`: Die Lehrperson hat in deinem Plugin keine gemacht |
| `params.settings` | Die Einstellungen der Aufgabe                                                          |
| `params.text`     | Der `text` der Abgabe                                                                  |
| `maxPoints`       | Die Höchstpunktzahl der Aufgabe                                                        |

Zurück kommt entweder `{ points }` oder `{ manual: true }`. Mit `manual` überlässt du die Abgabe der Lehrperson. Beides lässt sich ergänzen:

- `feedback`: ein Text für die Lernenden.
- `details`: Teilpunkte wie `{ uebertrag: { points: 0, max: 1 } }`. Sie erscheinen nur in der Statistik der Lehrperson.

Darauf kommt es an:

- **In `feedback` gehört keine Lösung.** Die Lernenden lesen es.
- **Gib nur Punkte, wo du sicher bist**, sonst `{ manual: true }`. Dein Code ist öffentlich: Wer ihn liest, weiss, was er durchgehen lässt.
- **Werte `answer` aus, nicht `params.text`.** Beides kommt vom Gerät der Lernenden, und der Text muss nicht zu den Daten passen.
- `grader.js` ist ein gewöhnliches Skript ohne `import` und `export`. Es läuft auf dem Server, ohne Netz und ohne das, was nur ein Browser kennt, und hat 1,5 Sekunden Zeit. Die Funktion antwortet sofort, ein Promise gilt nicht.
- **Node und der Browser rechnen nicht in allem gleich wie der Server.** `Intl` gibt es dort nicht, und `localeCompare` und `toLocaleString` beachten weder Sprache noch Optionen, ohne Fehlermeldung. Vergleich Texte wie die Vorlage, mit `trim()` und `toLowerCase()`.
- Scheitert sie oder braucht sie zu lange, bleibt die Abgabe ohne Punkte, und die Lehrperson bewertet sie. Ändern kann sie die Punkte immer.

**Ausprobieren** geht in tech-exam, ohne das Plugin jedes Mal neu zu holen: Füg den Inhalt von `grader.js` in einer Aufgabe mit deinem Plugin als Bewertungsfunktion ein und drück in der Vorschau «Jetzt bewerten». Dort steht auch, was die Funktion bekommen hat.

### Eigener Code der Lehrperson

Lehrpersonen können an jeder Aufgabe eine eigene Bewertungsfunktion mit denselben Argumenten schreiben, auch wenn dein Plugin keine hat. Sie gilt dann anstelle von deiner. Dafür müssen sie wissen, was in `data` steht: Beschreib es in deinem README.

So prüft eine Aufgabe mit den [Logikschaltungen](../plugins/logikschaltungen), ob nur NAND-Gatter vorkommen und höchstens vier:

```js
// Zählt nicht als Gatter: Ein- und Ausgänge, Verbindungspunkte, Beschriftungen, Rahmen.
const FREE = ['in', 'out', 'pass', 'label', 'rect'];
const MAX_GATES = 4;

function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { manual: true };
  const components = Object.values(answer.components ?? {});
  // Lernende können Bausteine zu einem eigenen zusammenfassen. Was darin steckt, steht in `answer.defs`.
  if (components.some(({ type }) => type.startsWith('custom-'))) return { manual: true };
  const gates = components.filter(({ type }) => !FREE.includes(type));
  const problems = [];
  if (gates.some(({ type }) => type !== 'nand')) problems.push('Erlaubt sind nur NAND-Gatter.');
  if (gates.length > MAX_GATES) problems.push(`Erlaubt sind ${MAX_GATES} Gatter, es sind ${gates.length}.`);
  if (problems.length > 0) return { points: 0, feedback: problems.join(' ') };
  // Ob die Schaltung auch das Richtige tut, prüft dieser Code nicht.
  return { manual: true };
}
```

## Was für ein Plugin gilt

- **Speichern geht nur mit `saveAnswer`.** `localStorage`, `sessionStorage` und Cookies lassen sich benutzen, damit bestehende Editoren laufen, sind nach dem Neuladen aber leer. `indexedDB` gibt es nicht.
- **Es lädt nur seine eigenen Dateien und von den Servern in `plugin.json`.** Schriften und Bibliotheken von einem CDN legst du in `dist/` oder nennst den Server.
- **Lade beim Start alles, was du brauchst.** In einer Prüfung kann das Netz ausfallen.
- **Es öffnet kein Fenster und keinen Dialog des Browsers** (`alert`, `confirm`, `prompt`), bettet keine weiteren Seiten ein, verlässt seine Seite nicht und startet keinen Download. Auf `navigator.clipboard` ist kein Verlass. Kamera, Mikrofon und Standort gibt es nicht.
- **Es schickt keine Formulare ab, und auf `submit` ist kein Verlass.** Nimm einen Knopf mit `type="button"` und `click`.
- **Einen Worker startest du aus einem `Blob`**, als klassisches Skript ohne `type: 'module'`. Eigene Dateien holt er mit `importScripts` und ganzer Adresse (`new URL('datei.js', document.baseURI)`). Die Blob-Adresse widerrufst du frühestens, wenn seine erste Nachricht da ist: Der ältere Browser im Safe Exam Browser 3.8 für Windows (Chrome 121) startet ihn sonst nicht. Weitere Worker startet er keine. Daten schickst du ihm als `ArrayBuffer`, nicht als `Blob` oder Blob-Adresse, und WebAssembly übersetzt er selbst. Einen `SharedWorker` gibt es nicht. So läuft es auf allen Geräten.
- **Verlass dich nicht auf `SharedArrayBuffer`.** Im Safe Exam Browser gibt es ihn unter Windows und auf dem iPad, auf dem Mac nicht, und auch das nur mit `needsSharedMemory: true`. Service Worker gibt es nirgends. Wer damit einen Worker anhält, bis jemand etwas eingibt (`Atomics.wait`, etwa für `input()` in Python), braucht darum einen zweiten Weg: die Eingaben vor dem Start abfragen oder das Programm so übersetzen, dass es asynchron auf eine Nachricht wartet. Ob er da ist, sagt `typeof SharedArrayBuffer`. Geht es gar nicht ohne, schreib in die `description`, dass das Plugin auf dem Mac nicht läuft: tech-exam sagt es den Lehrpersonen nicht.
- **Es erfährt nichts über die Person**: weder Namen noch Prüfung noch Punkte.
- **Es läuft auf dem Tablet**, mit dem Finger und der Bildschirmtastatur, und lässt sich mit der Tastatur bedienen.

Die Probe auf deinem Rechner ist nachsichtiger als tech-exam. Ob sich dein Plugin an alles hält, zeigt sich, wenn du es in tech-exam hinzufügst und dort in einer Aufgabe und einer Prüfung ausprobierst.

## Andere Server

Ohne Netz ist ein Plugin am einfachsten: für die Klasse mit schwachem WLAN und für die Schule, die es zulassen soll. Braucht es doch einen Server, nennt `plugin.json` ihn mit Zweck, und auch, ob Antworten dorthin gehen ([`network`](plugin-json.md#network)). Lehrperson und Lernende sehen diese Angaben.

## Was Lehrpersonen, Lernende und Schulen sehen

- **Lehrpersonen** sehen vor dem Hinzufügen das GitHub-Konto, aus dem das Plugin kommt, dazu deine Angaben zu Herausgeber, Lizenz und Netz. Danach übernehmen sie deine Beispielaufgabe in ihre Fragensammlung oder probieren es in der Vorschau einer eigenen Aufgabe aus.
- **Lernende** lesen vor der Prüfung, dass ein externer Editor vorkommt, wie er heisst, von welchem Konto er stammt und von welchen Servern er lädt, und dass er ihre Antworten auf seine Aufgaben sehen und verschicken kann.
- **Schulen** können alle Plugins zulassen, nur geprüfte, nur bestimmte oder keine.

Korrigiert wird mit deinem Plugin in der Ansicht `review` und dem `text` darunter. Dieselbe Ansicht sehen Lernende, wenn sie ihre Ergebnisse zurückbekommen. Bewertet [dein Plugin](#automatisch-bewerten) oder eigener Code der Lehrperson, stehen die Punkte schon da.

**Geprüft** heisst: tech-exam hat genau dieses Paket angeschaut und [ins Verzeichnis aufgenommen](einreichen.md). Für jede neue Version braucht es das wieder.

## Eine neue Version

Zähl `version` in `plugin.json` hoch und bring den Stand auf den Haupt-Branch. Lehrpersonen finden ihn mit «Nach neuer Version suchen» und entscheiden selbst, ob sie wechseln. Bestehende Aufgaben behalten ihre Version, auch wenn du im Repo etwas änderst. Antworten älterer Versionen sollte dein Plugin trotzdem noch lesen: Wechselt eine Aufgabe die Version, kommen ihre Vorgabe und ihre Musterlösung mit. Ändert sich, was du speicherst, zieh auch die Beispielaufgabe nach.

## Wie lange eine Schnittstelle gilt

`"schnittstelle": 1` ist eine ganze Zahl und hat mit der Version deines Plugins nichts zu tun. Kommt etwas dazu, bleibt die Zahl; dein Plugin läuft weiter, ohne dass du etwas tust. Eine neue Zahl gibt es nur, wenn etwas wegfällt oder anders gemeint ist. Dann laufen alte und neue nebeneinander, und eine alte geht in Stufen:

| Stufe       | Was noch geht                                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Aktuell     | Alles                                                                                                                               |
| Angekündigt | Alles läuft weiter, neu hinzufügen lässt sich das Plugin nicht mehr. Wer es benutzt, sieht das Datum; hier steht, was zu ändern ist |
| Ausgelaufen | Keine neuen Prüfungen mehr. Abgaben bleiben lesbar, mit ihrem `text`                                                                |

Zwischen Ankündigung und Ende liegt mindestens ein ganzes Schuljahr.

# Ein Plugin einreichen

Hinzufügen lässt sich in tech-exam jedes Plugin, auch ohne Eintrag hier. Steht es im [Verzeichnis](../verzeichnis), ist es dort als geprüft bezeichnet und wird allen Lehrpersonen angeboten. Manche Schulen lassen nur geprüfte zu.

## Dein Plugin liegt in deinem Repo

1. Füg es in tech-exam hinzu und probier es in einer Aufgabe und einer Prüfung aus. Übernimm auch deine Beispielaufgabe und prüf sie, wie es in der [Anleitung](anleitung.md#die-beispielaufgabe) steht. Was tech-exam nicht annimmt, kommt auch nicht ins Verzeichnis.
2. Schreib den Eintrag in deinem Fork dieses Repos:

   ```bash
   npm ci
   node werkzeug/verzeichnis.mjs --neu konto/name/ordner
   ```

   Das Werkzeug holt den Haupt-Branch von GitHub, prüft das Paket, rechnet die Prüfsumme aus und schreibt `verzeichnis/<id>.json`. Mit `--stand` nimmst du ein Tag oder einen Commit, zu dem in deinem Repo ein Branch oder Tag führt.

3. Mach einen Pull Request mit dieser einen Datei auf. Schreib dazu, was das Plugin kann und wofür es andere Server braucht.

Dann schaut sich jemand den Code an: ob er zu den Angaben in `plugin.json` passt, vor allem zu Servern und Antworten, und ob Lizenz und Urheber stimmen. Auch die Beispielaufgabe gehört dazu und, wenn das Plugin selbst bewertet, `grader.js`: Verrät `feedback` die Lösung, kommt es nicht ins Verzeichnis. Mit dem Merge ist der Eintrag freigegeben, und tech-exam übernimmt ihn in der Regel in der Nacht darauf.

Geprüft ist genau ein Paket, erkannt an seiner Prüfsumme. Eine Garantie ist das nicht: Verantwortlich für dein Plugin bleibst du.

### Eine neue Version

Derselbe Befehl überschreibt den Eintrag, dann ein neuer Pull Request. Ein Eintrag gilt für eine Version: Sobald tech-exam die neue übernommen hat, ist nur noch sie geprüft. Bestehende Aufgaben mit der alten laufen weiter.

### Ein Eintrag geht weg

Mit einem Pull Request, der die Datei löscht. Das Plugin bleibt bei allen, die es schon haben, gilt aber nicht mehr als geprüft.

## Ein Plugin in diesem Repo

Unter `plugins/<name>/` liegt ein Plugin, wenn es einen bestehenden Editor einbindet, dessen Repo keine `plugin.json` aufnehmen soll, oder wenn tech-exam es selbst schreibt. Die Lizenz des Editors muss das erlauben; `LICENSE` nennt seine Urheber und die aller mitgelieferten Bibliotheken, `README.md` die Quelle samt Commit. Entsteht `dist/` aus einem Bau, gehört ein `bauen.mjs` dazu, das ohne Argumente bei jedem Lauf dasselbe `dist/` schreibt. Die CI baut es nach und vergleicht.

Das braucht zwei Pull Requests, denn ein Eintrag nennt einen Commit, den es erst nach dem Merge gibt:

1. das Plugin,
2. danach der Eintrag: `node werkzeug/verzeichnis.mjs --neu lukroth/tech-exam-plugins/plugins/<name>`.

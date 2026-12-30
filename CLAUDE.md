# tech-exam-plugins

Was hier hineingehört:

- `plugins/<name>/`: Plugins für tech-exam, je mit `plugin.json`, `LICENSE`, `README.md` (Deutsch und Englisch) und dem fertigen `dist/`. `plugin.json` bringt mindestens eine fertige Beispielaufgabe mit, gebaut in der Probe. Entsteht `dist/` aus einem Bau, liegt der Quelltext in `src/`, und `bauen.mjs` baut es bei jedem Lauf gleich.
- `gemeinsam/`: was sich Plugins hier teilen. `bauen.mjs` baut `dist/` mit den Bibliotheken aus `src/package-lock.json`, `plugin/` enthält Bausteine für den Browser (starten, melden, sperren). Ändert sich etwas darin, alle Plugins neu bauen, die es benutzen.
- `vorlage/`: das kleinste Plugin zum Kopieren, ohne Bauschritt.
- `docs/`: die Anleitung für alle, die ein Plugin schreiben. Ändert sich etwas, zieht `docs/en.md` mit.
- `verzeichnis/`: ein Eintrag je geprüftem Plugin, geschrieben mit `node werkzeug/verzeichnis.mjs --neu`. Als `.json` liegen dort nur Einträge.
- `werkzeug/`: prüfen und ausprobieren. Die Regeln kommen aus `schnittstelle/`.
- `schnittstelle/`: erzeugt in tech-exam und von dort kopiert, hier nie von Hand geändert.

Deutsch in Schweizer Schreibweise, ohne ß. Vor dem Push `npm run format` und `npm test`.

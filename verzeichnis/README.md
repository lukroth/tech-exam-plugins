# Verzeichnis

Die Plugins, die tech-exam geprüft hat, eine Datei je Plugin: `<id>.json`, nach der `id` in seiner `plugin.json`. Wie ein Eintrag entsteht: [einreichen](../docs/einreichen.md).

| Feld            | Bedeutung                                                                                                                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `repo`          | Repo auf GitHub, `konto/name`, klein geschrieben                                                                                                                     |
| `path`          | Ordner des Plugins im Repo, leer für die Wurzel                                                                                                                      |
| `commit`        | Commit, der angesehen wurde                                                                                                                                          |
| `packageSha256` | Prüfsumme des Pakets. «Geprüft» ist nur ein Paket mit genau dieser Summe                                                                                             |
| `case`          | `A`: läuft ganz im Browser. `B`: lädt von anderen Servern, schickt nach eigener Angabe keine Antworten dorthin. `C`: schickt nach eigener Angabe Antworten an Server |
| `reviewedAt`    | Tag der Prüfung                                                                                                                                                      |
| `note`          | Bemerkung, darf leer sein                                                                                                                                            |

In diesem Ordner liegt als `.json` nichts anderes.

# tech-exam-plugins

[English](docs/en.md)

[tech-exam.ch](https://tech-exam.ch) ist eine Plattform für Prüfungen in der Schule. Ein Plugin bringt einen weiteren Editor dafür mit: Lernende lösen die Aufgabe darin, und tech-exam speichert die Antwort, sperrt nach der Abgabe und zeigt sie der Lehrperson zum Korrigieren.

Ein Plugin ist eine kleine Webseite mit einer Datei `plugin.json`, in einem öffentlichen Repo auf GitHub. Wie du eines baust, steht in der [Anleitung](docs/anleitung.md). Lehrpersonen fügen es in tech-exam mit der Adresse des Repos hinzu.

| Ordner                            | Inhalt                                                                                                                                                                                                                                                                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`vorlage/`](vorlage)             | Kleinstes Plugin zum Kopieren                                                                                                                                                                                                                                                                  |
| [`docs/`](docs)                   | [Anleitung](docs/anleitung.md), [`plugin.json`](docs/plugin-json.md), [einreichen](docs/einreichen.md)                                                                                                                                                                                         |
| [`schnittstelle/`](schnittstelle) | Form von `plugin.json`, Grenzen und Typen, aus tech-exam erzeugt                                                                                                                                                                                                                               |
| [`werkzeug/`](werkzeug)           | Prüfen und ausprobieren auf dem eigenen Rechner                                                                                                                                                                                                                                                |
| [`verzeichnis/`](verzeichnis)     | Die von tech-exam geprüften Plugins                                                                                                                                                                                                                                                            |
| [`plugins/`](plugins)             | Plugins, die hier entstehen: [Logikschaltungen](plugins/logikschaltungen), [Bottom Python Editor](plugins/bottom-python-editor), [SQL-Abfragen](plugins/sql-abfragen), [Formeln und Rechenweg](plugins/formeln), [Automaten](plugins/automaten), [Graphen und Konstruktionen](plugins/graphen) |
| [`gemeinsam/`](gemeinsam)         | Bau und Bausteine, die sich diese Plugins teilen                                                                                                                                                                                                                                               |

Lizenz: [MIT](LICENSE). Ein Plugin unter `plugins/` trägt seine eigene.

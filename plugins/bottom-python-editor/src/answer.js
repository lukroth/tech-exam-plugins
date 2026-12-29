/**
 * Die Antwort: das Programm und, bei einer Kara-Aufgabe, die Welt vor und nach
 * dem letzten Lauf. `run` steht nur da, wenn genau dieses Programm zu Ende lief.
 */
const NOTES = {
  de: { ran: 'Welt nach dem letzten Lauf:', notRun: 'Seit der letzten Änderung nicht zu Ende gelaufen.' },
  en: { ran: 'World after the last run:', notRun: 'Not run to the end since the last change.' },
  fr: { ran: 'Monde après la dernière exécution :', notRun: 'Pas exécuté jusqu’au bout depuis la dernière modification.' },
  it: { ran: 'Mondo dopo l’ultima esecuzione:', notRun: 'Non eseguito fino alla fine dopo l’ultima modifica.' },
};

const comment = lines => lines.map(line => `# ${line}`).join('\n');

/** `run`: `null`, wenn das Programm so noch nicht lief. `hasWorld`: Es ist eine Kara-Aufgabe. */
export function answerOf(code, run, hasWorld, locale) {
  if (code.trim() === '') return { data: null, text: '', complete: false };
  if (!hasWorld) return { data: { code, run: null }, text: code, complete: true };
  const { ran, notRun } = NOTES[locale] ?? NOTES.en;
  const note = run === null ? [notRun] : [ran, ...run.to.split('\n')];
  return { data: { code, run }, text: `${code.trimEnd()}\n\n${comment(note)}`, complete: run !== null };
}

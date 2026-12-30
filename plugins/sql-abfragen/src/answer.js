/**
 * Die Antwort: das SQL und, was dabei herauskam.
 *
 * `run` gehört immer genau zu diesem SQL. `null` heisst: noch nicht gelaufen
 * oder abgebrochen.
 */
export const MAX_SQL_CHARS = 10_000;
/** Beides zusammen mit dem SQL passt so in eine Antwort von tech-exam. */
const MAX_OUTCOME_CHARS = 25_000;
const MAX_TABLE_TEXT_CHARS = 7000;
const MAX_CELL_CHARS = 60;

const NOTES = {
  de: {
    result: 'Ergebnis',
    empty: 'keine Zeilen',
    none: 'Kein Ergebnis',
    failed: 'Fehler',
    notRun: 'Nicht zu Ende gelaufen',
    more: count => `… ${count} weitere`,
  },
  en: { result: 'Result', empty: 'no rows', none: 'No result', failed: 'Error', notRun: 'Did not finish', more: count => `… ${count} more` },
  fr: {
    result: 'Résultat',
    empty: 'aucune ligne',
    none: 'Aucun résultat',
    failed: 'Erreur',
    notRun: 'Exécution inachevée',
    more: count => `… ${count} de plus`,
  },
  it: {
    result: 'Risultato',
    empty: 'nessuna riga',
    none: 'Nessun risultato',
    failed: 'Errore',
    notRun: 'Esecuzione incompleta',
    more: count => `… altre ${count}`,
  },
};

/**
 * Woran man erkennt, ob zwei Läufe dieselbe Datenbank und dieselbe Frage
 * hatten. Kein Schutz, nur ein Kennzeichen (FNV-1a).
 */
export function fingerprint({ database, compare }) {
  let hash = 0x811c9dc5;
  for (const char of `${compare}\n${database}`) hash = Math.imul(hash ^ char.codePointAt(0), 0x01000193) >>> 0;
  return hash.toString(16).padStart(8, '0');
}

const withoutFlag = ({ truncated: _, ...table }) => table;

/**
 * Was von einem Lauf bewertet wird: das letzte Ergebnis oder alle Tabellen
 * danach, samt `unchanged`, ob sich darin etwas geändert hat. Zu viel für eine Antwort: `outcome` ist `null`, `tooLarge` wahr.
 */
export function runOf({ results, tables, unchanged, error }, settings) {
  const from = fingerprint(settings);
  if (error !== null) return { from, error, outcome: null };
  const isTables = settings.compare === 'tables';
  const outcome = isTables ? tables : results.slice(-1);
  const plain = outcome.map(withoutFlag);
  const tooLarge = outcome.some(({ truncated }) => truncated) || JSON.stringify(plain).length > MAX_OUTCOME_CHARS;
  return { from, error: null, outcome: tooLarge ? null : plain, ...(tooLarge ? { tooLarge } : {}), ...(isTables ? { unchanged } : {}) };
}

export function cellText(value) {
  return value === null ? 'NULL' : String(value);
}

function rowText(cells) {
  return cells.map(cell => cellText(cell).replace(/\s+/g, ' ').slice(0, MAX_CELL_CHARS)).join(' | ');
}

function outcomeText({ error, outcome, tooLarge }, notes) {
  if (error !== null) return [`${notes.failed}: ${error}`];
  if (tooLarge) return [`${notes.result}: …`];
  if (outcome.length === 0) return [notes.none];
  const lines = [];
  let chars = 0;
  for (const { name, columns, rows } of outcome) {
    lines.push(`${name ?? notes.result}: ${rows.length === 0 ? notes.empty : ''}`.trim(), rowText(columns));
    for (const [index, row] of rows.entries()) {
      const line = rowText(row);
      chars += line.length;
      if (chars > MAX_TABLE_TEXT_CHARS) {
        lines.push(notes.more(rows.length - index));
        break;
      }
      lines.push(line);
    }
  }
  return lines;
}

/** `run`: `null`, solange genau dieses SQL nicht zu Ende lief. */
export function answerOf(sql, run, locale) {
  if (sql.trim() === '') return { data: null, text: '', complete: false };
  const notes = NOTES[locale.slice(0, 2)] ?? NOTES.en;
  const lines = run === null ? [notes.notRun] : outcomeText(run, notes);
  return { data: { sql, run }, text: `${sql.trimEnd()}\n\n${lines.map(line => `-- ${line}`).join('\n')}`, complete: run?.error === null };
}

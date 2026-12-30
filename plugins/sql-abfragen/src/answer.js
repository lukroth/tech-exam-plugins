/**
 * Die Antwort: das SQL und, was dabei herauskam.
 *
 * `run` gehört immer genau zu diesem SQL. `null` heisst: noch nicht gelaufen
 * oder abgebrochen.
 */
export const MAX_SQL_CHARS = 10_000;
/** Beides zusammen mit dem SQL passt so in eine Antwort von tech-exam. */
const MAX_OUTCOME_CHARS = 25_000;
/** Knapp unter der Grenze von tech-exam: Ein längerer Text kostete die ganze Antwort. */
const MAX_TEXT_CHARS = 19_500;
const MAX_ERROR_CHARS = 500;
const MAX_CELL_CHARS = 60;

const NOTES = {
  de: {
    result: 'Ergebnis',
    empty: 'keine Zeilen',
    none: 'Kein Ergebnis',
    failed: 'Fehler',
    notRun: 'Nicht zu Ende gelaufen',
    more: count => `… ${count} weitere Zeilen`,
  },
  en: { result: 'Result', empty: 'no rows', none: 'No result', failed: 'Error', notRun: 'Did not finish', more: count => `… ${count} more lines` },
  fr: {
    result: 'Résultat',
    empty: 'aucune ligne',
    none: 'Aucun résultat',
    failed: 'Erreur',
    notRun: 'Exécution inachevée',
    more: count => `… ${count} lignes de plus`,
  },
  it: {
    result: 'Risultato',
    empty: 'nessuna riga',
    none: 'Nessun risultato',
    failed: 'Errore',
    notRun: 'Esecuzione incompleta',
    more: count => `… altre ${count} righe`,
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

/** Kürzt nach ganzen Zeichen: Ein halbes Emoji liesse sich nicht speichern. */
function shorten(text, chars) {
  return text.length <= chars ? text : `${text.slice(0, chars).replace(/[\ud800-\udbff]$/, '')}…`;
}

function rowText(cells) {
  return cells.map(cell => shorten(cellText(cell).replace(/\s+/g, ' '), MAX_CELL_CHARS)).join(' | ');
}

function outcomeLines({ error, outcome, tooLarge }, notes) {
  if (error !== null) return [`${notes.failed}: ${shorten(error, MAX_ERROR_CHARS)}`];
  if (tooLarge) return [`${notes.result}: …`];
  if (outcome.length === 0) return [notes.none];
  return outcome.flatMap(({ name, columns, rows }) => [
    `${name ?? notes.result}: ${rows.length === 0 ? notes.empty : ''}`.trim(),
    rowText(columns),
    ...rows.map(rowText),
  ]);
}

/** Als Kommentar unter dem SQL, soweit der Platz reicht. */
function commentOf(lines, space, notes) {
  const comment = [];
  let left = space;
  for (const [index, line] of lines.entries()) {
    left -= line.length + 4;
    if (left < 0) return [...comment, `-- ${notes.more(lines.length - index)}`].join('\n');
    comment.push(`-- ${line}`);
  }
  return comment.join('\n');
}

/** `run`: `null`, solange genau dieses SQL nicht zu Ende lief. */
export function answerOf(sql, run, locale) {
  if (sql.trim() === '') return { data: null, text: '', complete: false };
  const notes = NOTES[locale.slice(0, 2)] ?? NOTES.en;
  const lines = run === null ? [notes.notRun] : outcomeLines(run, notes);
  const code = sql.trimEnd();
  const comment = commentOf(lines, MAX_TEXT_CHARS - code.length, notes);
  return { data: { sql, run }, text: `${code}\n\n${comment}`, complete: run?.error === null };
}

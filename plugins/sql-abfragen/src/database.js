/**
 * Führt SQL gegen eine frische Datenbank aus. Jeder Lauf beginnt von vorn:
 * Was jemand löscht oder ändert, ist beim nächsten Mal wieder da.
 */

/** Mehr Zeilen einer Tabelle nimmt niemand mit; dann lässt sich auch nichts vergleichen. */
const MAX_ROWS = 1000;

/** Bytes sind kein JSON. Geschrieben werden sie wie in SQL: `x'0aff'`. */
function plainValue(value) {
  // Das Zeichen Null kann tech-exam nicht speichern.
  if (typeof value === 'string') return value.replaceAll('\0', '␀');
  if (!(value instanceof Uint8Array)) return value;
  return `x'${Array.from(value, byte => byte.toString(16).padStart(2, '0')).join('')}'`;
}

function readRows(statement) {
  const columns = statement.getColumnNames();
  const rows = [];
  while (statement.step()) {
    if (rows.length === MAX_ROWS) return { columns, rows, truncated: true };
    rows.push(statement.get().map(plainValue));
  }
  return { columns, rows, truncated: false };
}

const quoted = name => `"${name.replaceAll('"', '""')}"`;

function query(database, sql) {
  const statement = database.prepare(sql);
  try {
    return readRows(statement);
  } finally {
    statement.free();
  }
}

/**
 * Wie eine Tabelle angelegt ist: Typ, Pflicht und Schlüssel jeder Spalte, dazu
 * die Verweise. `UNIQUE`, `CHECK` und Vorgabewerte gehören nicht dazu.
 */
function readStructure(database, name) {
  const columns = query(database, `PRAGMA table_info(${quoted(name)})`).rows.map(([, , type, required, , key]) => `${type} ${required} ${key}`);
  const references = query(database, `PRAGMA foreign_key_list(${quoted(name)})`).rows.map(([, , target, from, to]) => `${from} ${target} ${to ?? ''}`);
  return [...columns, ...references.sort()].join(';').toLowerCase();
}

/** Alle Tabellen mit Aufbau und Inhalt, nach Namen. Sichten, Trigger und Indizes gehören nicht dazu. */
function readTables(database) {
  const names = query(database, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite\\_%' ESCAPE '\\' ORDER BY lower(name)").rows;
  return names.map(([name]) => ({ name, structure: readStructure(database, name), ...query(database, `SELECT * FROM ${quoted(name)}`) }));
}

/** Zu jeder Tabelle, was in der Übersicht steht: Spalten, Schlüssel und Verweise. */
function describeTables(database) {
  return readTables(database).map(table => {
    const references = new Map(
      query(database, `PRAGMA foreign_key_list(${quoted(table.name)})`).rows.map(([, , target, from, to]) => [from, { table: target, column: to }]),
    );
    const details = query(database, `PRAGMA table_info(${quoted(table.name)})`).rows.map(([, name, type, , , key]) => ({
      name,
      type,
      isKey: key > 0,
      references: references.get(name) ?? null,
    }));
    return { ...table, details };
  });
}

function withDatabase(SQL, setup, use) {
  const database = new SQL.Database();
  try {
    database.exec(setup);
    // Eine Vorlage aus `.dump` schaltet sie aus.
    database.exec('PRAGMA foreign_keys = ON');
    return use(database);
  } finally {
    database.close();
  }
}

/** @returns {{ tables: object[] } | { error: string }} */
export function inspect(SQL, setup) {
  try {
    return { tables: withDatabase(SQL, setup, describeTables) };
  } catch (error) {
    return { error: error.message };
  }
}

/** Beides schreibt Dateien, die den nächsten Lauf überdauern. */
const WRITES_FILES = /^(?:\s|--[^\n]*\n|\/\*[\s\S]*?\*\/)*(?:attach|vacuum)\b/i;

/** Liest eine Abfrage eine Tabelle, oder steht ihr Ergebnis schon in ihr? */
function readsTable(database, sql) {
  try {
    return query(database, `EXPLAIN ${sql}`).rows.some(([, operation]) => operation === 'OpenRead');
  } catch {
    // PRAGMA oder selbst schon ein EXPLAIN.
    return false;
  }
}

/**
 * Führt alle Anweisungen nacheinander aus.
 *
 * `results`: was die Abfragen lieferten, in ihrer Reihenfolge. `tables`: der
 * Stand danach, `unchanged`: ob er derselbe ist wie davor. Scheitert eine Anweisung, bleibt, was davor herauskam, und
 * `error` sagt, warum.
 */
export function execute(SQL, setup, sql) {
  return withDatabase(SQL, setup, database => {
    const before = JSON.stringify(readTables(database));
    const results = [];
    let error = null;
    try {
      for (const statement of database.iterateStatements(sql)) {
        const text = statement.getSQL();
        if (WRITES_FILES.test(text)) throw new Error('ATTACH and VACUUM are not available');
        const isQuery = statement.getColumnNames().length > 0;
        const fromTable = isQuery && readsTable(database, text);
        const result = readRows(statement);
        if (isQuery) results.push({ ...result, fromTable });
      }
    } catch (reason) {
      error = reason.message;
    }
    if (error !== null) return { results, tables: [], unchanged: false, error };
    const tables = readTables(database);
    return { results, tables, unchanged: JSON.stringify(tables) === before, error };
  });
}

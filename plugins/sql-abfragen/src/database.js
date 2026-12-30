/**
 * Führt SQL gegen eine frische Datenbank aus. Jeder Lauf beginnt von vorn:
 * Was jemand löscht oder ändert, ist beim nächsten Mal wieder da.
 */

/** Mehr Zeilen einer Tabelle nimmt niemand mit; dann lässt sich auch nichts vergleichen. */
const MAX_ROWS = 1000;

/** Bytes sind kein JSON. Geschrieben werden sie wie in SQL: `x'0aff'`. */
function plainValue(value) {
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

/** Alle Tabellen mit ihrem Inhalt, nach Namen. */
function readTables(database) {
  const names = query(database, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite\\_%' ESCAPE '\\' ORDER BY lower(name)").rows;
  return names.map(([name]) => ({ name, ...query(database, `SELECT * FROM ${quoted(name)}`) }));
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
    database.exec('PRAGMA foreign_keys = ON');
    database.exec(setup);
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

/**
 * Führt alle Anweisungen nacheinander aus.
 *
 * `results`: was die Abfragen lieferten, in ihrer Reihenfolge. `tables`: der
 * Stand danach. Scheitert eine Anweisung, bleibt, was davor herauskam, und
 * `error` sagt, warum.
 */
export function execute(SQL, setup, sql) {
  return withDatabase(SQL, setup, database => {
    const results = [];
    let error = null;
    try {
      for (const statement of database.iterateStatements(sql)) {
        const result = readRows(statement);
        if (result.columns.length > 0) results.push(result);
      }
    } catch (reason) {
      error = reason.message;
    }
    return { results, tables: error === null ? readTables(database) : [], error };
  });
}

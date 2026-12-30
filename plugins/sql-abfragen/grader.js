/** Zahlen aus verschiedenen Rechenwegen unterscheiden sich in der letzten Stelle. */
function cellKey(value) {
  return typeof value === 'number' ? 'n' + Number(value.toPrecision(12)) : value === null ? 'null' : 't' + value;
}

function rowKeys(rows, ordered) {
  const keys = rows.map(row => JSON.stringify(row.map(cellKey)));
  return ordered ? keys : keys.sort();
}

function sameTable(mine, goal, ordered, namesCount) {
  if (mine.columns.length !== goal.columns.length || mine.rows.length !== goal.rows.length) return false;
  // Wie eine Spalte im Ergebnis heisst, zählt nicht; in einer Tabelle der Datenbank schon.
  if (namesCount && mine.columns.join('\n').toLowerCase() !== goal.columns.join('\n').toLowerCase()) return false;
  const expected = rowKeys(goal.rows, ordered);
  return rowKeys(mine.rows, ordered).every((key, index) => key === expected[index]);
}

/** Liest die Abfrage überhaupt aus einer Tabelle, oder steht das Ergebnis schon darin? */
function readsTable(sql) {
  const code = sql.replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:[^']|'')*'/g, ' ');
  return /\bfrom\b/i.test(code);
}

/**
 * Volle Punkte, wenn herauskam, was bei der Musterlösung herauskam. Alles
 * andere bewertet die Lehrperson: Auch eine falsche Abfrage kann Punkte wert sein.
 */
function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { key, settings } = params;
  const mine = answer.run;
  const goal = key === null ? null : key.run;
  if (!mine || !goal || !mine.outcome || !goal.outcome || mine.from !== goal.from) return { manual: true };
  const isTables = settings.compare === 'tables';
  if (goal.outcome.length === 0 || mine.outcome.length !== goal.outcome.length) return { manual: true };
  // Ein leeres Ergebnis trifft man auch mit einer falschen Abfrage.
  if (!isTables && (goal.outcome[0].rows.length === 0 || !readsTable(answer.sql))) return { manual: true };
  const same = goal.outcome.every((table, index) => {
    const other = mine.outcome[index];
    if (isTables && other.name.toLowerCase() !== table.name.toLowerCase()) return false;
    return sameTable(other, table, !isTables && settings.ordered === true, isTables);
  });
  return same ? { points: maxPoints } : { manual: true };
}

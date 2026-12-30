import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createContext, runInContext, runInNewContext } from 'node:vm';
import { beforeAll, describe, expect, it } from 'vitest';
import { answerOf, runOf } from './src/answer.js';

const read = name => readFileSync(join(import.meta.dirname, name));
const { examples } = JSON.parse(read('plugin.json'));
const grade = runInNewContext(`${read('grader.js')}; grade`);

/** Der gebaute Worker, wie er ausgeliefert wird, ohne Browser. */
let ask;
beforeAll(() => {
  const waiting = new Map();
  const scope = { WebAssembly, TextDecoder, TextEncoder, URL, console, setTimeout, location: { href: 'https://example.org/worker.js' } };
  scope.self = scope;
  scope.window = undefined;
  scope.postMessage = ({ id, result }) => waiting.get(id)?.(JSON.parse(JSON.stringify(result)));
  runInContext(read('dist/worker.js').toString(), createContext(scope));
  scope.onmessage({ data: { wasm: new Uint8Array(read('dist/sqlite.wasm')) } });
  ask = (setup, sql) =>
    new Promise(resolve => {
      const id = waiting.size + 1;
      waiting.set(id, resolve);
      scope.onmessage({ data: { id, setup, sql } });
    });
});

async function answer(sql, settings) {
  return answerOf(sql, runOf(await ask(settings.database, sql), settings), 'de');
}

async function gradeSql(sql, { settings, solution, maxPoints }) {
  const { data, text } = await answer(sql, settings);
  return grade(0, data, { settings, key: solution.data, text }, maxPoints);
}

describe('die Datenbank', () => {
  const setup = 'CREATE TABLE a (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE b (a_id INTEGER REFERENCES a(id)); INSERT INTO a VALUES (1, NULL)';

  it('beschreibt Tabellen mit Schlüsseln und Verweisen', async () => {
    const { tables } = await ask(setup);
    expect(tables.map(({ name, rows }) => [name, rows.length])).toEqual([
      ['a', 1],
      ['b', 0],
    ]);
    expect(tables[0].details[0]).toEqual({ name: 'id', type: 'INTEGER', isKey: true, references: null });
    expect(tables[1].details[0].references).toEqual({ table: 'a', column: 'id' });
  });

  it('meldet einen Fehler im Aufbau', async () => {
    expect((await ask('CREATE TABEL a')).error).toMatch(/syntax error/);
  });

  it('beginnt jeden Lauf von vorn', async () => {
    expect((await ask(setup, 'DELETE FROM a')).tables[0].rows).toEqual([]);
    expect((await ask(setup, 'SELECT * FROM a')).results[0].rows).toEqual([[1, null]]);
  });

  it('behält, was vor einem Fehler herauskam', async () => {
    const { results, error } = await ask(setup, 'SELECT 1; SELECT x FROM a; SELECT 2');
    expect(results.map(({ rows }) => rows)).toEqual([[[1]]]);
    expect(error).toMatch(/no such column/);
  });

  it('achtet auf Fremdschlüssel', async () => {
    expect((await ask(setup, 'INSERT INTO b VALUES (7)')).error).toMatch(/FOREIGN KEY/);
  });

  it('achtet auch darauf, wenn die Vorlage sie ausschaltet', async () => {
    expect((await ask(`PRAGMA foreign_keys=OFF; BEGIN TRANSACTION; ${setup}; COMMIT;`, 'INSERT INTO b VALUES (7)')).error).toMatch(/FOREIGN KEY/);
  });

  it.each(["ATTACH 'x.db' AS x", "/* so */ VACUUM INTO 'x.db'"])('schreibt keine Dateien: %s', async sql => {
    expect((await ask(setup, sql)).error).toMatch(/not available/);
  });

  it('hört nach 1000 Zeilen auf zu lesen', async () => {
    const { results } = await ask('', 'WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n) SELECT i FROM n');
    expect(results[0]).toMatchObject({ truncated: true });
    expect(results[0].rows).toHaveLength(1000);
  });
});

describe('die Antwort', () => {
  const settings = { database: '', compare: 'result' };

  it('ist leer, wenn nichts dasteht', () => {
    expect(answerOf(' \n', null, 'de')).toEqual({ data: null, text: '', complete: false });
  });

  it('nennt im Text Ergebnis, Fehler oder dass nichts lief', async () => {
    expect((await answer("SELECT 1 AS eins, NULL AS leer, 'x\ny' AS t", settings)).text).toMatch(/-- eins \| leer \| t\n-- 1 \| NULL \| x y$/);
    expect(await answer('SELECT', settings)).toMatchObject({ complete: false, text: expect.stringContaining('-- Fehler: ') });
    expect(answerOf('SELECT 1', null, 'de').text).toMatch(/-- Nicht zu Ende gelaufen$/);
  });

  describe('bleibt unter den Grenzen von tech-exam', () => {
    const { limits } = JSON.parse(readFileSync(join(import.meta.dirname, '../../schnittstelle/grenzen.json')));
    const count = rows => `WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < ${rows})`;
    const manyTables = Array.from({ length: 6 }, (_, index) => `CREATE TABLE t${index} (i); INSERT INTO t${index} ${count(700)} SELECT i FROM n;`).join('\n');

    it.each([
      ['langes SQL mit vielen Zeichen, die im JSON doppelt zählen', `${count(900)} SELECT i, i FROM n -- ${'"'.repeat(9800)}`, 'result'],
      ['viele kurze Zeilen in allen Tabellen', manyTables, 'tables'],
      ['ein Fehler, der das SQL wiederholt', `SELECT '${'x'.repeat(9900)}`, 'result'],
      ['sehr viele Spalten', `SELECT ${Array.from({ length: 900 }, (_, index) => `1 AS spalte${index}`).join(', ')}`, 'result'],
    ])('%s', async (_, sql, compare) => {
      const { data, text } = await answer(sql, { database: '', compare });
      expect(data.sql).toBe(sql);
      expect(JSON.stringify(data).length).toBeLessThan(limits.answerChars);
      expect(text.length).toBeLessThan(limits.answerTextChars);
      expect(text.startsWith(sql.trimEnd())).toBe(true);
    });

    it('merkt sich ein zu grosses Ergebnis als solches', async () => {
      const { data } = await answer(`${count(900)} SELECT i, '${'x'.repeat(100)}' FROM n`, settings);
      expect(data.run).toMatchObject({ outcome: null, tooLarge: true });
    });

    it('enthält kein halbes Zeichen und keine Null', async () => {
      const { data, text } = await answer(`SELECT '${'x'.repeat(59)}😀 weiter', 'a' || char(0) || 'b'`, settings);
      expect(text.isWellFormed()).toBe(true);
      expect(JSON.stringify({ data, text })).not.toContain('\\u0000');
    });
  });
});

describe('der Bewerter', () => {
  const [select, change] = examples;

  it.each(examples.map(example => [example.title.de, example]))('gibt für die Musterlösung volle Punkte: %s', async (_, example) => {
    const { data, text } = await answer(example.solution.data.sql, example.settings);
    expect({ data, text }).toEqual(example.solution);
    expect(await gradeSql(example.solution.data.sql, example)).toEqual({ points: example.maxPoints });
  });

  it('nimmt einen anderen Weg zum selben Ergebnis', async () => {
    const sql = 'select name as n, ort from kunde where id in (select kunde_id from ausleihe where velo_id = 2) order by 1';
    expect(await gradeSql(sql, select)).toEqual({ points: 3 });
  });

  it.each([
    ['falsche Reihenfolge, wenn sie zählt', 'SELECT name, ort FROM kunde WHERE id IN (1, 3, 4) ORDER BY 1 DESC'],
    ['zu viele Zeilen', 'SELECT name, ort FROM kunde ORDER BY 1'],
    ['vertauschte Spalten', 'SELECT ort, name FROM kunde WHERE id IN (1, 3, 4) ORDER BY 2'],
    ['ohne DISTINCT', select.solution.data.sql.replace('DISTINCT ', '')],
    ['ohne ORDER BY', select.solution.data.sql.replace(/ORDER BY.*/, '')],
    ['ein Ergebnis, das nur abgeschrieben ist', "SELECT * FROM kunde; SELECT * FROM (VALUES ('Amsler', 'Baden'), ('Cattaneo', 'Wohlen'), ('Egli', 'Aarau'))"],
    ['ein Fehler', 'SELECT name FROM kunden'],
  ])('überlässt der Lehrperson: %s', async (_, sql) => {
    expect(await gradeSql(sql, select)).toEqual({ manual: true });
  });

  it('achtet nicht auf die Reihenfolge, wenn sie nicht zählt', async () => {
    const example = { ...select, settings: { ...select.settings, ordered: false } };
    expect(await gradeSql('SELECT name, ort FROM kunde WHERE id IN (1, 3, 4) ORDER BY 1 DESC', example)).toEqual({ points: 3 });
  });

  it('vergleicht bei Änderungen alle Tabellen', async () => {
    const wrong = change.solution.data.sql.replace('45', '46');
    expect(await gradeSql(wrong, change)).toEqual({ manual: true });
    expect(await gradeSql(`${change.solution.data.sql} DROP TABLE ausleihe;`, change)).toEqual({ manual: true });
  });

  describe('beim Anlegen von Tabellen', () => {
    const settings = { database: 'CREATE TABLE kunde (id INTEGER PRIMARY KEY); INSERT INTO kunde VALUES (1)', compare: 'tables' };
    const gradeAgainst = async (sql, goal) => gradeSql(sql, { settings, maxPoints: 2, solution: await answer(goal, settings) });
    const goal = 'CREATE TABLE r (id INTEGER PRIMARY KEY, kunde_id INTEGER NOT NULL REFERENCES kunde(id))';

    it('zählen Typen und Schlüssel, Gross- und Kleinschreibung nicht', async () => {
      expect(await gradeAgainst('create table R (ID integer primary key, KUNDE_ID integer not null references KUNDE(ID))', goal)).toEqual({ points: 2 });
      expect(await gradeAgainst('CREATE TABLE r (id, kunde_id)', goal)).toEqual({ manual: true });
      expect(await gradeAgainst('CREATE TABLE r (id INTEGER PRIMARY KEY, kunde_id INTEGER NOT NULL)', goal)).toEqual({ manual: true });
    });

    it('überlässt der Lehrperson, was an den Tabellen nichts ändert', async () => {
      expect(await gradeAgainst('-- weiss nicht', 'CREATE VIEW v AS SELECT id FROM kunde')).toEqual({ manual: true });
    });
  });

  it('unterscheidet lange ganze Zahlen, aber nicht die letzte Stelle einer Kommazahl', async () => {
    const settings = { database: 'CREATE TABLE a (x)', compare: 'result' };
    const check = async (mine, goal) =>
      gradeSql(`SELECT ${mine}, count(*) FROM a`, { settings, maxPoints: 1, solution: await answer(`SELECT ${goal}, count(*) FROM a`, settings) });
    expect(await check('9783161484103', '9783161484100')).toEqual({ manual: true });
    expect(await check('0.1 + 0.2', '0.3')).toEqual({ points: 1 });
  });

  it('gibt keine Punkte für nichts', () => {
    expect(grade(0, null, { settings: select.settings, key: select.solution.data, text: '' }, 3)).toEqual({ points: 0 });
  });

  it.each([
    ['ohne Musterlösung', select.solution.data, null],
    ['mit einer Musterlösung zu einer anderen Datenbank', select.solution.data, { ...select.solution.data, run: { ...select.solution.data.run, from: '0' } }],
    ['wenn das SQL nie zu Ende lief', { sql: 'x', run: null }, select.solution.data],
  ])('überlässt der Lehrperson eine Aufgabe %s', (_, data, key) => {
    expect(grade(0, data, { settings: select.settings, key, text: '' }, 3)).toEqual({ manual: true });
  });
});

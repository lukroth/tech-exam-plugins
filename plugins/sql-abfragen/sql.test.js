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
  scope.importScripts = () => {};
  scope.postMessage = ({ id, result }) => waiting.get(id)(JSON.parse(JSON.stringify(result)));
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

  it('bleibt unter der Grenze von tech-exam, auch bei grossen Ergebnissen', async () => {
    const many = 'WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 900)';
    const small = await answer(`${many} SELECT i, i FROM n -- ${'"'.repeat(9000)}`, settings);
    expect(JSON.stringify(small).length).toBeLessThan(64_000);
    expect(small.text.length).toBeLessThan(20_000);
    const large = await answer(`${many} SELECT i, '${'x'.repeat(100)}' FROM n`, settings);
    expect(large.data.run).toMatchObject({ outcome: null, tooLarge: true });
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
    ['falsche Reihenfolge, wenn sie zählt', 'SELECT name, ort FROM kunde WHERE id IN (1, 3) ORDER BY 1 DESC'],
    ['zu viele Zeilen', 'SELECT name, ort FROM kunde ORDER BY 1'],
    ['vertauschte Spalten', 'SELECT ort, name FROM kunde WHERE id IN (1, 3) ORDER BY 2'],
    ['ein Ergebnis, das nur abgeschrieben ist', "SELECT 'Amsler', 'Aarau' UNION SELECT 'Cattaneo', 'Wohlen' -- from"],
    ['ein Fehler', 'SELECT name FROM kunden'],
  ])('überlässt der Lehrperson: %s', async (_, sql) => {
    expect(await gradeSql(sql, select)).toEqual({ manual: true });
  });

  it('achtet nicht auf die Reihenfolge, wenn sie nicht zählt', async () => {
    const example = { ...select, settings: { ...select.settings, ordered: false } };
    expect(await gradeSql('SELECT name, ort FROM kunde WHERE id IN (1, 3) ORDER BY 1 DESC', example)).toEqual({ points: 3 });
  });

  it('vergleicht bei Änderungen alle Tabellen', async () => {
    const wrong = change.solution.data.sql.replace('45', '46');
    expect(await gradeSql(wrong, change)).toEqual({ manual: true });
    expect(await gradeSql(`${change.solution.data.sql} DROP TABLE ausleihe;`, change)).toEqual({ manual: true });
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

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { answerOf } from './src/answer.js';

const read = name => readFileSync(join(import.meta.dirname, name), 'utf8');

const { examples } = JSON.parse(read('plugin.json'));
const grade = runInNewContext(`${read('grader.js')}; grade`);

const [{ maxPoints, settings, solution }] = examples;
const { world } = settings;
const gradeRun = (run, key = solution.data) => grade(0, { code: 'x', run }, { settings, key, text: 'x' }, maxPoints);
const endingAs = to => ({ from: world, to });

describe('der Bewerter', () => {
  it('gibt für die Musterlösung volle Punkte', () => {
    expect(gradeRun(solution.data.run)).toEqual({ points: maxPoints });
  });

  it('achtet nicht darauf, wohin Kara schaut', () => {
    expect(gradeRun(endingAs('######\n#..e.#\n#....#\n######'))).toEqual({ points: maxPoints });
  });

  it.each([
    ['Kara steht anderswo', '######\n#..L>#\n#....#\n######'],
    ['das Kleeblatt fehlt', '######\n#..^.#\n#....#\n######'],
  ])('gibt keine Punkte: %s', (_, to) => {
    expect(gradeRun(endingAs(to))).toEqual({ points: 0 });
  });

  it('gibt keine Punkte, wenn nichts eingegeben ist', () => {
    expect(grade(0, null, { settings, key: solution.data, text: '' }, maxPoints)).toEqual({ points: 0 });
  });

  it.each([
    ['ein Programm, das so nicht zu Ende lief', null, solution.data],
    ['einen Lauf in einer anderen Welt', { ...solution.data.run, from: '#>#' }, solution.data],
    ['eine Aufgabe ohne Musterlösung', solution.data.run, null],
    ['eine Musterlösung, die nie lief', solution.data.run, { code: 'x', run: null }],
    ['eine Musterlösung zu einer anderen Welt', solution.data.run, { code: 'x', run: { ...solution.data.run, from: '#>#' } }],
  ])('überlässt der Lehrperson %s', (_, run, key) => {
    expect(gradeRun(run, key)).toEqual({ manual: true });
  });
});

it('die Lösung im Beispiel hat den Text, den das Plugin dazu schreibt', () => {
  const { code, run } = solution.data;
  expect(answerOf(code, run, true, 'de')).toMatchObject(solution);
});

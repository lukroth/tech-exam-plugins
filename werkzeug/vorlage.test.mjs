import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const read = name => readFileSync(join(import.meta.dirname, '../vorlage', name), 'utf8');

const { examples } = JSON.parse(read('plugin.json'));
const grade = runInNewContext(`${read('grader.js')}; grade`);

describe('der Bewerter der Vorlage', () => {
  const [{ maxPoints, settings, solution }] = examples;
  const gradeText = (text, key = solution.data) => grade(0, text === null ? null : { text }, { settings, key, text: text ?? '' }, maxPoints);

  it.each(['Bern', '  bern\n'])('gibt für die Musterlösung volle Punkte: %j', text => {
    expect(gradeText(text)).toEqual({ points: maxPoints });
  });

  it.each([
    ['eine andere Antwort', 'Zürich', solution.data],
    ['keine Antwort', null, solution.data],
    ['eine Aufgabe ohne Musterlösung', 'Bern', null],
  ])('überlässt der Lehrperson %s', (_, text, key) => {
    expect(gradeText(text, key)).toEqual({ manual: true });
  });
});

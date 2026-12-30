import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { answerOf, MAX_LATEX_CHARS, MAX_LINES } from './src/answer.js';

const read = name => readFileSync(join(import.meta.dirname, name), 'utf8');
const { examples } = JSON.parse(read('plugin.json'));
/** Der gebaute Bewerter, wie er ausgeliefert wird. */
const grade = runInNewContext(`${read('grader.js')}; grade`);

const settings = { work: 'steps', accept: 'form', tolerance: 0 };
const field = latex => ({ latex, plain: latex });
const gradeResult = (result, key, changes = {}) =>
  grade(0, { steps: [], result }, { settings: { ...settings, ...changes }, key: key === null ? null : { steps: [], result: key }, text: '' }, 4);

describe('die Antwort', () => {
  it('ist leer, solange nirgends etwas steht', () => {
    expect(answerOf([field(''), field('')], field(''), settings, 'de')).toEqual({ data: null, text: '', complete: false });
  });

  it('behält leere Zeilen nur zwischen anderen', () => {
    const { data, text, complete } = answerOf([field('a'), field(''), field('b'), field('')], field('c'), settings, 'fr-CH');
    expect(data).toEqual({ steps: ['a', '', 'b'], result: 'c' });
    expect(text).toBe('Démarche:\na\n\nb\n\nRésultat: c');
    expect(complete).toBe(true);
  });

  it('ist erst mit dem Resultat fertig, und mit dem Rechenweg, wenn er verlangt ist', () => {
    expect(answerOf([field('a')], field(''), settings, 'de').complete).toBe(false);
    expect(answerOf([field('')], field('c'), { ...settings, work: 'graded' }, 'de').complete).toBe(false);
    expect(answerOf([field('a')], field('c'), { ...settings, work: 'graded' }, 'de').complete).toBe(true);
  });

  it('passt immer in das, was tech-exam annimmt', () => {
    const { limits } = JSON.parse(read('../../schnittstelle/grenzen.json'));
    // Jeder Rückstrich zählt im JSON doppelt.
    const longest = field('\\'.repeat(MAX_LATEX_CHARS));
    const { data, text } = answerOf(Array(MAX_LINES).fill(longest), longest, settings, 'de');
    expect(JSON.stringify(data).length).toBeLessThanOrEqual(limits.answerChars);
    expect(text.length).toBeLessThanOrEqual(limits.answerTextChars);
  });
});

describe('der Bewerter', () => {
  it.each(examples.map(example => [example.title.de, example]))('gibt für die Musterlösung volle Punkte: %s', (_, { solution, maxPoints, ...example }) => {
    expect(grade(0, solution.data, { settings: example.settings, key: solution.data, text: solution.text }, maxPoints)).toEqual({ points: maxPoints });
  });

  it('gibt für die abgeschriebene Aufgabe keine Punkte von selbst', () => {
    const [, { settings: form, solution, maxPoints }] = examples;
    const copied = { steps: [], result: '\\frac{x^2-9}{2x+6}' };
    expect(grade(0, copied, { settings: form, key: solution.data, text: '' }, maxPoints)).toEqual({ manual: true });
  });

  it('beachtet, was als richtig gilt', () => {
    expect(gradeResult('2(x+1)', '2x+2')).toEqual({ manual: true });
    expect(gradeResult('2(x+1)', '2x+2', { accept: 'value' })).toEqual({ points: 4 });
    expect(gradeResult('1.41', '\\sqrt2')).toEqual({ manual: true });
    expect(gradeResult('1.41', '\\sqrt2', { tolerance: 1 })).toEqual({ points: 4 });
  });

  it('gibt für nichts keine Punkte', () => {
    expect(grade(0, null, { settings, key: { steps: [], result: 'x' }, text: '' }, 4)).toEqual({ points: 0 });
  });

  it.each([
    ['ohne Resultat', '', 'x', {}],
    ['ohne Musterlösung', 'x', null, {}],
    ['ohne Resultat in der Musterlösung', 'x', '', {}],
    ['mit verlangtem Rechenweg', 'x', 'x', { work: 'graded' }],
    ['mit falschem Resultat', 'y', 'x', {}],
  ])('überlässt der Lehrperson eine Abgabe %s', (_, result, key, changes) => {
    expect(gradeResult(result, key, changes)).toEqual({ manual: true });
  });
});

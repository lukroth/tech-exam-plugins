import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { answerOf, fits } from './src/answer.js';
import { sameLanguage } from './src/compare.js';
import { createHistory } from '../../gemeinsam/plugin/verlauf.js';
import { emptyMachine, isComplete, isDeterministic, symbolsOf, toType, withAlphabet } from './src/machine.js';

const read = name => readFileSync(join(import.meta.dirname, name), 'utf8');
const { examples } = JSON.parse(read('plugin.json'));
/** Der gebaute Bewerter, wie er ausgeliefert wird. */
const grade = runInNewContext(`${read('grader.js')}; grade`);

/** `machine('dfa', '>0 1*', ['0 a 1'])`: `>` ist der Start, `*` ein Endzustand, `ε` das leere Wort. */
function machine(type, states, transitions) {
  return {
    ...emptyMachine(type),
    states: states.split(' ').map(state => {
      const id = Number(/\d+/.exec(state)[0]);
      return { id, label: `q${id}`, x: 0, y: 0, ...(state.startsWith('>') ? { initial: true } : {}), ...(state.endsWith('*') ? { final: true } : {}) };
    }),
    transitions: transitions.map((transition, id) => {
      const [from, symbols, to] = transition.split(' ');
      return { id, from: Number(from), to: Number(to), rules: symbols.split(',').map(symbol => ({ read: symbol === 'ε' ? '' : symbol })) };
    }),
  };
}

/** Gerade Anzahl a, über a und b. */
const even = machine('dfa', '>0* 1', ['0 a 1', '1 a 0', '0 b 0', '1 b 1']);
const evenWithFour = machine('dfa', '>0* 1 2* 3', ['0 a 1', '1 a 2', '2 a 3', '3 a 0', '0 b 0', '1 b 1', '2 b 2', '3 b 3']);

describe('der Vergleich der Sprachen', () => {
  it('erkennt verschiedene Automaten zur selben Sprache', () => {
    expect(sameLanguage(even, evenWithFour)).toBe(true);
  });

  it('erkennt einen einzigen falschen Endzustand', () => {
    expect(sameLanguage(machine('dfa', '>0* 1*', ['0 a 1', '1 a 0', '0 b 0', '1 b 1']), even)).toBe(false);
  });

  it('versteht ε, auch im Kreis und am Schluss', () => {
    const withEpsilon = machine('nfa', '>0 1 2*', ['0 ε 1', '1 ε 0', '1 a 1', '1 ε 2']);
    expect(sameLanguage(withEpsilon, machine('nfa', '>0*', ['0 a 0']))).toBe(true);
    expect(sameLanguage(withEpsilon, machine('nfa', '>0 1*', ['0 a 1', '1 a 1']))).toBe(false);
  });

  it('beachtet Zeichen, die nur einer der beiden kennt', () => {
    expect(sameLanguage(machine('nfa', '>0*', ['0 a,b 0']), machine('nfa', '>0*', ['0 a 0']))).toBe(false);
  });

  it('gibt auf, statt lange zu rechnen', () => {
    const states = Array.from({ length: 20 }, (_, id) => `${id === 0 ? '>' : ''}${id}${id === 19 ? '*' : ''}`).join(' ');
    const steps = Array.from({ length: 18 }, (_, index) => `${index + 1} a,b ${index + 2}`);
    const large = machine('nfa', states, ['0 a,b 0', '0 a 1', ...steps]);
    const started = performance.now();
    expect(sameLanguage(large, large)).toBe(null);
    expect(performance.now() - started).toBeLessThan(500);
  });
});

describe('ein DEA', () => {
  it('hat genau einen Startzustand und je Zeichen höchstens einen Übergang', () => {
    expect(isDeterministic(even)).toBe(true);
    expect(isDeterministic(machine('dfa', '0*', []))).toBe(false);
    expect(isDeterministic(machine('dfa', '>0 >1*', []))).toBe(false);
    expect(isDeterministic(machine('dfa', '>0 1*', ['0 a 1', '0 a 0']))).toBe(false);
    expect(isDeterministic(machine('dfa', '>0 1*', ['0 ε 1']))).toBe(false);
  });

  it('ist vollständig, wenn nirgends ein Übergang fehlt', () => {
    expect(isComplete(even, ['a', 'b'])).toBe(true);
    expect(isComplete(even, ['a', 'b', 'c'])).toBe(false);
  });

  it('bekommt das Alphabet der Aufgabe, ein NEA nicht', () => {
    expect(symbolsOf(' a, b;b  c ')).toEqual(['a', 'b', 'c']);
    expect(withAlphabet(even, 'a b').requiredAlphabet).toEqual(['a', 'b']);
    expect(withAlphabet({ ...even, requiredAlphabet: ['x'] }, '')).not.toHaveProperty('requiredAlphabet');
    expect(withAlphabet(emptyMachine('nfa'), 'a b')).not.toHaveProperty('requiredAlphabet');
  });
});

it('wird zu einer anderen Art, ohne Reste des Stapels', () => {
  const pda = { ...machine('pda', '>0*', []), startingStack: ['Z'], transitions: [{ id: 0, from: 0, to: 0, rules: [{ read: 'a', stack: { op: 'empty' } }] }] };
  expect(toType(pda, 'nfa')).toEqual(machine('nfa', '>0*', ['0 a 0']));
  expect(toType(even, 'dfa')).toBe(even);
});

describe('der Bewerter', () => {
  const gradeWith = (answer, key, changes = {}) => grade(0, answer, { settings: { type: 'dfa', alphabet: 'a b', small: false, ...changes }, key, text: '' }, 4);

  it.each(examples.map(example => [example.title.de, example]))('gibt für die Musterlösung volle Punkte: %s', (_, { settings, solution, maxPoints }) => {
    expect(answerOf(solution.data, 'de')).toMatchObject(solution);
    expect(grade(0, solution.data, { settings, key: solution.data, text: solution.text }, maxPoints)).toEqual({ points: maxPoints });
  });

  it('nimmt jeden Automaten zur selben Sprache', () => {
    expect(gradeWith(evenWithFour, even)).toEqual({ points: 4 });
  });

  it('gibt für nichts keine Punkte', () => {
    expect(gradeWith(null, even)).toEqual({ points: 0 });
  });

  it.each([
    ['mit einer anderen Sprache', machine('dfa', '>0 1*', ['0 a 1', '1 a 0', '0 b 0', '1 b 1']), even, {}],
    ['mit mehr Zuständen, wenn die Zahl zählt', evenWithFour, even, { small: true }],
    ['ohne Musterlösung', even, null, {}],
    ['mit fehlendem Übergang, wenn die Lösung vollständig ist', machine('dfa', '>0 1*', ['0 a 1']), machine('dfa', '>0 1* 2', ['0 a 1', '1 a 2', '2 a 2']), {}],
    [
      'mit fehlendem Übergang, wenn das Alphabet seit der Lösung kleiner wurde',
      machine('dfa', '>0*', ['0 a 0']),
      { ...machine('dfa', '>0* 1', ['0 a 0', '0 b 1', '1 a,b 1']), requiredAlphabet: ['a', 'b', 'c'] },
      {},
    ],
    ['mit zwei Übergängen zum selben Zeichen', machine('dfa', '>0 1*', ['0 a 1', '0 a 1']), machine('dfa', '>0 1*', ['0 a 1']), {}],
    ['der falschen Art', { ...even, type: 'nfa' }, even, {}],
    ['mit Kellerautomat', { ...even, type: 'pda' }, { ...even, type: 'pda' }, { type: 'pda' }],
  ])('überlässt der Lehrperson eine Abgabe %s', (_, answer, key, changes) => {
    expect(gradeWith(answer, key, changes)).toEqual({ manual: true });
  });

  it('nimmt fehlende Übergänge hin, wenn sie auch der Lösung fehlen', () => {
    const partial = machine('dfa', '>0 1*', ['0 a 1']);
    expect(gradeWith(partial, partial)).toEqual({ points: 4 });
  });
});

describe('die Antwort', () => {
  it('ist leer ohne Zustand und fertig mit Start- und Endzustand', () => {
    expect(answerOf(emptyMachine('dfa'), 'de')).toEqual({ data: null, text: '', complete: false });
    expect(answerOf({ ...emptyMachine('pda'), startingStack: ['Z'] }, 'de').data).not.toBe(null);
    expect(answerOf(machine('dfa', '>0', []), 'de').complete).toBe(false);
    expect(answerOf(machine('dfa', '>0*', []), 'de').complete).toBe(true);
  });

  it('beschreibt auch den Stapel eines Kellerautomaten', () => {
    const pda = {
      ...machine('pda', '>0 1*', []),
      startingStack: ['Z'],
      transitions: [
        {
          id: 0,
          from: 0,
          to: 0,
          rules: [
            { read: 'a', stack: { op: 'push', symbol: 'A', ifTop: 'Z' } },
            { read: 'b', stack: { op: 'pop', symbol: 'A' } },
          ],
        },
        { id: 1, from: 0, to: 1, rules: [{ read: '', stack: { op: 'empty' } }] },
      ],
    };
    expect(answerOf(pda, 'de').text).toBe(
      [
        'Kellerautomat',
        'Zustände: q0 (Start), q1 (Ende)',
        'Stapel am Anfang: Z',
        'Übergänge:',
        'q0 → q0: a (oben Z, legt A); b (nimmt A)',
        'q0 → q1: ε (Stapel leer)',
      ].join('\n'),
    );
  });

  it('bleibt unter den Grenzen von tech-exam', () => {
    const { limits } = JSON.parse(read('../../schnittstelle/grenzen.json'));
    const ids = Array.from({ length: 400 }, (_, id) => id);
    const large = machine(
      'nfa',
      ids.map(id => `>${id}*`).join(' '),
      ids.map(id => `${id} a,b,c,d ${id}`),
    );
    expect(fits(answerOf(large, 'de'))).toBe(false);
    expect(answerOf(large, 'de').text.length).toBeLessThan(limits.answerTextChars);
  });
});

it('geht Schritt für Schritt zurück und wieder vor', () => {
  const history = createHistory('a');
  expect(history.add('a')).toBe(false);
  history.add('b');
  history.add('c');
  expect([history.undo(), history.undo(), history.undo(), history.canUndo()]).toEqual(['b', 'a', 'a', false]);
  expect([history.redo(), history.canRedo()]).toEqual(['b', true]);
  history.add('d');
  expect([history.canRedo(), history.undo(), history.redo()]).toEqual([false, 'b', 'd']);
});

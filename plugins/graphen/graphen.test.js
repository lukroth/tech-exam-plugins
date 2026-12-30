import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { answerOf } from './src/answer.js';
import { readFunction } from './src/function.js';
import { intersect, shapesOf } from './src/geometry.js';
import { addObject, movePoint, nextName, removeObject } from './src/model.js';
import { outlineOf, pixelDistance } from './src/outline.js';
import { TEXTS } from './src/texts.js';
import { ticksOf } from './src/ticks.js';
import { toolsFor } from './src/tools.js';
import { viewOf } from './src/view.js';

const read = name => readFileSync(join(import.meta.dirname, name), 'utf8');
const { examples, settings: definitions } = JSON.parse(read('plugin.json'));
/** Der gebaute Bewerter, wie er ausgeliefert wird. */
const grade = runInNewContext(`${read('grader.js')}; grade`);
const defaults = Object.fromEntries(definitions.map(({ key, default: value }) => [key, value]));

const P = (x, y) => ({ type: 'point', x, y });
const O = (type, ...of) => ({ type, of });
const draw = (...objects) => objects.reduce((drawing, object) => addObject(drawing, object).objects, []);
const lastShape = objects => shapesOf(objects).get(objects.length);
const near = (x, y) => ({ x: expect.closeTo(x, 9), y: expect.closeTo(y, 9) });

describe('der Rechenkern', () => {
  it.each([
    ['Mittelpunkt', [P(0, 0), P(4, 2), O('midpoint', 1, 2)], { kind: 'point', x: 2, y: 1 }],
    ['Mittelsenkrechte', [P(0, 0), P(4, 0), O('bisector', 1, 2)], { kind: 'line', x: 2, y: 0, dx: 0, dy: 1 }],
    ['Senkrechte', [P(0, 0), P(1, 0), O('segment', 1, 2), P(3, 5), O('perpendicular', 3, 4)], { kind: 'line', ...near(3, 5), dx: expect.closeTo(0), dy: 1 }],
    ['Parallele', [P(0, 0), P(0, 1), O('line', 1, 2), P(3, 5), O('parallel', 3, 4)], { kind: 'line', x: 3, y: 5, dx: 0, dy: 1 }],
    [
      'Winkelhalbierende',
      [P(5, 0), P(0, 0), P(0, 2), O('angleBisector', 1, 2, 3)],
      { kind: 'line', x: 0, y: 0, dx: expect.closeTo(Math.SQRT1_2), dy: expect.closeTo(Math.SQRT1_2) },
    ],
    ['gestreckter Winkel', [P(5, 0), P(0, 0), P(-2, 0), O('angleBisector', 1, 2, 3)], { kind: 'line', x: 0, y: 0, dx: expect.closeTo(0), dy: 1 }],
    ['Zirkel', [P(0, 0), P(3, 4), P(9, 9), O('compass', 1, 2, 3)], { kind: 'circle', x: 9, y: 9, r: 5 }],
  ])('%s', (_, objects, expected) => {
    expect(lastShape(draw(...objects))).toEqual(expected);
  });

  it('rechnet Funktionen aus ihren Punkten', () => {
    expect(lastShape(draw(P(1, -3), P(3, 1), O('parabola', 1, 2))).f(0)).toBeCloseTo(-2);
    expect(lastShape(draw(P(0, 1), P(Math.PI / 2, 3), O('sine', 1, 2))).f(-Math.PI / 2)).toBeCloseTo(-1);
    expect(lastShape(draw(P(0, 1), P(1, 2), O('exponential', 1, 2))).f(3)).toBeCloseTo(8);
  });

  it('schneidet Geraden und Kreise', () => {
    const line = { kind: 'line', x: 0, y: 1, dx: 1, dy: 0 };
    const circle = { kind: 'circle', x: 0, y: 0, r: 1 };
    // Eine Tangente berührt an einer Stelle, die doppelt zählt.
    expect(intersect(line, circle)).toEqual([near(0, 1), near(0, 1)].map(at => ({ kind: 'point', ...at })));
    expect(intersect(circle, { ...circle, x: 1 }).map(({ y }) => Math.abs(y))).toEqual([expect.closeTo(Math.sqrt(3) / 2), expect.closeTo(Math.sqrt(3) / 2)]);
    expect(intersect({ ...line, y: 2 }, circle)).toEqual([]);
    expect(intersect(line, { kind: 'segment', from: { x: 5, y: 2 }, to: { x: 5, y: 3 } })).toEqual([null]);
  });

  it('lässt weg, was es gerade nicht gibt, samt allem davon', () => {
    const parallel = draw(P(0, 0), P(1, 0), O('line', 1, 2), P(0, 1), O('parallel', 3, 4), { type: 'intersection', of: [3, 5], index: 0 }, O('circle', 6, 1));
    expect([6, 7].map(id => shapesOf(parallel).get(id))).toEqual([null, null]);
    expect(lastShape(draw(P(0, 0), P(0, 3), O('parabola', 1, 2)))).toBe(null);
    expect(lastShape(draw(P(0, -1), P(1, 3), O('exponential', 1, 2)))).toBe(null);
  });
});

describe('die Zeichnung', () => {
  it('benennt Punkte der Reihe nach', () => {
    expect(nextName([{ name: 'A' }, { name: 'C' }])).toBe('B');
    expect(nextName([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(name => ({ name })))).toBe('A1');
  });

  it('löscht mit, was davon abhängt, aber nichts Vorgegebenes', () => {
    const objects = draw(P(0, 0), P(1, 1), O('line', 1, 2), P(5, 5));
    expect(removeObject(objects, 1).map(({ id }) => id)).toEqual([2, 4]);
    expect(removeObject(objects, 1, id => id === 3)).toBe(objects);
  });

  it('findet, was nahe bei einem Tipp liegt', () => {
    const view = { xMin: 0, xMax: 10, yMin: 0, yMax: 100 };
    const outline = outlineOf({ kind: 'line', x: 0, y: 0, dx: Math.SQRT1_2, dy: Math.SQRT1_2 }, view);
    expect(pixelDistance(outline, { x: 5, y: 5 }, { x: 100, y: 10 })).toBeCloseTo(0);
    expect(pixelDistance([{ x: 0, y: 0 }], { x: 3, y: 4 }, { x: 1, y: 1 })).toBe(5);
  });

  it('zieht eine Kurve von Hand durch jeden Punkt', () => {
    const points = [P(0, 0), P(1, 3), P(2, 1)];
    const outline = outlineOf({ kind: 'curve', points }, viewOf(defaults));
    for (const { x, y } of points) expect(outline).toContainEqual(expect.objectContaining({ x, y }));
  });

  it('macht aus verdrehten Grenzen einen brauchbaren Ausschnitt', () => {
    expect(viewOf({ xMin: 5, xMax: -5, yMin: 0, yMax: 0 })).toEqual({ xMin: -6, xMax: 6, yMin: -1, yMax: 1 });
  });

  it.each([
    [-6, 6, 700, [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]],
    [0, 1000, 600, [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]],
    [-0.5, 0.5, 300, [-0.4, -0.2, 0, 0.2, 0.4]],
    [101, 199, 300, [120, 140, 160, 180]],
  ])('beschriftet die Achse von %s bis %s mit runden Zahlen', (min, max, pixels, expected) => {
    expect(ticksOf(min, max, pixels)).toEqual(expected);
  });

  it('hat zu jedem Werkzeug Namen und Anleitung, in allen Sprachen', () => {
    const ids = toolsFor('all')
      .map(({ id }) => id)
      .sort();
    for (const { names, hints } of Object.values(TEXTS)) {
      expect(Object.keys(names).sort()).toEqual(ids);
      expect(Object.keys(hints).sort()).toEqual(ids);
    }
  });
});

describe('die Antwort', () => {
  it('ist leer, solange nichts gezeichnet ist', () => {
    expect(answerOf([], 'de')).toEqual({ data: null, text: '', complete: false });
  });

  it.each([
    ['y = x + 1', P(0, 1), P(1, 2)],
    ['y = −x', P(0, 0), P(1, -1)],
    ['y = −0.5x − 2', P(0, -2), P(2, -3)],
    ['y = 3', P(0, 3), P(1, 3)],
    ['x = 2', P(2, 3), P(2, 1)],
  ])('nennt die Gleichung %s', (equation, a, b) => {
    expect(answerOf(draw(a, b, O('line', 1, 2)), 'de').text).toMatch(new RegExp(`Gerade A B: ${equation.replace(/[.+]/g, '\\$&')}$`));
  });

  it('passt mit so vielen Objekten, wie die Zeichnung fasst, in die Grenzen', () => {
    const { limits } = JSON.parse(read('../../schnittstelle/grenzen.json'));
    const objects = draw(...Array.from({ length: 100 }, (_, index) => [P(-1234.5678, -1234.5678), P(-1234.5678, index), O('perpendicular', 1, 1)]).flat());
    const { data, text } = answerOf(objects, 'de');
    expect(JSON.stringify(data).length).toBeLessThan(limits.answerChars);
    expect(text.length).toBeLessThan(limits.answerTextChars);
  });
});

describe('der Bewerter', () => {
  const gradeWith = (answer, key, changes = {}) =>
    grade(0, answer && { objects: answer }, { settings: { ...defaults, ...changes }, key: key && { objects: key }, text: '' }, 4);
  const line = draw(P(0, -1), P(1, 1), O('line', 1, 2));

  it.each(examples.map(example => [example.title.de, example]))('erkennt die Musterlösung: %s', (_, { settings, solution, starter, maxPoints }) => {
    const params = { settings: { ...settings, grading: 'auto' }, key: solution.data, text: '' };
    expect(answerOf(solution.data.objects, 'de')).toMatchObject(solution);
    expect(grade(0, solution.data, params, maxPoints)).toEqual({ points: maxPoints });
    // Wer nur die Vorgabe abgibt, bekommt nichts von selbst.
    if (starter !== null) expect(grade(0, starter.data, params, maxPoints)).toEqual({ manual: true });
  });

  it.each([
    ['dieselbe Gerade durch andere Punkte', draw(P(2, 3), P(-1, -3), O('line', 1, 2)), line],
    ['dieselbe Gerade, als Parallele konstruiert', line, draw(P(0, -1), P(1, 1), O('line', 1, 2))],
    ['eine Strecke in der anderen Richtung', draw(P(1, 1), P(0, 0), O('segment', 1, 2)), draw(P(0, 0), P(1, 1), O('segment', 1, 2))],
    ['dieselbe Parabel durch einen anderen Punkt', draw(P(1, -3), P(-1, 1), O('parabola', 1, 2)), draw(P(1, -3), P(2, -2), O('parabola', 1, 2))],
    ['denselben Kreis durch einen anderen Punkt', draw(P(0, 0), P(0, 2), O('circle', 1, 2)), draw(P(0, 0), P(2, 0), O('circle', 1, 2))],
    ['dieselben Punkte in anderer Reihenfolge', draw(P(1, 2), P(3, 4)), draw(P(3, 4), P(1, 2))],
    ['eine Abweichung innerhalb der Toleranz', draw(P(1.05, 2.05)), draw(P(1, 2))],
  ])('gibt volle Punkte für %s', (_, answer, key) => {
    expect(gradeWith(answer, key)).toEqual({ points: 4 });
  });

  it.each([
    ['eine andere Gerade', draw(P(0, -1), P(1, 0), O('line', 1, 2)), line],
    ['eine Strecke statt einer Geraden', draw(P(0, -1), P(1, 1), O('segment', 1, 2)), line],
    ['einen Vektor in der falschen Richtung', draw(P(1, 1), P(0, 0), O('vector', 1, 2)), draw(P(0, 0), P(1, 1), O('vector', 1, 2))],
    ['viele Geraden, von denen eine stimmt', draw(P(0, -1), P(1, 1), O('line', 1, 2), P(0, 0), O('line', 1, 4)), line],
    ['einen Punkt zu viel', draw(P(0, -1), P(1, 1), O('line', 1, 2), P(4, 4)), line],
    ['eine Kurve von Hand', draw(P(0, 0), P(1, 1), O('curve', 1, 2)), draw(P(0, 0), P(1, 1), O('curve', 1, 2))],
    ['eine leere Musterlösung', line, []],
    ['eine fehlende Musterlösung', line, null],
  ])('überlässt der Lehrperson %s', (_, answer, key) => {
    expect(gradeWith(answer, key)).toEqual({ manual: true });
  });

  it.each([
    ['eine verschobene Gerade', draw(P(3, 0), P(13, 500), O('line', 1, 2)), draw(P(0, 0), P(10, 500), O('line', 1, 2))],
    ['eine andere Strecke', draw(P(8, 0), P(1, 250), O('segment', 1, 2)), draw(P(0, 0), P(5, 250), O('segment', 1, 2))],
    ['einen Punkt an der falschen Stelle', draw(P(9, 250)), draw(P(1, 250))],
  ])('misst jede Achse für sich und überlässt der Lehrperson %s', (_, answer, key) => {
    const view = { xMin: 0, xMax: 10, yMin: 0, yMax: 500, tolerance: 5 };
    expect(gradeWith(answer, key, view)).toEqual({ manual: true });
    expect(gradeWith(key, key, view)).toEqual({ points: 4 });
  });

  it('findet auch einen Graphen, der nur auf einem schmalen Stück zu sehen ist', () => {
    const steep = draw(P(0, 0), P(1, 4), O('parabola', 1, 2));
    expect(gradeWith(steep, steep, { xMin: -100, xMax: 100, yMin: 0, yMax: 10 })).toEqual({ points: 4 });
  });

  it('fällt nicht auf Punkte ohne Koordinaten herein', () => {
    const nowhere = [
      { id: 1, type: 'point' },
      { id: 2, type: 'point' },
      { id: 3, type: 'parabola', of: [1, 2] },
    ];
    expect(gradeWith(nowhere, draw(P(1, -3), P(3, 1), O('parabola', 1, 2)))).toEqual({ manual: true });
  });

  it('bewertet nie selbst, wenn die Lehrperson das will', () => {
    expect(gradeWith(line, line, { grading: 'manual' })).toEqual({ manual: true });
  });

  it('gibt für nichts keine Punkte', () => {
    expect(gradeWith(null, line)).toEqual({ points: 0 });
  });
});

describe('vorgegebene Funktionen', () => {
  it.each([
    ['0.5*x^2 - 2', 4, 6],
    ['0,5x²−2', 4, 6],
    ['f(x) = 2x', 3, 6],
    ['f1(x)=x(x-1)', 3, 6],
    ['y=(x+1)(x-1)', 3, 8],
    ['2sin(pi*x/2)', 1, 2],
    ['e^x', 1, Math.E],
    ['2^-x', 1, 0.5],
    ['-x^2', 3, -9],
    ['2^3^x', 1, 8],
    ['|x-1|', -2, 3],
    ['2|x|+1', -2, 5],
    ['arctan(x)', 1, Math.PI / 4],
    ['log(x)', 100, 2],
    ['ln(x)', Math.E, 1],
    ['√(x)/2x', 4, 4],
    ['6/2/3', 0, 1],
    ['1-2-3', 0, -4],
  ])('%s an der Stelle %s', (term, x, y) => {
    expect(readFunction(term)(x)).toBeCloseTo(y);
  });

  it.each(['', 'x=2', 'foo=x', 'foo((', 'sin x', '2x)', '(x', 'x2', 'a*x', 'x+', 'x;1', '|x', '|x|x|', 'constructor'])(
    'sagt, wenn es «%s» nicht versteht',
    term => {
      expect(() => readFunction(term)).toThrow();
    },
  );
});

it('verschiebt nur den gemeinten Punkt', () => {
  expect(movePoint(draw(P(0, 0), P(1, 1)), 2, 5, 6).map(({ x, y }) => [x, y])).toEqual([
    [0, 0],
    [5, 6],
  ]);
});

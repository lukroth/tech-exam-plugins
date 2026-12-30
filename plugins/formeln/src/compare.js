import { negate, parse, Unreadable } from './parse.js';

/**
 * Vergleicht zwei Formeln, auf zwei Arten:
 *
 * - **gleichwertig**: Beide geben an vielen Stellen denselben Wert. `2(x+1)` und `2x+2`.
 * - **gleiche Form**: Dasselbe bis auf die Reihenfolge und Malpunkte. `2x+2`
 *   und `2+x\cdot2`, auch `\frac{x}{2}` und `\frac12x`, aber nicht `2(x+1)`.
 *
 * Im Zweifel heisst es «nicht gleich»: Dann schaut die Lehrperson hin.
 */

/** Feste Stellen, damit derselbe Vergleich immer gleich ausgeht. Krumm, damit nichts zufällig passt. */
const SAMPLES = 24;
const ENOUGH_SAMPLES = 8;

const CONSTANTS = { pi: Math.PI, e: Math.E, degree: Math.PI / 180, infty: NaN, emptyset: NaN, Reals: NaN };

function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let result = 1;
  for (let i = 2; i <= n; i += 1) result *= i;
  return result;
}

const CALLS = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  arcsin: Math.asin,
  arccos: Math.acos,
  arctan: Math.atan,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  ln: Math.log,
  log: (x, base) => Math.log(x) / Math.log(base),
  abs: Math.abs,
  root: (x, index) => power(x, 1 / index),
  fact: factorial,
  binom: (n, k) => factorial(n) / (factorial(k) * factorial(n - k)),
};

/**
 * Ein Wert und wie weit er durch das Runden des Computers daneben liegen kann.
 * Nur so lassen sich sehr kleine und sehr grosse Zahlen auseinanderhalten:
 * Eine feste Schranke machte aus jeder Elementarladung null.
 */
const ROUNDING = 1e-15;
const TOO_SMALL = 1e-290;
const UNDEFINED = { v: NaN, error: 0 };

function rounded(v, error) {
  // Fast null heisst hier: zu klein für den Computer. Das sagt nichts über den Wert.
  if (!Number.isFinite(v) || (v !== 0 && Math.abs(v) < TOO_SMALL)) return UNDEFINED;
  return { v, error: error === 0 && Number.isSafeInteger(v) ? 0 : error + Math.abs(v) * ROUNDING };
}

const plus = (a, b) => rounded(a.v + b.v, a.error + b.error);
const times = (a, b) => (a.v * b.v === 0 && a.v !== 0 && b.v !== 0 ? UNDEFINED : rounded(a.v * b.v, Math.abs(a.v) * b.error + Math.abs(b.v) * a.error));

function apply(calculate, args) {
  if (args.some(({ v }) => Number.isNaN(v))) return UNDEFINED;
  const values = args.map(({ v }) => v);
  const result = calculate(...values);
  let error = 0;
  args.forEach((arg, position) => {
    if (arg.error === 0) return;
    // Am Rand, etwa bei der Wurzel aus fast null, geht es nur in eine Richtung.
    const shifts = [arg.error, -arg.error].map(shift =>
      Math.abs(calculate(...values.map((value, index) => (index === position ? value + shift : value))) - result),
    );
    error += Math.max(0, ...shifts.filter(Number.isFinite));
  });
  return rounded(result, error);
}

/** Ungerade Wurzeln gibt es auch aus negativen Zahlen, gleich ob als Wurzel oder als Potenz geschrieben. */
function power(base, exponent) {
  if (base < 0 && !Number.isInteger(exponent)) {
    const odd = [3, 5, 7, 9].find(root => Math.abs(exponent * root - Math.round(exponent * root)) < 1e-9);
    if (odd !== undefined) return (Math.round(exponent * odd) % 2 === 0 ? 1 : -1) * Math.abs(base) ** exponent;
  }
  const result = base ** exponent;
  return result === 0 && base !== 0 ? NaN : result;
}

function evaluate(node, values) {
  const inner = () => node.a.map(part => evaluate(part, values));
  switch (node.t) {
    case 'num':
      return rounded(node.v, 0);
    case 'sym':
      return node.n in CONSTANTS ? rounded(CONSTANTS[node.n], 0) : { v: values[node.n], error: 0 };
    case 'add':
      return inner().reduce(plus);
    case 'mul':
      return inner().reduce(times);
    case 'inv':
      return apply(value => 1 / value, inner());
    case 'pow':
      return apply(power, inner());
    case 'fn':
      return apply(CALLS[node.n], inner());
    default:
      return UNDEFINED;
  }
}

function collectSymbols(node, found = new Set()) {
  if (node.t === 'sym' && !(node.n in CONSTANTS)) found.add(node.n);
  for (const part of node.a ?? []) collectSymbols(part, found);
  return found;
}

/** Werte für alle Buchstaben an Stelle `index`, mal gross, mal klein, mal negativ. */
function sampleValues(names, index) {
  const values = {};
  names.forEach((name, position) => {
    const wave = Math.sin((index + 1) * 12.9898 + (position + 1) * 78.233) * 43758.5453;
    const fraction = wave - Math.floor(wave);
    const size = [1, 3, 10][index % 3];
    values[name] = (index % 2 === 0 ? fraction : 2 * fraction - 1) * size + 0.01;
  });
  return values;
}

/** Zwei Werte mit ihren Fehlern. Die Fehler sind geschätzt, darum mit Reserve. */
function isClose(a, b, tolerance = 0) {
  return Math.abs(a.v - b.v) <= Math.max(tolerance * Math.abs(b.v), 16 * (a.error + b.error));
}

/** Genau genug, um etwas über den Wert zu sagen. */
const isUsable = ({ v, error }) => Number.isFinite(v) && (error <= 1e-6 * Math.abs(v) || error <= 1e-12);

/** Beide Werte an allen Stellen, an denen es sie gibt. `null`: Die beiden sind nicht am selben Ort definiert, oder zu selten. */
function sampledPairs(a, b) {
  const names = [...collectSymbols(b, collectSymbols(a))].sort();
  const pairs = [];
  for (let index = 0; index < SAMPLES; index += 1) {
    const values = sampleValues(names, index);
    const pair = [evaluate(a, values), evaluate(b, values)];
    const usable = pair.filter(isUsable).length;
    if (usable === 1) return null;
    if (usable === 2) pairs.push(pair);
  }
  return pairs.length >= ENOUGH_SAMPLES ? pairs : null;
}

function sameValues(a, b, tolerance = 0) {
  return sampledPairs(a, b)?.every(([left, right]) => isClose(left, right, tolerance)) ?? false;
}

/** Zwei Gleichungen sagen dasselbe, wenn ihre Differenzen ein festes Vielfaches voneinander sind. */
function sameEquation(a, b) {
  const difference = ({ a: [left, right] }) => ({ t: 'add', a: [left, negate(right)] });
  const pairs = sampledPairs(difference(a), difference(b))?.filter(pair => pair.some(({ v }) => Math.abs(v) > 1e-6));
  if (!pairs || pairs.length < ENOUGH_SAMPLES) return false;
  const [[left, right]] = pairs;
  if (left.v === 0 || right.v === 0) return false;
  const ratio = { v: left.v / right.v, error: Math.abs(left.v / right.v) * (ROUNDING + left.error / Math.abs(left.v) + right.error / Math.abs(right.v)) };
  return pairs.every(([x, y]) => isClose(x, times(ratio, y)));
}

const flatten = (type, parts) => parts.flatMap(part => (part.t === type ? part.a : [part]));

/**
 * Bringt eine Formel in eine Fassung, in der Reihenfolge und Schreibweise nicht
 * mehr zählen, ohne zu rechnen: `\frac{x}{2}` und `\frac{1}{2}x` sind danach
 * gleich, `2+3` und `5` nicht.
 */
function normalise(node) {
  if (node.a === undefined) return node;
  const parts = node.a.map(normalise);
  if (node.t === 'add') return { t: 'add', a: sorted(flatten('add', parts)) };
  if (node.t === 'mul') return normaliseProduct(flatten('mul', parts));
  if (node.t === 'inv') return normaliseProduct(parts[0].t === 'mul' ? parts[0].a.map(reciprocal) : [reciprocal(parts[0])]);
  if (node.t === 'rel' && (node.n === '>' || node.n === '>=')) return { t: 'rel', n: node.n.replace('>', '<'), a: parts.reverse() };
  if (node.t === 'rel' && (node.n === '=' || node.n === '!=')) return { ...node, a: sorted(parts) };
  if (node.t === 'set' || node.t === 'list') return { ...node, a: sorted(parts) };
  return { ...node, a: parts };
}

const isOne = node => node.t === 'num' && node.v === 1;
const isMinus = node => node.t === 'num' && node.v === -1;

/** Der Kehrwert eines Produkts ist das Produkt der Kehrwerte: `\frac{1}{2x}` und `\frac{1}{2}\frac{1}{x}`. Ein Doppelbruch bleibt einer. */
const reciprocal = node => (isMinus(node) ? node : { t: 'inv', a: [node] });

/** Minuszeichen bleiben alle stehen: `\frac{-x}{-y}` ist noch nicht gekürzt. */
function normaliseProduct(factors) {
  const rest = factors.filter(factor => !isOne(factor));
  if (rest.length === 0) return { t: 'num', v: 1 };
  return rest.length === 1 ? rest[0] : { t: 'mul', a: sorted(rest) };
}

/** Wie viele Bruchstriche dastehen. `\frac{a}{b}\cdot\frac{c}{d}` ist noch nicht `\frac{ac}{bd}`. */
const countFractions = node => (node.t === 'inv' ? 1 : 0) + (node.a ?? []).reduce((total, part) => total + countFractions(part), 0);

const keyOf = node => (node.t === 'num' ? `#${node.v}` : `${node.t}:${node.n ?? ''}(${(node.a ?? []).map(keyOf).join(',')})`);
const sorted = nodes =>
  nodes
    .map(node => [keyOf(node), node])
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([, node]) => node);

export const sameForm = (a, b) => countFractions(a) === countFractions(b) && keyOf(normalise(a)) === keyOf(normalise(b));

/** Eine einzige Zahl, wahlweise mit Vorzeichen, Zehnerpotenz und Einheit: `-1.5\cdot10^3\frac{m}{s}`. */
function isMeasured(node) {
  const plain = normalise(node);
  const factors = plain.t === 'mul' ? plain.a : [plain];
  const isPower = part => part.t === 'pow' && part.a[1].t !== 'add' && collectSymbols(part.a[1]).size === 0;
  const isTen = part => (part.t === 'num' && part.v === 10) || (isPower(part) && part.a[0].t === 'num' && part.a[0].v === 10);
  const numbers = factors.filter(part => part.t === 'num' && part.v !== -1 && part.v !== 10);
  const others = factors.filter(part => part.t !== 'num' && !isTen(part));
  const isUnit = part => part.t === 'sym' || (isPower(part) && part.a[0].t === 'sym') || (part.t === 'inv' && (isTen(part.a[0]) || isUnit(part.a[0])));
  return numbers.length <= 1 && others.every(isUnit);
}

/** `x = 3` und `f(x) = 3`: Ein Name und sein Wert. `null` bei allem, was noch nicht aufgelöst ist. */
function solutionOf(node) {
  if (node.t !== 'rel' || node.n !== '=') return null;
  const isName = part =>
    part.t === 'sym' || (part.t === 'mul' && part.a.length === 2 && part.a.every(({ t }) => t === 'sym') && /^[fghFGHs-v]/.test(part.a[0].n));
  const [left, right] = node.a;
  for (const [name, value] of [
    [left, right],
    [right, left],
  ])
    if (isName(name) && !collectSymbols(value).has(name.n)) return { name, value };
  return null;
}

/** Wie viele verschiedene Unbekannte vorkommen. `x_1` und `x_2` sind zwei Lösungen für dieselbe. */
const countUnknowns = items => new Set(items.map(item => solutionOf(item)?.name).map(name => (name ? keyOf(name).replace(/_[^,)]*/, '') : ''))).size;

function sameItems(mine, goal, options) {
  if (mine.length !== goal.length) return false;
  // Bei `x=1;y=2` darf der Name nicht fehlen: `2;1` könnte beides heissen.
  const itemOptions = { ...options, isNamed: countUnknowns(mine) > 1 || countUnknowns(goal) > 1 };
  const open = [...goal];
  return mine.every(item => {
    const index = open.findIndex(other => sameNode(item, other, itemOptions));
    if (index >= 0) open.splice(index, 1);
    return index >= 0;
  });
}

function sameNode(mine, goal, options) {
  if (mine.t !== goal.t) {
    // Den Namen davor darf man weglassen oder dazuschreiben.
    const solution = solutionOf(mine.t === 'rel' ? mine : goal);
    if (solution !== null) return !options.isNamed && (mine.t === 'rel' ? sameNode(solution.value, goal, options) : sameNode(mine, solution.value, options));
  }
  const structured = ['tuple', 'set', 'list'];
  if (structured.includes(mine.t) || structured.includes(goal.t)) {
    if (mine.t === 'tuple' && goal.t === 'tuple')
      return mine.a.length === goal.a.length && mine.a.every((part, index) => sameNode(part, goal.a[index], options));
    // `\{1;2\}` und `1;2` meinen dieselben Lösungen.
    if (mine.t === 'tuple' || goal.t === 'tuple') return false;
    const itemsOf = node => (structured.includes(node.t) ? node.a : [node]);
    return sameItems(itemsOf(mine), itemsOf(goal), options);
  }
  if (sameForm(mine, goal)) return true;
  if (mine.t === 'rel') return goal.t === 'rel' && sameRelation(mine, goal, options);
  if (options.tolerance > 0 && isMeasured(mine) && sameValues(mine, goal, options.tolerance)) return true;
  return options.anyForm && sameValues(mine, goal);
}

function sameRelation(mine, goal, options) {
  if (mine.n === '=' && goal.n === '=') {
    const [a, b] = [solutionOf(mine), solutionOf(goal)];
    // Verlangt ist die Lösung: `2x+4=10` ist zwar gleichwertig mit `x=3`, aber noch nicht gelöst.
    if (b !== null) return a !== null && sameForm(a.name, b.name) && sameNode(a.value, b.value, options);
    return options.anyForm && sameEquation(mine, goal);
  }
  const [a, b] = [mine, goal].map(({ n, a: sides }) => (n.startsWith('>') ? { n: n.replace('>', '<'), sides: [...sides].reverse() } : { n, sides }));
  return a.n === b.n && a.sides.every((side, index) => sameNode(side, b.sides[index], options));
}

/**
 * @param {string} mine die Antwort, LaTeX
 * @param {string} goal die Musterlösung, LaTeX
 * @param {{ anyForm: boolean, tolerance: number }} options `tolerance` als Anteil, etwa `0.01`
 */
export function isSame(mine, goal, options) {
  try {
    return sameNode(parse(mine), parse(goal), options);
  } catch (error) {
    if (error instanceof Unreadable) return false;
    throw error;
  }
}

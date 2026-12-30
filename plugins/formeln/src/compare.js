import { invert, mul, negate, parse, Unreadable } from './parse.js';

/**
 * Vergleicht zwei Formeln, auf zwei Arten:
 *
 * - **gleichwertig**: Beide geben an vielen Stellen denselben Wert. `2(x+1)` und `2x+2`.
 * - **gleiche Form**: Dasselbe bis auf die Reihenfolge und die Schreibweise von
 *   Brüchen und Wurzeln. `2x+2` und `2+x\cdot2`, aber nicht `2(x+1)`.
 *
 * Im Zweifel heisst es «nicht gleich»: Dann schaut die Lehrperson hin.
 */

/** Feste Stellen, damit derselbe Vergleich immer gleich ausgeht. Krumm, damit nichts zufällig passt. */
const SAMPLES = 24;
const ENOUGH_SAMPLES = 8;
const PRECISION = 1e-9;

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
  fact: factorial,
  binom: (n, k) => factorial(n) / (factorial(k) * factorial(n - k)),
};

/** Ungerade Wurzeln aus negativen Zahlen gibt es in der Schule nicht; auch hier ist das kein Wert. */
function evaluate(node, values) {
  const inner = () => node.a.map(part => evaluate(part, values));
  switch (node.t) {
    case 'num':
      return node.v;
    case 'sym':
      return CONSTANTS[node.n] ?? values[node.n];
    case 'add':
      return inner().reduce((total, value) => total + value, 0);
    case 'mul':
      return inner().reduce((total, value) => total * value, 1);
    case 'pow': {
      const [base, exponent] = inner();
      // JavaScript: NaN ** 0 ist 1.
      return Number.isNaN(base) ? NaN : base ** exponent;
    }
    case 'fn':
      return CALLS[node.n](...inner());
    default:
      return NaN;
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

function isClose(a, b, tolerance) {
  if (a === b) return true;
  return Math.abs(a - b) <= Math.max(tolerance * Math.abs(b), PRECISION * Math.max(Math.abs(a), Math.abs(b)), 1e-12);
}

/** Beide Werte an allen Stellen, an denen es sie gibt. `null`: Die beiden sind nicht am selben Ort definiert, oder zu selten. */
function sampledPairs(a, b) {
  const names = [...collectSymbols(b, collectSymbols(a))].sort();
  const pairs = [];
  for (let index = 0; index < SAMPLES; index += 1) {
    const values = sampleValues(names, index);
    const pair = [evaluate(a, values), evaluate(b, values)];
    const defined = pair.filter(Number.isFinite).length;
    if (defined === 1) return null;
    if (defined === 2) pairs.push(pair);
  }
  return pairs.length >= ENOUGH_SAMPLES ? pairs : null;
}

function sameValues(a, b, tolerance = 0) {
  return sampledPairs(a, b)?.every(([left, right]) => isClose(left, right, tolerance)) ?? false;
}

/** Zwei Gleichungen sagen dasselbe, wenn ihre Differenzen ein festes Vielfaches voneinander sind. */
function sameEquation(a, b) {
  const difference = ({ a: [left, right] }) => ({ t: 'add', a: [left, negate(right)] });
  const pairs = sampledPairs(difference(a), difference(b))?.filter(([left, right]) => Math.abs(left) > 1e-6 || Math.abs(right) > 1e-6);
  if (!pairs || pairs.length < ENOUGH_SAMPLES) return false;
  const [[left, right]] = pairs;
  const ratio = left / right;
  return Number.isFinite(ratio) && ratio !== 0 && pairs.every(([x, y]) => isClose(x, ratio * y, 0));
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
  if (node.t === 'add') {
    const terms = flatten('add', parts).filter(part => !(part.t === 'num' && part.v === 0));
    if (terms.length === 0) return { t: 'num', v: 0 };
    return terms.length === 1 ? terms[0] : { t: 'add', a: sorted(terms) };
  }
  if (node.t === 'mul') return normaliseProduct(flatten('mul', parts));
  if (node.t === 'pow') return normalisePower(parts);
  if (node.t === 'rel' && (node.n === '>' || node.n === '>=')) return { t: 'rel', n: node.n.replace('>', '<'), a: parts.reverse() };
  if (node.t === 'rel' && (node.n === '=' || node.n === '!=')) return { ...node, a: sorted(parts) };
  if (node.t === 'set' || node.t === 'list') return { ...node, a: sorted(parts) };
  return { ...node, a: parts };
}

function normaliseProduct(factors) {
  let sign = 1;
  const rest = [];
  for (const factor of factors) {
    if (factor.t === 'num' && factor.v < 0) {
      sign = -sign;
      if (factor.v !== -1) rest.push({ ...factor, v: -factor.v });
    } else if (!(factor.t === 'num' && factor.v === 1)) rest.push(factor);
  }
  if (sign < 0) rest.push({ t: 'num', v: -1 });
  if (rest.length === 0) return { t: 'num', v: 1 };
  return rest.length === 1 ? rest[0] : { t: 'mul', a: sorted(rest) };
}

function normalisePower([base, exponent]) {
  if (exponent.t === 'num' && exponent.v === 1) return base;
  // Der Kehrwert eines Produkts ist das Produkt der Kehrwerte: `\frac{1}{2x}` und `\frac{1}{2}\cdot\frac{1}{x}`.
  if (exponent.t === 'num' && exponent.v === -1) {
    if (base.t === 'mul') return normaliseProduct(base.a.map(part => normalisePower([part, exponent])));
    if (base.t === 'num' && Math.abs(base.v) === 1) return base;
    if (base.t === 'num' && base.v < 0) return normaliseProduct([{ t: 'num', v: -1 }, normalisePower([{ ...base, v: -base.v }, exponent])]);
    if (base.t === 'pow') return normalisePower([base.a[0], normaliseProduct(flatten('mul', [base.a[1], exponent]))]);
  }
  return { t: 'pow', a: [base, exponent] };
}

const keyOf = node => (node.t === 'num' ? `#${Number(node.v.toPrecision(12))}` : `${node.t}:${node.n ?? ''}(${(node.a ?? []).map(keyOf).join(',')})`);
const sorted = nodes =>
  nodes
    .map(node => [keyOf(node), node])
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([, node]) => node);

export const sameForm = (a, b) => keyOf(normalise(a)) === keyOf(normalise(b));

/** Eine einzige Zahl, wahlweise mit Vorzeichen, Zehnerpotenz und Einheit: `-1.5\cdot10^3\frac{m}{s}`. */
function isMeasured(node) {
  const plain = normalise(node);
  const factors = plain.t === 'mul' ? plain.a : [plain];
  const isPower = part => part.t === 'pow' && part.a[1].t !== 'add' && collectSymbols(part.a[1]).size === 0;
  const isTen = part => (part.t === 'num' && part.v === 10) || (isPower(part) && part.a[0].t === 'num' && part.a[0].v === 10);
  const numbers = factors.filter(part => part.t === 'num' && part.v !== -1 && part.v !== 10);
  const others = factors.filter(part => part.t !== 'num' && !isTen(part));
  const isUnit = part => part.t === 'sym' || (isPower(part) && part.a[0].t === 'sym');
  return numbers.length <= 1 && others.every(isUnit);
}

/** `x = 3` und `f(x) = 3`: links steht nur, wie das Ergebnis heisst. */
function valueOf(node) {
  if (node.t !== 'rel' || node.n !== '=') return null;
  const [name, value] = node.a;
  const isName = name.t === 'sym' || (name.t === 'mul' && name.a.length === 2 && name.a.every(part => part.t === 'sym') && /^[fghFGHs-v]/.test(name.a[0].n));
  return isName && !collectSymbols(value).has(name.n) ? value : null;
}

function sameItems(mine, goal, options) {
  if (mine.length !== goal.length) return false;
  const open = [...goal];
  return mine.every(item => {
    const index = open.findIndex(other => sameNode(item, other, options));
    if (index >= 0) open.splice(index, 1);
    return index >= 0;
  });
}

function sameNode(mine, goal, options) {
  if (mine.t !== goal.t) {
    // Den Namen davor darf man weglassen oder dazuschreiben.
    if (mine.t === 'rel' && goal.t !== 'rel') return valueOf(mine) !== null && sameNode(valueOf(mine), goal, options);
    if (goal.t === 'rel' && mine.t !== 'rel') return valueOf(goal) !== null && sameNode(mine, valueOf(goal), options);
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
  if (mine.t === 'rel') {
    if (mine.n !== '=' || goal.n !== '=') return false;
    const [a, b] = [valueOf(mine), valueOf(goal)];
    if (a !== null && b !== null) return sameForm(mine.a[0], goal.a[0]) && sameNode(a, b, options);
    return options.anyForm && sameEquation(mine, goal);
  }
  if (options.tolerance > 0 && isMeasured(mine) && sameValues(mine, goal, options.tolerance)) return true;
  return options.anyForm && sameValues(mine, goal);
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

export { invert, mul };

/**
 * Liest eine Funktion von x, wie Lehrpersonen sie tippen: `0.5x^2 - 2`,
 * `f(x) = 2sin(pi*x)`, `e^-x`, `|x - 1|`. Was es nicht sicher versteht, wirft
 * einen Fehler, statt einen falschen Graphen zu zeichnen.
 */
const NAMES = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  arcsin: Math.asin,
  asin: Math.asin,
  arccos: Math.acos,
  acos: Math.acos,
  arctan: Math.atan,
  atan: Math.atan,
  exp: Math.exp,
  ln: Math.log,
  log: Math.log10,
  lg: Math.log10,
  sqrt: Math.sqrt,
  abs: Math.abs,
};
const CONSTANTS = { pi: Math.PI, π: Math.PI, e: Math.E };
const WORDS = [...Object.keys(NAMES), ...Object.keys(CONSTANTS), 'x'].sort((a, b) => b.length - a.length);
const TOKEN = new RegExp(`\\s*(\\d+(?:\\.\\d+)?|\\.\\d+|${WORDS.join('|')}|[-+*/^()|])`, 'y');

function tokenize(text) {
  const tokens = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < text.length) {
    const at = TOKEN.lastIndex;
    const [, token] = TOKEN.exec(text) ?? [];
    if (token === undefined) throw new Error(`unlesbar ab «${text.slice(at)}»`);
    tokens.push(token);
  }
  return tokens;
}

/** @returns {(x: number) => number} */
export function readFunction(source) {
  const text = source
    .trim()
    .replace(/^(?:y|[a-z]\d?\s*\(\s*x\s*\))\s*=/i, '')
    .replaceAll(/(\d),(\d)/g, '$1.$2')
    .replaceAll('−', '-')
    .replaceAll(/[·×]/g, '*')
    .replaceAll('²', '^2')
    .replaceAll('³', '^3')
    .replaceAll('√', 'sqrt')
    .trimEnd();
  const tokens = tokenize(text);
  let at = 0;
  const take = token => tokens[at] === token && Boolean((at += 1));
  const expect = token => {
    if (!take(token)) throw new Error(`${token} erwartet`);
  };

  function sum() {
    let left = product();
    while (tokens[at] === '+' || tokens[at] === '-') {
      const [before, sign] = [left, take('-') ? -1 : 1];
      if (sign === 1) take('+');
      const right = product();
      left = x => before(x) + sign * right(x);
    }
    return left;
  }

  function product() {
    let left = signed();
    while (true) {
      const before = left;
      if (take('*')) {
        const right = signed();
        left = x => before(x) * right(x);
      } else if (take('/')) {
        const right = signed();
        left = x => before(x) / right(x);
      } else if (startsFactor()) {
        const right = power();
        left = x => before(x) * right(x);
      } else return left;
    }
  }

  /** Im Betrag beendet der nächste Strich den Betrag. */
  let bars = 0;
  function startsFactor() {
    const next = tokens[at];
    if (next === undefined || /^[-+*/^)]$/.test(next)) return false;
    // `x2` und `2 3` schreibt niemand, der ein Produkt meint.
    if (/^[\d.]/.test(next)) throw new Error('Zahl ohne Zeichen davor');
    return next !== '|' || bars === 0;
  }

  function signed() {
    if (take('+')) return signed();
    if (!take('-')) return power();
    const inner = signed();
    return x => -inner(x);
  }

  function power() {
    const base = atom();
    if (!take('^')) return base;
    const exponent = signed();
    return x => base(x) ** exponent(x);
  }

  function atom() {
    const token = tokens[at];
    at += 1;
    if (token === undefined) throw new Error('unvollständig');
    if (/^[\d.]/.test(token)) return () => Number(token);
    if (token === 'x') return x => x;
    if (token in CONSTANTS) return () => CONSTANTS[token];
    if (token === '(') return inside(')');
    if (token === '|') {
      bars += 1;
      const inner = sum();
      bars -= 1;
      expect('|');
      return x => Math.abs(inner(x));
    }
    if (!(token in NAMES)) throw new Error(`${token} ist hier nicht verständlich`);
    // `sin^2(x)` oder `sin x` wären mehrdeutig.
    expect('(');
    const inner = inside(')');
    return x => NAMES[token](inner(x));
  }

  function inside(close) {
    const outer = bars;
    bars = 0;
    const inner = sum();
    bars = outer;
    expect(close);
    return inner;
  }

  const result = sum();
  if (at < tokens.length) throw new Error(`${tokens[at]} ist hier nicht verständlich`);
  return result;
}

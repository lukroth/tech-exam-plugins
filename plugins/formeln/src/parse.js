/**
 * Liest eine Formel aus LaTeX, wie MathLive sie schreibt, in einen Baum:
 *
 * - `{ t: 'num', v, plain }`: Zahl; `plain` heisst als Dezimalzahl geschrieben
 * - `{ t: 'sym', n }`: Buchstabe oder Name, auch `\pi` und `e`
 * - `{ t: 'add', a: […] }`, `{ t: 'mul', a: […] }`, `{ t: 'pow', a: [basis, exponent] }`
 * - `{ t: 'inv', a: [nenner] }`: Kehrwert. Jeder Bruchstrich und jedes Geteilt ergibt genau einen
 * - `{ t: 'fn', n, a: […] }`: Funktion, auch `root`, `abs` und `fact`
 * - `{ t: 'rel', n, a: [links, rechts] }`: `=`, `<`, `<=`, `>`, `>=`, `!=`
 * - `{ t: 'tuple' | 'set' | 'list', a: […] }`: Punkt oder Vektor, Menge, Aufzählung
 *
 * Was es nicht sicher versteht, wirft einen Fehler; dann bewertet die Lehrperson.
 */
export class Unreadable extends Error {}

const GREEK =
  'alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi rho sigma tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega ell hbar infty';
const SYMBOLS = new Map([
  ...GREEK.split(' ').map(name => [`\\${name}`, name]),
  ['\\pi', 'pi'],
  ['\\varnothing', 'emptyset'],
  ['\\emptyset', 'emptyset'],
  ['\\exponentialE', 'e'],
  ['\\imaginaryI', 'i'],
  ['\\R', 'Reals'],
  // Was MathLive aus getipptem `min`, `max` und `dx` macht.
  ['\\min', 'min'],
  ['\\max', 'max'],
  ['\\differentialD', 'd'],
]);
const FUNCTIONS = ['sin', 'cos', 'tan', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh', 'ln', 'lg', 'log', 'exp'];
const INVERSE = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' };
const RELATIONS = new Map([
  ['=', '='],
  ['<', '<'],
  ['>', '>'],
  ['\\lt', '<'],
  ['\\gt', '>'],
  ['\\le', '<='],
  ['\\leq', '<='],
  ['\\leqslant', '<='],
  ['\\ge', '>='],
  ['\\geq', '>='],
  ['\\geqslant', '>='],
  ['\\ne', '!='],
  ['\\neq', '!='],
]);
/** Zeichen ohne eigene Bedeutung: Abstände und Grössen. */
const IGNORED = /^\\(?:[,:;! ]|quad|qquad|left|right|big[lr]?|Big[lr]?|bigg[lr]?|Bigg[lr]?|middle|mleft|mright|displaystyle|limits|nolimits)$/;
const NAMES = ['\\mathrm', '\\operatorname', '\\text', '\\mathit', '\\textrm', '\\mathbf', '\\vec', '\\overrightarrow', '\\overline'];
const MAX_DEPTH = 60;

export const num = (v, plain = false) => ({ t: 'num', v, ...(plain ? { plain } : {}) });
export const sym = n => ({ t: 'sym', n });
export const mul = a => (a.length === 1 ? a[0] : { t: 'mul', a });
export const add = a => (a.length === 1 ? a[0] : { t: 'add', a });
export const pow = (base, exponent) => ({ t: 'pow', a: [base, exponent] });
export const negate = node => mul([num(-1), node]);
export const invert = node => ({ t: 'inv', a: [node] });

function tokenize(latex) {
  return (latex.match(/\\[a-zA-Z]+\*?|\\[^a-zA-Z]|\d+(?:\.\d+)?|\.\d+|\s+|[^\s]/gu) ?? []).filter(
    token => token.trim() !== '' && !(token !== '\\;' && IGNORED.test(token)),
  );
}

const SIGNS = ['+', '-', '−'];
const negateTimes = (times, node) => (times === 0 ? node : negate(negateTimes(times - 1, node)));
const isNumberFraction = ({ t, a }) => t === 'mul' && a.length === 2 && a[0].t === 'num' && a[1].t === 'inv' && a[1].a[0].t === 'num';
const isLetter = token => token !== undefined && /^\p{L}$/u.test(token);
const isNumber = token => token !== undefined && /^\.?\d/.test(token);

class Parser {
  constructor(latex) {
    this.tokens = tokenize(latex);
    this.at = 0;
    this.depth = 0;
    /** In `|…|` beendet der nächste Strich den Betrag. */
    this.bars = 0;
  }

  get next() {
    return this.tokens[this.at];
  }

  take(...expected) {
    if (!expected.includes(this.next)) return false;
    this.at += 1;
    return true;
  }

  expect(token) {
    if (!this.take(token)) throw new Unreadable(`${token} erwartet, ${this.next ?? 'Ende'} gefunden`);
  }

  deeper(read) {
    this.depth += 1;
    if (this.depth > MAX_DEPTH) throw new Unreadable('zu tief verschachtelt');
    const node = read();
    this.depth -= 1;
    return node;
  }

  /** Alles: eine Aufzählung mit `;`, sonst ein einzelner Ausdruck. */
  parseAll() {
    const items = this.items();
    if (this.next !== undefined) throw new Unreadable(`${this.next} ist hier nicht verständlich`);
    return items.length === 1 ? items[0] : { t: 'list', a: items };
  }

  /** Getrennt mit Strichpunkt. Ein Komma ist mehrdeutig: Aufzählung oder Dezimalkomma. */
  items() {
    const items = [this.relation()];
    while (this.take(';', '\\;')) items.push(this.relation());
    if (this.next === ',') throw new Unreadable('Komma');
    return items;
  }

  relation() {
    const left = this.sum();
    const name = RELATIONS.get(this.next);
    if (name === undefined) return left;
    this.at += 1;
    const node = { t: 'rel', n: name, a: [left, this.sum()] };
    if (RELATIONS.has(this.next)) throw new Unreadable('mehrere Vergleiche');
    return node;
  }

  sum() {
    return this.deeper(() => {
      const terms = [];
      do {
        const minuses = this.minuses();
        terms.push(negateTimes(minuses, this.product()));
      } while (SIGNS.includes(this.next));
      return add(terms);
    });
  }

  /** Mehrere heben sich nicht auf: Das wäre schon gerechnet. */
  minuses() {
    let count = 0;
    while (SIGNS.includes(this.next)) {
      if (this.next !== '+') count += 1;
      this.at += 1;
    }
    return count;
  }

  product() {
    const factors = [this.factor()];
    while (true) {
      if (this.take('\\cdot', '\\times', '*', '·', '×')) factors.push(this.signedFactor());
      else if (this.take('/', '\\div', '\\colon', ':', '÷')) factors.push(invert(this.signedFactor()));
      else if (this.startsFactor()) {
        if (isNumber(this.next)) throw new Unreadable('zwei Zahlen ohne Zeichen dazwischen');
        const isAfterNumber = factors.at(-1).t === 'num';
        const factor = this.factor();
        // `1\frac12` kann anderthalb heissen oder ein Halb.
        if (isAfterNumber && isNumberFraction(factor)) throw new Unreadable('gemischte Zahl');
        factors.push(factor);
      } else return mul(factors);
    }
  }

  signedFactor() {
    const minuses = this.minuses();
    return negateTimes(minuses, this.factor());
  }

  startsFactor() {
    const { next } = this;
    if (next === undefined) return false;
    if (next === '|' || next === '\\vert' || next === '\\lvert') return this.bars === 0 || next === '\\lvert';
    return (
      isLetter(next) ||
      isNumber(next) ||
      SYMBOLS.has(next) ||
      NAMES.includes(next) ||
      FUNCTIONS.includes(next.slice(1)) ||
      ['(', '[', '{', '\\{', '\\lbrace', '\\frac', '\\dfrac', '\\tfrac', '\\sqrt', '\\begin', '\\binom'].includes(next)
    );
  }

  factor() {
    let node = this.atom();
    while (true) {
      if (this.take('^')) node = this.power(node);
      else if (this.take('!')) node = { t: 'fn', n: 'fact', a: [node] };
      else if (this.take('\\degree', '°')) node = mul([node, sym('degree')]);
      else if (this.take('\\%', '%')) node = mul([node, num(0.01)]);
      else return node;
    }
  }

  power(base) {
    if (this.next === '{' && ['\\circ', '\\degree', '°'].includes(this.tokens[this.at + 1]) && this.tokens[this.at + 2] === '}') {
      this.at += 3;
      return mul([base, sym('degree')]);
    }
    if (this.take('\\circ')) return mul([base, sym('degree')]);
    return pow(base, this.argument());
  }

  /** `{…}` oder ein einzelnes Zeichen, wie in `x^2` und `\frac12`. */
  argument() {
    if (this.take('{')) {
      const node = this.sum();
      this.expect('}');
      return node;
    }
    const token = this.next;
    if (isNumber(token) && token.length > 1) {
      // `x^23` heisst x² · 3; so schreibt niemand, der das meint.
      throw new Unreadable('Exponent ohne Klammern');
    }
    return this.atom();
  }

  atom() {
    return this.deeper(() => {
      const token = this.next;
      if (token === undefined) throw new Unreadable('unvollständig');
      this.at += 1;
      if (isNumber(token)) return this.number(token);
      if (isLetter(token)) return sym(token + this.suffix());
      if (SYMBOLS.has(token)) return sym(SYMBOLS.get(token) + this.suffix());
      if (NAMES.includes(token)) return this.name(token);
      if (FUNCTIONS.includes(token.slice(1)) && token.startsWith('\\')) return this.call(token.slice(1));
      switch (token) {
        case '(':
        case '[':
          return this.bracket(token);
        case '{': {
          const node = this.sum();
          this.expect('}');
          return node;
        }
        case '\\{':
        case '\\lbrace': {
          if (this.take('\\}', '\\rbrace')) return { t: 'set', a: [] };
          const a = this.items();
          if (!this.take('\\}', '\\rbrace')) throw new Unreadable('Menge ohne Ende');
          return { t: 'set', a };
        }
        case '\\frac':
        case '\\dfrac':
        case '\\tfrac':
          return this.fraction();
        case '\\sqrt':
          return this.root();
        case '|':
        case '\\vert':
        case '\\lvert':
          return this.absolute();
        case '\\begin':
          return this.column();
        case '\\binom':
          return { t: 'fn', n: 'binom', a: [this.argument(), this.argument()] };
        default:
          throw new Unreadable(`${token} ist nicht verständlich`);
      }
    });
  }

  number(token) {
    // `1'000`, getippt ist das `1^{\prime}000`.
    let text = token;
    const mark = () => [["'"], ['^', '{', '\\prime', '}']].find(marks => marks.every((part, index) => this.tokens[this.at + index] === part));
    while (/^\d{3}(?:\.\d+)?$/.test(this.tokens[this.at + (mark()?.length ?? NaN)] ?? '')) {
      this.at += mark().length + 1;
      text += this.tokens[this.at - 1];
    }
    return num(Number(text), text.includes('.'));
  }

  /** Index und Striche gehören zum Namen: `x_1`, `x_{max}`, `f'`. */
  suffix() {
    let suffix = '';
    if (this.take('_')) {
      if (this.take('{')) {
        let index = '';
        for (let open = 1; open > 0; this.at += 1) {
          if (this.next === undefined) throw new Unreadable('Index ohne Ende');
          if (this.next === '{') open += 1;
          else if (this.next === '}') open -= 1;
          else if (!NAMES.includes(this.next)) index += this.next;
        }
        suffix = `_${index}`;
      } else {
        this.splitDigits();
        suffix = `_${this.next ?? ''}`;
        this.at += 1;
      }
    }
    while (this.take("'", '\\prime', '′')) suffix += "'";
    if (this.next === '^' && this.tokens[this.at + 1] === '\\prime') {
      this.at += 2;
      suffix += "'";
    } else if (this.next === '^' && this.tokens[this.at + 1] === '{' && this.tokens[this.at + 2] === '\\prime') {
      this.at += 2;
      while (this.take('\\prime')) suffix += "'";
      this.expect('}');
    }
    return suffix;
  }

  /**
   * `\mathrm{kg}`: ein Name aus mehreren Buchstaben. Ein Vektorpfeil ändert
   * den Namen nicht, ein Strich darüber schon: Er meint das Gegenereignis.
   */
  name(command) {
    const name = this.letters();
    if (name === '') throw new Unreadable('Text');
    if (command === '\\overline') return sym(`${name} mit Strich${this.suffix()}`);
    if (FUNCTIONS.includes(name)) return this.call(name);
    return sym(name + this.suffix());
  }

  /** Auch verschachtelt, wie MathLive Einheiten schreibt: `\operatorname{\mathrm{kg}}`. */
  letters() {
    let letters = '';
    if (this.take('{')) {
      while (isLetter(this.next)) {
        letters += this.next;
        this.at += 1;
      }
      if (letters === '' && NAMES.includes(this.next) && this.next !== '\\overline') {
        this.at += 1;
        letters = this.letters();
      }
      this.expect('}');
    } else if (isLetter(this.next)) {
      letters = this.next;
      this.at += 1;
    }
    return letters;
  }

  call(name) {
    let base = null;
    if (name === 'log' && this.take('_')) base = this.digitOrArgument();
    let exponent = null;
    if (this.take('^')) exponent = this.argument();
    const isInverse = exponent !== null && isMinusOne(exponent);
    const inner = this.functionArgument();
    const fn = isInverse && INVERSE[name] !== undefined ? INVERSE[name] : name;
    if (isInverse && INVERSE[name] === undefined) throw new Unreadable('Hoch −1 an einer Funktion');
    let node;
    if (fn === 'exp') node = pow(sym('e'), inner);
    else if (base !== null) node = { t: 'fn', n: 'log', a: [inner, base] };
    else if (fn === 'log' || fn === 'lg') node = { t: 'fn', n: 'log', a: [inner, num(10)] };
    else node = { t: 'fn', n: fn, a: [inner] };
    return exponent !== null && !isInverse ? pow(node, exponent) : node;
  }

  /** Ohne Klammer reicht das Argument bis zum nächsten Rechenzeichen oder zur nächsten Funktion: `\sin 2x`. */
  functionArgument() {
    if (this.next === '(' || this.next === '{' || this.next === '[') {
      return this.atom();
    }
    const factors = [];
    while (this.startsFactor() && !(factors.length > 0 && (FUNCTIONS.includes(this.next.slice(1)) || this.next === '('))) factors.push(this.factor());
    if (factors.length === 0) throw new Unreadable('Funktion ohne Argument');
    return mul(factors);
  }

  /** `(…)`: Klammer oder, mit `;` oder `|` getrennt, ein Punkt. */
  bracket(open) {
    const close = open === '(' ? ')' : ']';
    // Ein Betrag ausserhalb gilt in der Klammer nicht.
    const { bars } = this;
    this.bars = open === '(' ? 1 : bars;
    const a = [this.relation()];
    while (this.take(';', '\\;', '|', '\\vert', '\\mid')) a.push(this.relation());
    this.bars = bars;
    if (!this.take(close)) throw new Unreadable('Klammer ohne Ende');
    if (a.length === 1) return a[0];
    if (open !== '(') throw new Unreadable('Intervall');
    return { t: 'tuple', a };
  }

  absolute() {
    this.bars += 1;
    const inner = this.sum();
    this.bars -= 1;
    if (!this.take('|', '\\vert', '\\rvert')) throw new Unreadable('Betrag ohne Ende');
    return { t: 'fn', n: 'abs', a: [inner] };
  }

  fraction() {
    const top = this.digitOrArgument();
    return mul([top, invert(this.digitOrArgument())]);
  }

  /** Ohne Klammern nimmt ein Bruch einzelne Ziffern: `\frac12` ist ein Halb. */
  digitOrArgument() {
    this.splitDigits();
    return this.argument();
  }

  /** `\log_28`: Ohne Klammern gehört nur die erste Ziffer dazu. */
  splitDigits() {
    const [, first, rest] = /^(\d)(\d.*)$/.exec(this.next ?? '') ?? [];
    if (rest !== undefined) this.tokens.splice(this.at, 1, first, rest);
  }

  root() {
    let index = num(2);
    if (this.take('[')) {
      index = this.sum();
      this.expect(']');
    }
    return { t: 'fn', n: 'root', a: [this.digitOrArgument(), index] };
  }

  /** Ein Spaltenvektor. */
  column() {
    const kind = this.word();
    if (!/^[pb]?matrix$/.test(kind)) throw new Unreadable(kind);
    const a = [this.sum()];
    while (this.take('\\\\', '\\cr')) a.push(this.sum());
    if (this.next === '&') throw new Unreadable('Matrix');
    this.expect('\\end');
    this.word();
    return { t: 'tuple', a };
  }

  word() {
    this.expect('{');
    let word = '';
    while (this.next !== undefined && this.next !== '}') {
      word += this.next;
      this.at += 1;
    }
    this.expect('}');
    return word;
  }
}

function isMinusOne(node) {
  return (
    (node.t === 'num' && node.v === -1) ||
    (node.t === 'mul' && node.a.length === 2 && node.a.every(part => part.t === 'num') && node.a[0].v * node.a[1].v === -1)
  );
}

/** @throws {Unreadable} */
export function parse(latex) {
  // Das Dezimalkomma, das MathLive in Klammern setzt.
  return new Parser(latex.replaceAll('{,}', '.')).parseAll();
}

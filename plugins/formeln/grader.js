/* Gebaut mit bauen.mjs. Hier nichts von Hand ändern. */
var grader = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // grade.js
  var grade_exports = {};
  __export(grade_exports, {
    grade: () => grade
  });

  // parse.js
  var Unreadable = class extends Error {
  };
  var GREEK = "alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi rho sigma tau upsilon phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega ell hbar infty";
  var SYMBOLS = new Map([
    ...GREEK.split(" ").map((name) => [`\\${name}`, name]),
    ["\\pi", "pi"],
    ["\\varnothing", "emptyset"],
    ["\\emptyset", "emptyset"],
    ["\\exponentialE", "e"],
    ["\\imaginaryI", "i"],
    ["\\R", "Reals"],
    // Was MathLive aus getipptem `min`, `max` und `dx` macht.
    ["\\min", "min"],
    ["\\max", "max"],
    ["\\differentialD", "d"]
  ]);
  var FUNCTIONS = ["sin", "cos", "tan", "arcsin", "arccos", "arctan", "sinh", "cosh", "tanh", "ln", "lg", "log", "exp"];
  var INVERSE = { sin: "arcsin", cos: "arccos", tan: "arctan" };
  var RELATIONS = /* @__PURE__ */ new Map([
    ["=", "="],
    ["<", "<"],
    [">", ">"],
    ["\\lt", "<"],
    ["\\gt", ">"],
    ["\\le", "<="],
    ["\\leq", "<="],
    ["\\leqslant", "<="],
    ["\\ge", ">="],
    ["\\geq", ">="],
    ["\\geqslant", ">="],
    ["\\ne", "!="],
    ["\\neq", "!="]
  ]);
  var IGNORED = /^\\(?:[,:;! ]|quad|qquad|left|right|big[lr]?|Big[lr]?|bigg[lr]?|Bigg[lr]?|middle|mleft|mright|displaystyle|limits|nolimits)$/;
  var NAMES = ["\\mathrm", "\\operatorname", "\\text", "\\mathit", "\\textrm", "\\mathbf", "\\vec", "\\overrightarrow", "\\overline"];
  var MAX_DEPTH = 60;
  var num = (v, plain = false) => ({ t: "num", v, ...plain ? { plain } : {} });
  var sym = (n) => ({ t: "sym", n });
  var mul = (a) => a.length === 1 ? a[0] : { t: "mul", a };
  var add = (a) => a.length === 1 ? a[0] : { t: "add", a };
  var pow = (base, exponent) => ({ t: "pow", a: [base, exponent] });
  var negate = (node) => mul([num(-1), node]);
  var invert = (node) => ({ t: "inv", a: [node] });
  function tokenize(latex) {
    return (latex.match(/\\[a-zA-Z]+\*?|\\[^a-zA-Z]|\d+(?:\.\d+)?|\.\d+|\s+|[^\s]/gu) ?? []).filter(
      (token) => token.trim() !== "" && !(token !== "\\;" && IGNORED.test(token))
    );
  }
  var SIGNS = ["+", "-", "−"];
  var negateTimes = (times2, node) => times2 === 0 ? node : negate(negateTimes(times2 - 1, node));
  var isNumberFraction = ({ t, a }) => t === "mul" && a.length === 2 && a[0].t === "num" && a[1].t === "inv" && a[1].a[0].t === "num";
  var isLetter = (token) => token !== void 0 && /^\p{L}$/u.test(token);
  var isNumber = (token) => token !== void 0 && /^\.?\d/.test(token);
  var Parser = class {
    constructor(latex) {
      this.tokens = tokenize(latex);
      this.at = 0;
      this.depth = 0;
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
      if (!this.take(token)) throw new Unreadable(`${token} erwartet, ${this.next ?? "Ende"} gefunden`);
    }
    deeper(read) {
      this.depth += 1;
      if (this.depth > MAX_DEPTH) throw new Unreadable("zu tief verschachtelt");
      const node = read();
      this.depth -= 1;
      return node;
    }
    /** Alles: eine Aufzählung mit `;`, sonst ein einzelner Ausdruck. */
    parseAll() {
      const items = this.items();
      if (this.next !== void 0) throw new Unreadable(`${this.next} ist hier nicht verständlich`);
      return items.length === 1 ? items[0] : { t: "list", a: items };
    }
    /** Getrennt mit Strichpunkt. Ein Komma ist mehrdeutig: Aufzählung oder Dezimalkomma. */
    items() {
      const items = [this.relation()];
      while (this.take(";", "\\;")) items.push(this.relation());
      if (this.next === ",") throw new Unreadable("Komma");
      return items;
    }
    relation() {
      const left = this.sum();
      const name = RELATIONS.get(this.next);
      if (name === void 0) return left;
      this.at += 1;
      const node = { t: "rel", n: name, a: [left, this.sum()] };
      if (RELATIONS.has(this.next)) throw new Unreadable("mehrere Vergleiche");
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
        if (this.next !== "+") count += 1;
        this.at += 1;
      }
      return count;
    }
    product() {
      const factors = [this.factor()];
      while (true) {
        if (this.take("\\cdot", "\\times", "*", "·", "×")) factors.push(this.signedFactor());
        else if (this.take("/", "\\div", "\\colon", ":", "÷")) factors.push(invert(this.signedFactor()));
        else if (this.startsFactor()) {
          if (isNumber(this.next)) throw new Unreadable("zwei Zahlen ohne Zeichen dazwischen");
          const isAfterNumber = factors.at(-1).t === "num";
          const factor = this.factor();
          if (isAfterNumber && isNumberFraction(factor)) throw new Unreadable("gemischte Zahl");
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
      if (next === void 0) return false;
      if (next === "|" || next === "\\vert" || next === "\\lvert") return this.bars === 0 || next === "\\lvert";
      return isLetter(next) || isNumber(next) || SYMBOLS.has(next) || NAMES.includes(next) || FUNCTIONS.includes(next.slice(1)) || ["(", "[", "{", "\\{", "\\lbrace", "\\frac", "\\dfrac", "\\tfrac", "\\sqrt", "\\begin", "\\binom"].includes(next);
    }
    factor() {
      let node = this.atom();
      while (true) {
        if (this.take("^")) node = this.power(node);
        else if (this.take("!")) node = { t: "fn", n: "fact", a: [node] };
        else if (this.take("\\degree", "°")) node = mul([node, sym("degree")]);
        else if (this.take("\\%", "%")) node = mul([node, num(0.01)]);
        else return node;
      }
    }
    power(base) {
      if (this.next === "{" && ["\\circ", "\\degree", "°"].includes(this.tokens[this.at + 1]) && this.tokens[this.at + 2] === "}") {
        this.at += 3;
        return mul([base, sym("degree")]);
      }
      if (this.take("\\circ")) return mul([base, sym("degree")]);
      return pow(base, this.argument());
    }
    /** `{…}` oder ein einzelnes Zeichen, wie in `x^2` und `\frac12`. */
    argument() {
      if (this.take("{")) {
        const node = this.sum();
        this.expect("}");
        return node;
      }
      const token = this.next;
      if (isNumber(token) && token.length > 1) {
        throw new Unreadable("Exponent ohne Klammern");
      }
      return this.atom();
    }
    atom() {
      return this.deeper(() => {
        const token = this.next;
        if (token === void 0) throw new Unreadable("unvollständig");
        this.at += 1;
        if (isNumber(token)) return this.number(token);
        if (isLetter(token)) return sym(token + this.suffix());
        if (SYMBOLS.has(token)) return sym(SYMBOLS.get(token) + this.suffix());
        if (NAMES.includes(token)) return this.name(token);
        if (FUNCTIONS.includes(token.slice(1)) && token.startsWith("\\")) return this.call(token.slice(1));
        switch (token) {
          case "(":
          case "[":
            return this.bracket(token);
          case "{": {
            const node = this.sum();
            this.expect("}");
            return node;
          }
          case "\\{":
          case "\\lbrace": {
            if (this.take("\\}", "\\rbrace")) return { t: "set", a: [] };
            const a = this.items();
            if (!this.take("\\}", "\\rbrace")) throw new Unreadable("Menge ohne Ende");
            return { t: "set", a };
          }
          case "\\frac":
          case "\\dfrac":
          case "\\tfrac":
            return this.fraction();
          case "\\sqrt":
            return this.root();
          case "|":
          case "\\vert":
          case "\\lvert":
            return this.absolute();
          case "\\begin":
            return this.column();
          case "\\binom":
            return { t: "fn", n: "binom", a: [this.argument(), this.argument()] };
          default:
            throw new Unreadable(`${token} ist nicht verständlich`);
        }
      });
    }
    number(token) {
      let text = token;
      const mark = () => [["'"], ["^", "{", "\\prime", "}"]].find((marks) => marks.every((part, index) => this.tokens[this.at + index] === part));
      while (/^\d{3}(?:\.\d+)?$/.test(this.tokens[this.at + (mark()?.length ?? NaN)] ?? "")) {
        this.at += mark().length + 1;
        text += this.tokens[this.at - 1];
      }
      return num(Number(text), text.includes("."));
    }
    /** Index und Striche gehören zum Namen: `x_1`, `x_{max}`, `f'`. */
    suffix() {
      let suffix = "";
      if (this.take("_")) {
        if (this.take("{")) {
          let index = "";
          for (let open = 1; open > 0; this.at += 1) {
            if (this.next === void 0) throw new Unreadable("Index ohne Ende");
            if (this.next === "{") open += 1;
            else if (this.next === "}") open -= 1;
            else if (!NAMES.includes(this.next)) index += this.next;
          }
          suffix = `_${index}`;
        } else {
          this.splitDigits();
          suffix = `_${this.next ?? ""}`;
          this.at += 1;
        }
      }
      while (this.take("'", "\\prime", "′")) suffix += "'";
      if (this.next === "^" && this.tokens[this.at + 1] === "\\prime") {
        this.at += 2;
        suffix += "'";
      } else if (this.next === "^" && this.tokens[this.at + 1] === "{" && this.tokens[this.at + 2] === "\\prime") {
        this.at += 2;
        while (this.take("\\prime")) suffix += "'";
        this.expect("}");
      }
      return suffix;
    }
    /**
     * `\mathrm{kg}`: ein Name aus mehreren Buchstaben. Ein Vektorpfeil ändert
     * den Namen nicht, ein Strich darüber schon: Er meint das Gegenereignis.
     */
    name(command) {
      const name = this.letters();
      if (name === "") throw new Unreadable("Text");
      if (command === "\\overline") return sym(`${name} mit Strich${this.suffix()}`);
      if (FUNCTIONS.includes(name)) return this.call(name);
      return sym(name + this.suffix());
    }
    /** Auch verschachtelt, wie MathLive Einheiten schreibt: `\operatorname{\mathrm{kg}}`. */
    letters() {
      let letters = "";
      if (this.take("{")) {
        while (isLetter(this.next)) {
          letters += this.next;
          this.at += 1;
        }
        if (letters === "" && NAMES.includes(this.next) && this.next !== "\\overline") {
          this.at += 1;
          letters = this.letters();
        }
        this.expect("}");
      } else if (isLetter(this.next)) {
        letters = this.next;
        this.at += 1;
      }
      return letters;
    }
    call(name) {
      let base = null;
      if (name === "log" && this.take("_")) base = this.digitOrArgument();
      let exponent = null;
      if (this.take("^")) exponent = this.argument();
      const isInverse = exponent !== null && isMinusOne(exponent);
      const inner = this.functionArgument();
      const fn = isInverse && INVERSE[name] !== void 0 ? INVERSE[name] : name;
      if (isInverse && INVERSE[name] === void 0) throw new Unreadable("Hoch −1 an einer Funktion");
      let node;
      if (fn === "exp") node = pow(sym("e"), inner);
      else if (base !== null) node = { t: "fn", n: "log", a: [inner, base] };
      else if (fn === "log" || fn === "lg") node = { t: "fn", n: "log", a: [inner, num(10)] };
      else node = { t: "fn", n: fn, a: [inner] };
      return exponent !== null && !isInverse ? pow(node, exponent) : node;
    }
    /** Ohne Klammer reicht das Argument bis zum nächsten Rechenzeichen oder zur nächsten Funktion: `\sin 2x`. */
    functionArgument() {
      if (this.next === "(" || this.next === "{" || this.next === "[") {
        return this.atom();
      }
      const factors = [];
      while (this.startsFactor() && !(factors.length > 0 && (FUNCTIONS.includes(this.next.slice(1)) || this.next === "("))) factors.push(this.factor());
      if (factors.length === 0) throw new Unreadable("Funktion ohne Argument");
      return mul(factors);
    }
    /** `(…)`: Klammer oder, mit `;` oder `|` getrennt, ein Punkt. */
    bracket(open) {
      const close = open === "(" ? ")" : "]";
      const { bars } = this;
      this.bars = open === "(" ? 1 : bars;
      const a = [this.relation()];
      while (this.take(";", "\\;", "|", "\\vert", "\\mid")) a.push(this.relation());
      this.bars = bars;
      if (!this.take(close)) throw new Unreadable("Klammer ohne Ende");
      if (a.length === 1) return a[0];
      if (open !== "(") throw new Unreadable("Intervall");
      return { t: "tuple", a };
    }
    absolute() {
      this.bars += 1;
      const inner = this.sum();
      this.bars -= 1;
      if (!this.take("|", "\\vert", "\\rvert")) throw new Unreadable("Betrag ohne Ende");
      return { t: "fn", n: "abs", a: [inner] };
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
      const [, first, rest] = /^(\d)(\d.*)$/.exec(this.next ?? "") ?? [];
      if (rest !== void 0) this.tokens.splice(this.at, 1, first, rest);
    }
    root() {
      let index = num(2);
      if (this.take("[")) {
        index = this.sum();
        this.expect("]");
      }
      return { t: "fn", n: "root", a: [this.digitOrArgument(), index] };
    }
    /** Ein Spaltenvektor. */
    column() {
      const kind = this.word();
      if (!/^[pb]?matrix$/.test(kind)) throw new Unreadable(kind);
      const a = [this.sum()];
      while (this.take("\\\\", "\\cr")) a.push(this.sum());
      if (this.next === "&") throw new Unreadable("Matrix");
      this.expect("\\end");
      this.word();
      return { t: "tuple", a };
    }
    word() {
      this.expect("{");
      let word = "";
      while (this.next !== void 0 && this.next !== "}") {
        word += this.next;
        this.at += 1;
      }
      this.expect("}");
      return word;
    }
  };
  function isMinusOne(node) {
    return node.t === "num" && node.v === -1 || node.t === "mul" && node.a.length === 2 && node.a.every((part) => part.t === "num") && node.a[0].v * node.a[1].v === -1;
  }
  function parse(latex) {
    return new Parser(latex.replaceAll("{,}", ".")).parseAll();
  }

  // compare.js
  var SAMPLES = 24;
  var ENOUGH_SAMPLES = 8;
  var CONSTANTS = { pi: Math.PI, e: Math.E, degree: Math.PI / 180, infty: NaN, emptyset: NaN, Reals: NaN };
  function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
    let result = 1;
    for (let i = 2; i <= n; i += 1) result *= i;
    return result;
  }
  var CALLS = {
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
    binom: (n, k) => factorial(n) / (factorial(k) * factorial(n - k))
  };
  var ROUNDING = 1e-15;
  var TOO_SMALL = 1e-290;
  var UNDEFINED = { v: NaN, error: 0 };
  function rounded(v, error) {
    if (!Number.isFinite(v) || v !== 0 && Math.abs(v) < TOO_SMALL) return UNDEFINED;
    return { v, error: error === 0 && Number.isSafeInteger(v) ? 0 : error + Math.abs(v) * ROUNDING };
  }
  var plus = (a, b) => rounded(a.v + b.v, a.error + b.error);
  var times = (a, b) => a.v * b.v === 0 && a.v !== 0 && b.v !== 0 ? UNDEFINED : rounded(a.v * b.v, Math.abs(a.v) * b.error + Math.abs(b.v) * a.error);
  function apply(calculate, args) {
    if (args.some(({ v }) => Number.isNaN(v))) return UNDEFINED;
    const values = args.map(({ v }) => v);
    const result = calculate(...values);
    let error = 0;
    args.forEach((arg, position) => {
      if (arg.error === 0) return;
      const shifts = [arg.error, -arg.error].map(
        (shift) => Math.abs(calculate(...values.map((value, index) => index === position ? value + shift : value)) - result)
      );
      error += Math.max(0, ...shifts.filter(Number.isFinite));
    });
    return rounded(result, error);
  }
  function power(base, exponent) {
    if (base < 0 && !Number.isInteger(exponent)) {
      const odd = [3, 5, 7, 9].find((root) => Math.abs(exponent * root - Math.round(exponent * root)) < 1e-9);
      if (odd !== void 0) return (Math.round(exponent * odd) % 2 === 0 ? 1 : -1) * Math.abs(base) ** exponent;
    }
    const result = base ** exponent;
    return result === 0 && base !== 0 ? NaN : result;
  }
  function evaluate(node, values) {
    const inner = () => node.a.map((part) => evaluate(part, values));
    switch (node.t) {
      case "num":
        return rounded(node.v, 0);
      case "sym":
        return node.n in CONSTANTS ? rounded(CONSTANTS[node.n], 0) : { v: values[node.n], error: 0 };
      case "add":
        return inner().reduce(plus);
      case "mul":
        return inner().reduce(times);
      case "inv":
        return apply((value) => 1 / value, inner());
      case "pow":
        return apply(power, inner());
      case "fn":
        return apply(CALLS[node.n], inner());
      default:
        return UNDEFINED;
    }
  }
  function collectSymbols(node, found = /* @__PURE__ */ new Set()) {
    if (node.t === "sym" && !(node.n in CONSTANTS)) found.add(node.n);
    for (const part of node.a ?? []) collectSymbols(part, found);
    return found;
  }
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
  function isClose(a, b, tolerance = 0) {
    return Math.abs(a.v - b.v) <= Math.max(tolerance * Math.abs(b.v), 16 * (a.error + b.error));
  }
  var isUsable = ({ v, error }) => Number.isFinite(v) && (error <= 1e-6 * Math.abs(v) || error <= 1e-12);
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
  function sameEquation(a, b) {
    const difference = ({ a: [left2, right2] }) => ({ t: "add", a: [left2, negate(right2)] });
    const pairs = sampledPairs(difference(a), difference(b))?.filter((pair) => pair.some(({ v }) => Math.abs(v) > 1e-6));
    if (!pairs || pairs.length < ENOUGH_SAMPLES) return false;
    const [[left, right]] = pairs;
    if (left.v === 0 || right.v === 0) return false;
    const ratio = { v: left.v / right.v, error: Math.abs(left.v / right.v) * (ROUNDING + left.error / Math.abs(left.v) + right.error / Math.abs(right.v)) };
    return pairs.every(([x, y]) => isClose(x, times(ratio, y)));
  }
  var flatten = (type, parts) => parts.flatMap((part) => part.t === type ? part.a : [part]);
  function normalise(node) {
    if (node.a === void 0) return node;
    const parts = node.a.map(normalise);
    if (node.t === "add") return { t: "add", a: sorted(flatten("add", parts)) };
    if (node.t === "mul") return normaliseProduct(flatten("mul", parts));
    if (node.t === "inv") return normaliseProduct(parts[0].t === "mul" ? parts[0].a.map(reciprocal) : [reciprocal(parts[0])]);
    if (node.t === "rel" && (node.n === ">" || node.n === ">=")) return { t: "rel", n: node.n.replace(">", "<"), a: parts.reverse() };
    if (node.t === "rel" && (node.n === "=" || node.n === "!=")) return { ...node, a: sorted(parts) };
    if (node.t === "set" || node.t === "list") return { ...node, a: sorted(parts) };
    return { ...node, a: parts };
  }
  var isOne = (node) => node.t === "num" && node.v === 1;
  var isMinus = (node) => node.t === "num" && node.v === -1;
  var reciprocal = (node) => isMinus(node) ? node : { t: "inv", a: [node] };
  function normaliseProduct(factors) {
    const rest = factors.filter((factor) => !isOne(factor));
    if (rest.length === 0) return { t: "num", v: 1 };
    return rest.length === 1 ? rest[0] : { t: "mul", a: sorted(rest) };
  }
  var countFractions = (node) => (node.t === "inv" ? 1 : 0) + (node.a ?? []).reduce((total, part) => total + countFractions(part), 0);
  var keyOf = (node) => node.t === "num" ? `#${node.v}` : `${node.t}:${node.n ?? ""}(${(node.a ?? []).map(keyOf).join(",")})`;
  var sorted = (nodes) => nodes.map((node) => [keyOf(node), node]).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([, node]) => node);
  var sameForm = (a, b) => countFractions(a) === countFractions(b) && keyOf(normalise(a)) === keyOf(normalise(b));
  function isMeasured(node) {
    const plain = normalise(node);
    const factors = plain.t === "mul" ? plain.a : [plain];
    const isPower = (part) => part.t === "pow" && part.a[1].t !== "add" && collectSymbols(part.a[1]).size === 0;
    const isTen = (part) => part.t === "num" && part.v === 10 || isPower(part) && part.a[0].t === "num" && part.a[0].v === 10;
    const numbers = factors.filter((part) => part.t === "num" && part.v !== -1 && part.v !== 10);
    const others = factors.filter((part) => part.t !== "num" && !isTen(part));
    const isUnit = (part) => part.t === "sym" || isPower(part) && part.a[0].t === "sym" || part.t === "inv" && (isTen(part.a[0]) || isUnit(part.a[0]));
    return numbers.length <= 1 && others.every(isUnit);
  }
  function solutionOf(node) {
    if (node.t !== "rel" || node.n !== "=") return null;
    const isName = (part) => part.t === "sym" || part.t === "mul" && part.a.length === 2 && part.a.every(({ t }) => t === "sym") && /^[fghFGHs-v]/.test(part.a[0].n);
    const [left, right] = node.a;
    for (const [name, value] of [
      [left, right],
      [right, left]
    ])
      if (isName(name) && !collectSymbols(value).has(name.n)) return { name, value };
    return null;
  }
  var countUnknowns = (items) => new Set(items.map((item) => solutionOf(item)?.name).map((name) => name ? keyOf(name).replace(/_[^,)]*/, "") : "")).size;
  function sameItems(mine, goal, options) {
    if (mine.length !== goal.length) return false;
    const itemOptions = { ...options, isNamed: countUnknowns(mine) > 1 || countUnknowns(goal) > 1 };
    const open = [...goal];
    return mine.every((item) => {
      const index = open.findIndex((other) => sameNode(item, other, itemOptions));
      if (index >= 0) open.splice(index, 1);
      return index >= 0;
    });
  }
  function sameNode(mine, goal, options) {
    if (mine.t !== goal.t) {
      const solution = solutionOf(mine.t === "rel" ? mine : goal);
      if (solution !== null) return !options.isNamed && (mine.t === "rel" ? sameNode(solution.value, goal, options) : sameNode(mine, solution.value, options));
    }
    const structured = ["tuple", "set", "list"];
    if (structured.includes(mine.t) || structured.includes(goal.t)) {
      if (mine.t === "tuple" && goal.t === "tuple")
        return mine.a.length === goal.a.length && mine.a.every((part, index) => sameNode(part, goal.a[index], options));
      if (mine.t === "tuple" || goal.t === "tuple") return false;
      const itemsOf = (node) => structured.includes(node.t) ? node.a : [node];
      return sameItems(itemsOf(mine), itemsOf(goal), options);
    }
    if (sameForm(mine, goal)) return true;
    if (mine.t === "rel") return goal.t === "rel" && sameRelation(mine, goal, options);
    if (options.tolerance > 0 && isMeasured(mine) && sameValues(mine, goal, options.tolerance)) return true;
    return options.anyForm && sameValues(mine, goal);
  }
  function sameRelation(mine, goal, options) {
    if (mine.n === "=" && goal.n === "=") {
      const [a2, b2] = [solutionOf(mine), solutionOf(goal)];
      if (b2 !== null) return a2 !== null && sameForm(a2.name, b2.name) && sameNode(a2.value, b2.value, options);
      return options.anyForm && sameEquation(mine, goal);
    }
    const [a, b] = [mine, goal].map(({ n, a: sides }) => n.startsWith(">") ? { n: n.replace(">", "<"), sides: [...sides].reverse() } : { n, sides });
    return a.n === b.n && a.sides.every((side, index) => sameNode(side, b.sides[index], options));
  }
  function isSame(mine, goal, options) {
    try {
      return sameNode(parse(mine), parse(goal), options);
    } catch (error) {
      if (error instanceof Unreadable) return false;
      throw error;
    }
  }

  // grade.js
  function grade(seed, answer, params, maxPoints) {
    if (answer === null) return { points: 0 };
    const { key, settings } = params;
    if (settings.work === "graded" || !key?.result || !answer.result) return { manual: true };
    const options = { anyForm: settings.accept === "value", tolerance: settings.tolerance / 100 };
    return isSame(answer.result, key.result, options) ? { points: maxPoints } : { manual: true };
  }
  return __toCommonJS(grade_exports);
})();
function grade(seed, answer, params, maxPoints) {
  return grader.grade(seed, answer, params, maxPoints);
}

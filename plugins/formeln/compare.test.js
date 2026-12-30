import { describe, expect, it } from 'vitest';
import { isSame } from './src/compare.js';
import { parse } from './src/parse.js';

const strict = { anyForm: false, tolerance: 0 };
const loose = { anyForm: true, tolerance: 0 };

describe('dieselbe Form', () => {
  it.each([
    ['2x+2', '2+x\\cdot2'],
    ['\\frac{x}{2}', '\\frac12x'],
    ['\\frac{3x}{4}', '\\frac34x'],
    ['\\sqrt{x}', '\\sqrt[2]{x}'],
    ['3=x', 'x=3'],
    ['x>2;y<1', '1>y;x>2'],
    ['-\\frac{a}{b}', '\\frac{-a}{b}'],
    ['(x+1)(x-2)', '\\left(x-2\\right)\\left(1+x\\right)'],
    ['x=3', '3'],
    ['3', 'x=3'],
    ['f(x)=2x', '2x'],
    ['y=2x+1', '2x+1=y'],
    ['\\{1;2\\}', '\\left\\{2;1\\right\\}'],
    ['x_1=1;x_2=2', 'x_1=1;x_2=2'],
    ['1;2', '\\{2;1\\}'],
    ['(1|2)', '(1;2)'],
    ['\\begin{pmatrix}1\\\\ 2\\end{pmatrix}', '(1;2)'],
    ['x>2', '2<x'],
    ['\\sin 2x', '\\sin\\left(2x\\right)'],
    ['\\sin^2x', '(\\sin x)^2'],
    ['\\exp(x)', 'e^{x}'],
    ['\\exponentialE^{x}', 'e^x'],
    ['\\lg x', '\\log_{10}(x)'],
    ['5\\,\\frac{\\mathrm{m}}{\\mathrm{s}}', '5 m/s'],
    ["1'000", '1000'],
    ['2.50', '2.5'],
    ['1{,}5', '1.5'],
    ['|x-1|', '\\left|-1+x\\right|'],
    ['\\vec{v}', 'v'],
    ['30^{\\circ}', '30°'],
    // So schreibt MathLive, was jemand tippt.
    ['5\\operatorname{\\mathrm{kg}}', '5\\,\\mathrm{kg}'],
    ['\\frac{5\\operatorname{\\mathrm{km}}}{h}', '5\\operatorname{\\mathrm{km}}/h'],
    ['5\\min', '5\\min'],
    ['x=\\log_25', 'x=\\log_2\\left(5\\right)'],
    ['1^{\\prime}000^{\\prime}000', '1000000'],
    ['cx+\\differentialD x', 'cx+dx'],
    ['\\frac{v_{\\max}}{t}', '\\frac{v_{\\max}}{t}'],
    ['\\frac{x_{12}}{2}', '\\frac12x_{12}'],
    ['x_{\\mathrm{max}}', 'x_{max}'],
    ['x_1=1;x_2=2', '1;2'],
  ])('%s und %s', (mine, goal) => {
    expect(isSame(mine, goal, strict)).toBe(true);
  });

  it.each([
    ['2(x+1)', '2x+2'],
    ['\\frac{2}{4}', '\\frac12'],
    ['0.5', '\\frac12'],
    ['2+3', '5'],
    ['\\frac{x^2-1}{x-1}', 'x+1'],
    ['(2|1)', '(1|2)'],
    ['\\{1;2;2\\}', '\\{1;2\\}'],
    ['x=3', 'y=3'],
    ['x<2', 'x\\le2'],
    ['1,5', '1.5'],
    ['', 'x'],
    ['x+', 'x'],
    ['\\int x', 'x'],
    ['x^23', '3x^2'],
    ['x\\pm1', 'x+1'],
    // Abgeschriebene Aufgaben: noch nicht gerechnet.
    ['\\frac{a}{\\left(\\frac{b}{c}\\right)}', '\\frac{ac}{b}'],
    ['\\frac{\\frac{a}{b}}{\\frac{c}{d}}', '\\frac{ad}{bc}'],
    ['\\frac{x}{y}:\\frac{a}{b}', '\\frac{bx}{ay}'],
    ['\\frac{a}{b}\\cdot\\frac{c}{d}', '\\frac{ac}{bd}'],
    ['\\frac{1}{\\frac{1}{x}}', 'x'],
    ['x-\\left(-y\\right)', 'x+y'],
    ['x--y', 'x+y'],
    ['\\frac{-x}{-y}', '\\frac{x}{y}'],
    ['x^{-2}', '\\frac{1}{x^2}'],
    ['\\sqrt{x}', 'x^{\\frac{1}{2}}'],
    // Vertauscht oder verwechselt.
    ['2;1', 'x=1;y=2'],
    ['x=2;y=1', '1;2'],
    ['1099511627775', '1099511627776'],
    ['P\\left(A\\right)', 'P\\left(\\overline{A}\\right)'],
    ['cx+x', 'cx+\\differentialD x'],
    ['1\\frac12', '\\frac12'],
  ])('nicht %s und %s', (mine, goal) => {
    expect(isSame(mine, goal, strict)).toBe(false);
  });
});

describe('gleichwertig', () => {
  it.each([
    ['2(x+1)', '2x+2'],
    ['(a+b)^2', 'a^2+2ab+b^2'],
    ['\\sin(2x)', '2\\sin x\\cos x'],
    ['\\frac{\\sqrt{2}}{2}', '\\frac{1}{\\sqrt{2}}'],
    ['0.5', '\\frac12'],
    ['2y=4x+2', '-2x+y=1'],
    ['y=2(x+1)', 'y=2x+2'],
    ['x=\\frac62', '3=x'],
    ['x>1.5', 'x>\\frac32'],
    ['\\log_28', '3'],
    ['\\frac{1}{3\\sqrt[3]{x^2}}', '\\frac13x^{-\\frac23}'],
    ['\\sqrt{x}', 'x^{\\frac{1}{2}}'],
    ['\\sin(\\pi)', '0'],
    ['0.3-3\\cdot0.1', '0'],
    ['4294967296', '2^{32}'],
    ['1.6\\cdot10^{-19}', '16\\cdot10^{-20}'],
    ['\\left(x+10^6\\right)^2-10^{12}', 'x^2+2\\cdot10^6x'],
    ['cx+\\differentialD x', 'x\\left(c+d\\right)'],
    ['\\sqrt{x^2}', '|x|'],
    ['\\{\\frac{2}{4};3\\}', '\\{3;\\frac12\\}'],
    ['\\log_2(8)', '3'],
    ['5!', '120'],
    ['\\binom{5}{2}', '10'],
    ['\\cos(60^{\\circ})', '\\frac12'],
    ['\\ln(x)+\\ln(2)', '\\ln(2x)'],
    ['x^3+C', 'C+x\\cdot x^2'],
  ])('%s und %s', (mine, goal) => {
    expect(isSame(mine, goal, loose)).toBe(true);
  });

  it.each([
    ['\\sqrt{x^2}', 'x'],
    ['2\\ln(x)', '\\ln(x^2)'],
    ['e^{\\ln(x)}', 'x'],
    ['x^2', '2x'],
    ['y=2x+1', 'y=2x+2'],
    ['y=2x', 'x=2y'],
    ['x^2=4', 'x=2'],
    ['\\frac{x}{0}', '\\frac{1}{0}'],
    ['0=0', 'x=x'],
    ['1.4142', '\\sqrt2'],
    ['\\infty', '\\infty+1'],
    // Gleichwertig, aber nicht gelöst.
    ['2x+4=10', 'x=3'],
    ['2x=6', 'x=3'],
    ['2x=6;y=1', 'x=3;y=1'],
    ['x=2x-3', 'x=3'],
    ['2x>6', 'x>3'],
    ['x\\ge3', 'x>3'],
    // Sehr klein und sehr gross.
    ['1.6\\cdot10^{-20}', '1.6\\cdot10^{-19}'],
    ['0', '6.6\\cdot10^{-34}'],
    ['0.5^{41}', '0.5^{40}'],
    ['x^{2000}', 'x^{3000}'],
    ['2^{32}', '4294967295'],
    ['2\\frac12', '1'],
    ['\\sqrt[6]{x^2}', '\\sqrt[3]{x}'],
  ])('nicht %s und %s', (mine, goal) => {
    expect(isSame(mine, goal, loose)).toBe(false);
  });
});

describe('mit Toleranz', () => {
  const rounded = { anyForm: false, tolerance: 0.01 };
  it.each([
    ['1.41', '\\sqrt2', true],
    ['x=1.41', 'x=\\sqrt2', true],
    ['1.3', '\\sqrt2', false],
    ['4.98\\,\\mathrm{m}', '5\\,\\mathrm{m}', true],
    ['4.98\\,\\mathrm{s}', '5\\,\\mathrm{m}', false],
    ['3\\cdot10^8\\frac{\\mathrm{m}}{\\mathrm{s}}', '299792458\\frac{\\mathrm{m}}{\\mathrm{s}}', true],
    ['2.5\\cdot2', '5', false],
    ['-1.41', '\\sqrt2', false],
    ['1.001x', 'x', true],
    ['4.98\\operatorname{\\mathrm{cm}}', '5\\operatorname{\\mathrm{cm}}', true],
    ['5\\cdot10^{-15}C', '1.6\\cdot10^{-19}C', false],
    ['-1.6\\cdot10^{-19}C', '1.6\\cdot10^{-19}C', false],
    ['1.602\\cdot10^{-19}C', '1.6\\cdot10^{-19}C', true],
    ['9\\cdot10^{-25}', '9.1\\cdot10^{-31}', false],
  ])('%s zu %s: %s', (mine, goal, expected) => {
    expect(isSame(mine, goal, rounded)).toBe(expected);
  });
});

it('bricht bei sehr tiefer Verschachtelung ab, statt abzustürzen', () => {
  expect(() => parse('('.repeat(5000))).toThrow(/tief/);
  expect(isSame('('.repeat(5000), 'x', loose)).toBe(false);
});

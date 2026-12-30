import { describe, expect, it } from 'vitest';
import { isSame } from './src/compare.js';
import { parse } from './src/parse.js';

const strict = { anyForm: false, tolerance: 0 };
const loose = { anyForm: true, tolerance: 0 };

describe('dieselbe Form', () => {
  it.each([
    ['2x+2', '2+x\\cdot2'],
    ['\\frac{x}{2}', '\\frac12x'],
    ['\\frac{1}{2x}', '\\frac{1}{2}\\cdot\\frac{1}{x}'],
    ['\\sqrt{x}', 'x^{\\frac{1}{2}}'],
    ['\\frac{1}{\\sqrt{x}}', 'x^{-\\frac{1}{2}}'],
    ['x^{-1}', '\\frac{1}{x}'],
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
    ['2y=4x+2', 'y=2x+1'],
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
  ])('%s zu %s: %s', (mine, goal, expected) => {
    expect(isSame(mine, goal, rounded)).toBe(expected);
  });
});

it('bricht bei sehr tiefer Verschachtelung ab, statt abzustürzen', () => {
  expect(() => parse('('.repeat(5000))).toThrow(/tief/);
  expect(isSame('('.repeat(5000), 'x', loose)).toBe(false);
});

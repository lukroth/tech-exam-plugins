import { initVirtualKeyboardInCurrentBrowsingContext } from 'mathlive';

/** Was in der Schule vorkommt, auf einer Tafel. Grossbuchstaben und Griechisch haben eigene. */
const SCHOOL = {
  label: '123',
  tooltip: '',
  rows: [
    [
      '[7]',
      '[8]',
      '[9]',
      { latex: '\\div', insert: ':' },
      { latex: '\\frac{#@}{#?}', class: 'small' },
      '[separator-5]',
      'x',
      'y',
      'a',
      'b',
      { latex: '(' },
      { latex: ')' },
    ],
    ['[4]', '[5]', '[6]', { latex: '\\cdot' }, { latex: '#@^2', class: 'small' }, '[separator-5]', 'n', 't', 'c', 'd', { latex: '|' }, { latex: ';' }],
    [
      '[1]',
      '[2]',
      '[3]',
      '[-]',
      { latex: '#@^{#?}', class: 'small' },
      '[separator-5]',
      { latex: '\\sin', class: 'small' },
      { latex: '\\cos', class: 'small' },
      { latex: '\\tan', class: 'small' },
      { latex: '\\ln', class: 'small' },
      { latex: '\\{' },
      { latex: '\\}' },
    ],
    [
      '[0]',
      '[.]',
      { latex: '=' },
      '[+]',
      { latex: '\\sqrt{#0}', class: 'small' },
      '[separator-5]',
      { latex: '\\pi' },
      { latex: 'e' },
      { latex: '\\degree' },
      '[left]',
      '[right]',
      { label: '[backspace]', width: 1 },
    ],
  ],
};

/**
 * Die Tastatur von MathLive, in der Seite statt über ihr: Am unteren Rand des
 * Fensters läge sie sonst über den Formeln oder ausserhalb des Sichtbaren.
 */
export function mountKeyboard(container) {
  // In einem Rahmen sucht MathLive sonst eine Tastatur in der Seite darum herum und scheitert.
  delete window.mathVirtualKeyboard;
  const keyboard = initVirtualKeyboardInCurrentBrowsingContext();
  keyboard.layouts = [SCHOOL, 'alphabetic', 'greek', 'symbols'];
  keyboard.editToolbar = 'none';
  keyboard.container = container;
  keyboard.addEventListener('geometrychange', () => {
    container.style.height = `${keyboard.visible ? keyboard.boundingRect.height : 0}px`;
  });
  return keyboard;
}

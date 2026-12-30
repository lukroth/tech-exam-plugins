import { MathfieldElement } from 'mathlive';
import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { answerOf, MAX_LATEX_CHARS, MAX_LINES } from './answer.js';
import { mountKeyboard } from './keyboard.js';
import { TEXTS } from './texts.js';

// Die Schriften kommen aus dem Stylesheet, Töne gibt es in einer Prüfung keine.
MathfieldElement.fontsDirectory = null;
MathfieldElement.soundsDirectory = null;

const host = document.getElementById('app');
const keys = el('div', { className: 'keys' });
const keyboard = mountKeyboard(keys);

/** Ohne Maus gibt es auf den meisten Geräten auch keine Tastatur. */
const isTouch = window.matchMedia('(pointer: coarse)').matches;

/** MathLive setzt den Cursor erst nach einem Moment; wer gleich weitertippt, schriebe sonst noch in die alte Zeile. */
function focusNow(field) {
  field.focus();
  field.shadowRoot?.querySelector('[part=keyboard-sink]')?.focus();
}

const contentOf = field => ({ latex: field.value.trim(), plain: field.getValue('ascii-math').trim() });

function start({ settings, answer, starter, locale }, changed) {
  const texts = textsFor(TEXTS, locale);
  const given = answer ?? starter?.data ?? null;
  const hasSteps = settings.work !== 'result';
  MathfieldElement.locale = locale;

  let locked = false;
  const fields = new Set();

  function createField(latex, onEnter) {
    const field = new MathfieldElement({ mathVirtualKeyboardPolicy: 'manual' });
    field.value = latex;
    let last = latex;
    field.addEventListener('input', () => {
      if (field.value.length > MAX_LATEX_CHARS) return field.setValue(last, { silenceNotifications: true });
      last = field.value;
      changed();
    });
    field.addEventListener('focusin', () => isTouch && !locked && keyboard.show());
    field.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      if (!locked) onEnter?.();
    });
    // Das Menü bietet Dinge, die in eine Prüfung nicht gehören. Es geht erst weg, wenn das Feld in der Seite steht.
    field.addEventListener('mount', () => (field.menuItems = []), { once: true });
    field.readOnly = locked;
    fields.add(field);
    return field;
  }

  const lines = [];
  const list = el('ol', {});
  const addButton = el('button', { type: 'button', onclick: () => addLine(lines.length, '') }, `+ ${texts.add}`);

  function numberLines() {
    lines.forEach((line, index) => {
      line.field.setAttribute('aria-label', texts.step(index + 1));
      line.copy.setAttribute('aria-label', texts.copy(index + 1));
      line.copy.title = texts.copy(index + 1);
      line.remove.setAttribute('aria-label', texts.remove(index + 1));
      line.remove.title = texts.remove(index + 1);
      line.remove.disabled = locked || lines.length === 1;
      line.copy.disabled = locked || lines.length >= MAX_LINES;
    });
    addButton.disabled = locked || lines.length >= MAX_LINES;
  }

  function insertLine(index, latex) {
    const line = {};
    line.field = createField(latex, () => addLine(lines.indexOf(line) + 1, ''));
    line.copy = el('button', { type: 'button', className: 'quiet', onclick: () => addLine(lines.indexOf(line) + 1, line.field.value) }, '⧉');
    line.remove = el('button', { type: 'button', className: 'quiet', onclick: () => removeLine(line) }, '✕');
    line.row = el('li', {}, line.field, line.copy, line.remove);
    list.insertBefore(line.row, lines[index]?.row ?? null);
    lines.splice(index, 0, line);
    numberLines();
    return line;
  }

  /** Durch eine Person: Die neue Zeile bekommt den Cursor. */
  function addLine(index, latex) {
    if (lines.length >= MAX_LINES) return;
    focusNow(insertLine(index, latex).field);
    if (latex !== '') changed();
  }

  function removeLine(line) {
    const index = lines.indexOf(line);
    lines.splice(index, 1);
    fields.delete(line.field);
    line.row.remove();
    numberLines();
    lines[Math.max(0, index - 1)].field.focus();
    changed();
  }

  const result = createField(given?.result ?? '');
  result.setAttribute('aria-label', texts.result);
  const keyboardButton = el('button', { type: 'button', className: 'quiet toggle', onclick: toggleKeyboard }, `⌨ ${texts.keyboard}`);
  let current = result;

  function toggleKeyboard() {
    if (keyboard.visible) return keyboard.hide();
    current.focus();
    keyboard.show();
  }
  // Der Knopf nimmt dem Feld den Cursor nicht weg.
  keyboardButton.addEventListener('pointerdown', event => event.preventDefault());
  host.onfocusin = event => fields.has(event.target) && (current = event.target);

  host.replaceChildren(
    ...(hasSteps ? [el('section', {}, el('h2', {}, texts.steps), list, addButton)] : []),
    el('section', { className: 'result' }, el('h2', {}, texts.result), result),
    keyboardButton,
    keys,
  );
  const steps = given?.steps?.length > 0 ? given.steps : [''];
  if (hasSteps) steps.forEach((latex, index) => insertLine(index, latex));

  return {
    read: () =>
      answerOf(
        lines.map(({ field }) => contentOf(field)),
        contentOf(result),
        settings,
        locale,
      ),
    lock(value) {
      locked = value;
      for (const field of fields) field.readOnly = locked;
      if (locked) keyboard.hide();
      keyboardButton.disabled = locked;
      numberLines();
    },
  };
}

runPlugin(start);

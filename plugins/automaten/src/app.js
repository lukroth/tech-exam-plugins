import './node_modules/@webwriter/automaton/src/widgets/webwriter-automaton.ts';
import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { createHistory } from '../../../gemeinsam/plugin/verlauf.js';
import { answerOf, fits } from './answer.js';
import { emptyMachine, toType, withAlphabet } from './machine.js';
import { TEXTS } from './texts.js';

// Safari kennt es erst ab 17.4, und der Editor braucht es zum Ziehen.
AbortSignal.any ??= signals => {
  const controller = new AbortController();
  for (const signal of signals) {
    if (signal.aborted) controller.abort(signal.reason);
    signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true, signal: controller.signal });
  }
  return controller.signal;
};

const host = document.getElementById('app');

/** Darf alles, darf nichts: Zustände, Übergänge, Stapel. */
const OPEN = '777';
const LOCKED = '000';

function start({ settings, answer, starter, locale }, changed) {
  const texts = textsFor(TEXTS, locale);
  const language = locale.startsWith('de') ? 'de-CH' : locale.slice(0, 2);
  document.documentElement.lang = language;

  // Die Art kann sich geändert haben, nachdem die Vorgabe schon stand.
  const given = answer ?? toType(starter?.data ?? emptyMachine(settings.type), settings.type);
  const history = createHistory(JSON.stringify(withAlphabet(given, settings.alphabet)));
  let locked = false;

  // Der Editor liest und schreibt den Automaten in diesem Element.
  const store = el('script', { type: 'application/json', slot: 'data' }, history.current);
  const editor = el(
    'webwriter-automaton',
    {
      lang: language,
      attributes: {
        allowedtypes: settings.type,
        allowedmodes: settings.simulate ? 'edit simulate' : 'edit',
        allowedtransformations: '',
        showhelp: String(settings.hints),
      },
    },
    store,
  );
  const undoButton = el('button', { type: 'button', onclick: () => show(history.undo()) }, `↶ ${texts.undo}`);
  const redoButton = el('button', { type: 'button', onclick: () => show(history.redo()) }, `↷ ${texts.redo}`);
  host.replaceChildren(el('div', { className: 'bar' }, undoButton, redoButton), editor);

  const stored = () => editor.querySelector('script').textContent;

  function updateButtons() {
    undoButton.disabled = locked || !history.canUndo();
    redoButton.disabled = locked || !history.canRedo();
  }

  function show(step) {
    editor.querySelector('script').textContent = step;
    updateButtons();
    changed();
  }

  function onEdit() {
    const step = stored();
    // Mehr nimmt tech-exam nicht an. Das sind über hundert Zustände.
    if (!fits(answerOf(JSON.parse(step), locale))) return show(history.current);
    if (!history.add(step)) return;
    updateButtons();
    changed();
  }
  const observer = new MutationObserver(onEdit);
  observer.observe(editor, { childList: true, subtree: true, characterData: true });

  return {
    read: () => answerOf(JSON.parse(stored()), locale),
    lock(value) {
      locked = value;
      editor.setAttribute('permissions', locked ? LOCKED : OPEN);
      updateButtons();
    },
    stop: () => observer.disconnect(),
  };
}

runPlugin(start);

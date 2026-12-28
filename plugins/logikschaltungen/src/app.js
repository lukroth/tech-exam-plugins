import { adaptEditor } from './adapt.js';
import { menuFor } from './components.js';
import { describe, isComplete } from './describe.js';
import { installDialogs } from './dialogs.js';

const { TechExam, Logic } = window;

const SAVE_PAUSE_MS = 300;

const host = document.getElementById('editor');

/** Was gerade läuft; ein neues `onInit` ersetzt es. */
let session = null;

// Bootstrap liegt im Paket, und dessen Skripte braucht der Simulator nicht.
for (const script of Logic.template.content.querySelectorAll('script')) script.remove();
const stylesheet = Logic.template.content.querySelector('link[rel="stylesheet"]');
stylesheet.setAttribute('href', 'bootstrap.min.css');
stylesheet.removeAttribute('integrity');
stylesheet.removeAttribute('crossorigin');

// Kopieren und Einfügen bleibt im Editor: Von aussen kommt so kein Schaltplan hinein.
let clipboard = '';
Object.defineProperty(navigator, 'clipboard', {
  value: {
    writeText: async text => {
      clipboard = text;
    },
    readText: async () => clipboard,
  },
});

// Ebenso keine Datei, weder hineingezogen noch ausgewählt.
for (const type of ['dragenter', 'dragover', 'drop']) {
  window.addEventListener(
    type,
    event => {
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true,
  );
}

const dialogs = installDialogs(event => {
  const { editor, changed } = session ?? {};
  if (!editor) return () => {};
  const target = event.composedPath()[0];
  const component = editor.eventMgr.currentComponentUnderPointer;
  return () => {
    if (event.type === 'click') {
      target.dispatchEvent(new MouseEvent('click', event));
    } else if (event.type === 'pointerup') {
      // Ein Doppelklick, denn nur er fragt etwas.
      editor.wrapHandler(() => component?.pointerDoubleClicked(event))();
      editor.editTools.undoMgr.takeSnapshot();
    } else {
      editor.eventMgr.setCurrentComponentUnderPointer(component);
      target.dispatchEvent(new KeyboardEvent(event.type, event));
      editor.editTools.undoMgr.takeSnapshot();
    }
    changed();
  };
});

function createEditor({ settings, locale }, isViewing) {
  const editor = document.createElement('logic-editor');
  const menu = menuFor(settings);
  const attributes = {
    // Beim Ansehen lassen sich die Eingänge schalten, damit man die Schaltung ausprobieren kann.
    mode: isViewing ? 'tryout' : settings.mode,
    lang: locale.startsWith('fr') ? 'fr' : 'en',
    norestore: 'true',
    noloadsave: 'true',
    hidereset: 'true',
    hidedirty: 'true',
    ...(menu === null ? {} : { showonly: menu }),
  };
  for (const [name, value] of Object.entries(attributes)) editor.setAttribute(name, value);
  host.replaceChildren(editor);
  return editor;
}

/** Der Schaltplan von jetzt. `showOnly` gehört zu den Einstellungen der Aufgabe, nicht zur Antwort. */
function readCircuit(editor) {
  const circuit = JSON.parse(JSON.stringify(editor.save()));
  delete circuit.opts?.showOnly;
  return circuit;
}

const countOf = circuit => Object.keys(circuit.components ?? {}).length;

function loadCircuit(editor, circuit) {
  const { showOnly: _, ...opts } = circuit.opts ?? {};
  editor.loadCircuitOrLibrary(JSON.stringify({ ...circuit, opts }));
  // Der Simulator überspringt, was er nicht kennt; die nächste Antwort hätte es verloren.
  if (typeof circuit !== 'object' || countOf(readCircuit(editor)) !== countOf(circuit)) {
    throw new Error('Der Schaltplan lässt sich nicht vollständig laden.');
  }
}

/** Woran man erkennt, ob jemand etwas geändert hat. Ausschnitt und Zoom zählen nicht. */
const contentOf = circuit => JSON.stringify({ ...circuit, opts: undefined });

/** Ein eigener Baustein der Art `type`, auch einer im Innern eines anderen. */
function findCustom(components, type) {
  for (const component of components.all()) {
    if (!component.jsonType().startsWith('custom-')) continue;
    const found = component.jsonType() === type ? component : findCustom(component.components, type);
    if (found) return found;
  }
  return undefined;
}

function startSession(context) {
  const { answer, starter, mode, readOnly } = context;
  const isViewing = mode === 'review' || mode === 'solution';
  const editor = createEditor(context, isViewing);
  const listeners = new AbortController();
  adaptEditor(editor, { ...context, mode: isViewing ? 'tryout' : context.settings.mode, host, signal: listeners.signal });

  /** Wo die Bausteine liegen: im Hauptschaltplan, im Innern, das gerade offen ist, oder in irgendeinem Baustein dieser Art. */
  function componentsIn(type) {
    if (type === undefined) return editor.components;
    if (type === 'scratch') return editor.editorRoot.components;
    return findCustom(editor.components, type)?.components;
  }
  const pinNames = (id, type) => {
    const component = componentsIn(type)?.get(id);
    const names = nodes => nodes._all.map(node => node.idName);
    return component && { in: names(component.inputs), out: names(component.outputs) };
  };
  const answerOf = circuit => ({ data: circuit, text: describe(circuit, pinNames), complete: isComplete(circuit) });

  const given = answer ?? starter?.data ?? null;
  if (given !== null) loadCircuit(editor, given);
  // Ohne ersten Stand liesse sich der erste Schritt nicht rückgängig machen.
  else editor.editTools.undoMgr.takeSnapshot();
  // Unberührt gilt genau das, womit es begann, auch wenn der Simulator es anders schriebe.
  const initial = { content: contentOf(readCircuit(editor)), answer: given === null ? { data: null, text: '' } : answerOf(given) };

  let locked = false;
  /** Erst eine Bedienung kann etwas ändern; ein Taktgeber läuft auch ohne sie. */
  let touched = false;
  let latest = initial;
  let saved = initial.answer;
  let timer;

  function current() {
    if (locked || !touched) return latest.answer;
    const circuit = readCircuit(editor);
    const content = contentOf(circuit);
    if (content === initial.content) latest = initial;
    else if (content !== latest.content) latest = { content, answer: answerOf(circuit) };
    return latest.answer;
  }

  function save() {
    const { data, ...options } = current();
    if (latest.answer === saved) return;
    saved = latest.answer;
    TechExam.saveAnswer(data, options);
  }

  function touch() {
    if (!locked && !isViewing) touched = true;
  }

  function changed() {
    touch();
    if (locked || !touched) return;
    clearTimeout(timer);
    timer = setTimeout(save, SAVE_PAUSE_MS);
  }

  function setLocked(value) {
    // Gesperrt gilt der Stand von jetzt; ein Taktgeber läuft weiter.
    if (value) current();
    locked = value;
    dialogs.setEnabled(!locked && !isViewing);
    host.inert = locked && !isViewing;
    if (isViewing) return;
    editor.setMode(locked ? 'static' : null);
    if (locked) editor.eventMgr.hideContextMenuIfNeeded();
    // Was beim Sperren noch in Gang war, etwa ein Zug, meldet sonst niemand.
    else if (touched) changed();
  }

  const resized = new ResizeObserver(() => editor.redraw());
  resized.observe(host);
  resized.observe(editor.html.canvasContainer);
  setLocked(readOnly);

  return {
    editor,
    current,
    touch,
    changed,
    setLocked,
    stop() {
      clearTimeout(timer);
      listeners.abort();
      resized.disconnect();
      editor.timeline.pause();
    },
  };
}

host.addEventListener('pointerdown', () => session?.touch(), true);
for (const type of ['click', 'keyup', 'pointerup', 'pointercancel']) host.addEventListener(type, () => session?.changed(), true);

TechExam.onInit(context => {
  session?.stop();
  session = null;
  dialogs.setLocale(context.locale);
  session = startSession(context);
});
TechExam.onReadOnly(readOnly => session?.setLocked(readOnly));
TechExam.onRequestAnswer(() => session.current());

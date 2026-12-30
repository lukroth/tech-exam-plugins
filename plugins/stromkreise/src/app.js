import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { describe } from './describe.js';
import { startSimulator } from './simulator.js';
import { TEXTS } from './texts.js';

const { TechExam } = window;

/** So oft wird nachgesehen, ob sich die Schaltung geändert hat: Der Simulator meldet es nicht. */
const LOOK_MS = 250;
const NOTICE_MS = 5000;

const noticeElement = document.createElement('div');
noticeElement.className = 'notice';
noticeElement.setAttribute('role', 'status');
let noticeTimer;
function notice(text) {
  document.body.append(noticeElement);
  noticeElement.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    noticeElement.textContent = '';
  }, NOTICE_MS);
}

/** Verspricht den einen Simulator dieser Seite. */
let starting = null;
let simulator = null;

function start({ settings, answer, starter, locale }, changed) {
  const texts = textsFor(TEXTS, locale);
  // Ohne Änderung bleibt es bei der geladenen Schaltung: Eine neue enthielte auch, was die Simulation inzwischen selbst geändert hat.
  let data = answer ?? starter?.data ?? null;
  let dataKey = simulator.keyOf();
  let seenKey = dataKey;
  /** Gesperrt gilt der Stand vom Sperren. */
  let frozen = null;
  let lockedCircuit;
  let locked = false;

  function read() {
    if (frozen !== null) return frozen;
    const key = simulator.keyOf();
    if (key !== dataKey) {
      simulator.settle();
      data = simulator.isEmpty() ? null : { circuit: simulator.circuit() };
      dataKey = key;
    }
    const text = describe(simulator.elements(), { ground: simulator.ground(), texts, translate: simulator.translate, insight: settings.insight });
    return { data, text, complete: data !== null };
  }

  /** Schalter lassen sich auch gesperrt umlegen; zur Antwort gehört es nicht. */
  async function restore() {
    if (simulator.keyOf() !== dataKey) {
      await simulator.load(lockedCircuit);
      dataKey = simulator.keyOf();
      seenKey = dataKey;
    }
    if (!locked) frozen = null;
  }

  // Ein neuer Start nach einer Sperre beginnt offen.
  simulator.lock(false);

  const timer = setInterval(() => {
    if (frozen !== null || simulator.isBusy()) return;
    const key = simulator.keyOf();
    if (key !== seenKey) changed();
    seenKey = key;
  }, LOOK_MS);

  return {
    read,
    lock(value) {
      if (value === locked) return;
      locked = value;
      if (locked && frozen === null) {
        simulator.applyTouched();
        frozen = read();
        lockedCircuit = simulator.circuit();
      }
      simulator.lock(locked);
      if (!locked) restore();
    },
    stop: () => clearInterval(timer),
  };
}

/** Der Simulator startet nicht sofort. Was tech-exam inzwischen sagt, gilt danach. */
let readOnlyNow = false;
let begin;
let whenReadOnly;
let whenAsked;
let first = null;

TechExam.onInit(async context => {
  const { settings, answer, starter, locale, readOnly } = context;
  readOnlyNow = readOnly;
  first ??= { data: answer ?? starter?.data ?? null, text: '' };
  starting ??= startSimulator({ settings, locale, notice, texts: textsFor(TEXTS, locale) });
  simulator = await starting;
  await simulator.load((answer ?? starter?.data)?.circuit);
  first = null;
  begin({ ...context, readOnly: readOnlyNow });
});
TechExam.onReadOnly(readOnly => {
  readOnlyNow = readOnly;
  if (first === null) whenReadOnly(readOnly);
});
TechExam.onRequestAnswer(() => {
  if (first !== null) return first;
  simulator.applyTouched();
  return whenAsked();
});

runPlugin(start, {
  api: {
    onInit: listener => (begin = listener),
    onReadOnly: listener => (whenReadOnly = listener),
    onRequestAnswer: listener => (whenAsked = listener),
    saveAnswer: (data, options) => TechExam.saveAnswer(data, options),
  },
});

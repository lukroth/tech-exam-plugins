import './editor.js';
import { answerOf } from './answer.js';
import shim from './kara-shim.py?raw';
import { karaSetup, READ_WORLD, worldOf } from './kara.js';

const { TechExam } = window;

const SAVE_PAUSE_MS = 400;
/** Karas Pausen zählen mit und auch, wie lange jemand vor `input()` überlegt. */
const TIMEOUT_S = 300;
const LOADING = { de: 'Python wird geladen …', en: 'Loading Python …', fr: 'Chargement de Python …', it: 'Caricamento di Python …' };

const host = document.getElementById('editor');
const status = document.getElementById('status');

/** Was gerade läuft; ein neues `onInit` ersetzt es. */
let session = null;

function startSession({ settings, answer, starter, readOnly, locale }) {
  const hasWorld = settings.view === 'kara';
  const given = answer ?? starter?.data ?? null;
  const setup = hasWorld ? karaSetup(shim, settings.world) : '';

  let locked = readOnly;
  /** Der letzte Lauf bis zum Ende, mit dem Programm, das lief. */
  let last = given?.run?.from === settings.world ? { code: given.code, run: given.run } : null;
  let timer;

  const editor = document.createElement('bottom-editor');
  Object.assign(editor, {
    sourceCode: given?.code ?? '',
    layout: settings.view === 'text' ? 'console' : 'split',
    readyCode: setup,
    transformCode: code => setup + code,
    transformLineOffset: setup.split('\n').length - 1,
    asyncRun: true,
    autofit: true,
    session: crypto.randomUUID(),
    timeout: String(TIMEOUT_S),
    permalink: false,
    nodebug: true,
    readonly: readOnly,
    ...(hasWorld ? { onRun: runKara } : {}),
  });

  const current = () => {
    const code = editor.sourceCode;
    return answerOf(code, last?.code === code ? last.run : null, hasWorld, locale);
  };

  function save() {
    clearTimeout(timer);
    if (locked) return;
    const { data, ...options } = current();
    TechExam.saveAnswer(data, options);
  }

  async function runKara() {
    const code = editor.sourceCode;
    const to = worldOf(await editor.evaluateWithTests(READ_WORLD));
    if (locked) return;
    last = to === null ? null : { code, run: { from: settings.world, to } };
    save();
  }

  editor.addEventListener('bottom-change', () => {
    clearTimeout(timer);
    timer = setTimeout(save, SAVE_PAUSE_MS);
  });

  status.textContent = LOADING[locale] ?? LOADING.en;
  status.hidden = false;
  void editor.ready.then(() => {
    if (session?.editor === editor) status.hidden = true;
  });
  host.replaceChildren(editor);

  return {
    editor,
    current,
    setLocked(value) {
      locked = value;
      editor.readonly = value;
    },
    stop: () => clearTimeout(timer),
  };
}

TechExam.onInit(context => {
  session?.stop();
  session = startSession(context);
});
TechExam.onReadOnly(readOnly => session?.setLocked(readOnly));
TechExam.onRequestAnswer(() => session.current());

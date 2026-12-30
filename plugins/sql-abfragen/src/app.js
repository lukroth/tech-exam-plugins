import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { answerOf, fingerprint, runOf } from './answer.js';
import { createSqlEditor } from './editor.js';
import { createEngine } from './engine.js';
import { TEXTS } from './texts.js';
import { schemaOf, titled } from './view.js';

const SILENT_PAUSE_MS = 700;

const host = document.getElementById('app');
let loading = null;

/** Scheitert das Laden, beginnt der nächste Aufruf von vorn. */
function loadEngine() {
  loading ??= createEngine().catch(error => {
    loading = null;
    throw error;
  });
  return loading;
}

function start({ settings, answer, starter, locale, mode }, changed) {
  const texts = textsFor(TEXTS, locale);
  const given = answer ?? starter?.data ?? null;

  /** Der letzte Lauf, mit dem SQL, das lief. Er gilt nur, solange weder das SQL noch die Datenbank ändert. */
  let last = given?.run?.from === fingerprint(settings) ? { sql: given.sql, run: given.run } : null;
  /** Beim Ansehen einer Abgabe wäre ein Lauf von selbst eine Änderung am Original. */
  const keepsAnswer = mode === 'exam' || mode === 'preview';
  let shown = null;
  let locked = false;
  let stopped = false;
  let timer;

  const schema = el('div', { className: 'schema' });
  const output = el('div', { className: 'output', attributes: { 'aria-live': 'polite' } });
  const stale = el('span', { className: 'note', hidden: true }, texts.stale);
  const runButton = el('button', { type: 'button', className: 'run', disabled: true, onclick: runVisibly }, texts.run);
  const code = el('div', { className: 'code' });
  host.replaceChildren(
    el('aside', {}, el('h2', {}, texts.tables), schema),
    el('main', {}, code, el('div', { className: 'bar' }, runButton, stale), output, el('p', { className: 'note' }, texts.fresh)),
  );
  const editor = createSqlEditor({ parent: code, doc: given?.sql ?? '', label: texts.editor, onChange, onRun: runVisibly });

  let isReady = false;
  /** Jemand wartet auf das Ergebnis; ein stiller Lauf bräche es ab. */
  let isWaiting = false;
  const updateButton = () => (runButton.disabled = locked || !isReady);

  function onChange() {
    stale.hidden = shown === null || shown === editor.text();
    clearTimeout(timer);
    // Damit das Ergebnis zur Antwort gehört, auch wenn am Schluss niemand mehr auf «Ausführen» drückt.
    timer = setTimeout(runSilently, SILENT_PAUSE_MS);
    changed();
  }

  async function run() {
    clearTimeout(timer);
    const sql = editor.text();
    const outcome = await (await loadEngine()).run(settings.database, sql);
    if (stopped || outcome.status === 'replaced') return null;
    const before = JSON.stringify(last);
    last = { sql, run: outcome.status === 'done' ? runOf(outcome, settings) : null };
    // Nur Ausführen ist keine Änderung der Antwort, ein anderes Ergebnis schon.
    if (!locked && JSON.stringify(last) !== before) changed();
    return { sql, ...outcome };
  }

  function runSilently() {
    const sql = editor.text();
    if (!locked && isReady && !isWaiting && sql.trim() !== '' && last?.sql !== sql) void run();
  }

  async function runVisibly() {
    if (runButton.disabled) return;
    isWaiting = true;
    output.replaceChildren(el('p', { className: 'note' }, texts.running));
    const outcome = await run();
    isWaiting = false;
    if (outcome === null) return;
    // Was währenddessen dazukam.
    runSilently();
    shown = outcome.sql;
    stale.hidden = shown === editor.text();
    output.replaceChildren(...describe(outcome));
  }

  function describe({ status, results, tables, error }) {
    const failure = (title, detail) => el('p', { className: 'error' }, el('strong', {}, title), detail ? `: ${detail}` : '');
    if (status === 'timeout') return [failure(texts.timeout)];
    const parts = results.map((result, index) => titled(results.length > 1 ? `${texts.result} ${index + 1}` : texts.result, result, texts));
    if (error !== null) return [...parts, failure(texts.failed, error)];
    if (settings.compare === 'tables') parts.push(...tables.map(table => titled(`${texts.after}: ${table.name}`, table, texts)));
    return parts.length > 0 ? parts : [el('p', {}, texts.done)];
  }

  function showTable(table) {
    shown = null;
    stale.hidden = true;
    output.replaceChildren(titled(table.name, table, texts));
  }

  async function prepare() {
    output.replaceChildren(el('p', { className: 'note' }, texts.loading));
    let engine;
    try {
      engine = await loadEngine();
    } catch {
      if (!stopped) output.replaceChildren(el('p', { className: 'error' }, texts.notLoaded), el('button', { type: 'button', onclick: prepare }, texts.retry));
      return;
    }
    const { status, tables, error } = await engine.run(settings.database);
    if (stopped || status === 'replaced') return;
    if (status !== 'done' || error) {
      output.replaceChildren(el('p', { className: 'error' }, el('strong', {}, texts.broken), `: ${error ?? texts.timeout}`));
      return;
    }
    schema.replaceChildren(...schemaOf(tables, texts, showTable));
    output.replaceChildren();
    isReady = true;
    updateButton();
    // Fehlt zum SQL ein Lauf, holt es ihn nach: früher nie fertig geworden, während des Ladens getippt, Datenbank geändert.
    if (keepsAnswer) runSilently();
  }
  void prepare();

  return {
    read() {
      const sql = editor.text();
      return answerOf(sql, last?.sql === sql ? last.run : null, locale);
    },
    lock(value) {
      locked = value;
      editor.lock(locked);
      updateButton();
      // Fiel die Sperre in die Tipppause, fehlt der Lauf noch.
      if (!locked && keepsAnswer) runSilently();
    },
    stop() {
      stopped = true;
      clearTimeout(timer);
      editor.destroy();
    },
  };
}

runPlugin(start);

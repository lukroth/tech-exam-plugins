/**
 * Lässt SQL in einem Worker laufen: Eine Abfrage ohne Ende hält so nur ihn auf
 * und nicht die Prüfung. Es läuft immer nur ein Auftrag; ein neuer bricht den
 * alten ab.
 */
const PLUGIN_FILE = name => new URL(name, document.baseURI).href;

export async function createEngine() {
  const response = await fetch(PLUGIN_FILE('sqlite.wasm'));
  if (!response.ok) throw new Error(`sqlite.wasm: ${response.status}`);
  const wasm = await response.arrayBuffer();
  const source = URL.createObjectURL(new Blob([`importScripts(${JSON.stringify(PLUGIN_FILE('worker.js'))});`], { type: 'text/javascript' }));

  let worker = null;
  let job = null;
  let lastId = 0;

  function startWorker() {
    worker = new Worker(source);
    worker.postMessage({ wasm });
    worker.onmessage = ({ data }) => {
      if (data.id === job?.id) finish({ status: 'done', ...data.result });
    };
    worker.onerror = event => abort({ status: 'failed', error: event.message });
  }

  function finish(outcome) {
    const { resolve, timer } = job;
    clearTimeout(timer);
    job = null;
    resolve(outcome);
  }

  /** Ein Worker lässt sich nur als Ganzes anhalten. */
  function abort(outcome) {
    worker.terminate();
    startWorker();
    if (job !== null) finish(outcome);
  }

  startWorker();

  return {
    /**
     * `status`: `done`, `timeout`, `failed` oder `replaced`, wenn ein neuer Auftrag kam.
     * Ohne `sql` beschreibt es die Datenbank.
     */
    run(setup, sql, timeoutMs) {
      if (job !== null) abort({ status: 'replaced' });
      return new Promise(resolve => {
        const id = (lastId += 1);
        job = { id, resolve, timer: setTimeout(() => abort({ status: 'timeout' }), timeoutMs) };
        worker.postMessage({ id, setup, sql });
      });
    },
  };
}

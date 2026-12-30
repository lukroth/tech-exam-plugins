/**
 * Lässt SQL in einem Worker laufen: Eine Abfrage ohne Ende hält so nur ihn auf
 * und nicht die Prüfung. Es läuft immer nur ein Auftrag; ein neuer bricht den
 * alten ab.
 */
const TIMEOUT_MS = 5000;

async function load(name) {
  const response = await fetch(new URL(name, document.baseURI));
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  return response;
}

/** Holt alles auf einmal: Danach braucht auch ein neuer Worker kein Netz mehr. */
export async function createEngine() {
  const [wasm, script] = await Promise.all([load('sqlite.wasm').then(file => file.arrayBuffer()), load('worker.js').then(file => file.text())]);
  const source = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));

  let worker = null;
  let isReady = false;
  let job = null;
  let lastId = 0;

  function startWorker() {
    isReady = false;
    worker = new Worker(source);
    worker.onmessage = ({ data }) => {
      if (data.ready) {
        isReady = true;
        if (job !== null) startClock();
      } else if (data.id === job?.id) finish({ status: 'done', ...data.result });
    };
    worker.onerror = () => abort({ status: 'timeout' });
    worker.postMessage({ wasm });
  }

  /** Die Zeit zählt erst, wenn SQLite bereit ist. Das dauert auf langsamen Geräten. */
  function startClock() {
    job.timer = setTimeout(() => abort({ status: 'timeout' }), TIMEOUT_MS);
  }

  function finish(outcome) {
    const { resolve, timer } = job;
    clearTimeout(timer);
    job = null;
    resolve(outcome);
  }

  /** Ein Worker lässt sich nur als Ganzes anhalten. Den nächsten startet der nächste Auftrag. */
  function abort(outcome) {
    worker.terminate();
    worker = null;
    if (job !== null) finish(outcome);
  }

  return {
    /**
     * `status`: `done`, `timeout`, oder `replaced`, wenn ein neuer Auftrag kam.
     * Ohne `sql` beschreibt es die Datenbank.
     */
    run(setup, sql) {
      if (job !== null) abort({ status: 'replaced' });
      if (worker === null) startWorker();
      return new Promise(resolve => {
        job = { id: (lastId += 1), resolve };
        if (isReady) startClock();
        worker.postMessage({ id: job.id, setup, sql });
      });
    },
  };
}

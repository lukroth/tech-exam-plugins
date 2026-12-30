/** Ersetzt `src/python-worker.ts` im Editor: Python kommt aus dem Paket und startet auch ohne Netz neu. */
import workerSource from 'virtual:pyodide-worker-source';
import { PYODIDE_CDN_URL } from './pyodide-version.js';

const RETRY_MS = 3000;
/** Kommt so lange nichts mehr an, beginnt der Abruf neu: Stockt das WLAN, meldet der Browser keinen Fehler. */
const STALL_MS = 30_000;

async function fetchFile(url: string): Promise<ArrayBuffer> {
  const stalled = new AbortController();
  const wait = () => setTimeout(() => stalled.abort(), STALL_MS);
  let timer = wait();
  try {
    const response = await fetch(url, { signal: stalled.signal });
    if (!response.ok || response.body === null) throw new Error(`${url}: ${response.status}`);
    const watched = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        clearTimeout(timer);
        timer = wait();
        controller.enqueue(chunk);
      },
    });
    return await new Response(response.body.pipeThrough(watched)).arrayBuffer();
  } finally {
    clearTimeout(timer);
  }
}

async function load(name: string): Promise<[string, ArrayBuffer]> {
  const url = `${PYODIDE_CDN_URL}/${name}`;
  for (;;) {
    try {
      return [url, await fetchFile(url)];
    } catch {
      await new Promise(resolve => setTimeout(resolve, RETRY_MS));
    }
  }
}

/** Einmal geladen und behalten: Stoppen startet einen neuen Worker, und das Netz kann weg sein. */
const files = Promise.all(['pyodide.asm.wasm', 'python_stdlib.data'].map(load));

/**
 * Pyodide lehnt klassische Worker ab und erkennt sie an `importScripts`. Seine
 * Dateien holt es mit `fetch`; das antwortet mit dem, was die Seite geschickt hat.
 */
const PREAMBLE = `
self.importScripts = undefined;
{
  const files = new Promise(resolve => self.addEventListener('message', event => {
    if (event.data?.type === 'files') resolve(new Map(event.data.files));
  }));
  const { fetch } = self;
  self.fetch = async (input, init) => {
    const url = String(input?.url ?? input);
    const bytes = (await files).get(url);
    return bytes === undefined ? fetch(input, init) : new Response(bytes, {
      headers: { 'Content-Type': url.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream' },
    });
  };
}
`;

/**
 * Klassisch und aus einem Blob: Einen anderen startet Chromium in einem Rahmen
 * ohne Herkunft nicht. Die Adresse bleibt gültig: Chrome 121, der im Safe Exam
 * Browser 3.8 für Windows steckt, liest sie erst nach `new Worker` und fände
 * eine schon widerrufene nicht mehr.
 */
const WORKER_URL = URL.createObjectURL(new Blob([PREAMBLE, workerSource], { type: 'text/javascript' }));

export function createPythonWorker(): Worker {
  const worker = new Worker(WORKER_URL, { name: 'bottom-python' });
  void files.then(list => worker.postMessage({ type: 'files', files: list }));
  return worker;
}

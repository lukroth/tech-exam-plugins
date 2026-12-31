import Interpreter from 'js-interpreter';

/** So lange am Stück, dann kommt der Browser wieder dran: Eine Schleife ohne Ende lässt sich anhalten. */
const SLICE_MS = 20;
const MAX_DEPTH = 100_000;

// Sonst liefe jeder Textvergleich in einem eigenen Worker.
Interpreter.prototype.REGEXP_MODE = 1;

/**
 * Führt das Programm aus, das Blockly erzeugt hat. Blockly schreibt darin
 * `window.alert` zum Ausgeben und `window.prompt` zum Fragen.
 *
 * @param {{ print(text: string): void, ask(text: string, answer: (text: string) => void): void, done(isFailed: boolean): void }} page
 * @returns {() => void} hält es an
 */
export function run(code, { print, ask, done }) {
  let isStopped = false;

  const interpreter = new Interpreter(code, (self, window) => {
    self.setProperty(
      window,
      'alert',
      self.createNativeFunction(text => print(String(text))),
    );
    self.setProperty(
      window,
      'prompt',
      self.createAsyncFunction((text, answer) => ask(String(text), answer)),
    );
  });

  function slice() {
    const end = Date.now() + SLICE_MS;
    try {
      while (!isStopped && Date.now() < end) {
        if (interpreter.getStatus() === Interpreter.Status.ASYNC) break;
        if (!interpreter.step()) return isStopped || done(false);
        // Eine Funktion, die sich ohne Ende selbst aufruft, füllte sonst den Speicher.
        if (interpreter.stateStack.length > MAX_DEPTH) return done(true);
      }
    } catch {
      return done(true);
    }
    if (!isStopped) setTimeout(slice);
  }

  setTimeout(slice);
  return () => {
    isStopped = true;
  };
}

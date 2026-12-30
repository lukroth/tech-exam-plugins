/**
 * Was jedes Plugin mit tech-exam gleich macht: starten, verzögert melden,
 * sperren, vor der Abgabe den Stand nennen.
 *
 * `start(context, changed)` baut den Editor auf und gibt zurück:
 *
 * - `read()`: die Antwort von jetzt, `{ data, text, complete }`
 * - `lock(locked)`: Eingaben sperren oder freigeben
 * - `stop()`, wahlweise: aufräumen, bevor ein neuer Start ihn ersetzt
 *
 * `changed()` ruft der Editor nach jeder Änderung durch eine Person; gemeldet
 * wird nach einer kurzen Pause. Nur Laden und Ansehen ist keine Änderung.
 */
export function runPlugin(start, { pauseMs = 400, api = window.TechExam } = {}) {
  let session = null;

  function begin(context) {
    session?.stop();
    let locked = context.readOnly;
    let timer;

    function report() {
      if (locked) return;
      const { data, ...options } = editor.read();
      api.saveAnswer(data, options);
    }

    const editor = start(context, () => {
      clearTimeout(timer);
      if (!locked) timer = setTimeout(report, pauseMs);
    });
    editor.lock(locked);

    return {
      read: editor.read,
      lock(value) {
        locked = value;
        if (locked) clearTimeout(timer);
        editor.lock(locked);
      },
      stop() {
        clearTimeout(timer);
        editor.stop?.();
      },
    };
  }

  api.onInit(context => {
    session = begin(context);
  });
  api.onReadOnly(readOnly => session?.lock(readOnly));
  // Auch gesperrt: Was in der Pause noch nicht gemeldet war, holt tech-exam so ab.
  api.onRequestAnswer(() => session.read());
}

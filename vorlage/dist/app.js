const { TechExam } = window;

const SAVE_PAUSE_MS = 400;
const LABELS = { de: 'Deine Antwort', en: 'Your answer', fr: 'Ta réponse', it: 'La tua risposta' };

const field = document.getElementById('answer');
let timer;

/** Der Stand von jetzt. Leer heisst: keine Daten, kein Text. */
function currentAnswer() {
  const text = field.value;
  return { data: text === '' ? null : { text }, text, complete: text.trim() !== '' };
}

function save() {
  const { data, ...options } = currentAnswer();
  TechExam.saveAnswer(data, options);
}

// Erst nach einer Tipppause: Nicht jeder Buchstabe braucht eine Meldung.
field.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(save, SAVE_PAUSE_MS);
});

TechExam.onInit(({ settings, answer, starter, readOnly, locale }) => {
  field.rows = settings.rows;
  field.setAttribute('aria-label', LABELS[locale] ?? LABELS.en);
  // Ohne eigene Antwort beginnt die Aufgabe mit der Vorgabe der Lehrperson.
  field.value = (answer ?? starter?.data)?.text ?? '';
  field.readOnly = readOnly;
});

TechExam.onReadOnly(readOnly => {
  field.readOnly = readOnly;
});

// Vor der Abgabe fragt tech-exam nach dem Stand, auch mitten in der Tipppause.
TechExam.onRequestAnswer(currentAnswer);

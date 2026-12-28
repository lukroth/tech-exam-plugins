const CANCEL = { de: 'Abbrechen', en: 'Cancel', fr: 'Annuler', it: 'Annulla' };

/** Diese Frage stellt der Simulator auch auf Englisch in Französisch. */
const CUSTOM_NAME = 'Entrez le nom (unique) du composant personnalisé:';
const CUSTOM_NAME_BY_LOCALE = {
  de: 'Name für den eigenen Baustein (jeder nur einmal):',
  en: 'Name of the custom component (must be unique):',
  it: 'Nome del componente personalizzato (unico):',
};

const EVENTS = ['click', 'keydown', 'keyup', 'pointerup'];

/**
 * Ersatz für `prompt`, `confirm` und `alert`, die ein Plugin nicht öffnen kann.
 * Der Simulator fragt damit nach Namen, Beschriftungen und Ähnlichem und
 * wartet auf die Antwort; ein Dialog in der Seite kann ihn nicht warten lassen.
 *
 * Darum gilt die Frage zuerst als abgebrochen. Kommt die Antwort, läuft die
 * Bedienung, die zur Frage führte, noch einmal, und dieselbe Frage bekommt sie
 * sofort. Fragt der Simulator danach weiter, sammeln sich die Antworten.
 *
 * `remember` merkt sich zu einem Ereignis, was es für die Wiederholung braucht,
 * und gibt diese als Funktion zurück.
 */
export function installDialogs(remember) {
  const dialog = document.getElementById('dialog');
  const message = document.getElementById('message');
  const reply = document.getElementById('reply');
  const confirm = document.getElementById('confirm');
  const cancel = document.getElementById('cancel');

  let language = 'en';
  let enabled = false;
  /** Die letzte Bedienung, als Wiederholung und Ereignis. */
  let last = null;
  /** Die laufende Wiederholung mit allen Antworten bisher. */
  let running = null;
  let replies = [];
  /** Was der offene Dialog fortsetzt, und wie er antwortet. */
  let open = null;

  for (const type of EVENTS) {
    window.addEventListener(
      type,
      event => {
        if (!dialog.contains(event.target)) last = { repeat: remember(event), event };
      },
      true,
    );
  }

  function ask(kind, text, value, unanswered) {
    if (replies.length > 0) return replies.shift();
    if (!enabled || open !== null || (running ?? last) === null) return unanswered;
    // Sonst löst dieselbe Eingabetaste gleich den Dialog aus, der jetzt den Fokus hat.
    last?.event.preventDefault();
    open = { kind, repeat: (running ?? last).repeat, given: running?.given ?? [] };
    message.textContent = text === CUSTOM_NAME ? (CUSTOM_NAME_BY_LOCALE[language] ?? text) : text;
    reply.value = value;
    reply.hidden = kind !== 'prompt';
    cancel.hidden = kind === 'alert';
    dialog.showModal();
    if (kind === 'prompt') reply.select();
    return unanswered;
  }

  function answer() {
    const { kind, repeat, given } = open;
    const value = kind === 'prompt' ? reply.value : true;
    dialog.close();
    open = null;
    if (kind === 'alert') return;
    running = { repeat, given: [...given, value] };
    replies = [...running.given];
    try {
      repeat();
    } finally {
      running = null;
      replies = [];
    }
  }

  // Ohne Formular: Auf dessen Absenden ist in einem Plugin kein Verlass.
  confirm.addEventListener('click', answer);
  reply.addEventListener('keydown', event => {
    // Gehalten ist es noch die Taste, die den Dialog geöffnet hat.
    if (event.key !== 'Enter' || event.isComposing || event.repeat) return;
    event.preventDefault();
    answer();
  });
  cancel.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (!dialog.open) open = null;
  });

  window.prompt = (text = '', value = '') => ask('prompt', String(text), String(value ?? ''), null);
  window.confirm = (text = '') => ask('confirm', String(text), '', false);
  window.alert = (text = '') => ask('alert', String(text), '', undefined);

  return {
    setLocale(locale) {
      language = locale.slice(0, 2);
      cancel.textContent = CANCEL[language] ?? CANCEL.en;
    },
    /** Gesperrt fragt niemand etwas, und eine offene Frage verfällt. */
    setEnabled(value) {
      enabled = value;
      if (!value) dialog.close();
    },
  };
}

const NOTES = {
  de: {
    dfa: 'Deterministischer endlicher Automat',
    nfa: 'Nichtdeterministischer endlicher Automat',
    pda: 'Kellerautomat',
    states: 'Zustände',
    initial: 'Start',
    final: 'Ende',
    transitions: 'Übergänge',
    push: 'legt',
    pop: 'nimmt',
    empty: 'Stapel leer',
    top: 'oben',
    stack: 'Stapel am Anfang',
    none: 'keine',
  },
  en: {
    dfa: 'Deterministic finite automaton',
    nfa: 'Nondeterministic finite automaton',
    pda: 'Pushdown automaton',
    states: 'States',
    initial: 'start',
    final: 'final',
    transitions: 'Transitions',
    push: 'pushes',
    pop: 'pops',
    empty: 'stack empty',
    top: 'top',
    stack: 'Stack at the start',
    none: 'none',
  },
  fr: {
    dfa: 'Automate fini déterministe',
    nfa: 'Automate fini non déterministe',
    pda: 'Automate à pile',
    states: 'États',
    initial: 'initial',
    final: 'final',
    transitions: 'Transitions',
    push: 'empile',
    pop: 'dépile',
    empty: 'pile vide',
    top: 'sommet',
    stack: 'Pile au départ',
    none: 'aucune',
  },
  it: {
    dfa: 'Automa finito deterministico',
    nfa: 'Automa finito non deterministico',
    pda: 'Automa a pila',
    states: 'Stati',
    initial: 'iniziale',
    final: 'finale',
    transitions: 'Transizioni',
    push: 'impila',
    pop: 'toglie',
    empty: 'pila vuota',
    top: 'in cima',
    stack: 'Pila all’inizio',
    none: 'nessuna',
  },
};

/** Knapp unter den Grenzen von tech-exam. */
const MAX_TEXT_CHARS = 19_000;
const MAX_ANSWER_CHARS = 63_000;

function stackText({ op, symbol, ifTop }, notes) {
  if (op === 'empty') return notes.empty;
  const parts = [];
  if (ifTop) parts.push(`${notes.top} ${ifTop}`);
  if (op === 'push' || op === 'pop') parts.push(`${notes[op]} ${symbol ?? ''}`.trim());
  return parts.join(', ');
}

function ruleText({ read, stack }, notes) {
  const change = stack ? stackText(stack, notes) : '';
  return (read === '' ? 'ε' : read) + (change === '' ? '' : ` (${change})`);
}

/** Der Automat in Worten, zum Lesen ohne Zeichnung. */
function describe(machine, notes) {
  const labels = new Map(machine.states.map(({ id, label }) => [id, label]));
  const states = machine.states.map(({ label, initial, final }) => {
    const marks = [initial && notes.initial, final && notes.final].filter(Boolean);
    return marks.length > 0 ? `${label} (${marks.join(', ')})` : label;
  });
  const transitions = machine.transitions.map(
    ({ from, to, rules }) => `${labels.get(from)} → ${labels.get(to)}: ${rules.map(rule => ruleText(rule, notes)).join('; ')}`,
  );
  return [
    notes[machine.type],
    `${notes.states}: ${states.join(', ') || notes.none}`,
    ...(machine.startingStack?.length > 0 ? [`${notes.stack}: ${machine.startingStack.join(' ')}`] : []),
    `${notes.transitions}: ${transitions.length === 0 ? notes.none : ''}`.trim(),
    ...transitions,
  ].join('\n');
}

/** Daten und Text zählen zusammen. */
export function fits(answer) {
  return JSON.stringify(answer).length <= MAX_ANSWER_CHARS;
}

export function answerOf(machine, locale) {
  if (machine.states.length === 0 && !machine.startingStack?.length) return { data: null, text: '', complete: false };
  const text = describe(machine, NOTES[locale.slice(0, 2)] ?? NOTES.en);
  const complete = machine.states.some(({ initial }) => initial) && machine.states.some(({ final }) => final);
  return { data: machine, text: text.length > MAX_TEXT_CHARS ? `${text.slice(0, MAX_TEXT_CHARS).toWellFormed()} …` : text, complete };
}

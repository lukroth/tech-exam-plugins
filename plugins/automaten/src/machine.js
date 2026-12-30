/**
 * Ein Automat, wie ihn der Editor von WebWriter speichert:
 *
 * `{ type: 'dfa' | 'nfa' | 'pda', states: [{ id, label, x, y, initial?, final? }],
 *    transitions: [{ id, from, to, rules: [{ read, stack? }] }], … }`
 *
 * `read: ''` ist ε.
 */
export function emptyMachine(type) {
  return { format: 'webwriter-automaton', version: 1, type, states: [], transitions: [] };
}

/** Derselbe Automat als andere Art. Was nur ein Kellerautomat kann, fällt weg. */
export function toType(machine, type) {
  if (machine.type === type) return machine;
  const { startingStack: _, ...rest } = machine;
  const transitions = machine.transitions.map(transition => ({ ...transition, rules: transition.rules.map(({ read }) => ({ read })) }));
  return { ...rest, type, transitions };
}

/** `a, b c` → `['a', 'b', 'c']`, jedes einmal. */
export function symbolsOf(text) {
  return [...new Set(text.split(/[\s,;]+/).filter(Boolean))];
}

/** Gibt die Aufgabe ein Alphabet vor, gilt es für den DEA. Bei den anderen fehlte sonst ε in der Auswahl. */
export function withAlphabet(machine, alphabet) {
  const { requiredAlphabet: _, ...rest } = machine;
  const symbols = symbolsOf(alphabet);
  return machine.type === 'dfa' && symbols.length > 0 ? { ...rest, requiredAlphabet: symbols } : rest;
}

/** Die Zeichen, die in den Übergängen vorkommen. */
export function alphabetOf({ transitions }) {
  return new Set(transitions.flatMap(({ rules }) => rules.map(({ read }) => read)).filter(symbol => symbol !== ''));
}

/** Ein Startzustand, und zu jedem Zeichen höchstens ein Übergang, keiner mit ε. */
export function isDeterministic({ states, transitions }) {
  const seen = new Set();
  for (const { from, rules } of transitions) {
    for (const { read } of rules) {
      const key = JSON.stringify([from, read]);
      if (read === '' || seen.has(key)) return false;
      seen.add(key);
    }
  }
  return states.filter(({ initial }) => initial).length === 1;
}

/** Zu jedem Zeichen des Alphabets in jedem Zustand ein Übergang. */
export function isComplete(machine, alphabet) {
  return machine.states.every(({ id }) => {
    const read = new Set(machine.transitions.filter(({ from }) => from === id).flatMap(({ rules }) => rules.map(rule => rule.read)));
    return [...alphabet].every(symbol => read.has(symbol));
  });
}

import { alphabetOf } from './machine.js';

/**
 * Erkennen zwei endliche Automaten dieselbe Sprache? Beide laufen gleichzeitig
 * über alle Wörter, als Mengen von Zuständen; ε und mehrere Übergänge zum
 * selben Zeichen sind so inbegriffen. Fehlt ein Übergang, ist das Wort
 * abgelehnt.
 *
 * Mehr Paare braucht in der Schule niemand, und in 1,5 Sekunden wäre auch nicht
 * viel mehr zu schaffen.
 */
const MAX_PAIRS = 2000;

function runner({ states, transitions }) {
  const outgoing = new Map(states.map(({ id }) => [id, []]));
  for (const { from, to, rules } of transitions) for (const { read } of rules) outgoing.get(from).push([read, to]);
  const final = new Set(states.filter(state => state.final).map(({ id }) => id));

  /** Mit allem, was über ε erreichbar ist. */
  function close(ids) {
    const reached = new Set(ids);
    for (const id of reached) for (const [read, to] of outgoing.get(id)) if (read === '') reached.add(to);
    return [...reached].sort((a, b) => a - b);
  }

  return {
    start: close(states.filter(({ initial }) => initial).map(({ id }) => id)),
    step: (ids, symbol) => close(ids.flatMap(id => outgoing.get(id).flatMap(([read, to]) => (read === symbol ? [to] : [])))),
    accepts: ids => ids.some(id => final.has(id)),
  };
}

/** @returns {boolean | null} `null`: Es liess sich nicht feststellen. */
export function sameLanguage(mine, goal) {
  const [a, b] = [runner(mine), runner(goal)];
  const alphabet = [...new Set([...alphabetOf(mine), ...alphabetOf(goal)])];
  const keyOf = (left, right) => `${left}|${right}`;
  const pairs = [[a.start, b.start]];
  const seen = new Set([keyOf(a.start, b.start)]);
  for (const [left, right] of pairs) {
    if (a.accepts(left) !== b.accepts(right)) return false;
    for (const symbol of alphabet) {
      const next = [a.step(left, symbol), b.step(right, symbol)];
      const key = keyOf(...next);
      if (seen.has(key)) continue;
      if (pairs.length === MAX_PAIRS) return null;
      seen.add(key);
      pairs.push(next);
    }
  }
  return true;
}

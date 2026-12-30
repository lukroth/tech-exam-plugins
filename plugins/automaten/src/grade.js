import { sameLanguage } from './compare.js';
import { alphabetOf, isComplete, isDeterministic } from './machine.js';

/**
 * Volle Punkte, wenn der Automat dieselbe Sprache erkennt wie die Musterlösung.
 * Alles andere bewertet die Lehrperson, auch jeden Kellerautomaten: Ob zwei
 * davon gleichwertig sind, lässt sich nicht allgemein entscheiden.
 */
export function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { key, settings } = params;
  if (key === null || settings.type === 'pda' || answer.type !== settings.type || key.type !== settings.type) return { manual: true };
  if (settings.type === 'dfa' && !isDeterministic(answer)) return { manual: true };
  // Ist die Musterlösung vollständig, zählt auch das.
  const alphabet = alphabetOf(key);
  if (settings.type === 'dfa' && isComplete(key, alphabet) && !isComplete(answer, alphabet)) return { manual: true };
  if (settings.small && answer.states.length > key.states.length) return { manual: true };
  return sameLanguage(answer, key) === true ? { points: maxPoints } : { manual: true };
}

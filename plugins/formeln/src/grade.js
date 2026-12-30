import { isSame } from './compare.js';

/**
 * Volle Punkte, wenn das Resultat dasselbe ist wie in der Musterlösung. Alles
 * andere bewertet die Lehrperson: Auch ein Weg mit einem Fehler am Schluss
 * kann Punkte wert sein.
 */
export function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { key, settings } = params;
  if (settings.work === 'graded' || !key?.result || !answer.result) return { manual: true };
  const options = { anyForm: settings.accept === 'value', tolerance: settings.tolerance / 100 };
  return isSame(answer.result, key.result, options) ? { points: maxPoints } : { manual: true };
}

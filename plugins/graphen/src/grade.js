import { sameDrawing } from './compare.js';
import { viewOf } from './view.js';

/** Volle Punkte, wenn die Zeichnung dasselbe zeigt wie die Musterlösung. Alles andere bewertet die Lehrperson. */
export function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { key, settings } = params;
  if (settings.grading !== 'auto' || key === null) return { manual: true };
  return sameDrawing(answer.objects, key.objects, viewOf(settings), settings.tolerance) ? { points: maxPoints } : { manual: true };
}

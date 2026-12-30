/** Beides zusammen bleibt weit unter dem, was tech-exam als Antwort annimmt. */
export const MAX_LINES = 30;
export const MAX_LATEX_CHARS = 1000;
const MAX_TEXT_CHARS = 20_000;

const NOTES = {
  de: { steps: 'Rechenweg', result: 'Resultat' },
  en: { steps: 'Working', result: 'Result' },
  fr: { steps: 'Démarche', result: 'Résultat' },
  it: { steps: 'Svolgimento', result: 'Risultato' },
};

/**
 * Jede Formel kommt doppelt: `latex`, und `plain`, wie sie sich ohne
 * Formelsatz liest, `(x+1)/2` statt `\frac{x+1}{2}`.
 *
 * @param {{ latex: string, plain: string }[]} lines der Rechenweg
 * @param {{ latex: string, plain: string }} result
 */
export function answerOf(lines, result, { work }, locale) {
  const steps = [...lines];
  // Leere Zeilen am Schluss sind nur noch nicht benutzt.
  while (steps.at(-1)?.latex === '') steps.pop();
  const hasResult = result.latex !== '';
  if (steps.length === 0 && !hasResult) return { data: null, text: '', complete: false };
  const notes = NOTES[locale.slice(0, 2)] ?? NOTES.en;
  const parts = [];
  if (steps.length > 0) parts.push(`${notes.steps}:\n${steps.map(({ plain }) => plain).join('\n')}`);
  if (hasResult) parts.push(`${notes.result}: ${result.plain}`);
  return {
    data: { steps: steps.map(({ latex }) => latex), result: result.latex },
    text: parts.join('\n\n').slice(0, MAX_TEXT_CHARS),
    complete: hasResult && (work !== 'graded' || steps.length > 0),
  };
}

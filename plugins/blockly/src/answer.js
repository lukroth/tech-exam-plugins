/** Knapp unter den Grenzen von tech-exam: Daten und Text zusammen, und der Text allein. */
const MAX_CHARS = 60_000;
const MAX_TEXT_CHARS = 15_000;

/** @param {object} data die Blöcke, wie Blockly sie speichert @param {string} code dasselbe als Programmtext */
export function answerOf(data, code) {
  if (!data.blocks) return { data: null, text: '', complete: false };
  const text = code.trim();
  return { data, text: text.length > MAX_TEXT_CHARS ? `${text.slice(0, MAX_TEXT_CHARS).toWellFormed()}\n…` : text, complete: true };
}

export const fits = ({ data, text }) => JSON.stringify(data).length + text.length <= MAX_CHARS;

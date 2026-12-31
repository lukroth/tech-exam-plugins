/** Unter der Grenze von tech-exam für den Text. */
const MAX_TEXT_CHARS = 15_000;

/** @param {object} data die Blöcke, wie Blockly sie speichert @param {string} code dasselbe als Programmtext */
export function answerOf(data, code) {
  if (!data.blocks) return { data: null, text: '', complete: false };
  const text = code.trim();
  return { data, text: text.length > MAX_TEXT_CHARS ? `${text.slice(0, MAX_TEXT_CHARS).toWellFormed()}\n…` : text, complete: true };
}

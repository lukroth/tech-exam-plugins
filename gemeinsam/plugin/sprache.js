/** Die Texte zur Sprache der Oberfläche. Eine unbekannte bekommt Englisch. */
export function textsFor(texts, locale) {
  return texts[locale.slice(0, 2)] ?? texts.en;
}

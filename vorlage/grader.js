/** Gross und klein und überzählige Leerzeichen zählen nicht. */
function normalized(text) {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

/** Volle Punkte, wenn die Antwort der Musterlösung entspricht. Alles andere bewertet die Lehrperson. */
function grade(seed, answer, params, maxPoints) {
  const { key } = params;
  if (answer === null || key === null) return { manual: true };
  return normalized(answer.text) === normalized(key.text) ? { points: maxPoints } : { manual: true };
}

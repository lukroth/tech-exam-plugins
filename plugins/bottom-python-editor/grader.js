/** Wo Kara steht, zählt; wohin sie schaut, nicht. */
function withoutDirection(world) {
  return world.replace(/[>v<b^]/g, 'k').replace(/[eswn]/g, 'K');
}

/**
 * Volle Punkte, wenn die Welt nach dem Lauf aussieht wie bei der Musterlösung, sonst
 * keine. Lief das Programm so nie zu Ende oder gilt die Musterlösung einer anderen
 * Welt, bewertet die Lehrperson.
 */
function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { settings, key } = params;
  const { run } = answer;
  const goal = key === null ? null : key.run;
  if (!run || !goal || run.from !== settings.world || goal.from !== settings.world) return { manual: true };
  return { points: withoutDirection(run.to) === withoutDirection(goal.to) ? maxPoints : 0 };
}

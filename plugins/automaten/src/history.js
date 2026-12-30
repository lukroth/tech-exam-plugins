/** Die Stände des Editors, um einen Schritt zurück- und wieder vorzugehen. */
const MAX_STEPS = 100;

export function createHistory(first) {
  const steps = [first];
  let at = 0;
  return {
    get current() {
      return steps[at];
    },
    canUndo: () => at > 0,
    canRedo: () => at < steps.length - 1,
    /** @returns {boolean} ob es ein neuer Stand ist */
    add(step) {
      if (step === steps[at]) return false;
      steps.splice(at + 1, Infinity, step);
      if (steps.length > MAX_STEPS) steps.shift();
      at = steps.length - 1;
      return true;
    },
    undo: () => steps[(at = Math.max(0, at - 1))],
    redo: () => steps[(at = Math.min(steps.length - 1, at + 1))],
  };
}

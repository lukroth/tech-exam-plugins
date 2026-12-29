/** Pause nach jedem Schritt, damit man Kara laufen sieht. */
const STEP_MS = 150;

/** Was vor dem Programm läuft: Es stellt die Welt auf. Ein Text in JSON ist auch einer in Python. */
export const karaSetup = (shim, world) => `${shim}\n_kara_setup(${JSON.stringify(world)}, ${STEP_MS})\n`;

/**
 * Läuft nach dem Programm: drei Anweisungen, und der Editor meldet jede einzeln. Die
 * zweite liest die Welt so, wie man sie auch schreibt. Die dritte scheitert mit
 * Absicht, denn nur so kommt ein Text zurück.
 */
export const READ_WORLD = `def _te_world():
    g = _kara_grid
    rows = [['.#LM'[cell] for cell in row] for row in g.cells]
    on_leaf = g.cells[g.kara_y][g.kara_x] == _LEAF
    rows[g.kara_y][g.kara_x] = ('eswn' if on_leaf else '>vb^')[g.kara_dir]
    return '\\n'.join(''.join(row) for row in rows)
_te_result = _te_world()
assert False, _te_result`;

/** `null`: Das Programm lief nicht zu Ende, oder es gibt keine Welt. */
export function worldOf({ results }) {
  const [, read, handover] = results;
  return read?.passed ? handover.message : null;
}

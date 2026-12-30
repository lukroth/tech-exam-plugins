import { distanceTo, shapesOf } from './geometry.js';

/**
 * Zeigen zwei Zeichnungen dasselbe? Es zählt, was dasteht, nicht wie es
 * entstand: Eine Gerade ist dieselbe, durch welche ihrer Punkte sie auch
 * gezeichnet ist. Punkte, durch die nur etwas anderes geht, zählen nicht.
 */
const SAMPLES = 100;

function resultsOf(objects) {
  const used = new Set(objects.flatMap(({ of = [] }) => of));
  const shapes = shapesOf(objects);
  return objects
    .map(({ id }) => ({ id, shape: shapes.get(id) }))
    .filter(({ id, shape }) => shape !== null && !(shape.kind === 'point' && used.has(id)))
    .map(({ shape }) => shape);
}

/** Wo eine Gerade durch das Fenster geht. */
function visibleEnds(line, { xMin, xMax, yMin, yMax }) {
  const ends = [];
  if (Math.abs(line.dx) > 1e-9) ends.push(...[xMin, xMax].map(x => ({ x, y: line.y + ((x - line.x) / line.dx) * line.dy })));
  if (Math.abs(line.dy) > 1e-9) ends.push(...[yMin, yMax].map(y => ({ x: line.x + ((y - line.y) / line.dy) * line.dx, y })));
  const isInside = ({ x, y }) => x >= xMin - 1e-9 && x <= xMax + 1e-9 && y >= yMin - 1e-9 && y <= yMax + 1e-9;
  return ends.filter(isInside);
}

function sameGraph(mine, goal, { xMin, xMax, yMin, yMax }, tolerance) {
  let visible = 0;
  for (let index = 0; index <= SAMPLES; index += 1) {
    const x = xMin + ((xMax - xMin) * index) / SAMPLES;
    const [a, b] = [mine.f(x), goal.f(x)];
    const isVisible = y => y >= yMin && y <= yMax;
    if (!isVisible(a) && !isVisible(b)) continue;
    visible += 1;
    if (Math.abs(a - b) > tolerance) return false;
  }
  return visible > 2;
}

function sameShape(mine, goal, view, tolerance) {
  if (mine.kind !== goal.kind) return false;
  const near = (a, b) => distanceTo({ ...a, kind: 'point' }, b) <= tolerance;
  switch (goal.kind) {
    case 'point':
      return near(mine, goal);
    case 'line': {
      const ends = visibleEnds(goal, view);
      return ends.length > 1 && ends.every(end => distanceTo(mine, end) <= tolerance);
    }
    case 'segment':
      return (near(mine.from, goal.from) && near(mine.to, goal.to)) || (near(mine.from, goal.to) && near(mine.to, goal.from));
    case 'vector':
      return near(mine.from, goal.from) && near(mine.to, goal.to);
    case 'circle':
      return near(mine, goal) && Math.abs(mine.r - goal.r) <= tolerance;
    case 'graph':
      return sameGraph(mine, goal, view, tolerance);
    default:
      // Eine Kurve von Hand beurteilt nur ein Mensch.
      return false;
  }
}

/** @param {{ xMin: number, xMax: number, yMin: number, yMax: number }} view der sichtbare Ausschnitt */
export function sameDrawing(mine, goal, view, tolerance) {
  const [open, expected] = [resultsOf(mine), resultsOf(goal)];
  if (expected.length === 0 || open.length !== expected.length) return false;
  // Eine Spur mehr: Genau auf der Grenze soll das Runden nicht entscheiden.
  const slack = tolerance + 1e-6;
  return expected.every(shape => {
    const index = open.findIndex(other => sameShape(other, shape, view, slack));
    if (index >= 0) open.splice(index, 1);
    return index >= 0;
  });
}

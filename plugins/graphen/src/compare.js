import { shapesOf } from './geometry.js';

/**
 * Zeigen zwei Zeichnungen dasselbe? Es zählt, was dasteht, nicht wie es
 * entstand: Eine Gerade ist dieselbe, durch welche ihrer Punkte sie auch
 * gezeichnet ist. Punkte, durch die nur etwas anderes geht, zählen nicht.
 */
const SAMPLES = 2000;
/** Von einer Geraden, in Prozent des Ausschnitts. */
const MIN_VISIBLE = 10;

function resultsOf(objects) {
  const used = new Set(objects.flatMap(({ of = [] }) => of));
  const shapes = shapesOf(objects);
  return objects
    .map(({ id }) => ({ id, shape: shapes.get(id) }))
    .filter(({ id, shape }) => shape !== null && !(shape.kind === 'point' && used.has(id)))
    .map(({ shape }) => shape);
}

/** Prozent der Breite und der Höhe: So zählt eine Abweichung in beide Richtungen gleich viel, auch bei 10 Sekunden und 500 Metern. */
const scaler =
  ({ xMin, xMax, yMin, yMax }) =>
  ({ x, y }) => ({ x: (100 * (x - xMin)) / (xMax - xMin), y: (100 * (y - yMin)) / (yMax - yMin) });

/** Die beiden Stellen, an denen eine Gerade aus dem Fenster geht. `null`, wenn kaum etwas von ihr zu sehen ist. */
function visibleEnds(line, { xMin, xMax, yMin, yMax }, scale) {
  const ends = [];
  if (Math.abs(line.dx) > 1e-9) ends.push(...[xMin, xMax].map(x => ({ x, y: line.y + ((x - line.x) / line.dx) * line.dy })));
  if (Math.abs(line.dy) > 1e-9) ends.push(...[yMin, yMax].map(y => ({ x: line.x + ((y - line.y) / line.dy) * line.dx, y })));
  const isInside = ({ x, y }) => x >= -1e-6 && x <= 100 + 1e-6 && y >= -1e-6 && y <= 100 + 1e-6;
  const visible = ends.map(scale).filter(isInside);
  const [first] = visible;
  const last = visible.find(end => Math.hypot(end.x - first.x, end.y - first.y) > MIN_VISIBLE);
  return last === undefined ? null : [first, last];
}

function sameLine(mine, goal, view, scale, tolerance) {
  const ends = visibleEnds(goal, view, scale);
  if (ends === null) return false;
  const [from, to] = [scale(mine), scale({ x: mine.x + mine.dx, y: mine.y + mine.dy })];
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  return ends.every(end => Math.abs((end.x - from.x) * (to.y - from.y) - (end.y - from.y) * (to.x - from.x)) <= tolerance * length);
}

function sameGraph(mine, goal, { xMin, xMax, yMin, yMax }, tolerance) {
  let visible = 0;
  for (let index = 0; index <= SAMPLES; index += 1) {
    const x = xMin + ((xMax - xMin) * index) / SAMPLES;
    const [a, b] = [mine.f(x), goal.f(x)];
    // Nur was weder hier noch dort zu sehen ist, zählt nicht.
    const isHidden = y => y < yMin || y > yMax;
    if (isHidden(a) && isHidden(b)) continue;
    visible += 1;
    if (!((100 * Math.abs(a - b)) / (yMax - yMin) <= tolerance)) return false;
  }
  return visible > 2;
}

function sameShape(mine, goal, view, tolerance) {
  if (mine.kind !== goal.kind) return false;
  const scale = scaler(view);
  const near = (a, b) => {
    const [first, second] = [scale(a), scale(b)];
    return Math.abs(first.x - second.x) <= tolerance && Math.abs(first.y - second.y) <= tolerance;
  };
  switch (goal.kind) {
    case 'point':
      return near(mine, goal);
    case 'line':
      return sameLine(mine, goal, view, scale, tolerance);
    case 'segment':
      return (near(mine.from, goal.from) && near(mine.to, goal.to)) || (near(mine.from, goal.to) && near(mine.to, goal.from));
    case 'vector':
      return near(mine.from, goal.from) && near(mine.to, goal.to);
    case 'circle':
      return near(mine, goal) && near({ x: mine.r, y: mine.r }, { x: goal.r, y: goal.r });
    case 'graph':
      return sameGraph(mine, goal, view, tolerance);
    default:
      // Eine Kurve von Hand beurteilt nur ein Mensch.
      return false;
  }
}

/**
 * @param {{ xMin: number, xMax: number, yMin: number, yMax: number }} view der sichtbare Ausschnitt
 * @param {number} tolerance in Prozent der Breite und der Höhe des Ausschnitts
 */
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

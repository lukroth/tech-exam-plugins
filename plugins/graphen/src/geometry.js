/**
 * Der Rechenkern: Aus den Objekten einer Zeichnung wird ihre Lage in der
 * Ebene. Oberfläche und Bewerter rechnen beide damit.
 *
 * Ein Objekt ist `{ id, type, … }`. Ein freier Punkt hat `x`, `y`; jedes andere
 * nennt in `of` die Objekte, von denen es abhängt. Punkte haben einen `name`.
 *
 * Eine Form ist eines davon:
 *
 * - `{ kind: 'point', x, y }`
 * - `{ kind: 'line', x, y, dx, dy }`, die Richtung mit Länge 1
 * - `{ kind: 'segment' | 'vector', from, to }`
 * - `{ kind: 'circle', x, y, r }`
 * - `{ kind: 'graph', f }`, eine Funktion von x
 * - `{ kind: 'curve', points }`, von Hand durch Punkte gezogen
 *
 * `null`: Das Objekt gibt es gerade nicht, etwa den Schnittpunkt zweier Parallelen.
 */
const EPSILON = 1e-9;

const point = (x, y) => ({ kind: 'point', x, y });
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function line(from, dx, dy) {
  const length = Math.hypot(dx, dy);
  return length < EPSILON ? null : { kind: 'line', x: from.x, y: from.y, dx: dx / length, dy: dy / length };
}

const middle = (a, b) => point((a.x + b.x) / 2, (a.y + b.y) / 2);

const SHAPES = {
  midpoint: ([a, b]) => middle(a, b),
  line: ([a, b]) => line(a, b.x - a.x, b.y - a.y),
  segment: ([from, to]) => (distance(from, to) < EPSILON ? null : { kind: 'segment', from, to }),
  vector: ([from, to]) => (distance(from, to) < EPSILON ? null : { kind: 'vector', from, to }),
  circle: ([center, edge]) => circle(center, distance(center, edge)),
  compass: ([a, b, center]) => circle(center, distance(a, b)),
  bisector: ([a, b]) => line(middle(a, b), a.y - b.y, b.x - a.x),
  angleBisector: ([a, vertex, b]) => bisectAngle(a, vertex, b),
  parallel: ([direction, through]) => alongside(direction, through, false),
  perpendicular: ([direction, through]) => alongside(direction, through, true),
  parabola: ([vertex, other]) => {
    const width = other.x - vertex.x;
    if (Math.abs(width) < EPSILON) return null;
    const a = (other.y - vertex.y) / width ** 2;
    return { kind: 'graph', f: x => a * (x - vertex.x) ** 2 + vertex.y };
  },
  sine: ([start, top]) => {
    const quarter = top.x - start.x;
    if (Math.abs(quarter) < EPSILON) return null;
    return { kind: 'graph', f: x => start.y + (top.y - start.y) * Math.sin(((x - start.x) / quarter) * (Math.PI / 2)) };
  },
  exponential: ([a, b]) => {
    if (Math.abs(b.x - a.x) < EPSILON || a.y * b.y <= 0) return null;
    return { kind: 'graph', f: x => a.y * (b.y / a.y) ** ((x - a.x) / (b.x - a.x)) };
  },
  curve: points => ({ kind: 'curve', points }),
};

function circle(center, r) {
  return r < EPSILON ? null : { kind: 'circle', x: center.x, y: center.y, r };
}

/** Eine Gerade, auch durch eine Strecke oder einen Vektor. */
function carrier(shape) {
  if (shape.kind === 'line') return shape;
  if (shape.kind === 'segment' || shape.kind === 'vector') return line(shape.from, shape.to.x - shape.from.x, shape.to.y - shape.from.y);
  return null;
}

function alongside(direction, through, turned) {
  const along = carrier(direction);
  if (along === null) return null;
  return turned ? line(through, -along.dy, along.dx) : line(through, along.dx, along.dy);
}

function bisectAngle(a, vertex, b) {
  const [first, second] = [a, b].map(end => line(vertex, end.x - vertex.x, end.y - vertex.y));
  if (first === null || second === null) return null;
  const [dx, dy] = [first.dx + second.dx, first.dy + second.dy];
  // Ein gestreckter Winkel: Die Schenkel heben sich auf, die Halbierende steht senkrecht.
  return Math.hypot(dx, dy) < EPSILON ? line(vertex, -first.dy, first.dx) : line(vertex, dx, dy);
}

/** Liegt ein Punkt der Trägergeraden auch auf der Strecke? */
function covers(shape, { x, y }) {
  if (shape.kind !== 'segment' && shape.kind !== 'vector') return true;
  const length = distance(shape.from, shape.to);
  return distance(shape.from, { x, y }) + distance(shape.to, { x, y }) < length + 1e-6;
}

/** Alle gemeinsamen Punkte zweier Formen, in fester Reihenfolge: Danach zählt `index` eines Schnittpunkts. */
export function intersect(a, b) {
  const [first, second] = [carrier(a), carrier(b)];
  let found = [];
  if (first !== null && second !== null) found = crossLines(first, second);
  else if (first !== null && b.kind === 'circle') found = crossCircle(first, b);
  else if (second !== null && a.kind === 'circle') found = crossCircle(second, a);
  else if (a.kind === 'circle' && b.kind === 'circle') found = crossCircles(a, b);
  // Wer nicht auf der Strecke liegt, behält seinen Platz: Sonst sprängen die anderen.
  return found.map(at => (covers(a, at) && covers(b, at) ? at : null));
}

function crossLines(a, b) {
  const determinant = a.dx * b.dy - a.dy * b.dx;
  if (Math.abs(determinant) < EPSILON) return [];
  const along = ((b.x - a.x) * b.dy - (b.y - a.y) * b.dx) / determinant;
  return [point(a.x + along * a.dx, a.y + along * a.dy)];
}

function crossCircle(along, { x, y, r }) {
  const foot = (x - along.x) * along.dx + (y - along.y) * along.dy;
  const nearest = point(along.x + foot * along.dx, along.y + foot * along.dy);
  const rest = r ** 2 - distance(nearest, { x, y }) ** 2;
  // Eine Tangente berührt auch nach dem Runden noch.
  if (rest < -1e-9 * r ** 2) return [];
  const half = Math.sqrt(Math.max(0, rest));
  return [-half, half].map(step => point(nearest.x + step * along.dx, nearest.y + step * along.dy));
}

function crossCircles(a, b) {
  const apart = distance(a, b);
  if (apart < EPSILON) return [];
  const along = (apart ** 2 + a.r ** 2 - b.r ** 2) / (2 * apart);
  const [dx, dy] = [(b.x - a.x) / apart, (b.y - a.y) / apart];
  const chord = line({ x: a.x + along * dx, y: a.y + along * dy }, -dy, dx);
  return crossCircle(chord, a);
}

/** @returns {Map<number, object | null>} zu jeder `id` die Form */
export function shapesOf(objects) {
  const shapes = new Map();
  for (const object of objects) {
    const of = (object.of ?? []).map(id => shapes.get(id) ?? null);
    if (object.type === 'point') shapes.set(object.id, point(object.x, object.y));
    else if (of.includes(null)) shapes.set(object.id, null);
    else if (object.type === 'intersection') shapes.set(object.id, intersect(...of)[object.index] ?? null);
    else shapes.set(object.id, SHAPES[object.type](of));
  }
  return shapes;
}

/** Wie weit ein Ort von einer Form weg ist, in Einheiten des Koordinatensystems. */
export function distanceTo(shape, at) {
  switch (shape.kind) {
    case 'point':
      return distance(shape, at);
    case 'line':
      return Math.abs((at.x - shape.x) * shape.dy - (at.y - shape.y) * shape.dx);
    case 'segment':
    case 'vector': {
      const along = carrier(shape);
      const step = (at.x - along.x) * along.dx + (at.y - along.y) * along.dy;
      const on = Math.min(Math.max(step, 0), distance(shape.from, shape.to));
      return distance({ x: along.x + on * along.dx, y: along.y + on * along.dy }, at);
    }
    case 'circle':
      return Math.abs(distance(shape, at) - shape.r);
    default:
      return Infinity;
  }
}

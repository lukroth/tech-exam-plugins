/** Eine Form als Linienzug, zum Zeichnen und um zu finden, was jemand angetippt hat. */
const CURVE_STEPS = 16;
const GRAPH_STEPS = 600;
const CIRCLE_STEPS = 180;

function throughPoints(points) {
  const outline = [];
  for (let index = 0; index < points.length - 1; index += 1) {
    const [before, from, to, after] = [points[Math.max(0, index - 1)], points[index], points[index + 1], points[Math.min(points.length - 1, index + 2)]];
    for (let step = 0; step < CURVE_STEPS; step += 1) {
      const t = step / CURVE_STEPS;
      // Catmull-Rom: geht durch jeden Punkt, in Richtung seiner Nachbarn.
      const at = axis =>
        0.5 *
        (2 * from[axis] +
          (to[axis] - before[axis]) * t +
          (2 * before[axis] - 5 * from[axis] + 4 * to[axis] - after[axis]) * t ** 2 +
          (3 * from[axis] - before[axis] - 3 * to[axis] + after[axis]) * t ** 3);
      outline.push({ x: at('x'), y: at('y') });
    }
  }
  return [...outline, points.at(-1)];
}

export function outlineOf(shape, { xMin, xMax, yMin, yMax }) {
  const reach = 2 * Math.hypot(xMax - xMin, yMax - yMin);
  switch (shape.kind) {
    case 'line': {
      // Vom Ort aus, der der Mitte des Bildes am nächsten liegt.
      const step = ((xMin + xMax) / 2 - shape.x) * shape.dx + ((yMin + yMax) / 2 - shape.y) * shape.dy;
      return [step - reach, step + reach].map(along => ({ x: shape.x + along * shape.dx, y: shape.y + along * shape.dy }));
    }
    case 'segment':
    case 'vector':
      return [shape.from, shape.to];
    case 'circle':
      return Array.from({ length: CIRCLE_STEPS + 1 }, (_, index) => {
        const angle = (2 * Math.PI * index) / CIRCLE_STEPS;
        return { x: shape.x + shape.r * Math.cos(angle), y: shape.y + shape.r * Math.sin(angle) };
      });
    case 'graph':
      return Array.from({ length: GRAPH_STEPS + 1 }, (_, index) => {
        const x = xMin + ((xMax - xMin) * index) / GRAPH_STEPS;
        const y = shape.f(x);
        // Weit draussen genügt es, dass die Linie aus dem Bild geht.
        return { x, y: Math.min(Math.max(y, yMin - reach), yMax + reach) };
      });
    case 'curve':
      return throughPoints(shape.points);
    default:
      return [shape];
  }
}

/** Abstand eines Ortes von einem Linienzug, in Pixeln. `scale`: Pixel je Einheit, in beiden Richtungen. */
export function pixelDistance(outline, at, scale) {
  const px = ({ x, y }) => ({ x: x * scale.x, y: y * scale.y });
  const target = px(at);
  const points = outline.map(px);
  let nearest = Math.hypot(points[0].x - target.x, points[0].y - target.y);
  for (let index = 1; index < points.length; index += 1) {
    const [from, to] = [points[index - 1], points[index]];
    const [dx, dy] = [to.x - from.x, to.y - from.y];
    const length = dx ** 2 + dy ** 2;
    const along = length === 0 ? 0 : Math.min(1, Math.max(0, ((target.x - from.x) * dx + (target.y - from.y) * dy) / length));
    nearest = Math.min(nearest, Math.hypot(from.x + along * dx - target.x, from.y + along * dy - target.y));
  }
  return nearest;
}

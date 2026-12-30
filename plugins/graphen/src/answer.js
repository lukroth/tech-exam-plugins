import { shapesOf } from './geometry.js';

const NOTES = {
  de: {
    point: 'Punkt',
    midpoint: 'Mittelpunkt',
    intersection: 'Schnittpunkt',
    line: 'Gerade',
    segment: 'Strecke',
    vector: 'Vektor',
    circle: 'Kreis (Mittelpunkt, Punkt)',
    compass: 'Kreis (Radius aus Strecke, Mittelpunkt)',
    bisector: 'Mittelsenkrechte',
    angleBisector: 'Winkelhalbierende',
    parallel: 'Parallele',
    perpendicular: 'Senkrechte',
    parabola: 'Parabel (Scheitel, Punkt)',
    sine: 'Sinuskurve (Startpunkt, Hoch- oder Tiefpunkt)',
    exponential: 'Exponentialkurve',
    curve: 'Kurve von Hand',
    radius: 'Radius',
    length: 'Länge',
    missing: 'gibt es nicht',
  },
  en: {
    point: 'Point',
    midpoint: 'Midpoint',
    intersection: 'Intersection',
    line: 'Line',
    segment: 'Segment',
    vector: 'Vector',
    circle: 'Circle (centre, point)',
    compass: 'Circle (radius from segment, centre)',
    bisector: 'Perpendicular bisector',
    angleBisector: 'Angle bisector',
    parallel: 'Parallel',
    perpendicular: 'Perpendicular',
    parabola: 'Parabola (vertex, point)',
    sine: 'Sine curve (start, maximum or minimum)',
    exponential: 'Exponential curve',
    curve: 'Freehand curve',
    radius: 'radius',
    length: 'length',
    missing: 'does not exist',
  },
  fr: {
    point: 'Point',
    midpoint: 'Milieu',
    intersection: 'Intersection',
    line: 'Droite',
    segment: 'Segment',
    vector: 'Vecteur',
    circle: 'Cercle (centre, point)',
    compass: 'Cercle (rayon d’un segment, centre)',
    bisector: 'Médiatrice',
    angleBisector: 'Bissectrice',
    parallel: 'Parallèle',
    perpendicular: 'Perpendiculaire',
    parabola: 'Parabole (sommet, point)',
    sine: 'Sinusoïde (départ, maximum ou minimum)',
    exponential: 'Courbe exponentielle',
    curve: 'Courbe à main levée',
    radius: 'rayon',
    length: 'longueur',
    missing: 'n’existe pas',
  },
  it: {
    point: 'Punto',
    midpoint: 'Punto medio',
    intersection: 'Intersezione',
    line: 'Retta',
    segment: 'Segmento',
    vector: 'Vettore',
    circle: 'Cerchio (centro, punto)',
    compass: 'Cerchio (raggio da un segmento, centro)',
    bisector: 'Asse',
    angleBisector: 'Bisettrice',
    parallel: 'Parallela',
    perpendicular: 'Perpendicolare',
    parabola: 'Parabola (vertice, punto)',
    sine: 'Sinusoide (inizio, massimo o minimo)',
    exponential: 'Curva esponenziale',
    curve: 'Curva a mano libera',
    radius: 'raggio',
    length: 'lunghezza',
    missing: 'non esiste',
  },
};

/** Zwei Stellen reichen zum Lesen. `-0` gibt es nicht. */
const show = value => String(Number(value.toFixed(2)) + 0).replace('-', '−');
const pair = ({ x, y }) => `(${show(x)} | ${show(y)})`;

function equation({ x, y, dx, dy }) {
  if (Math.abs(dx) < 1e-9) return `x = ${show(x)}`;
  const slope = dy / dx;
  const start = y - slope * x;
  const rise = show(slope);
  const term = rise === '0' ? '' : `${rise === '1' ? '' : rise === '−1' ? '−' : rise}x`;
  if (term === '') return `y = ${show(start)}`;
  return `y = ${term}${show(start) === '0' ? '' : ` ${start < 0 ? '−' : '+'} ${show(Math.abs(start))}`}`;
}

function describeShape(shape, notes) {
  switch (shape?.kind) {
    case undefined:
      return notes.missing;
    case 'point':
      return pair(shape);
    case 'line':
      return equation(shape);
    case 'segment':
      return `${notes.length} ${show(Math.hypot(shape.to.x - shape.from.x, shape.to.y - shape.from.y))}`;
    case 'vector':
      return pair({ x: shape.to.x - shape.from.x, y: shape.to.y - shape.from.y });
    case 'circle':
      return `${notes.radius} ${show(shape.r)}`;
    default:
      return '';
  }
}

/** Woraus ein Objekt entstand: Punkte mit Namen, Geraden in Klammern. */
function sourceOf(object, byId) {
  return (object.of ?? [])
    .map(id => byId.get(id))
    .map(other => other.name ?? `[${sourceOf(other, byId)}]`)
    .join(' ');
}

export function answerOf(objects, locale) {
  if (objects.length === 0) return { data: null, text: '', complete: false };
  const notes = NOTES[locale.slice(0, 2)] ?? NOTES.en;
  const byId = new Map(objects.map(object => [object.id, object]));
  const shapes = shapesOf(objects);
  const text = objects
    .map(object => {
      const source = sourceOf(object, byId);
      const title = [notes[object.type], object.name, source && object.name ? `[${source}]` : source].filter(Boolean).join(' ');
      return [title, describeShape(shapes.get(object.id), notes)].filter(Boolean).join(': ');
    })
    .join('\n');
  return { data: { objects }, text, complete: true };
}

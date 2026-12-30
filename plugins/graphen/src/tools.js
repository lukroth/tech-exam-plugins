/**
 * Was sich zeichnen lässt. `needs` sagt, was man nacheinander antippt. Für
 * einen Punkt entsteht auf freier Fläche ein neuer.
 */
const GENERAL = [
  { id: 'move', needs: [] },
  { id: 'point', needs: ['point'] },
  { id: 'line', needs: ['point', 'point'] },
  { id: 'segment', needs: ['point', 'point'] },
];
const GRAPHS = [
  { id: 'vector', needs: ['point', 'point'] },
  { id: 'parabola', needs: ['point', 'point'] },
  { id: 'sine', needs: ['point', 'point'] },
  { id: 'exponential', needs: ['point', 'point'] },
  { id: 'curve', needs: null },
];
const CONSTRUCTION = [
  { id: 'circle', needs: ['point', 'point'] },
  { id: 'compass', needs: ['point', 'point', 'point'] },
  { id: 'intersection', needs: ['crossing'] },
  { id: 'midpoint', needs: ['point', 'point'] },
  { id: 'bisector', needs: ['point', 'point'] },
  { id: 'perpendicular', needs: ['line', 'point'] },
  { id: 'parallel', needs: ['line', 'point'] },
  { id: 'angleBisector', needs: ['point', 'point', 'point'] },
];
const REMOVE = [{ id: 'remove', needs: ['any'] }];

export function toolsFor(set) {
  return [...GENERAL, ...(set === 'construction' ? [] : GRAPHS), ...(set === 'graphs' ? [] : CONSTRUCTION), ...REMOVE];
}

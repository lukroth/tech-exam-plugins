/** Punkte heissen A bis Z, dann A₁ und so weiter. */
export function nextName(objects) {
  const taken = new Set(objects.map(({ name }) => name));
  for (let round = 0; ; round += 1) {
    for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
      const name = letter + (round === 0 ? '' : String(round));
      if (!taken.has(name)) return name;
    }
  }
}

export const isPoint = ({ type }) => type === 'point' || type === 'midpoint' || type === 'intersection';

export function addObject(objects, object) {
  const id = 1 + Math.max(0, ...objects.map(other => other.id));
  const added = { id, ...object, ...(isPoint(object) ? { name: nextName(objects) } : {}) };
  return { objects: [...objects, added], id };
}

/** Mit allem, was davon abhängt. */
export function removeObject(objects, id, isGiven = () => false) {
  const gone = new Set([id]);
  for (const object of objects) if (object.of?.some(other => gone.has(other))) gone.add(object.id);
  // Vorgegebenes bleibt, und damit alles, worauf es beruht.
  if ([...gone].some(isGiven)) return objects;
  return objects.filter(object => !gone.has(object.id));
}

export function movePoint(objects, id, x, y) {
  return objects.map(object => (object.id === id ? { ...object, x, y } : object));
}

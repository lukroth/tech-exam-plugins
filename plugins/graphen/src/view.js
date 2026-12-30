/** Der Ausschnitt aus den Einstellungen. Verdreht oder leer eingegeben, bleibt er brauchbar. */
export function viewOf({ xMin, xMax, yMin, yMax }) {
  const [left, right] = xMin < xMax ? [xMin, xMax] : [Math.min(xMin, xMax) - 1, Math.max(xMin, xMax) + 1];
  const [bottom, top] = yMin < yMax ? [yMin, yMax] : [Math.min(yMin, yMax) - 1, Math.max(yMin, yMax) + 1];
  return { xMin: left, xMax: right, yMin: bottom, yMax: top };
}

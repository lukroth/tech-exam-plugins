/** Runde Zahlen von `min` bis `max`, so dicht, dass zwischen zweien mindestens `gap` Pixel liegen. */
export function ticksOf(min, max, pixels, gap = 45) {
  const least = ((max - min) * gap) / pixels;
  const power = 10 ** Math.floor(Math.log10(least));
  const step = [1, 2, 5, 10].map(factor => factor * power).find(candidate => candidate >= least * (1 - 1e-9));
  const ticks = [];
  for (let index = Math.ceil(min / step - 1e-9); index * step <= max + step * 1e-9; index += 1) ticks.push(Number((index * step).toPrecision(12)));
  return ticks;
}

/** Die Geräte als Zeichnung, um den Punkt (0, 0) herum. */
export function svg(tag, attributes = {}, ...children) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  element.append(...children);
  return element;
}

const box = (x, y, width, height, rx = 3) => svg('rect', { x, y, width, height, rx });
const line = d => svg('path', { d, fill: 'none' });

const PICTURES = {
  pc: () => [box(-26, -24, 52, 34), box(-21, -19, 42, 24, 1), line('M0 10V20M-14 20H14')],
  server: () => [box(-17, -28, 34, 52), line('M-10 -18H10M-10 -9H10M-10 0H10M6 14H10')],
  switch: () => [box(-32, -14, 64, 28), line('M-20 -4H12M6 -9L12 -4L6 1M20 5H-12M-6 0L-12 5L-6 10')],
  router: () => [svg('circle', { r: 25 }), line('M0 -5V-18M-5 -13L0 -18L5 -13M0 5V18M-5 13L0 18L5 13M-18 0H-5M-10 -5L-5 0L-10 5M18 0H5M10 -5L5 0L10 5')],
};

export const pictureOf = type => svg('g', { class: `device ${type}` }, ...PICTURES[type]());

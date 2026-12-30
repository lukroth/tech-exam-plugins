/** tech-exam nimmt 20 000 Zeichen Text. */
const MAX_CHARS = 19_000;

const WIRES = ['WireElm', 'RoutedWireElm', 'GroundElm', 'ScopeElm', 'BoxElm', 'LineElm'];

/**
 * Die Schaltung als Text: jedes Bauteil mit seinen Knoten und dem, was der
 * Simulator gerade daran misst.
 *
 * @param {{ type: string, info: string[], nodes: unknown[] }[]} elements Knoten sind dieselben, wenn sie verbunden sind
 */
export function describe(elements, { ground, texts, translate }) {
  if (elements.length === 0) return '';
  const numbers = new Map();
  function nameOf(node) {
    if (node === ground) return texts.ground;
    if (!numbers.has(node)) numbers.set(node, numbers.size + 1);
    return texts.node(numbers.get(node));
  }
  const lines = elements
    .filter(({ type }) => !WIRES.includes(type))
    .map(({ info: [name, ...values], nodes }) => {
      const places = nodes.length === 0 ? [] : [texts.between(nodes.map(nameOf).join(', '))];
      return `${translate(name)}: ${[...places, ...values.map(translate)].join('; ')}`;
    });
  const text = lines.join('\n');
  if (text.length > MAX_CHARS) return `${text.slice(0, text.lastIndexOf('\n', MAX_CHARS))}\n…`;
  return text || texts.wires;
}

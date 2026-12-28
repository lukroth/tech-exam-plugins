/** Grenze von tech-exam für den Text einer Antwort. */
const MAX_CHARS = 20_000;

const GATES = {
  not: 'NOT-Gatter',
  buf: 'Puffer',
  and: 'AND-Gatter',
  or: 'OR-Gatter',
  xor: 'XOR-Gatter',
  nand: 'NAND-Gatter',
  nor: 'NOR-Gatter',
  xnor: 'XNOR-Gatter',
  imply: 'Implikation (Eingang 1 → Eingang 2)',
  rimply: 'Implikation (Eingang 2 → Eingang 1)',
  nimply: 'negierte Implikation (Eingang 1 → Eingang 2)',
  rnimply: 'negierte Implikation (Eingang 2 → Eingang 1)',
  txa: 'Gatter, gibt Eingang 1 weiter',
  txb: 'Gatter, gibt Eingang 2 weiter',
  txna: 'Gatter, gibt Eingang 1 negiert weiter',
  txnb: 'Gatter, gibt Eingang 2 negiert weiter',
};

/** Name und, wo es sie gibt, die Anzahl Bits, die der Simulator beim Speichern weglässt. */
const COMPONENTS = {
  in: ['Eingang', 1],
  out: ['Ausgang', 1],
  clock: ['Taktgeber'],
  rand: ['Zufallsgenerator', 1],
  display: ['Zahlenanzeige', 4],
  '7seg': ['7-Segment-Anzeige'],
  '16seg': ['16-Segment-Anzeige'],
  ascii: ['ASCII-Anzeige'],
  bar: ['Leuchtbalken'],
  pixel: ['Bildpunkt', 2],
  tl: ['Ampel'],
  'shift-display': ['Schiebeanzeige'],
  tristate: ['Tri-State-Puffer'],
  'tristate-array': ['Tri-State-Puffer', 4],
  'cnot-array': ['schaltbarer Inverter', 4],
  label: ['Beschriftung'],
  rect: ['Rahmen'],
  pass: ['Verbindungspunkt', 1],
  halfadder: ['Halbaddierer'],
  adder: ['Volladdierer'],
  comp: ['Vergleicher'],
  'adder-array': ['Addierer', 4],
  add3ifgeq5: ['Baustein «+3, wenn ≥ 5»'],
  incdec: ['Erhöhen/Vermindern um 1', 4],
  alu: ['ALU', 4],
  mux: ['Multiplexer'],
  demux: ['Demultiplexer'],
  bypass: ['Umleitung', 4],
  dec: ['Decoder', 2],
  'dec-bcd': ['BCD-Decoder', 4],
  'dec-7seg': ['7-Segment-Decoder'],
  'dec-16seg': ['16-Segment-Decoder'],
  'latch-sr': ['SR-Latch'],
  'latch-sr-en': ['SR-Latch mit Freigabe'],
  'latch-d': ['D-Latch'],
  'ff-jk': ['JK-Flipflop'],
  'ff-t': ['T-Flipflop'],
  'ff-d': ['D-Flipflop'],
  'ff-d-en': ['D-Flipflop mit Freigabe'],
  reg: ['Register', 4],
  'shift-reg': ['Schieberegister', 4],
  counter: ['Zähler', 4],
  ram: ['RAM', 4],
  rom: ['ROM', 4],
};

const CUSTOM = 'custom-';
const ARRAY = '-array';

const oneLine = text => String(text).replace(/\s+/g, ' ').trim();
const quoted = text => `«${oneLine(text)}»`;

/** Ein Name kann vom Wert abhängen: `{ 0: 'rot', 1: 'grün' }`. */
function nameOf({ name }) {
  if (name === undefined || name === null) return '';
  if (typeof name !== 'object') return quoted(name);
  return quoted(
    Object.entries(name)
      .map(([value, text]) => `${value}: ${text}`)
      .join(', '),
  );
}

function typeOf({ type, bits, lines = 16, from, to }, captions) {
  if (type in GATES) return bits > 2 ? `${GATES[type]} mit ${bits} Eingängen` : GATES[type];
  if (type.startsWith(CUSTOM)) return `eigener Baustein ${quoted(captions[type.slice(CUSTOM.length)] ?? type)}`;
  if (!(type in COMPONENTS)) {
    const gate = type.endsWith(ARRAY) && GATES[type.slice(0, -ARRAY.length)];
    return gate ? `${gate}, ${bits ?? 4}-fach` : type;
  }
  const [name, defaultBits] = COMPONENTS[type];
  if (type === 'mux' || type === 'demux') return `${name} von ${from} auf ${to}`;
  if (type === 'ram' || type === 'rom') return `${name}, ${lines} × ${bits ?? defaultBits} Bit`;
  const width = bits ?? defaultBits ?? 1;
  return width > 1 ? `${name}, ${width} Bit` : name;
}

function detailsOf({ type, val, period, trigger, text, caption, content }) {
  const details = [];
  if (type === 'in' && val !== undefined) details.push(`Wert ${val}`);
  if (type === 'clock' && period !== undefined) details.push(`Periode ${period} ms`);
  if (trigger === 'falling') details.push('fallende Flanke');
  if (type === 'label' && text) details.push(quoted(text));
  if (type === 'rect' && caption) details.push(quoted(caption));
  if (type === 'rom' && content) details.push(`Inhalt ${oneLine(content)}`);
  return details.map(detail => `, ${detail}`).join('');
}

/** Der Simulator schreibt Anschlüsse einzeln (`3`), als Bereich (`'3-6'`), mit Zusätzen (`{ id: 3 }`) oder als Liste davon. */
function nodeIds(nodes) {
  if (nodes === undefined) return [];
  if (Array.isArray(nodes)) return nodes.flatMap(nodeIds);
  if (typeof nodes === 'number') return [nodes];
  if (typeof nodes === 'object') return [nodes.id];
  const [first, last] = nodes.split('-').map(Number);
  return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}

/** Wo weder `in` noch `out` steht, hat der Baustein nur die eine Art; eine Verbindung sagt, welche. */
function pinsOf({ in: inputs, out: outputs, id }) {
  return { in: nodeIds(inputs ?? id), out: nodeIds(outputs ?? id) };
}

function pinLabel(side, index, names) {
  const name = names?.[side][index];
  const word = side === 'in' ? 'Eingang' : 'Ausgang';
  return name === undefined || /^(In|Out)\d*$/.test(name) ? `${word} ${index + 1}` : `${word} ${name}`;
}

function endpoints(components, side, pinNames) {
  const labels = new Map();
  for (const [id, component] of Object.entries(components)) {
    const pins = pinsOf(component)[side];
    const who = [id, nameOf(component)].filter(Boolean).join(' ');
    pins.forEach((pin, index) => labels.set(pin, pins.length === 1 ? who : `${who}, ${pinLabel(side, index, pinNames(id))}`));
  }
  return labels;
}

/** Gatter und Ausgänge; bei anderen Bausteinen bleibt mancher Eingang zu Recht frei, etwa das Zurücksetzen. */
const needsAllInputs = ({ type }) => type in GATES || type === 'out';

function openInputs({ components = {}, wires = [] }) {
  const connected = new Set(wires.map(([, end]) => end));
  return Object.values(components)
    .filter(needsAllInputs)
    .flatMap(component => pinsOf(component).in.filter(pin => !connected.has(pin)));
}

function section(title, lines) {
  return lines.length === 0 ? [] : [`${title} (${lines.length}):`, ...lines.map(line => `- ${line}`), ''];
}

function describeCircuit(circuit, captions, pinNames) {
  const { components = {}, wires = [] } = circuit;
  const starts = endpoints(components, 'out', pinNames);
  const ends = endpoints(components, 'in', pinNames);
  return [
    ...section(
      'Bausteine',
      Object.entries(components).map(
        ([id, component]) => `${[id, nameOf(component)].filter(Boolean).join(' ')}: ${typeOf(component, captions)}${detailsOf(component)}`,
      ),
    ),
    ...section(
      'Verbindungen',
      wires.map(([start, end]) => `${starts.get(start) ?? '?'} → ${ends.get(end) ?? '?'}`),
    ),
    ...section(
      'Nicht verbunden',
      openInputs(circuit).map(pin => ends.get(pin)),
    ),
  ];
}

/**
 * Der Schaltplan als Liste, wie ihn ein Mensch ohne Simulator liest.
 *
 * `pinNames` nennt zur Kennung eines Bausteins die Namen seiner Anschlüsse
 * (`{ in: ['D', 'Clock'], out: ['Q'] }`); im Schaltplan stehen sie nicht. Im
 * Innern eigener Bausteine bekommt es dazu deren Art (`custom-ha`), bei dem in
 * Bearbeitung `scratch`.
 */
export function describe(circuit, pinNames = () => undefined) {
  const { defs = [], scratch } = circuit;
  const captions = Object.fromEntries(defs.map(({ id, caption }) => [id, caption]));
  const lines = describeCircuit(circuit, captions, pinNames);
  if (lines.length === 0) lines.push('Leerer Schaltplan', '');
  for (const { id: custom, caption, circuit: inner } of defs) {
    lines.push(`Eigener Baustein ${quoted(caption)}`, ...describeCircuit(inner, captions, id => pinNames(id, CUSTOM + custom)));
  }
  if (scratch) lines.push(`Noch in Bearbeitung: Inneres von ${scratch.id}`, ...describeCircuit(scratch, captions, id => pinNames(id, 'scratch')));
  return shorten(lines.join('\n').trimEnd());
}

function shorten(text) {
  if (text.length <= MAX_CHARS) return text;
  const hint = '… Die Liste ist zu lang; vollständig ist nur der Schaltplan.';
  const cut = text.slice(0, MAX_CHARS - hint.length - 1);
  return `${cut.slice(0, cut.lastIndexOf('\n'))}\n${hint}`;
}

/** Mindestens eine Verbindung, und kein Gatter und kein Ausgang hat einen offenen Eingang. */
export function isComplete(circuit) {
  return (circuit.wires ?? []).length > 0 && openInputs(circuit).length === 0;
}

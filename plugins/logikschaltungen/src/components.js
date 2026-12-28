/** Kennungen aus `simulator/src/ComponentMenu.ts`. */
const ALWAYS = ['in', 'switch', 'out', 'bulb', 'label', 'rect', 'pass'];

const BASIC = ['not', 'and', 'or'];
const COMMON = [...BASIC, 'xor', 'nand', 'nor', 'xnor'];
const GATES = {
  basic: BASIC,
  nand: ['nand'],
  nor: ['nor'],
  common: COMMON,
  all: [...COMMON, 'buf', 'imply', 'nimply', 'txa', 'tristate', 'and-array', 'cnot-array', 'tristate-array'],
};

const GROUPS = {
  displays: ['in-4', 'out-4', 'display', '7seg', '16seg', 'ascii', 'bar', 'pixel', 'tl', 'shift-display', 'rand', 'pass-4'],
  arithmetic: ['halfadder', 'adder', 'comp', 'incdec', 'adder-array', 'alu'],
  combinational: ['mux', 'demux', 'bypass', 'dec', 'dec-bcd', 'dec-7seg', 'dec-16seg'],
  memory: ['clock', 'latch-sr', 'latch-d', 'ff-jk', 'ff-t', 'ff-d', 'reg', 'shift-reg', 'counter', 'ram', 'rom'],
};

/** Was im Menü steht, als Wert von `showonly`. `null`: das ganze Menü, das Seltenes erst auf Klick zeigt. */
export function menuFor(settings) {
  const groups = Object.keys(GROUPS).filter(group => settings[group]);
  if (settings.gates === 'all' && groups.length === Object.keys(GROUPS).length) return null;
  return [...ALWAYS, ...GATES[settings.gates], ...groups.flatMap(group => GROUPS[group])].join(',');
}

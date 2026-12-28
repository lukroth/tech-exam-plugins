import { describe as group, expect, it } from 'vitest';
import { describe, isComplete } from './describe.js';

const HALF_ADDER = {
  v: 9,
  components: {
    in0: { type: 'in', pos: [0, 0], id: 0, name: 'A', val: 1 },
    in1: { type: 'in', pos: [0, 50], id: 1, name: 'B' },
    xor0: { type: 'xor', pos: [100, 0], in: [2, 3], out: 4 },
    and0: { type: 'and', pos: [100, 50], in: [5, 6], out: { id: 7, color: 'red' } },
    out0: { type: 'out', pos: [200, 0], id: 8, name: 'S' },
    out1: { type: 'out', pos: [200, 50], id: 9, name: 'C' },
  },
  wires: [
    [0, 2],
    [1, 3],
    [0, 5],
    [1, 6, { via: [[50, 50]] }],
    [4, 8],
    [7, 9],
  ],
};

const without = (circuit, wire) => ({ ...circuit, wires: circuit.wires.filter((_, index) => index !== wire) });

group('describe', () => {
  it('nennt Bausteine und Verbindungen', () => {
    expect(describe(HALF_ADDER)).toBe(
      [
        'Bausteine (6):',
        '- in0 «A»: Eingang, Wert 1',
        '- in1 «B»: Eingang',
        '- xor0: XOR-Gatter',
        '- and0: AND-Gatter',
        '- out0 «S»: Ausgang',
        '- out1 «C»: Ausgang',
        '',
        'Verbindungen (6):',
        '- in0 «A» → xor0, Eingang 1',
        '- in1 «B» → xor0, Eingang 2',
        '- in0 «A» → and0, Eingang 1',
        '- in1 «B» → and0, Eingang 2',
        '- xor0 → out0 «S»',
        '- and0 → out1 «C»',
      ].join('\n'),
    );
  });

  it('nennt, was offen ist', () => {
    expect(describe(without(HALF_ADDER, 1))).toContain('Nicht verbunden (1):\n- xor0, Eingang 2');
  });

  it('liest Bereiche von Anschlüssen und nimmt die Namen, wo es sie gibt', () => {
    const circuit = {
      components: { in0: { type: 'in', bits: 4, id: '0-3' }, reg0: { type: 'reg', in: '4-10', out: '11-14' } },
      wires: [
        [3, 7],
        [0, 8],
      ],
    };
    const names = id =>
      id === 'reg0'
        ? { in: ['D0', 'D1', 'D2', 'D3', 'Clock', 'Pre', 'Clr'], out: ['Q0', 'Q1', 'Q2', 'Q3'] }
        : { in: [], out: ['Out0', 'Out1', 'Out2', 'Out3'] };
    const text = describe(circuit, names);
    expect(text).toContain('- in0: Eingang, 4 Bit\n- reg0: Register, 4 Bit');
    expect(text).toContain('- in0, Ausgang 4 → reg0, Eingang D3\n- in0, Ausgang 1 → reg0, Eingang Clock');
  });

  it('beschreibt eigene Bausteine von innen', () => {
    const text = describe({
      components: { ha0: { type: 'custom-ha', in: [0, 1], out: [2, 3] } },
      defs: [{ id: 'ha', caption: 'Halbaddierer', circuit: HALF_ADDER }],
    });
    expect(text).toContain('- ha0: eigener Baustein «Halbaddierer»');
    expect(text).toContain('Eigener Baustein «Halbaddierer»\nBausteine (6):');
  });

  it('nennt auch im Innern die Namen der Anschlüsse', () => {
    const circuit = { components: { ff0: { type: 'ff-d', in: '0-3', out: [4, 5] }, out0: { type: 'out', id: 6 } }, wires: [[4, 6]] };
    const names = { in: ['Clock', 'Pre', 'Clr', 'D'], out: ['Q', 'Q̅'] };
    const pinNames = (id, type) => (id === 'ff0' && ['custom-zelle', 'scratch'].includes(type) ? names : undefined);
    const text = describe({ components: {}, defs: [{ id: 'zelle', caption: 'Zelle', circuit }], scratch: { id: 'zelle0', ...circuit } }, pinNames);
    expect(text.match(/- ff0, Ausgang Q → out0/g)).toHaveLength(2);
  });

  it('nennt die Flanke, wenn es nicht die steigende ist', () => {
    expect(describe({ components: { ff0: { type: 'ff-d', trigger: 'falling', in: '0-3', out: [4, 5] } } })).toMatch(/^- ff0: .*, fallende Flanke$/m);
  });

  it('sagt, wenn nichts da ist', () => {
    expect(describe({ v: 9 })).toBe('Leerer Schaltplan');
  });

  it('bleibt unter der Grenze und sagt es', () => {
    const components = Object.fromEntries(Array.from({ length: 2_000 }, (_, i) => [`and${i}`, { type: 'and', in: [3 * i, 3 * i + 1], out: 3 * i + 2 }]));
    const text = describe({ components });
    expect(text.length).toBeLessThanOrEqual(20_000);
    expect(text).toMatch(/AND-Gatter\n… Die Liste ist zu lang; .*$/);
  });
});

group('isComplete', () => {
  it('verlangt, dass an Gattern und Ausgängen kein Eingang offen ist', () => {
    expect(isComplete(HALF_ADDER)).toBe(true);
    expect(isComplete(without(HALF_ADDER, 1))).toBe(false);
    expect(isComplete({ v: 9 })).toBe(false);
  });

  it('lässt an Flipflops freie Eingänge gelten', () => {
    const components = { in0: { type: 'in', id: 0 }, ff0: { type: 'ff-d', in: '1-4', out: [5, 6] } };
    expect(isComplete({ components, wires: [[0, 4]] })).toBe(true);
  });
});

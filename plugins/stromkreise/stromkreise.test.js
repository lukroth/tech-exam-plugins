import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { describe as textOf } from './src/describe.js';
import { isAllowed } from './src/parts.js';
import { TEXTS } from './src/texts.js';

const read = name => readFileSync(join(import.meta.dirname, name), 'utf8');
const school = { parts: 'basic', insight: true };
const all = { parts: 'all', insight: true };

describe('die Auswahl', () => {
  it('gibt in der Schulphysik nur ihre Bauteile', () => {
    expect(['ResistorElm', 'LampElm', 'GroundElm:2', 'AmmeterElm'].every(name => isAllowed(name, school))).toBe(true);
    expect(['NTransistorElm', 'AndGateElm', 'TimerElm'].some(name => isAllowed(name, school))).toBe(false);
    expect(['NTransistorElm', 'AndGateElm', 'TimerElm'].every(name => isAllowed(name, all))).toBe(true);
  });

  it('lässt Bearbeiten immer zu und Dateien, Fenster und fremde Seiten nie', () => {
    expect(['undo', 'delete', 'edit', 'Select', 'zoomin'].every(item => isAllowed(item, school))).toBe(true);
    expect(['print', 'exportastext', 'importfromlocalfile', 'LinkElm', 'fullscreen', 'SubcircuitElm:x'].some(item => isAllowed(item, all))).toBe(false);
  });

  it('verrät ohne Ströme und Spannungen auch mit einem Oszilloskop nichts', () => {
    const hidden = { parts: 'all', insight: false };
    expect(['viewInScope', 'viewInFloatScope', 'addToScope0', 'WattmeterElm'].some(item => isAllowed(item, hidden))).toBe(false);
    expect(['viewInScope', 'viewInFloatScope', 'addToScope0', 'WattmeterElm'].every(item => isAllowed(item, all))).toBe(true);
    expect(['AmmeterElm', 'ProbeElm'].every(item => isAllowed(item, hidden))).toBe(true);
  });
});

describe('der Text der Antwort', () => {
  const ground = {};
  const [a, b] = [{}, {}];
  const write = (elements, insight = true) =>
    textOf(elements, { ground, texts: TEXTS.de, insight, translate: text => ({ resistor: 'Widerstand', lamp: 'Lampe' })[text] ?? text });

  it('nennt Bauteile, Knoten und Messwerte, aber keine Leitungen', () => {
    expect(
      write([
        { type: 'WireElm', info: ['wire'], value: null, nodes: [a, a] },
        { type: 'ResistorElm', info: ['resistor', 'I = 30 mA', 'R = 100 Ω'], value: null, nodes: [a, b] },
        { type: 'LampElm', info: ['lamp'], value: null, nodes: [b, ground] },
      ]),
    ).toBe('Widerstand: an Knoten 1, Knoten 2; I = 30 mA; R = 100 Ω\nLampe: an Knoten 2, Masse');
  });

  it('nennt ohne Ströme und Spannungen nur, was eingestellt ist und was Messgeräte zeigen', () => {
    const elements = [
      { type: 'ResistorElm', info: ['resistor', 'I = 30 mA', 'R = 100 Ω'], value: { name: 'Widerstand (Ohm)', value: 100 }, nodes: [a, b] },
      { type: 'SwitchElm', info: ['Schalter', 'closed', 'I = 30 mA'], value: null, nodes: [b, ground] },
      { type: 'AmmeterElm', info: ['Amperemeter', 'I = 30 mA'], value: null, nodes: [b, ground] },
    ];
    expect(write(elements, false)).toBe(
      'Widerstand: an Knoten 1, Knoten 2; Widerstand (Ohm) = 100\nSchalter: an Knoten 2, Masse; closed\nAmperemeter: an Knoten 2, Masse; I = 30 mA',
    );
  });

  it('verrät im Anfangsstand der Beispiele nichts', () => {
    const { examples } = JSON.parse(read('plugin.json'));
    for (const { settings, starter } of examples) if (!settings.insight && starter !== null) expect(starter.text).not.toMatch(/ (I|Vd|P) = /);
  });

  it('ist nur ohne Schaltung leer', () => {
    expect(write([])).toBe('');
    expect(write([{ type: 'WireElm', info: ['wire'], value: null, nodes: [a, a] }])).toBe('Nur Leitungen');
  });
});

describe('eine riesige Schaltung', () => {
  it('kürzt den Text am Ende einer Zeile', () => {
    const text = textOf(Array(500).fill({ type: 'ResistorElm', info: ['R'.repeat(60)], value: null, nodes: [] }), {
      texts: TEXTS.de,
      insight: true,
      translate: name => name,
    });
    expect(text.length).toBeLessThan(20_000);
    expect(text.endsWith(`${'R'.repeat(60)}: \n…`)).toBe(true);
  });
});

describe('das Paket', () => {
  it('nennt denselben Stand des Simulators in Herkunft und Lizenz', () => {
    expect(read('LICENSE')).toContain(JSON.parse(read('herkunft.json')).circuitjs1.commit);
  });

  it('hat für jede Sprache die Texte des Simulators', () => {
    expect(readdirSync(join(import.meta.dirname, 'dist/locale')).sort()).toEqual(Object.keys(TEXTS).map(language => `locale_${language}.txt`));
  });
});

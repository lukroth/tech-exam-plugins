import { describe, expect, it } from 'vitest';
import { menuFor } from './components.js';

const ALL = { gates: 'all', displays: true, arithmetic: true, combinational: true, memory: true };

describe('menuFor', () => {
  it('schränkt nichts ein, wenn alles erlaubt ist', () => {
    expect(menuFor(ALL)).toBeNull();
  });

  it('lässt nur das Gewählte, dazu immer Ein- und Ausgänge', () => {
    const menu = menuFor({ ...ALL, gates: 'nand', displays: false, arithmetic: false, combinational: false, memory: false }).split(',');
    expect(menu).toEqual(expect.arrayContaining(['in', 'out', 'label', 'nand']));
    expect(menu).not.toEqual(expect.arrayContaining(['and']));
    expect(menu).not.toEqual(expect.arrayContaining(['ff-d']));
  });

  it('nimmt eine Gruppe ganz oder gar nicht', () => {
    const menu = menuFor({ ...ALL, memory: false }).split(',');
    expect(menu).toContain('adder');
    expect(menu).not.toContain('clock');
  });
});

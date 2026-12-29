import { describe, expect, it } from 'vitest';
import { karaSetup, READ_WORLD, worldOf } from './kara.js';

const report = (...results) => ({ results });
const done = { passed: true, test: 'def _te_world(): …' };

describe('karaSetup', () => {
  it('stellt die Welt nach dem Vorspann auf, auch mit Umbruch, Anführungszeichen und Rückstrich', () => {
    expect(karaSetup('VORSPANN', '#>\n"\\')).toBe('VORSPANN\n_kara_setup("#>\\n\\"\\\\", 150)\n');
  });
});

describe('READ_WORLD', () => {
  it('besteht aus den drei Anweisungen, die `worldOf` erwartet', () => {
    expect(READ_WORLD.split('\n').filter(line => !line.startsWith(' '))).toEqual(['def _te_world():', '_te_result = _te_world()', 'assert False, _te_result']);
  });
});

describe('worldOf', () => {
  it('nimmt die Welt aus der letzten Anweisung', () => {
    expect(worldOf(report(done, { passed: true, test: '_te_result = …' }, { passed: false, test: 'assert …', message: '#.>#' }))).toBe('#.>#');
  });

  it('kennt nach einem Fehler im Programm keine Welt', () => {
    expect(worldOf(report({ passed: false, test: '<user code>', message: 'KaraException: Tree blocking the path!' }))).toBeNull();
  });

  // Sonst gälte die Fehlermeldung als Welt, bei der Musterlösung wie bei jeder Abgabe.
  it('kennt keine Welt, wenn sie sich nicht lesen liess', () => {
    const failed = message => ({ passed: false, test: '…', message });
    expect(worldOf(report(done, failed('IndexError: list index out of range'), failed('NameError: …')))).toBeNull();
  });
});

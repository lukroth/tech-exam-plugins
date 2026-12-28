import { describe, expect, it } from 'vitest';
import { answerOf } from './answer.js';

const run = { from: '#>.#', to: '#.>#' };

describe('answerOf', () => {
  it.each(['', ' \n'])('meldet ein leeres Programm als leer: %j', code => {
    expect(answerOf(code, null, true, 'de')).toEqual({ data: null, text: '', complete: false });
  });

  it('gibt ohne Kara nur das Programm weiter', () => {
    expect(answerOf('print(1)\n', null, false, 'de')).toEqual({ data: { code: 'print(1)\n', run: null }, text: 'print(1)\n', complete: true });
  });

  it('schreibt die Welt nach dem Lauf als Kommentar dazu', () => {
    expect(answerOf('kara.move()\n', run, true, 'de')).toEqual({
      data: { code: 'kara.move()\n', run },
      text: 'kara.move()\n\n# Welt nach dem letzten Lauf:\n# #.>#',
      complete: true,
    });
  });

  it('sagt, wenn das Programm so nicht zu Ende lief', () => {
    const { data, text, complete } = answerOf('kara.move()', null, true, 'fr');
    expect(data).toEqual({ code: 'kara.move()', run: null });
    expect(text).toBe('kara.move()\n\n# Pas exécuté jusqu’au bout depuis la dernière modification.');
    expect(complete).toBe(false);
  });

  it('schreibt in einer unbekannten Sprache Englisch', () => {
    expect(answerOf('x', run, true, 'rm').text).toContain('World after the last run:');
  });
});

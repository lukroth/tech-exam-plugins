import { describe, expect, it } from 'vitest';
import { answerOf } from './src/answer.js';
import { TEXTS } from './src/texts.js';
import { toolbox } from './src/toolbox.js';

const program = { blocks: { languageVersion: 0, blocks: [{ type: 'text_print' }] } };

describe('Antwort', () => {
  it('ist ohne Blöcke leer', () => {
    expect(answerOf({}, '')).toEqual({ data: null, text: '', complete: false });
    expect(answerOf({ variables: [{ name: 'x', id: 'x' }] }, 'x = None')).toEqual({ data: null, text: '', complete: false });
  });

  it('besteht aus den Blöcken und ihrem Code', () => {
    expect(answerOf(program, 'print(1)\n')).toEqual({ data: program, text: 'print(1)', complete: true });
  });

  it('kürzt langen Code', () => {
    expect(answerOf(program, 'x'.repeat(30_000)).text.length).toBeLessThan(20_000);
  });
});

describe('Werkzeugkasten', () => {
  const names = toolbox.contents.flatMap(({ name }) => (name ? [/^%\{BKY_CATEGORY_(\w+)\}$/.exec(name)[1]] : []));

  it('hat jede Gruppe in jeder Sprache', () => {
    for (const { categories } of Object.values(TEXTS)) expect(Object.keys(categories)).toEqual(names);
  });

  it('kann ausgeben und fragen', () => {
    const types = toolbox.contents.flatMap(({ contents = [] }) => contents.map(({ type }) => type));
    expect(types).toEqual(expect.arrayContaining(['text_print', 'text_prompt_ext']));
    expect(types).not.toContain('add_text');
  });
});

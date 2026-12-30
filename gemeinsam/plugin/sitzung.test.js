import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { runPlugin } from './sitzung.js';

/** tech-exam, soweit ein Plugin es sieht. */
function fakeApi() {
  const handlers = {};
  return {
    handlers,
    saveAnswer: vi.fn(),
    onInit: run => (handlers.init = run),
    onReadOnly: run => (handlers.readOnly = run),
    onRequestAnswer: run => (handlers.request = run),
  };
}

function setup() {
  const api = fakeApi();
  const editor = { read: vi.fn(() => ({ data: { a: 1 }, text: 'eins', complete: true })), lock: vi.fn(), stop: vi.fn() };
  let changed;
  runPlugin(
    (_, onChange) => {
      changed = onChange;
      return editor;
    },
    { api, pauseMs: 400 },
  );
  return { api, editor, change: () => changed() };
}

describe('runPlugin', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('meldet nach dem Laden nichts', () => {
    const { api } = setup();
    api.handlers.init({ readOnly: false });
    vi.runAllTimers();
    expect(api.saveAnswer).not.toHaveBeenCalled();
  });

  it('meldet mehrere Änderungen einmal, nach der Pause', () => {
    const { api, change } = setup();
    api.handlers.init({ readOnly: false });
    change();
    vi.advanceTimersByTime(399);
    change();
    vi.advanceTimersByTime(399);
    expect(api.saveAnswer).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(api.saveAnswer.mock.calls).toEqual([[{ a: 1 }, { text: 'eins', complete: true }]]);
  });

  it('meldet gesperrt nichts mehr, nennt den Stand aber auf Verlangen', () => {
    const { api, editor, change } = setup();
    api.handlers.init({ readOnly: false });
    change();
    api.handlers.readOnly(true);
    change();
    vi.runAllTimers();
    expect(api.saveAnswer).not.toHaveBeenCalled();
    expect(editor.lock.mock.calls).toEqual([[false], [true]]);
    expect(api.handlers.request()).toEqual({ data: { a: 1 }, text: 'eins', complete: true });
  });

  it('holt nach dem Entsperren nach, was in der Pause noch nicht gemeldet war', () => {
    const { api, change } = setup();
    api.handlers.init({ readOnly: false });
    change();
    api.handlers.readOnly(true);
    vi.runAllTimers();
    expect(api.saveAnswer).not.toHaveBeenCalled();
    api.handlers.readOnly(false);
    vi.runAllTimers();
    api.handlers.readOnly(true);
    api.handlers.readOnly(false);
    vi.runAllTimers();
    expect(api.saveAnswer).toHaveBeenCalledTimes(1);
  });

  it('räumt den alten Editor auf, wenn die Aufgabe neu startet', () => {
    const { api, editor, change } = setup();
    api.handlers.init({ readOnly: false });
    change();
    api.handlers.init({ readOnly: false });
    vi.runAllTimers();
    expect(editor.stop).toHaveBeenCalledTimes(1);
    expect(api.saveAnswer).not.toHaveBeenCalled();
  });
});

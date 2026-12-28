import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { adaptEditor } from './adapt.js';

const ALL = { gates: 'all', displays: true, arithmetic: true, combinational: true, memory: true };
const SEPARATOR = { _tag: 'sep' };
const item = icon => ({ _tag: 'item', icon });
const submenu = (icon, ...items) => ({ _tag: 'submenu', icon, items });

/** Was der Simulator unverändert täte. */
function makeEditor() {
  const editor = {
    editTools: { undoMgr: { takeSnapshot: vi.fn() } },
    eventMgr: {
      currentComponentUnderPointer: null,
      currentSelection: undefined,
      currentSelectionEmpty() {
        return this.currentSelection === undefined;
      },
      setCurrentComponentUnderPointer(component) {
        this.currentComponentUnderPointer = component;
      },
      tryDeleteDrawable: vi.fn(() => ({ _tag: 'SimpleChange', isChange: true })),
      moveSelection: vi.fn(() => true),
    },
    options: {},
    factory: { customDefs: () => undefined },
    showMessage: vi.fn(),
    paste: vi.fn(async () => {
      editor.eventMgr.currentSelection = {};
    }),
    makeGroupWithSelection: vi.fn(() => true),
    updateCustomComponentButtons: vi.fn(),
  };
  editor.editorRoot = editor;
  return editor;
}

/** `pressed` sieht jede Taste, die ankommt; jede ändert den Baustein. */
function makeComponent(type, ...items) {
  const pressed = vi.fn();
  const component = Object.create({ keyDown: pressed, makeContextMenu: () => items });
  return Object.assign(component, { pressed, jsonType: () => type, toJSON: () => ({ type, state: pressed.mock.calls.length }) });
}

describe('adaptEditor', () => {
  let editor;
  let host;
  let listeners;
  let takeSnapshot;

  const adapt = (options = {}) =>
    adaptEditor(editor, { mode: 'design', locale: 'de', host, signal: listeners.signal, ...options, settings: { ...ALL, ...options.settings } });
  const point = component => editor.eventMgr.setCurrentComponentUnderPointer(component);
  const iconsOf = component => component.makeContextMenu().map(entry => entry.icon ?? entry._tag);
  const release = () => host.dispatchEvent(new Event('keyup'));

  beforeEach(() => {
    editor = makeEditor();
    ({ takeSnapshot } = editor.editTools.undoMgr);
    host = new EventTarget();
    listeners = new AbortController();
  });
  afterEach(() => listeners.abort());

  describe('Kontextmenü', () => {
    it('öffnet und speichert keine Dateien und öffnet kein Fenster', () => {
      adapt();
      const rom = makeComponent('rom', item('open'), item('download'), item('memcontent'), submenu('xray', item('check'), item('newwindow')));
      point(rom);
      expect(rom.makeContextMenu()).toEqual([item('memcontent'), submenu('xray', item('check'))]);
    });

    it('macht ohne «Speicher und Takt» keinen Taktgeber aus einem Eingang', () => {
      adapt({ settings: { memory: false } });
      const input = makeComponent('in', item('timer'), submenu('outputs'), item('trash'));
      point(input);
      expect(iconsOf(input)).toEqual(['outputs', 'trash']);
    });

    it('lässt ohne «mehrere Bits» die Breite von Ein- und Ausgängen, aber nicht die Eingänge von Gattern', () => {
      adapt({ settings: { displays: false } });
      const [output, gate] = [makeComponent('out', submenu('inputs'), item('trash')), makeComponent('and', submenu('inputs'), item('trash'))];
      point(output);
      point(gate);
      expect(iconsOf(output)).toEqual(['trash']);
      expect(iconsOf(gate)).toEqual(['inputs', 'trash']);
    });

    it('bietet beim Verdrahten nur, was am Schaltplan nichts ändert', () => {
      adapt({ mode: 'connect' });
      const gate = makeComponent('and', submenu('direction'), SEPARATOR, submenu('replace'), item('pen'), SEPARATOR, item('trash'));
      point(gate);
      expect(iconsOf(gate)).toEqual(['direction', 'sep', 'pen']);
    });
  });

  describe('Tasten', () => {
    const press = (component, key) => component.keyDown({ key });

    it('ändern beim Verdrahten keinen Baustein, drehen ihn aber', () => {
      adapt({ mode: 'connect' });
      const gate = makeComponent('and');
      point(gate);
      for (const key of ['+', '-', '*', '/']) press(gate, key);
      expect(gate.pressed).not.toHaveBeenCalled();
      press(gate, 'ArrowUp');
      expect(gate.pressed).toHaveBeenCalledOnce();
    });

    it('ändern ohne «mehrere Bits» die Breite eines Eingangs nicht', () => {
      adapt({ settings: { displays: false } });
      const input = makeComponent('in');
      point(input);
      press(input, '+');
      expect(input.pressed).not.toHaveBeenCalled();
    });

    it('ergeben beim Loslassen einen Schritt, auch gehalten', () => {
      adapt();
      const gate = makeComponent('and');
      point(gate);
      press(gate, 'ArrowUp');
      press(gate, 'ArrowUp');
      editor.eventMgr.moveSelection(5, 0, false);
      expect(takeSnapshot).not.toHaveBeenCalled();
      release();
      release();
      expect(takeSnapshot).toHaveBeenCalledOnce();
    });

    it('bewirken beim blossen Schalten nichts ausser Rückgängig', () => {
      adapt({ mode: 'tryout' });
      const reached = vi.fn();
      for (const type of ['keydown', 'keyup']) host.addEventListener(type, reached);
      const send = (type, init) => host.dispatchEvent(Object.assign(new Event(type), init));
      send('keydown', { key: 'ArrowUp' });
      send('keyup', { key: 'Delete' });
      send('keydown', { key: 'v', ctrlKey: true });
      expect(reached).not.toHaveBeenCalled();
      send('keydown', { key: 'Z', metaKey: true });
      expect(reached).toHaveBeenCalledOnce();
    });
  });

  it('lässt beim Verdrahten nur Verbindungen löschen', () => {
    const { tryDeleteDrawable } = editor.eventMgr;
    adapt({ mode: 'connect' });
    expect(editor.eventMgr.tryDeleteDrawable(makeComponent('and')).isChange).toBe(false);
    expect(tryDeleteDrawable).not.toHaveBeenCalled();
    expect(editor.eventMgr.tryDeleteDrawable({}).isChange).toBe(true);
    expect(editor.eventMgr.tryDeleteDrawable(makeComponent('pass')).isChange).toBe(true);
  });

  describe('Einfügen und Gruppieren', () => {
    it('lassen sich rückgängig machen', async () => {
      adapt();
      await editor.paste();
      expect(takeSnapshot).toHaveBeenCalledTimes(1);
      expect(editor.makeGroupWithSelection()).toBe(true);
      expect(takeSnapshot).toHaveBeenCalledTimes(2);
    });

    it('ergeben keinen Schritt, wenn nichts dazukommt', async () => {
      editor.paste = async () => {};
      adapt();
      await editor.paste();
      expect(editor.makeGroupWithSelection()).toBe(false);
      expect(takeSnapshot).not.toHaveBeenCalled();
    });

    it.each([
      ['beim Verdrahten', { mode: 'connect' }, () => {}, 0],
      ['im Innern eines Bausteins', {}, () => (editor.editorRoot = {}), 2],
    ])('gehen %s nicht', async (_, options, prepare, messages) => {
      const { paste, makeGroupWithSelection } = editor;
      adapt(options);
      prepare();
      editor.eventMgr.currentSelection = {};
      await editor.paste();
      expect(editor.makeGroupWithSelection()).toBe(false);
      expect(paste).not.toHaveBeenCalled();
      expect(makeGroupWithSelection).not.toHaveBeenCalled();
      expect(editor.showMessage).toHaveBeenCalledTimes(messages);
    });
  });

  it('nimmt eigene Bausteine ins beschränkte Menü auf, jeden einmal', () => {
    const { updateCustomComponentButtons } = editor;
    editor.options.showOnly = ['in', 'custom-ha'];
    editor.factory.customDefs = () => [{ id: 'custom-ha' }, { id: 'custom-va' }];
    adapt();
    editor.updateCustomComponentButtons();
    expect(editor.options.showOnly).toEqual(['in', 'custom-ha', 'custom-va']);
    expect(updateCustomComponentButtons).toHaveBeenCalledOnce();
  });
});

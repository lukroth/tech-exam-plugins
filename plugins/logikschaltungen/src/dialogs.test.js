import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { installDialogs } from './dialogs.js';

/** Gerade so viel Seite, wie der Dialog braucht. */
function makePage() {
  const dialog = Object.assign(new EventTarget(), {
    open: false,
    showModal() {
      this.open = true;
    },
    close() {
      this.open = false;
    },
    contains: () => false,
  });
  const elements = {
    dialog,
    message: {},
    reply: Object.assign(new EventTarget(), { select: () => {} }),
    confirm: new EventTarget(),
    cancel: new EventTarget(),
  };
  vi.stubGlobal('window', new EventTarget());
  vi.stubGlobal('document', { getElementById: id => elements[id] });
  return elements;
}

describe('installDialogs', () => {
  let page;
  let dialogs;
  /** Was die Bedienung im Simulator auslöst. */
  let action;

  const operate = () => {
    window.dispatchEvent(new Event('click'));
    action();
  };
  const answer = value => {
    page.reply.value = value;
    page.confirm.dispatchEvent(new Event('click'));
  };

  beforeEach(() => {
    page = makePage();
    action = vi.fn();
    dialogs = installDialogs(() => () => action());
    dialogs.setEnabled(true);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('gibt die Antwort beim zweiten Durchgang', () => {
    const names = [];
    action = () => names.push(window.prompt('Name?', 'alt'));
    operate();
    expect(page.dialog.open).toBe(true);
    expect(page.message.textContent).toBe('Name?');
    expect(page.reply.value).toBe('alt');
    answer('neu');
    expect(names).toEqual([null, 'neu']);
    expect(page.dialog.open).toBe(false);
  });

  it.each([
    ['de', 'Name für den eigenen Baustein (jeder nur einmal):'],
    ['fr-CH', 'Entrez le nom (unique) du composant personnalisé:'],
  ])('fragt nach dem Namen eines eigenen Bausteins in der Sprache %s', (locale, text) => {
    dialogs.setLocale(locale);
    action = () => window.prompt('Entrez le nom (unique) du composant personnalisé:');
    operate();
    expect(page.message.textContent).toBe(text);
  });

  it('nimmt die Eingabetaste als Antwort, ausser sie ist noch gehalten oder gehört zur Texteingabe', () => {
    const press = init => page.reply.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { key: 'Enter', ...init }));
    action = vi.fn(() => window.prompt('Name?'));
    operate();
    press({ repeat: true });
    press({ isComposing: true });
    press({ key: 'a' });
    expect(page.dialog.open).toBe(true);
    page.reply.value = 'A';
    press({});
    expect(page.dialog.open).toBe(false);
    expect(action).toHaveLastReturnedWith('A');
  });

  it('sammelt die Antworten, wenn weiter gefragt wird', () => {
    const done = vi.fn();
    action = () => {
      const name = window.prompt('Name?');
      if (name !== null && window.confirm('Sicher?')) done(name);
    };
    operate();
    answer('A');
    expect(page.message.textContent).toBe('Sicher?');
    expect(done).not.toHaveBeenCalled();
    answer('');
    expect(done).toHaveBeenCalledExactlyOnceWith('A');
  });

  it('wiederholt nach einer blossen Meldung nichts', () => {
    action = vi.fn(() => window.alert('Geht nicht'));
    operate();
    answer('');
    expect(action).toHaveBeenCalledTimes(1);
  });

  it('fragt gesperrt nichts und schliesst, was offen ist', () => {
    action = () => window.prompt('Name?');
    operate();
    dialogs.setEnabled(false);
    expect(page.dialog.open).toBe(false);
    page.dialog.dispatchEvent(new Event('close'));
    operate();
    expect(page.dialog.open).toBe(false);
  });
});

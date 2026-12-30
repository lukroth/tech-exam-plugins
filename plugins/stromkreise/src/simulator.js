/**
 * CircuitJS1 für tech-exam: startet den Simulator, nimmt weg, was in einer
 * Prüfung nichts verloren hat, und gibt heraus, was das Plugin von ihm braucht.
 * Geändert wird er nur hier, durch Ersetzen einzelner Methoden vor dem Start.
 */
import '../simulator/ts/style.css';
import '../simulator/ts/public/circuitjs/font/fontello.css';
import './style.css';
import { CirSim } from '../simulator/ts/CirSim';
import { CircuitNode } from '../simulator/ts/CircuitNode';
import { CircuitXMLSerializer } from '../simulator/ts/CircuitXMLSerializer';
import { CommandManager } from '../simulator/ts/CommandManager';
import { CommandPaletteRegistry } from '../simulator/ts/CommandPaletteRegistry';
import { LinkElm } from '../simulator/ts/LinkElm';
import { Locale } from '../simulator/ts/Locale';
import { Menu, Menus } from '../simulator/ts/Menus';
import { ModelRegistry } from '../simulator/ts/ModelRegistry';
import { Rectangle } from '../simulator/ts/Rectangle';
import { startApp } from '../simulator/ts/startup';
import { SwitchElm } from '../simulator/ts/SwitchElm';
import { Toolbar } from '../simulator/ts/Toolbar';
import { UIManager } from '../simulator/ts/UIManager';
import { UndoManager } from '../simulator/ts/UndoManager';
import { isAllowed } from './parts.js';

/**
 * Eine leere Schaltung. Die Zeit läuft zwanzigmal schneller als in der Vorgabe
 * des Simulators: Dort braucht eine Lampe eine Minute, bis sie leuchtet.
 */
const EMPTY = '<cir f="1" ts="0.00005" ic="20" cb="50" pb="50" vr="5" mts="5e-11"/>\n';

/** In der Leiste ohne Nutzen: Der Finger wählt und zieht, der Rest steht im Menü. */
const NOT_IN_TOOLBAR = ['cut', 'copy', 'paste', 'search'];

/** Was die Simulation selbst ändert, obwohl der Simulator es zur Schaltung zählt: Temperatur einer Lampe, durchgebrannte Sicherung. */
const LIVE = { LampElm: ['te'], FuseElm: ['he', 'bl'], MotorProtectionSwitchElm: ['he', 'bl'], MemristorElm: ['do'], VaractorElm: ['ca'] };

/** Ersetzt eine Methode; die neue bekommt die alte. */
function replace(target, name, make) {
  target[name] = make(target[name]);
}

function adapt(settings, locale, notice) {
  const allows = item => isAllowed(item, settings);

  replace(
    CommandManager.prototype,
    'menuPerformed',
    original =>
      function (menu, item) {
        if (menu !== 'circuits' && allows(item)) original.call(this, menu, item);
      },
  );
  // Weder Beispielschaltungen noch die erste davon beim Start.
  Menus.prototype.getSetupList = () => {};
  LinkElm.prototype.followLink = () => {};

  replace(
    Menu.prototype,
    'addCommand',
    original =>
      function (html, menu, item) {
        const entry = original.call(this, html, menu, item);
        entry.classList.toggle('away', !allows(item));
        return entry;
      },
  );
  replace(
    Toolbar.prototype,
    'createButtonSet',
    original =>
      function (info) {
        // Je zwei: das Bild und die Klasse.
        const kept = info.filter((_, index) => allows(info[index | 1]));
        return kept.length === 0 ? document.createElement('span') : original.call(this, kept);
      },
  );
  replace(
    Toolbar.prototype,
    'createIconButton',
    original =>
      function (icon, tooltip, command) {
        const button = original.call(this, icon, tooltip, command);
        button.classList.toggle('away', NOT_IN_TOOLBAR.includes(command.getItemName()));
        return button;
      },
  );
  // Die Leiste schnitte in einem schmalen Fenster ab, was nicht in eine Zeile passt.
  replace(
    UIManager.prototype,
    'setCanvasSize',
    original =>
      function () {
        const { element } = this.toolbar;
        element.style.height = 'auto';
        UIManager.TOOLBARHEIGHT = element.offsetHeight || 40;
        element.style.height = `${UIManager.TOOLBARHEIGHT}px`;
        const isShown = this.menus.toolbarCheckItem.getState();
        this.canvasWrapper.style.top = `${UIManager.MENUBARHEIGHT + (isShown ? UIManager.TOOLBARHEIGHT : 0)}px`;
        original.call(this);
      },
  );
  // Die Trefferfläche liegt sonst nur auf der einen Seite der Leitung, und ein Finger auf dem Schalter trifft sie knapp nicht.
  replace(
    SwitchElm.prototype,
    'getSwitchRect',
    original =>
      function () {
        const { x, y, width, height } = original.call(this);
        return new Rectangle(x - 8, y - 16, width + 16, height + 32);
      },
  );
  // Den Titel «Edit Resistor» kennen die Übersetzungen nicht, nur den Namen des Bauteils.
  replace(
    Locale,
    'LS',
    original =>
      function (text) {
        const translated = original.call(Locale, text);
        const [, name] = (translated === text && !locale.startsWith('en') && /^Edit (.+)$/.exec(text)) || [];
        if (name === undefined) return translated;
        const lower = name[0].toLowerCase() + name.slice(1);
        const label = original.call(Locale, lower);
        return label === lower ? original.call(Locale, name) : label;
      },
  );

  // Dialoge des Browsers gibt es im Plugin nicht. Gefragt wird nur nach Folgen, die sich rückgängig machen lassen.
  window.alert = notice;
  window.confirm = () => true;
}

/** Was nach dem Start noch in Menüs und Suche steht. */
function tidy(app, settings, texts) {
  const { menus, ui } = app;
  const allows = item => isAllowed(item, settings);
  const hide = element => element?.classList.add('away');

  ui.mainMenuItems.forEach((item, index) => {
    if (!allows(ui.mainMenuItemNames[index])) hide(item._li);
  });
  const [file, , draw, scopes, options, tools] = menus.menuBarRow.children;
  [file, tools].forEach(hide);
  for (const item of [menus.noEditCheckItem, menus.toolbarCheckItem]) hide(item._li);
  if (!settings.insight) [scopes, options].forEach(hide);
  // Die Untermenüs, in denen nichts mehr steht, von innen nach aussen.
  const submenus = [...menus.mainMenuBar.querySelectorAll('.hasSubmenu'), ...draw.querySelectorAll('.hasSubmenu')].reverse();
  for (const submenu of submenus) if (!submenu.querySelector('.menuDropdown > li:not(.away, .menuSeparator)')) hide(submenu);

  for (const list of ['commands', 'componentCommands'])
    CommandPaletteRegistry[list] = CommandPaletteRegistry[list].filter(({ category, item }) => item !== null && category !== 'Options' && allows(item));
  for (const [key, name] of app.shortcuts) if (!allows(name.split(':').at(-1)) || (name.includes('Elm') && !allows(name))) app.shortcuts.delete(key);

  ui.runStopButton.textContent = texts.run;
  hide(ui.titleLabel);
  hide(ui.titleLabel.previousElementSibling);
  hide(ui.iFrame);
  ui.hideInfoBox = !settings.insight;
  if (!settings.insight || settings.parts !== 'all') for (const element of [ui.powerLabel, ui.powerBar.element]) hide(element);
  menus.toolbarCheckItem.setState(true);
  app.setToolbar();
}

/** Startet den Simulator. Das geht nur einmal je Seite. */
export async function startSimulator({ settings, texts, locale, notice }) {
  // Seine Vorgaben liest er aus dem Speicher; den stellt tech-exam bei jedem Start leer bereit.
  const preferences = { language: locale.slice(0, 2), euroResistors: true, euroGates: true, whiteBackground: true, uiTheme: 'light' };
  for (const [key, value] of Object.entries(preferences)) localStorage.setItem(key, value);
  window.startCircuitText = EMPTY;
  adapt(settings, locale, notice);
  // Sein Seitenrand holt eine Seite in einen Rahmen, was im Plugin gesperrt ist.
  const { createElement } = Document.prototype;
  document.createElement = (tag, options) => createElement.call(document, tag === 'iframe' ? 'div' : tag, options);
  await startApp(UIManager);
  delete document.createElement;
  const app = CirSim.theApp;
  tidy(app, settings, texts);

  return {
    /** Lädt eine Schaltung; ohne Text eine leere. */
    async load(circuit) {
      await app.importCircuitFromText(circuit ?? EMPTY, false);
      app.undoManager.undoStack.length = 0;
      app.undoManager.redoStack.length = 0;
      app.undoManager.enableUndoRedo();
      app.savedFlag = false;
      // Die Schaltung bringt ihre eigene Anzeige mit.
      if (!settings.insight) for (const item of [app.menus.dotsCheckItem, app.menus.voltsCheckItem, app.menus.powerCheckItem]) item.setState(false);
      app.ui.centerCircuit();
    },
    isEmpty: () => app.elmList.length === 0,
    circuit: () => app.dumpCircuit(),
    elements: () =>
      app.elmList.map(element => ({
        type: element.getClassName(),
        info: element.getInfoJS().filter(Boolean),
        nodes: Array.from({ length: element.getPostCount() }, (_, index) => element.nodes[index]),
      })),
    ground: () => CircuitNode.ground,
    translate: text => Locale.LS(text),
    keyOf: () => keyOf(app),
    /** Solange jemand zieht oder in einem Baustein steckt, ist die Schaltung nicht fertig. */
    isBusy: () => app.mouse.mouseDragging || app.contextStack.length > 0,
    /** Was in einem offenen Dialog getippt, aber nicht bestätigt ist. */
    finishDialog({ close }) {
      const dialog = CirSim.editDialog;
      if (!dialog) return;
      dialog.apply();
      if (close) dialog.closeDialog();
    },
    lock(locked) {
      app.menus.noEditCheckItem.setState(locked);
      app.repaint();
    },
  };
}

/**
 * Die Schaltung ohne alles, was die Simulation laufend selbst ändert, etwa die
 * Ladung der Kondensatoren. Gleich ist sie, solange niemand etwas geändert hat.
 * Wie der Vergleich, mit dem der Simulator sein Rückgängig führt.
 */
function keyOf(app) {
  ModelRegistry.clearAllDumpedFlags();
  const doc = document.implementation.createDocument(null, 'cir', null);
  const root = doc.documentElement;
  for (const element of app.elmList) {
    const node = doc.createElement(element.getXmlDumpType());
    element.dumpXml(doc, node);
    element.dumpUserState(doc, node);
    for (const name of LIVE[element.getClassName()] ?? []) node.removeAttribute(name);
    root.append(node);
  }
  const count = root.children.length;
  const { scopes, scopeCount } = app.scopeManager;
  for (const scope of scopes.slice(0, scopeCount)) scope.dumpXml(doc, root);
  // Den Massstab eines Oszilloskops passt der Simulator selbst an, solange ihn niemand festlegt.
  for (const scope of [...root.children].slice(count)) for (const plot of scope.children) if (!plot.hasAttribute('ms')) plot.removeAttribute('sc');
  for (const slider of app.adjustables) slider.dumpXml(doc, root, app);
  const dump = app.dumpCircuit();
  return UndoManager.withoutSliders(dump.slice(0, dump.indexOf('>') + 1)) + CircuitXMLSerializer.prettyPrint(doc);
}

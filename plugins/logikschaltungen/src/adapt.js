const MAIN_ONLY = {
  de: 'Einfügen und Gruppieren geht nur im Hauptschaltplan.',
  en: 'Pasting and grouping only work in the main circuit.',
  fr: 'Coller et grouper n’est possible que dans le circuit principal.',
  it: 'Incollare e raggruppare è possibile solo nel circuito principale.',
};

/** Einträge im Kontextmenü, erkannt am Symbol, denn die Beschriftung hängt an der Sprache. */
const FILES_AND_WINDOWS = ['open', 'download', 'newwindow'];
const BITS = ['inputs', 'outputs'];
const REPLACE_WITH_CLOCK = 'timer';
/** Was «Nur verdrahten» an einem Baustein übrig lässt: drehen, benennen, anzeigen. */
const KEPT_WHEN_WIRING = ['direction', 'pen', 'eye', 'xray', 'reset'];

const NO_CHANGE = { _tag: 'NoChange', isChange: false };

/** Die Art eines Bausteins; Verbindungen und Anschlüsse haben keine. */
const typeOf = drawable => drawable.jsonType?.();

const isUndoKey = event => (event.ctrlKey || event.metaKey) && ['z', 'y'].includes(event.key.toLowerCase());

const without = (items, icons) =>
  items.filter(item => !icons.includes(item.icon)).map(item => (item._tag === 'submenu' ? { ...item, items: without(item.items, icons) } : item));

/**
 * Stellt am Editor richtig, was seine Attribute nicht abdecken: Was die
 * Einstellungen ausschliessen, geht auch über Kontextmenü und Tasten nicht, und
 * jeder Schritt lässt sich einzeln rückgängig machen. Am Simulator selbst
 * ändert sich nichts, nur an diesem einen Editor.
 */
export function adaptEditor(editor, { mode, settings, locale, host, signal }) {
  const { eventMgr } = editor;
  const { undoMgr } = editor.editTools;

  if (mode === 'tryout') {
    // Eingänge schaltet nur der Zeiger; die Tasten ändern auch hier den Schaltplan.
    for (const type of ['keydown', 'keyup']) {
      host.addEventListener(type, event => isUndoKey(event) || event.stopImmediatePropagation(), { capture: true, signal });
    }
  }

  // Was der Simulator mit einer Taste ändert, hält er selbst nicht fest. Einmal
  // beim Loslassen: Eine gehaltene Taste ist ein Schritt.
  let isMovedByKey = false;
  host.addEventListener(
    'keyup',
    () => {
      if (isMovedByKey) undoMgr.takeSnapshot();
      isMovedByKey = false;
    },
    { capture: true, signal },
  );

  const { moveSelection } = eventMgr;
  eventMgr.moveSelection = (...step) => {
    const isMoved = moveSelection.apply(eventMgr, step);
    isMovedByKey ||= isMoved;
    return isMoved;
  };

  // Ein Verbindungspunkt gehört zu den Verbindungen.
  const isFixed = type => mode === 'connect' && type !== undefined && type !== 'pass';

  function adaptComponent(component) {
    const type = typeOf(component);
    if (type === undefined || Object.hasOwn(component, 'keyDown')) return;
    const { makeContextMenu, keyDown } = component;
    const fixed = isFixed(type);
    const singleBit = !settings.displays && ['in', 'out', 'pass'].includes(type);
    const icons = [...FILES_AND_WINDOWS, ...(singleBit ? BITS : []), ...(type === 'in' && !settings.memory ? [REPLACE_WITH_CLOCK] : [])];
    const keys = fixed ? ['+', '-', '*', '/'] : singleBit ? ['+', '-'] : [];

    component.makeContextMenu = () => {
      const items = without(makeContextMenu.call(component), icons).filter(item => !fixed || item._tag === 'sep' || KEPT_WHEN_WIRING.includes(item.icon));
      while (items.at(-1)?._tag === 'sep') items.pop();
      return items;
    };
    component.keyDown = event => {
      if (keys.includes(event.key)) return;
      const before = JSON.stringify(component.toJSON());
      keyDown.call(component, event);
      // Enter fragt oder öffnet etwas, und ein ersetzter Baustein ist schon festgehalten.
      if (event.key === 'Enter' || eventMgr.currentComponentUnderPointer !== component) return;
      isMovedByKey ||= JSON.stringify(component.toJSON()) !== before;
    };
  }

  // Menü und Tasten gelten immer dem Baustein unter dem Zeiger.
  const { setCurrentComponentUnderPointer } = eventMgr;
  eventMgr.setCurrentComponentUnderPointer = component => {
    if (component !== null) adaptComponent(component);
    setCurrentComponentUnderPointer.call(eventMgr, component);
  };

  const { tryDeleteDrawable } = eventMgr;
  eventMgr.tryDeleteDrawable = drawable => (isFixed(typeOf(drawable)) ? NO_CHANGE : tryDeleteDrawable.call(eventMgr, drawable));

  // Der Simulator legte beides im Hauptschaltplan ab, auch wenn gerade das Innere eines Bausteins offen ist.
  function canAdd() {
    if (mode === 'connect') return false;
    if (editor.editorRoot === editor) return true;
    editor.showMessage(MAIN_ONLY[locale.slice(0, 2)] ?? MAIN_ONLY.en);
    return false;
  }

  const { paste, makeGroupWithSelection } = editor;
  editor.paste = async () => {
    if (!canAdd()) return;
    const before = eventMgr.currentSelection;
    await paste.call(editor);
    // Eingefügtes ist danach ausgewählt.
    if (eventMgr.currentSelection !== before) undoMgr.takeSnapshot();
  };
  editor.makeGroupWithSelection = () => {
    if (eventMgr.currentSelectionEmpty() || !canAdd()) return false;
    const isDone = makeGroupWithSelection.call(editor);
    if (isDone) undoMgr.takeSnapshot();
    return isDone;
  };

  // Der Simulator öffnet einen eigenen Baustein nur, wenn dessen Kennung im
  // Menü steht. Sie fehlt dort nach dem Laden, und nach dem Umbenennen ist es eine neue.
  const { updateCustomComponentButtons } = editor;
  editor.updateCustomComponentButtons = () => {
    const { showOnly } = editor.options;
    for (const { id } of editor.factory.customDefs() ?? []) {
      if (showOnly !== undefined && !showOnly.includes(id)) showOnly.push(id);
    }
    updateCustomComponentButtons.call(editor);
  };
}

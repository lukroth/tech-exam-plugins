/**
 * Was Lernende im Simulator tun können. Geprüft wird an einer Stelle, für
 * Menüs, Werkzeugleiste, Suche und Tasten.
 */

/** Dateien, Fenster, fremde Seiten, eigene Bauteile und Vollbild gehören nicht in eine Prüfung. */
const NEVER = new Set([
  'newblankcircuit',
  ...['importfromlocalfile', 'importfromtext', 'importfromdropbox', 'exportasurl', 'exportaslocalfile', 'exportastext'],
  ...['exportaskicad', 'exportasspice', 'exportasimage', 'copypng', 'exportassvg', 'exportcsv', 'exportimage', 'recover', 'print'],
  ...['newwindow', 'save', 'saveas', 'fullscreen', 'about', 'devtools', 'shortcuts', 'other', 'modelmanager', 'createsubcircuit', 'createTest'],
  ...['LinkElm', 'AudioInputElm', 'AudioOutputElm', 'DataInputElm', 'DataRecorderElm', 'ExtVoltageElm', 'SubcircuitElm'],
]);

/** Die Bauteile der Schulphysik. */
const BASIC = new Set([
  ...['WireElm', 'RoutedWireElm', 'GroundElm', 'DCVoltageElm', 'ACVoltageElm', 'CurrentElm', 'ResistorElm', 'PotElm', 'LampElm'],
  ...['SwitchElm', 'PushSwitchElm', 'Switch2Elm', 'CapacitorElm', 'PolarCapacitorElm', 'InductorElm', 'TransformerElm', 'DiodeElm', 'LEDElm'],
  ...['LDRElm', 'ThermistorNTCElm', 'FuseElm', 'ProbeElm', 'AmmeterElm', 'OhmMeterElm', 'TextElm', 'LabeledNodeElm'],
]);

/** Was gesperrt noch geht: ansehen, anhalten, weiterlaufen lassen. */
const VIEWING = new Set(['zoomin', 'zoomout', 'zoom100', 'runstop']);

export const isViewing = item => VIEWING.has(item);

/** Damit liesse sich ablesen, was nur ein Messgerät zeigen soll. */
const REVEALING = new Set(['viewInScope', 'viewInFloatScope', 'ScopeElm', 'dcanalysis', 'WattmeterElm', 'TestPointElm', 'OutputElm']);

/** @param {string} item ein Befehl des Simulators oder die Klasse eines Bauteils, `GroundElm:1` mit seiner Spielart */
export function isAllowed(item, { parts, insight }) {
  const [name] = item.split(':');
  if (NEVER.has(name) || (!insight && (REVEALING.has(name) || name.startsWith('addToScope')))) return false;
  return parts === 'all' || !name.endsWith('Elm') || BASIC.has(name);
}

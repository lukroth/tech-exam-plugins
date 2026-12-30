import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { createHistory } from '../../../gemeinsam/plugin/verlauf.js';
import { answerOf } from './answer.js';
import { pictureOf, svg } from './drawing.js';
import { formatIp, parseIp, parseMask } from './ip.js';
import { addDevice, connect, EMPTY, MAX_DEVICES, MAX_NAME_CHARS, MAX_ROWS, removeCable, removeDevice, updateDevice } from './model.js';
import { browse, cablesOf, isHost, ping } from './network.js';
import { TEXTS } from './texts.js';

const host = document.getElementById('app');

/** Die Zeichenfläche, in eigenen Einheiten. Auf dem Bildschirm wird sie so breit wie die Seite. */
const WIDTH = 900;
const HEIGHT = 480;
const MARGIN = 45;
/** So nah muss ein Tipp sein, in Einheiten und mindestens in Pixeln. */
const REACH = 36;
const REACH_PIXELS = 26;
const CABLE_REACH_PIXELS = 14;
/** Die Schrift in Einheiten und mindestens in Pixeln. */
const FONT = 15;
const FONT_PIXELS = 11;
/** Weiter bewegt, und es war ein Ziehen. */
const DRAG_PIXELS = 6;
const ADDRESS = { maxLength: 18 };

const isValid = { ip: text => parseIp(text) !== null, mask: text => parseMask(text) !== null, name: () => true };

function start({ settings, answer, starter, locale, mode }, changed) {
  const texts = textsFor(TEXTS, locale);
  // In der Vorschau entsteht die Vorgabe erst.
  const isPreview = mode === 'preview';
  const canBuild = settings.build || isPreview;
  const givenIds = new Set(isPreview ? [] : (starter?.data?.devices ?? []).map(({ id }) => id));
  const history = createHistory(answer ?? starter?.data ?? EMPTY);
  let network = history.current;
  let locked = false;
  let tool = 'select';
  /** `{ device }` oder `{ cable }`, je mit der Nummer. */
  let selected = {};
  let cableFrom = null;
  let highlighted = [];
  let fontSize = FONT;

  const deviceOf = id => network.devices.find(device => device.id === id);

  // --- Aufbau ---

  const hint = el('p', { className: 'hint', attributes: { 'aria-live': 'polite' } });
  const tools = canBuild ? ['select', 'pc', 'server', 'switch', 'router', 'cable'] : [];
  const toolButtons = tools.map(id => el('button', { type: 'button', onclick: event => choose(id, event.detail === 0) }, texts.names[id]));
  const undoButton = el('button', { type: 'button', onclick: () => goTo(history.undo()) }, `↶ ${texts.undo}`);
  const redoButton = el('button', { type: 'button', onclick: () => goTo(history.redo()) }, `↷ ${texts.redo}`);
  const board = svg('svg', { viewBox: `0 0 ${WIDTH} ${HEIGHT}`, class: 'board', role: 'group', 'aria-label': texts.board });
  const panel = el('section', { className: 'panel' });
  const tester = el('section', { className: 'panel tester' });
  host.replaceChildren(
    el('div', { className: 'bar', attributes: { role: 'group', 'aria-label': texts.tools } }, ...toolButtons),
    el('div', { className: 'bar' }, undoButton, redoButton, hint),
    board,
    panel,
    tester,
  );

  function show(message) {
    hint.textContent = locked ? '' : message;
  }

  function hintOf() {
    if (!canBuild) return texts.hints.configure;
    if (tool === 'select') return texts.hints.select;
    if (tool === 'cable') return cableFrom === null ? texts.hints.cable : texts.hints.cableTo;
    return texts.hints.place;
  }

  function updateButtons() {
    toolButtons.forEach((button, index) => {
      button.disabled = locked;
      button.setAttribute('aria-pressed', String(tools[index] === tool));
    });
    undoButton.disabled = locked || !history.canUndo();
    redoButton.disabled = locked || !history.canRedo();
  }

  // --- Ändern ---

  /** Sofort Teil der Antwort. Ein Schritt im Verlauf wird es erst mit `settle`, etwa am Ende eines Worts. */
  function change(next) {
    network = next;
    // Ein altes Ergebnis passt nicht mehr zum Netz.
    highlighted = [];
    output.replaceChildren();
    changed();
  }

  function settle() {
    if (network !== history.current) history.add(network);
    updateButtons();
  }

  function commit(next) {
    change(next);
    settle();
    drawAll();
  }

  function goTo(step) {
    change(step);
    cableFrom = null;
    updateButtons();
    drawAll();
  }

  /** @param {boolean} isByKey mit der Tastatur gibt es keinen Punkt auf der Fläche: Das Gerät kommt an einen freien Platz. */
  function choose(id, isByKey) {
    tool = id;
    cableFrom = null;
    if (id !== 'select') selected = {};
    drawAll();
    if (isByKey && id !== 'select' && id !== 'cable') placeDevice(freeSpot());
  }

  function removeSelected() {
    if (locked || !canBuild) return;
    const { device, cable } = selected;
    if (device === undefined ? cable === undefined : givenIds.has(device)) return;
    selected = {};
    commit(device === undefined ? removeCable(network, cable) : removeDevice(network, device));
  }

  // --- Zeichnen ---

  function drawBoard() {
    const isOnWay = id => highlighted.includes(id);
    const cables = network.cables.map(({ id, of }) => {
      const [a, b] = of.map(deviceOf);
      const state = selected.cable === id ? ' selected' : isOnWay(id) ? ' way' : '';
      const label = texts.cableOf(a.name, b.name);
      const line = svg('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: `cable${state}`, tabindex: locked ? -1 : 0, role: 'button', 'aria-label': label });
      line.addEventListener('keydown', event => onKey(event, { cable: id }));
      line.dataset.key = `cable${id}`;
      return line;
    });
    const devices = network.devices.map(device => {
      const { id, type, name, x, y } = device;
      const state = selected.device === id || cableFrom === id ? ' selected' : '';
      const label = svg('text', { y: 28 + fontSize, class: 'name', 'font-size': fontSize });
      label.textContent = name;
      const address = svg('text', { y: 28 + 2.05 * fontSize, class: 'address', 'font-size': fontSize });
      address.textContent = isHost(device) ? device.ip : '';
      const group = svg(
        'g',
        {
          transform: `translate(${x} ${y})`,
          class: `spot${state}`,
          tabindex: locked ? -1 : 0,
          role: 'button',
          'aria-label': [name, device.ip].filter(Boolean).join(', '),
        },
        pictureOf(type),
        label,
        address,
      );
      group.addEventListener('keydown', event => onKey(event, { device: id }));
      group.dataset.key = `device${id}`;
      return group;
    });
    const focused = board.querySelector(':focus')?.dataset.key;
    board.replaceChildren(...cables, ...devices);
    if (focused !== undefined) board.querySelector(`[data-key="${focused}"]`)?.focus();
  }

  function field(label, value, onInput, { check = 'name', ...properties } = {}) {
    const input = el('input', { type: 'text', value: value ?? '', disabled: locked, autocomplete: 'off', spellcheck: false, ...properties });
    const mark = () => input.setAttribute('aria-invalid', String(input.value.trim() !== '' && !isValid[check](input.value)));
    input.addEventListener('input', () => {
      mark();
      onInput(input.value);
    });
    input.addEventListener('change', settle);
    mark();
    return el('label', {}, el('span', {}, label), input);
  }

  function removeButton(isAllowed, onclick) {
    return el(
      'button',
      { type: 'button', className: 'quiet', disabled: locked || !isAllowed, onclick, title: texts.remove, attributes: { 'aria-label': texts.remove } },
      '✕',
    );
  }

  /** Eine Tabelle, die wachsen kann: Routen und DNS-Einträge. */
  function rowsOf(device, key, title, columns) {
    const rows = device[key];
    const update = next => updateDevice(network, device.id, { [key]: next });
    const current = () => deviceOf(device.id)[key];
    const list = rows.map((row, index) =>
      el(
        'div',
        { className: 'row' },
        ...Object.entries(columns).map(([name, { label, ...options }]) =>
          field(
            label,
            row[name],
            value => {
              change(update(current().map((other, position) => (position === index ? { ...other, [name]: value } : other))));
              drawBoard();
            },
            options,
          ),
        ),
        removeButton(true, () => commit(update(current().filter((_, position) => position !== index)))),
      ),
    );
    const blank = Object.fromEntries(Object.keys(columns).map(name => [name, '']));
    const addButton = el(
      'button',
      { type: 'button', disabled: locked || rows.length >= MAX_ROWS, onclick: () => commit(update([...current(), blank])) },
      `+ ${texts.add}`,
    );
    return [el('h3', {}, title), ...list, addButton];
  }

  function deviceForm(device) {
    const update = (name, value) => {
      change(updateDevice(network, device.id, { [name]: value }));
      drawBoard();
    };
    const input = (name, options) => field(texts.fields[name], device[name], value => update(name, value), options);
    const parts = [];
    if (isHost(device)) {
      parts.push(
        el(
          'div',
          { className: 'row' },
          input('ip', { check: 'ip', ...ADDRESS }),
          input('mask', { check: 'mask', ...ADDRESS }),
          input('gateway', { check: 'ip', ...ADDRESS }),
          ...(settings.web ? [input('dns', { check: 'ip', ...ADDRESS })] : []),
        ),
      );
    }
    if (device.type === 'server' && settings.web) {
      const box = el('input', {
        type: 'checkbox',
        checked: device.web,
        disabled: locked,
        onchange: () => commit(updateDevice(network, device.id, { web: box.checked })),
      });
      parts.push(el('label', { className: 'check' }, box, el('span', {}, texts.fields.web)));
      parts.push(
        ...rowsOf(device, 'records', texts.records, {
          name: { label: texts.record.name, maxLength: MAX_NAME_CHARS },
          ip: { label: texts.record.ip, check: 'ip', ...ADDRESS },
        }),
      );
    }
    if (device.type === 'router') {
      const cables = cablesOf(network, device.id);
      if (cables.length === 0) parts.push(el('p', {}, texts.noCables));
      for (const { id, of } of cables) {
        const port = name =>
          field(
            texts.fields[name],
            device.ports[id]?.[name],
            value => {
              const { ports } = deviceOf(device.id);
              update('ports', { ...ports, [id]: { ip: '', mask: '', ...ports[id], [name]: value } });
            },
            { check: name, ...ADDRESS },
          );
        parts.push(el('h3', {}, texts.port(deviceOf(of.find(end => end !== device.id)).name)), el('div', { className: 'row' }, port('ip'), port('mask')));
      }
      parts.push(
        ...rowsOf(device, 'routes', texts.routes, {
          network: { label: texts.route.network, check: 'ip', ...ADDRESS },
          mask: { label: texts.route.mask, check: 'mask', ...ADDRESS },
          via: { label: texts.route.via, check: 'ip', ...ADDRESS },
        }),
      );
    }
    if (device.type === 'switch') parts.push(el('p', {}, texts.switchNote));
    // Ein vorgegebener Name steht in der Aufgabe, und nach ihm ordnet der Bewerter zu.
    const name = field(texts.fields.name, device.name, value => update('name', value), {
      maxLength: MAX_NAME_CHARS,
      disabled: locked || givenIds.has(device.id),
    });
    return [el('div', { className: 'row' }, name, ...(canBuild ? [removeButton(!givenIds.has(device.id), removeSelected)] : [])), ...parts];
  }

  /**
   * Der Fokus bleibt an seiner Stelle im Formular, auch wenn es neu entsteht.
   * Nach «+ Zeile» steht dort das erste Feld der neuen Zeile.
   */
  function drawPanel() {
    const controls = () => [...panel.querySelectorAll('input, button')];
    const focused = controls().indexOf(document.activeElement);
    fillPanel();
    if (focused >= 0) controls()[focused]?.focus();
  }

  function fillPanel() {
    const device = deviceOf(selected.device);
    const cable = network.cables.find(({ id }) => id === selected.cable);
    if (device === undefined && cable === undefined) selected = {};
    panel.hidden = device === undefined && cable === undefined;
    if (device !== undefined) panel.replaceChildren(...deviceForm(device));
    else if (cable !== undefined) {
      const name = texts.cableOf(...cable.of.map(id => deviceOf(id).name));
      panel.replaceChildren(el('div', { className: 'row' }, el('strong', {}, name), ...(canBuild ? [removeButton(true, removeSelected)] : [])));
    }
  }

  // --- Testen ---

  const fromSelect = el('select', {});
  const pingInput = el('input', { type: 'text', autocomplete: 'off', ...ADDRESS });
  const siteInput = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, maxLength: 100 });
  const output = el('ol', { className: 'output', attributes: { 'aria-live': 'polite' } });

  function explain({ reason, at, isReturn }) {
    if (settings.test !== 'explained') return [];
    return [...(isReturn ? [texts.onReturn] : []), texts.reasons[reason](at?.name)];
  }

  function report(ok, lines, way) {
    output.replaceChildren(...lines.map((line, index) => el('li', { className: index === lines.length - 1 ? (ok ? 'ok' : 'failed') : '' }, line)));
    highlighted = settings.test === 'explained' ? way : [];
    drawBoard();
  }

  function runPing() {
    const target = parseIp(pingInput.value);
    const from = deviceOf(Number(fromSelect.value));
    if (from === undefined) return;
    if (target === null) return report(false, [texts.invalid], []);
    const result = ping(network, from.id, target);
    report(result.ok, result.ok ? [texts.answered(formatIp(target))] : [...explain(result), texts.silent(formatIp(target))], result.way);
  }

  function runSite() {
    const from = deviceOf(Number(fromSelect.value));
    if (from === undefined || siteInput.value.trim() === '') return;
    const result = browse(network, from.id, siteInput.value);
    const isExplained = settings.test === 'explained';
    const steps = result.steps.map(step => texts.steps[step.type]({ ...step, ip: step.ip === undefined ? '' : formatIp(step.ip) }));
    report(result.ok, [...(isExplained ? steps : []), ...(result.ok ? [] : explain(result)), result.ok ? texts.loaded : texts.failed], result.way);
  }

  const testForm = (label, input, button, run) =>
    el(
      'form',
      {
        className: 'row',
        onsubmit: event => event.preventDefault(),
      },
      el('label', {}, el('span', {}, label), input),
      el('button', { type: 'button', onclick: run }, button),
    );
  for (const [input, run] of [
    [pingInput, runPing],
    [siteInput, runSite],
  ])
    input.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      run();
    });
  tester.append(
    el('h3', {}, texts.test),
    el('div', { className: 'row' }, el('label', {}, el('span', {}, texts.from), fromSelect)),
    testForm(texts.ping, pingInput, texts.run, runPing),
    ...(settings.web ? [testForm(texts.site, siteInput, texts.open, runSite)] : []),
    output,
  );

  function drawTester() {
    const hosts = network.devices.filter(isHost);
    tester.hidden = settings.test === 'none' || hosts.length === 0;
    const { value } = fromSelect;
    fromSelect.replaceChildren(...hosts.map(({ id, name }) => el('option', { value: id }, name)));
    if (hosts.some(({ id }) => String(id) === value)) fromSelect.value = value;
    for (const control of tester.querySelectorAll('input, select, button')) control.disabled = locked;
  }

  function drawAll() {
    drawBoard();
    drawPanel();
    drawTester();
    updateButtons();
    show(hintOf());
  }

  // --- Zeigen und Ziehen ---

  function placeOf(event) {
    const { left, top, width } = board.getBoundingClientRect();
    const unit = WIDTH / width;
    return { x: (event.clientX - left) * unit, y: (event.clientY - top) * unit, unit };
  }

  function deviceAt({ x, y, unit }) {
    const near = network.devices.map(device => ({ device, away: Math.hypot(device.x - x, device.y - y) })).sort((a, b) => a.away - b.away)[0];
    return near !== undefined && near.away <= Math.max(REACH, REACH_PIXELS * unit) ? near.device : undefined;
  }

  function cableAt({ x, y, unit }) {
    return network.cables.find(({ of }) => {
      const [a, b] = of.map(deviceOf);
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const along = Math.min(1, Math.max(0, ((x - a.x) * dx + (y - a.y) * dy) / (dx ** 2 + dy ** 2 || 1)));
      return Math.hypot(a.x + along * dx - x, a.y + along * dy - y) <= CABLE_REACH_PIXELS * unit;
    });
  }

  /** Der erste Platz im Raster, an dem noch nichts steht. */
  function freeSpot() {
    const spots = Array.from({ length: 40 }, (_, index) => ({ x: 90 + (index % 8) * 100, y: 60 + Math.floor(index / 8) * 85 }));
    return spots.find(({ x, y }) => network.devices.every(device => Math.hypot(device.x - x, device.y - y) > 80)) ?? spots[0];
  }

  const inside = (value, size) => Math.round(Math.min(Math.max(value, MARGIN), size - MARGIN - 15));

  function plug(from, to) {
    const { network: next, problem, at } = connect(network, from, to);
    cableFrom = null;
    if (problem === undefined) return commit(next);
    drawAll();
    show(problem === 'full' ? texts.hints.full(at.name) : texts.hints.double);
  }

  function select(next) {
    settle();
    selected = next;
    drawAll();
  }

  function tapDevice(id) {
    if (tool !== 'cable') return select({ device: id });
    if (cableFrom !== null && cableFrom !== id) return plug(cableFrom, id);
    cableFrom = cableFrom === null ? id : null;
    drawAll();
  }

  function tap(spot) {
    const device = deviceAt(spot);
    if (device !== undefined) return tapDevice(device.id);
    if (tool === 'cable') {
      cableFrom = null;
      return drawAll();
    }
    if (tool === 'select') return select({ cable: cableAt(spot)?.id });
    placeDevice(spot);
  }

  function placeDevice({ x, y }) {
    if (network.devices.length >= MAX_DEVICES) return show(texts.hints.many);
    const added = addDevice(network, tool, inside(x, WIDTH), inside(y, HEIGHT));
    selected = { device: added.id };
    commit(added.network);
  }

  /** Was gerade gedrückt ist: `device` bewegt sich mit, `from` zieht ein Kabel. */
  let pressed = null;
  board.addEventListener('pointerdown', event => {
    if (locked || !event.isPrimary) return;
    const place = placeOf(event);
    pressed = { pointer: event.pointerId, x: event.clientX, y: event.clientY, device: deviceAt(place), place, isDrag: false };
    board.setPointerCapture(event.pointerId);
  });
  board.addEventListener('pointermove', event => {
    if (pressed?.pointer !== event.pointerId || pressed.device === undefined) return;
    pressed.isDrag ||= Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > DRAG_PIXELS;
    if (!pressed.isDrag || tool === 'cable') return;
    const place = placeOf(event);
    const { id, x, y } = pressed.device;
    change(updateDevice(network, id, { x: inside(x + place.x - pressed.place.x, WIDTH), y: inside(y + place.y - pressed.place.y, HEIGHT) }));
    drawBoard();
  });
  board.addEventListener('pointerup', event => {
    if (pressed?.pointer !== event.pointerId) return;
    const { device, isDrag, place } = pressed;
    pressed = null;
    if (!isDrag) return tap(place);
    if (tool !== 'cable') return settle();
    const target = deviceAt(placeOf(event));
    if (target !== undefined && target.id !== device.id) plug(device.id, target.id);
  });
  board.addEventListener('pointercancel', () => {
    pressed = null;
    settle();
  });

  /** @param {{ device?: number, cable?: number }} target */
  function onKey(event, target) {
    if (locked) return;
    const { device } = target;
    const step = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[event.key];
    if (event.key === 'Enter' || event.key === ' ') {
      if (device === undefined) select(target);
      else tapDevice(device);
    } else if (step !== undefined && device !== undefined) {
      const { x, y } = deviceOf(device);
      commit(updateDevice(network, device, { x: inside(x + step[0], WIDTH), y: inside(y + step[1], HEIGHT) }));
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
      selected = target;
      removeSelected();
    } else return;
    event.preventDefault();
  }

  // In einem schmalen Fenster schrumpft die Zeichnung, die Schrift nicht unter eine lesbare Grösse.
  const observer = new ResizeObserver(() => {
    const unit = WIDTH / (board.clientWidth || WIDTH);
    const size = Math.max(FONT, FONT_PIXELS * unit);
    if (Math.abs(size - fontSize) < 0.1) return;
    fontSize = size;
    drawBoard();
  });
  observer.observe(board);

  drawAll();

  return {
    read: () => answerOf(network, locale),
    stop: () => observer.disconnect(),
    lock(value) {
      locked = value;
      pressed = null;
      cableFrom = null;
      settle();
      drawAll();
    },
  };
}

runPlugin(start);

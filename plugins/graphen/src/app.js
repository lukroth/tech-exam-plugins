import JXG from 'jsxgraph';
import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { createHistory } from '../../../gemeinsam/plugin/verlauf.js';
import { answerOf } from './answer.js';
import { intersect, shapesOf } from './geometry.js';
import { addObject, isPoint, movePoint, removeObject } from './model.js';
import { outlineOf, pixelDistance } from './outline.js';
import { TEXTS } from './texts.js';
import { toolsFor } from './tools.js';
import { viewOf } from './view.js';

const host = document.getElementById('app');

const COLORS = { free: '#1d4ed8', given: '#0f1a3a', derived: '#6b7280', line: '#0f1a3a', picked: '#c2410c', background: '#9ca3af' };
/** So nah muss ein Tipp sein, in Pixeln. */
const REACH = { mouse: 12, touch: 24 };
/** Weiter bewegt, und es war kein Tippen mehr. */
const MAX_TAP_MOVE = 10;
const MAX_HEIGHT = 640;
const MAX_OBJECTS = 300;

Object.assign(JXG.Options.text, { display: 'internal', fontSize: 16 });

function sizeOf(view, width, isTrueToScale) {
  const ratio = (view.yMax - view.yMin) / (view.xMax - view.xMin);
  if (!isTrueToScale) return { width, height: Math.min(Math.max(width * ratio, width * 0.5), width, MAX_HEIGHT) };
  // Ein Kreis soll rund sein.
  const height = Math.min(width * ratio, MAX_HEIGHT);
  return { width: height / ratio, height };
}

function start({ settings, answer, starter, locale, mode }, changed) {
  const texts = textsFor(TEXTS, locale);
  const view = viewOf(settings);
  const snap = Number(settings.snap);
  const tools = toolsFor(settings.tools);

  // In der Vorschau entsteht die Vorgabe erst, dort bleibt alles beweglich.
  const givenIds = new Set(mode === 'preview' ? [] : (starter?.data?.objects ?? []).map(({ id }) => id));
  const history = createHistory((answer ?? starter?.data)?.objects ?? []);
  let objects = history.current;
  let shapes = shapesOf(objects);
  let locked = false;
  let tool = tools[0];
  /** Was für das Werkzeug schon angetippt ist. */
  let picked = [];
  let board = null;

  // --- Bedienung ---

  const hint = el('p', { className: 'hint', attributes: { 'aria-live': 'polite' } });
  const toolButtons = tools.map(entry => el('button', { type: 'button', onclick: () => choose(entry) }, texts.names[entry.id]));
  const undoButton = el('button', { type: 'button', onclick: undo }, `↶ ${texts.undo}`);
  const redoButton = el('button', { type: 'button', onclick: () => goTo(history.redo()) }, `↷ ${texts.redo}`);
  const finishButton = el('button', { type: 'button', className: 'finish', onclick: finishCurve }, texts.finish);
  const area = el('div', { id: 'zeichnung', className: 'area', attributes: { role: 'application', 'aria-label': texts.board } });
  const notes = el('div', {});
  host.replaceChildren(
    el('div', { className: 'tools', attributes: { role: 'group', 'aria-label': texts.tools } }, ...toolButtons),
    el('div', { className: 'bar' }, undoButton, redoButton, finishButton, hint),
    area,
    notes,
  );

  function updateControls() {
    toolButtons.forEach((button, index) => {
      button.disabled = locked;
      button.setAttribute('aria-pressed', String(tools[index] === tool));
    });
    undoButton.disabled = locked || (picked.length === 0 && !history.canUndo());
    redoButton.disabled = locked || !history.canRedo();
    finishButton.hidden = tool.id !== 'curve';
    finishButton.disabled = locked || picked.length < 2;
    hint.textContent = locked ? '' : texts.hints[tool.id];
  }

  /** Was erst halb fertig ist, gehört noch nicht zur Zeichnung. */
  function dropDraft() {
    picked = [];
    objects = history.current;
  }

  function choose(entry) {
    dropDraft();
    tool = entry;
    draw();
  }

  function undo() {
    if (picked.length === 0) return goTo(history.undo());
    // Erst nur das Angefangene.
    dropDraft();
    draw();
  }

  function goTo(step) {
    picked = [];
    objects = step;
    draw();
    changed();
  }

  function commit(next) {
    picked = [];
    objects = next;
    if (history.add(objects)) changed();
    draw();
  }

  // --- Antippen ---

  const scale = () => ({ x: board.unitX, y: board.unitY });

  function nearestObject(at, reach, accepts) {
    let best = null;
    for (const object of objects) {
      const shape = shapes.get(object.id);
      if (shape === null || !accepts(object, shape)) continue;
      // Ein Punkt gewinnt gegen die Linie, auf der er liegt.
      const away = pixelDistance(outlineOf(shape, view), at, scale()) + (isPoint(object) ? 0 : reach);
      if (away <= (isPoint(object) ? reach : 2 * reach) && (best === null || away < best.away)) best = { object, away };
    }
    return best?.object ?? null;
  }

  function nearestCrossing(at, reach) {
    const lines = objects.filter(object => !isPoint(object) && shapes.get(object.id) !== null);
    let best = null;
    lines.forEach((first, index) => {
      for (const second of lines.slice(index + 1)) {
        intersect(shapes.get(first.id), shapes.get(second.id)).forEach((crossing, position) => {
          if (crossing === null) return;
          const away = pixelDistance([crossing], at, scale());
          if (away <= reach && (best === null || away < best.away))
            best = { away, object: { type: 'intersection', of: [first.id, second.id], index: position } };
        });
      }
    });
    return best?.object ?? null;
  }

  const onGrid = value => (snap > 0 ? Number((Math.round(value / snap) * snap).toFixed(6)) : Number(value.toFixed(4)));

  /** Der Punkt am angetippten Ort, notfalls ein neuer. */
  function pickPoint(at, reach) {
    const existing = nearestObject(at, reach, isPoint);
    if (existing !== null) return existing.id;
    const [x, y] = [onGrid(at.x), onGrid(at.y)];
    const same = objects.find(object => object.type === 'point' && object.x === x && object.y === y);
    if (same !== undefined) return same.id;
    const added = addObject(objects, { type: 'point', x, y });
    objects = added.objects;
    return added.id;
  }

  function tap(at, reach) {
    if (locked || tool.id === 'move' || objects.length >= MAX_OBJECTS) return;
    if (tool.id === 'remove') {
      const target = nearestObject(at, reach, () => true);
      if (target !== null) commit(removeObject(objects, target.id, id => givenIds.has(id)));
      return;
    }
    if (tool.id === 'intersection') {
      const crossing = nearestCrossing(at, reach);
      const isThere = crossing !== null && nearestObject(at, reach / 2, ({ type }) => type === 'intersection') !== null;
      if (crossing !== null && !isThere) commit(addObject(objects, crossing).objects);
      return;
    }
    const need = tool.needs === null ? 'point' : tool.needs[picked.length];
    const id =
      need === 'line' ? nearestObject(at, reach, (_, { kind }) => kind === 'line' || kind === 'segment' || kind === 'vector')?.id : pickPoint(at, reach);
    if (id === undefined || picked.at(-1) === id) return;
    if (tool.id === 'point') return commit(objects);
    picked.push(id);
    if (tool.needs !== null && picked.length === tool.needs.length) return commit(addObject(objects, { type: tool.id, of: picked }).objects);
    draw();
  }

  function finishCurve() {
    if (picked.length > 1) commit(addObject(objects, { type: 'curve', of: picked }).objects);
  }

  let pressed = null;
  area.addEventListener('pointerdown', event => {
    // Zwei Finger zeichnen nicht.
    pressed = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
  });
  area.addEventListener('pointerup', event => {
    if (pressed === null || Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > MAX_TAP_MOVE) return;
    const { left, top } = area.getBoundingClientRect();
    const at = {
      x: view.xMin + ((event.clientX - left - area.clientLeft) / area.clientWidth) * (view.xMax - view.xMin),
      y: view.yMax - ((event.clientY - top - area.clientTop) / area.clientHeight) * (view.yMax - view.yMin),
    };
    tap(at, event.pointerType === 'mouse' ? REACH.mouse : REACH.touch);
  });

  // --- Zeichnen ---

  /** Eine Linie, die sich beim Ziehen eines Punktes von selbst mitbewegt. */
  function drawLine(outline, attributes) {
    const curve = board.create('curve', [[], []], { strokeWidth: 2, highlight: false, fixed: true, layer: 5, ...attributes });
    curve.updateDataArray = function updateDataArray() {
      const points = outline();
      this.dataX = points.map(({ x }) => x);
      this.dataY = points.map(({ y }) => y);
    };
    curve.fullUpdate();
  }

  function drawObject(object) {
    const isPicked = picked.includes(object.id);
    if (!isPoint(object)) {
      drawLine(
        () => {
          const shape = shapes.get(object.id);
          return shape === null ? [] : outlineOf(shape, view);
        },
        { strokeColor: isPicked ? COLORS.picked : COLORS.line, lastArrow: object.type === 'vector' ? { type: 2, size: 7 } : false },
      );
      return;
    }
    const isFree = object.type === 'point' && !givenIds.has(object.id);
    const color = isPicked ? COLORS.picked : isFree ? COLORS.free : object.type === 'point' ? COLORS.given : COLORS.derived;
    const at = axis => () => shapes.get(object.id)?.[axis] ?? NaN;
    const point = board.create('point', isFree ? [object.x, object.y] : [at('x'), at('y')], {
      name: object.name,
      size: 4,
      color,
      highlight: false,
      showInfobox: false,
      fixed: !isFree || locked || tool.id !== 'move',
      snapToGrid: snap > 0,
      snapSizeX: snap || 1,
      snapSizeY: snap || 1,
      label: { offset: [8, 12], strokeColor: color, highlight: false },
    });
    if (!isFree) return;
    point.on('drag', () => {
      objects = movePoint(objects, object.id, onGrid(point.X()), onGrid(point.Y()));
      shapes = shapesOf(objects);
      board.update();
    });
    point.on('up', () => {
      // Erst nach dem Ereignis: Neu gezeichnet wird mit einer neuen Fläche.
      if (objects !== history.current) setTimeout(() => commit(objects));
    });
  }

  function drawGiven() {
    const unreadable = [];
    for (const term of settings.given
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean)) {
      try {
        const f = board.jc.snippet(term.replace(/^(?:y|[a-z]\(x\))\s*=/i, ''), true, 'x', true);
        if (typeof f(1) !== 'number') throw new Error('keine Zahl');
        board.create('functiongraph', [f, view.xMin, view.xMax], { strokeColor: COLORS.background, strokeWidth: 2.5, highlight: false, fixed: true, layer: 4 });
      } catch {
        unreadable.push(term);
      }
    }
    notes.replaceChildren(...unreadable.map(term => el('p', { className: 'error' }, `${texts.unreadable}: ${term}`)));
  }

  function draw() {
    shapes = shapesOf(objects);
    if (board !== null) JXG.JSXGraph.freeBoard(board);
    const { width, height } = sizeOf(view, host.clientWidth, settings.tools !== 'graphs');
    Object.assign(area.style, { width: `${width}px`, height: `${height}px` });
    const axis = { strokeColor: '#4b5563', ticks: { strokeColor: '#d1d5db', minorTicks: 0, majorHeight: -1, label: { fontSize: 14 } }, highlight: false };
    board = JXG.JSXGraph.initBoard(area.id, {
      boundingbox: [view.xMin, view.yMax, view.xMax, view.yMin],
      axis: settings.axes,
      defaultAxes: { x: axis, y: axis },
      keepAspectRatio: false,
      showCopyright: false,
      showLogo: false,
      showNavigation: false,
      pan: { enabled: false },
      zoom: { enabled: false, wheel: false, pinch: false },
      keyboard: { enabled: false },
      resize: { enabled: false },
    });
    board.suspendUpdate();
    drawGiven();
    objects.filter(object => !isPoint(object)).forEach(drawObject);
    if (tool.id === 'curve' && picked.length > 1) {
      drawLine(() => outlineOf({ kind: 'curve', points: picked.map(id => shapes.get(id)) }, view), { strokeColor: COLORS.picked });
    }
    objects.filter(isPoint).forEach(drawObject);
    board.unsuspendUpdate();
    updateControls();
  }

  let width = host.clientWidth;
  const observer = new ResizeObserver(() => {
    if (host.clientWidth === width) return;
    width = host.clientWidth;
    draw();
  });
  observer.observe(host);
  draw();

  return {
    read: () => answerOf(history.current, locale),
    lock(value) {
      locked = value;
      if (locked) dropDraft();
      draw();
    },
    stop() {
      observer.disconnect();
      JXG.JSXGraph.freeBoard(board);
    },
  };
}

runPlugin(start);

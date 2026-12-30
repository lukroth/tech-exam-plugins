import JXG from 'jsxgraph';
import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { createHistory } from '../../../gemeinsam/plugin/verlauf.js';
import { answerOf } from './answer.js';
import { readFunction } from './function.js';
import { intersect, shapesOf } from './geometry.js';
import { addObject, isPoint, movePoint, removeObject } from './model.js';
import { outlineOf, pixelDistance } from './outline.js';
import { TEXTS } from './texts.js';
import { ticksOf } from './ticks.js';
import { toolsFor } from './tools.js';
import { viewOf } from './view.js';

const host = document.getElementById('app');

const COLORS = {
  free: '#1d4ed8',
  given: '#0f1a3a',
  derived: '#6b7280',
  line: '#0f1a3a',
  picked: '#c2410c',
  background: '#9ca3af',
  axis: '#4b5563',
  grid: '#e5e7eb',
};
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
  /** Hat der letzte Tipp etwas gezeichnet oder nur etwas ausgewählt? */
  let hasDrawn = false;
  /** Die Kurve von Hand, die jeder Tipp verlängert. */
  let openCurve = null;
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
    finishButton.disabled = locked || openCurve === null;
    hint.textContent = locked ? '' : texts.hints[tool.id];
  }

  function release() {
    picked = [];
    openCurve = null;
  }

  function choose(entry) {
    release();
    tool = entry;
    draw();
  }

  function undo() {
    // Eine blosse Auswahl hebt es nur auf.
    if (picked.length > 0 && !hasDrawn) {
      release();
      return draw();
    }
    goTo(history.undo());
  }

  function goTo(step) {
    objects = step;
    const curve = objects.find(({ id }) => id === openCurve);
    if (curve === undefined) release();
    else picked = curve.of;
    draw();
    changed();
  }

  /** Alles, was zu sehen ist, gehört sofort zur Antwort, auch eine Verschiebung mitten im Ziehen. */
  function commit(next) {
    objects = next;
    hasDrawn = history.add(objects);
    if (hasDrawn) changed();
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
    const [x, y] = [onGrid(at.x), onGrid(at.y)];
    // Mit Einrasten gewinnt, was näher liegt: der vorhandene Punkt oder der Ort auf dem Gitter.
    const near = snap > 0 ? Math.min(reach, pixelDistance([{ x, y }], at, scale()) + 0.5) : reach;
    const existing = nearestObject(at, near, isPoint);
    return existing === null ? addObject(objects, { type: 'point', x, y }) : { objects, id: existing.id };
  }

  const isLinear = (_, { kind }) => kind === 'line' || kind === 'segment' || kind === 'vector';

  function tap(at, reach) {
    if (locked || tool.id === 'move' || objects.length >= MAX_OBJECTS) return;
    if (tool.id === 'remove') {
      const target = nearestObject(at, reach, () => true);
      if (target !== null) commit(removeObject(objects, target.id, id => givenIds.has(id)));
    } else if (tool.id === 'intersection') {
      const crossing = nearestCrossing(at, reach);
      const isThere = crossing !== null && nearestObject(at, reach / 2, ({ type }) => type === 'intersection') !== null;
      if (crossing !== null && !isThere) commit(addObject(objects, crossing).objects);
    } else if (tool.needs === null) extendCurve(pickPoint(at, reach));
    else if (tool.needs[picked.length] === 'line') {
      const target = nearestObject(at, reach, isLinear);
      if (target !== null) pick({ objects, id: target.id });
    } else pick(pickPoint(at, reach));
    draw();
  }

  function pick(target) {
    if (picked.at(-1) === target.id) return;
    picked = [...picked, target.id];
    const isDone = picked.length === tool.needs.length;
    commit(isDone && tool.id !== 'point' ? addObject(target.objects, { type: tool.id, of: picked }).objects : target.objects);
    if (isDone) release();
  }

  /** Ab dem zweiten Punkt steht die Kurve da, jeder weitere verlängert sie. */
  function extendCurve(target) {
    if (picked.at(-1) === target.id) return;
    picked = [...picked, target.id];
    if (picked.length < 2) return commit(target.objects);
    if (openCurve === null) {
      const added = addObject(target.objects, { type: 'curve', of: picked });
      openCurve = added.id;
      return commit(added.objects);
    }
    // Hinter ihre Punkte: Jedes Objekt steht nach denen, auf denen es beruht.
    const curve = target.objects.find(({ id }) => id === openCurve);
    commit([...target.objects.filter(object => object !== curve), { ...curve, of: picked }]);
  }

  function finishCurve() {
    release();
    draw();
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
      changed();
    });
    point.on('up', settle);
  }

  /** Gitter, Achsen und Zahlen. Liegt eine Achse ausserhalb, stehen ihre Zahlen am Rand: Sonst wäre das Gitter nicht lesbar. */
  function drawAxes(width, height) {
    const { xMin, xMax, yMin, yMax } = view;
    const ticks = { x: ticksOf(xMin, xMax, width), y: ticksOf(yMin, yMax, height) };
    const gap = { x: NaN, y: NaN };
    const vertical = x => [{ x, y: yMin }, { x, y: yMax }, gap];
    const horizontal = y => [{ x: xMin, y }, { x: xMax, y }, gap];
    drawLine(() => [...ticks.x.flatMap(vertical), ...ticks.y.flatMap(horizontal)], { strokeColor: COLORS.grid, strokeWidth: 1, layer: 1 });
    const axis = { strokeColor: COLORS.axis, strokeWidth: 1.5, layer: 2, lastArrow: { type: 2, size: 7 } };
    if (yMin <= 0 && yMax >= 0) drawLine(() => horizontal(0).slice(0, 2), axis);
    if (xMin <= 0 && xMax >= 0) drawLine(() => vertical(0).slice(0, 2), axis);

    // Die Zahlen stehen unter und links der Achse, am Rand aber innerhalb.
    const [unitX, unitY] = [(xMax - xMin) / width, (yMax - yMin) / height];
    const isLow = -yMin < 22 * unitY;
    const isLeft = -xMin < 40 * unitX;
    const baseX = Math.min(Math.max(0, xMin), xMax);
    const baseY = Math.min(Math.max(0, yMin), yMax);
    const number = (x, y, value, anchors) =>
      board.create('text', [x, y, String(value).replace('-', '−')], {
        fontSize: 14,
        strokeColor: COLORS.axis,
        fixed: true,
        highlight: false,
        layer: 3,
        ...anchors,
      });
    // Die Null steht einmal, und nichts klebt in einer Ecke.
    const isClear = (value, min, max, unit) => value !== 0 && value - min > 12 * unit && max - value > 12 * unit;
    for (const x of ticks.x.filter(value => isClear(value, xMin, xMax, unitX)))
      number(x, baseY + (isLow ? 4 : -4) * unitY, x, { anchorX: 'middle', anchorY: isLow ? 'bottom' : 'top' });
    for (const y of ticks.y.filter(value => isClear(value, yMin, yMax, unitY)))
      number(baseX + (isLeft ? 5 : -5) * unitX, y, y, { anchorX: isLeft ? 'left' : 'right', anchorY: 'middle' });
  }

  /** Ein Zug am Punkt ist ein einziger Schritt. */
  function settle() {
    if (objects === history.current) return;
    commit(objects);
    updateControls();
  }

  function drawGiven() {
    const unreadable = [];
    for (const term of settings.given
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean)) {
      try {
        const f = readFunction(term);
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
    const { width, height } = sizeOf(view, notes.clientWidth, settings.tools !== 'graphs');
    Object.assign(area.style, { width: `${width}px`, height: `${height}px` });
    board = JXG.JSXGraph.initBoard(area.id, {
      boundingbox: [view.xMin, view.yMax, view.xMax, view.yMin],
      axis: false,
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
    if (settings.axes) drawAxes(width, height);
    drawGiven();
    objects.filter(object => !isPoint(object)).forEach(drawObject);
    objects.filter(isPoint).forEach(drawObject);
    board.unsuspendUpdate();
    updateControls();
  }

  let width = notes.clientWidth;
  const observer = new ResizeObserver(() => {
    if (notes.clientWidth === width) return;
    width = notes.clientWidth;
    settle();
    draw();
  });
  observer.observe(notes);
  draw();

  return {
    read: () => answerOf(objects, locale),
    lock(value) {
      locked = value;
      if (locked) {
        settle();
        release();
      }
      draw();
    },
    stop() {
      observer.disconnect();
      JXG.JSXGraph.freeBoard(board);
    },
  };
}

runPlugin(start);

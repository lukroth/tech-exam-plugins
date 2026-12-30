/* Gebaut mit bauen.mjs. Hier nichts von Hand ändern. */
var grader = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // grade.js
  var grade_exports = {};
  __export(grade_exports, {
    grade: () => grade
  });

  // geometry.js
  var EPSILON = 1e-9;
  var point = (x, y) => ({ kind: "point", x, y });
  var distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function line(from, dx, dy) {
    const length = Math.hypot(dx, dy);
    return length < EPSILON ? null : { kind: "line", x: from.x, y: from.y, dx: dx / length, dy: dy / length };
  }
  var middle = (a, b) => point((a.x + b.x) / 2, (a.y + b.y) / 2);
  var SHAPES = {
    midpoint: ([a, b]) => middle(a, b),
    line: ([a, b]) => line(a, b.x - a.x, b.y - a.y),
    segment: ([from, to]) => distance(from, to) < EPSILON ? null : { kind: "segment", from, to },
    vector: ([from, to]) => distance(from, to) < EPSILON ? null : { kind: "vector", from, to },
    circle: ([center, edge]) => circle(center, distance(center, edge)),
    compass: ([a, b, center]) => circle(center, distance(a, b)),
    bisector: ([a, b]) => line(middle(a, b), a.y - b.y, b.x - a.x),
    angleBisector: ([a, vertex, b]) => bisectAngle(a, vertex, b),
    parallel: ([direction, through]) => alongside(direction, through, false),
    perpendicular: ([direction, through]) => alongside(direction, through, true),
    parabola: ([vertex, other]) => {
      const width = other.x - vertex.x;
      if (Math.abs(width) < EPSILON) return null;
      const a = (other.y - vertex.y) / width ** 2;
      return { kind: "graph", f: (x) => a * (x - vertex.x) ** 2 + vertex.y };
    },
    sine: ([start, top]) => {
      const quarter = top.x - start.x;
      if (Math.abs(quarter) < EPSILON) return null;
      return { kind: "graph", f: (x) => start.y + (top.y - start.y) * Math.sin((x - start.x) / quarter * (Math.PI / 2)) };
    },
    exponential: ([a, b]) => {
      if (Math.abs(b.x - a.x) < EPSILON || a.y * b.y <= 0) return null;
      return { kind: "graph", f: (x) => a.y * (b.y / a.y) ** ((x - a.x) / (b.x - a.x)) };
    },
    curve: (points) => ({ kind: "curve", points })
  };
  function circle(center, r) {
    return r < EPSILON ? null : { kind: "circle", x: center.x, y: center.y, r };
  }
  function carrier(shape) {
    if (shape.kind === "line") return shape;
    if (shape.kind === "segment" || shape.kind === "vector") return line(shape.from, shape.to.x - shape.from.x, shape.to.y - shape.from.y);
    return null;
  }
  function alongside(direction, through, turned) {
    const along = carrier(direction);
    if (along === null) return null;
    return turned ? line(through, -along.dy, along.dx) : line(through, along.dx, along.dy);
  }
  function bisectAngle(a, vertex, b) {
    const [first, second] = [a, b].map((end) => line(vertex, end.x - vertex.x, end.y - vertex.y));
    if (first === null || second === null) return null;
    const [dx, dy] = [first.dx + second.dx, first.dy + second.dy];
    return Math.hypot(dx, dy) < EPSILON ? line(vertex, -first.dy, first.dx) : line(vertex, dx, dy);
  }
  function covers(shape, { x, y }) {
    if (shape.kind !== "segment" && shape.kind !== "vector") return true;
    const length = distance(shape.from, shape.to);
    return distance(shape.from, { x, y }) + distance(shape.to, { x, y }) < length + 1e-6;
  }
  function intersect(a, b) {
    const [first, second] = [carrier(a), carrier(b)];
    let found = [];
    if (first !== null && second !== null) found = crossLines(first, second);
    else if (first !== null && b.kind === "circle") found = crossCircle(first, b);
    else if (second !== null && a.kind === "circle") found = crossCircle(second, a);
    else if (a.kind === "circle" && b.kind === "circle") found = crossCircles(a, b);
    return found.map((at) => covers(a, at) && covers(b, at) ? at : null);
  }
  function crossLines(a, b) {
    const determinant = a.dx * b.dy - a.dy * b.dx;
    if (Math.abs(determinant) < EPSILON) return [];
    const along = ((b.x - a.x) * b.dy - (b.y - a.y) * b.dx) / determinant;
    return [point(a.x + along * a.dx, a.y + along * a.dy)];
  }
  function crossCircle(along, { x, y, r }) {
    const foot = (x - along.x) * along.dx + (y - along.y) * along.dy;
    const nearest = point(along.x + foot * along.dx, along.y + foot * along.dy);
    const rest = r ** 2 - distance(nearest, { x, y }) ** 2;
    if (rest < -1e-9 * r ** 2) return [];
    const half = Math.sqrt(Math.max(0, rest));
    return [-half, half].map((step) => point(nearest.x + step * along.dx, nearest.y + step * along.dy));
  }
  function crossCircles(a, b) {
    const apart = distance(a, b);
    if (apart < EPSILON) return [];
    const along = (apart ** 2 + a.r ** 2 - b.r ** 2) / (2 * apart);
    const [dx, dy] = [(b.x - a.x) / apart, (b.y - a.y) / apart];
    const chord = line({ x: a.x + along * dx, y: a.y + along * dy }, -dy, dx);
    return crossCircle(chord, a);
  }
  function shapesOf(objects) {
    const shapes = /* @__PURE__ */ new Map();
    for (const object of objects) {
      const of = (object.of ?? []).map((id) => shapes.get(id) ?? null);
      if (object.type === "point") shapes.set(object.id, point(object.x, object.y));
      else if (of.includes(null)) shapes.set(object.id, null);
      else if (object.type === "intersection") shapes.set(object.id, intersect(...of)[object.index] ?? null);
      else shapes.set(object.id, SHAPES[object.type](of));
    }
    return shapes;
  }
  function distanceTo(shape, at) {
    switch (shape.kind) {
      case "point":
        return distance(shape, at);
      case "line":
        return Math.abs((at.x - shape.x) * shape.dy - (at.y - shape.y) * shape.dx);
      case "segment":
      case "vector": {
        const along = carrier(shape);
        const step = (at.x - along.x) * along.dx + (at.y - along.y) * along.dy;
        const on = Math.min(Math.max(step, 0), distance(shape.from, shape.to));
        return distance({ x: along.x + on * along.dx, y: along.y + on * along.dy }, at);
      }
      case "circle":
        return Math.abs(distance(shape, at) - shape.r);
      default:
        return Infinity;
    }
  }

  // compare.js
  var SAMPLES = 100;
  function resultsOf(objects) {
    const used = new Set(objects.flatMap(({ of = [] }) => of));
    const shapes = shapesOf(objects);
    return objects.map(({ id }) => ({ id, shape: shapes.get(id) })).filter(({ id, shape }) => shape !== null && !(shape.kind === "point" && used.has(id))).map(({ shape }) => shape);
  }
  function visibleEnds(line2, { xMin, xMax, yMin, yMax }) {
    const ends = [];
    if (Math.abs(line2.dx) > 1e-9) ends.push(...[xMin, xMax].map((x) => ({ x, y: line2.y + (x - line2.x) / line2.dx * line2.dy })));
    if (Math.abs(line2.dy) > 1e-9) ends.push(...[yMin, yMax].map((y) => ({ x: line2.x + (y - line2.y) / line2.dy * line2.dx, y })));
    const isInside = ({ x, y }) => x >= xMin - 1e-9 && x <= xMax + 1e-9 && y >= yMin - 1e-9 && y <= yMax + 1e-9;
    return ends.filter(isInside);
  }
  function sameGraph(mine, goal, { xMin, xMax, yMin, yMax }, tolerance) {
    let visible = 0;
    for (let index = 0; index <= SAMPLES; index += 1) {
      const x = xMin + (xMax - xMin) * index / SAMPLES;
      const [a, b] = [mine.f(x), goal.f(x)];
      const isVisible = (y) => y >= yMin && y <= yMax;
      if (!isVisible(a) && !isVisible(b)) continue;
      visible += 1;
      if (Math.abs(a - b) > tolerance) return false;
    }
    return visible > 2;
  }
  function sameShape(mine, goal, view, tolerance) {
    if (mine.kind !== goal.kind) return false;
    const near = (a, b) => distanceTo({ ...a, kind: "point" }, b) <= tolerance;
    switch (goal.kind) {
      case "point":
        return near(mine, goal);
      case "line": {
        const ends = visibleEnds(goal, view);
        return ends.length > 1 && ends.every((end) => distanceTo(mine, end) <= tolerance);
      }
      case "segment":
        return near(mine.from, goal.from) && near(mine.to, goal.to) || near(mine.from, goal.to) && near(mine.to, goal.from);
      case "vector":
        return near(mine.from, goal.from) && near(mine.to, goal.to);
      case "circle":
        return near(mine, goal) && Math.abs(mine.r - goal.r) <= tolerance;
      case "graph":
        return sameGraph(mine, goal, view, tolerance);
      default:
        return false;
    }
  }
  function sameDrawing(mine, goal, view, tolerance) {
    const [open, expected] = [resultsOf(mine), resultsOf(goal)];
    if (expected.length === 0 || open.length !== expected.length) return false;
    const slack = tolerance + 1e-6;
    return expected.every((shape) => {
      const index = open.findIndex((other) => sameShape(other, shape, view, slack));
      if (index >= 0) open.splice(index, 1);
      return index >= 0;
    });
  }

  // view.js
  function viewOf({ xMin, xMax, yMin, yMax }) {
    const [left, right] = xMin < xMax ? [xMin, xMax] : [Math.min(xMin, xMax) - 1, Math.max(xMin, xMax) + 1];
    const [bottom, top] = yMin < yMax ? [yMin, yMax] : [Math.min(yMin, yMax) - 1, Math.max(yMin, yMax) + 1];
    return { xMin: left, xMax: right, yMin: bottom, yMax: top };
  }

  // grade.js
  function grade(seed, answer, params, maxPoints) {
    if (answer === null) return { points: 0 };
    const { key, settings } = params;
    if (settings.grading !== "auto" || key === null) return { manual: true };
    return sameDrawing(answer.objects, key.objects, viewOf(settings), settings.tolerance) ? { points: maxPoints } : { manual: true };
  }
  return __toCommonJS(grade_exports);
})();
function grade(seed, answer, params, maxPoints) {
  return grader.grade(seed, answer, params, maxPoints);
}

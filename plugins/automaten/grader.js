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

  // machine.js
  function alphabetOf({ transitions, requiredAlphabet = [] }) {
    return new Set([...requiredAlphabet, ...transitions.flatMap(({ rules }) => rules.map(({ read }) => read))].filter((symbol) => symbol !== ""));
  }
  function isDeterministic({ states, transitions }) {
    const seen = /* @__PURE__ */ new Set();
    for (const { from, rules } of transitions) {
      for (const { read } of rules) {
        const key = JSON.stringify([from, read]);
        if (read === "" || seen.has(key)) return false;
        seen.add(key);
      }
    }
    return states.filter(({ initial }) => initial).length === 1;
  }
  function isComplete(machine, alphabet) {
    return machine.states.every(({ id }) => {
      const read = new Set(machine.transitions.filter(({ from }) => from === id).flatMap(({ rules }) => rules.map((rule) => rule.read)));
      return [...alphabet].every((symbol) => read.has(symbol));
    });
  }

  // compare.js
  var MAX_PAIRS = 2e3;
  function runner({ states, transitions }) {
    const outgoing = new Map(states.map(({ id }) => [id, []]));
    for (const { from, to, rules } of transitions) for (const { read } of rules) outgoing.get(from).push([read, to]);
    const final = new Set(states.filter((state) => state.final).map(({ id }) => id));
    function close(ids) {
      const reached = new Set(ids);
      for (const id of reached) for (const [read, to] of outgoing.get(id)) if (read === "") reached.add(to);
      return [...reached].sort((a, b) => a - b);
    }
    return {
      start: close(states.filter(({ initial }) => initial).map(({ id }) => id)),
      step: (ids, symbol) => close(ids.flatMap((id) => outgoing.get(id).flatMap(([read, to]) => read === symbol ? [to] : []))),
      accepts: (ids) => ids.some((id) => final.has(id))
    };
  }
  function sameLanguage(mine, goal) {
    const [a, b] = [runner(mine), runner(goal)];
    const alphabet = [.../* @__PURE__ */ new Set([...alphabetOf(mine), ...alphabetOf(goal)])];
    const keyOf = (left, right) => `${left}|${right}`;
    const pairs = [[a.start, b.start]];
    const seen = /* @__PURE__ */ new Set([keyOf(a.start, b.start)]);
    for (const [left, right] of pairs) {
      if (a.accepts(left) !== b.accepts(right)) return false;
      for (const symbol of alphabet) {
        const next = [a.step(left, symbol), b.step(right, symbol)];
        const key = keyOf(...next);
        if (seen.has(key)) continue;
        if (pairs.length === MAX_PAIRS) return null;
        seen.add(key);
        pairs.push(next);
      }
    }
    return true;
  }

  // grade.js
  function grade(seed, answer, params, maxPoints) {
    if (answer === null) return { points: 0 };
    const { key, settings } = params;
    if (key === null || settings.type === "pda" || answer.type !== settings.type || key.type !== settings.type) return { manual: true };
    if (settings.type === "dfa" && !isDeterministic(answer)) return { manual: true };
    const alphabet = alphabetOf(key);
    if (settings.type === "dfa" && isComplete(key, alphabet) && !isComplete(answer, alphabet)) return { manual: true };
    if (settings.small && answer.states.length > key.states.length) return { manual: true };
    return sameLanguage(answer, key) === true ? { points: maxPoints } : { manual: true };
  }
  return __toCommonJS(grade_exports);
})();
function grade(seed, answer, params, maxPoints) {
  return grader.grade(seed, answer, params, maxPoints);
}

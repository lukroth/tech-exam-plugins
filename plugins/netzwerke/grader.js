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

  // ip.js
  function parseIp(text) {
    const parts = String(text ?? "").trim().split(".");
    if (parts.length !== 4 || !parts.every((part) => /^(?:0|[1-9]\d{0,2})$/.test(part) && Number(part) <= 255)) return null;
    return parts.reduce((total, part) => total * 256 + Number(part), 0);
  }
  function parseMask(text) {
    const [, length] = /^\/?(\d{1,2})$/.exec(String(text ?? "").trim()) ?? [];
    if (length !== void 0) return Number(length) <= 32 ? Number(length) : null;
    const mask = parseIp(text);
    if (mask === null) return null;
    const bits = mask.toString(2).padStart(32, "0");
    return /^1*0*$/.test(bits) ? bits.replaceAll("0", "").length : null;
  }
  var networkOf = (ip, prefix) => ip - ip % 2 ** (32 - prefix);
  var isInNetwork = (ip, network, prefix) => networkOf(ip, prefix) === networkOf(network, prefix);
  function isHostAddress(ip, prefix) {
    const first = Math.floor(ip / 2 ** 24);
    if (prefix === 0 || first === 0 || first === 127 || first >= 224) return false;
    if (prefix >= 31) return true;
    const network = networkOf(ip, prefix);
    return ip !== network && ip !== network + 2 ** (32 - prefix) - 1;
  }

  // network.js
  var MAX_HOPS = 32;
  var isHost = ({ type }) => type === "pc" || type === "server";
  var otherEnd = ({ of: [a, b] }, id) => a === id ? b : a;
  var plans = /* @__PURE__ */ new WeakMap();
  function planOf(network) {
    if (!plans.has(network)) {
      const cables = new Map(network.devices.map(({ id }) => [id, []]));
      for (const cable of network.cables) for (const id of cable.of) cables.get(id).push(cable);
      const plan = { devices: new Map(network.devices.map((device) => [device.id, device])), cables, receivers: /* @__PURE__ */ new Map(), pings: /* @__PURE__ */ new Map() };
      plan.ports = new Map(network.devices.map((device) => [device.id, readPorts(device, cables.get(device.id))]));
      plan.routes = new Map(network.devices.map((device) => [device.id, readRoutes(device)]));
      plan.records = new Map(network.devices.map(({ id, records = [] }) => [id, new Map(records.map(({ name, ip }) => [dnsName(name), parseIp(ip)]).reverse())]));
      plans.set(network, plan);
    }
    return plans.get(network);
  }
  var cablesOf = (network, id) => planOf(network).cables.get(id);
  var deviceOf = (network, id) => planOf(network).devices.get(id);
  var portsOf = (network, { id }) => planOf(network).ports.get(id);
  function readPorts(device, cables) {
    if (device.type === "switch") return [];
    return cables.map((cable) => {
      const { ip, mask } = isHost(device) ? device : device.ports[cable.id] ?? {};
      return { device, cable, ip: parseIp(ip), prefix: parseMask(mask) };
    }).filter(({ ip, prefix }) => ip !== null && prefix !== null && isHostAddress(ip, prefix));
  }
  function readRoutes(device) {
    const table = isHost(device) ? [{ network: "0.0.0.0", mask: "0.0.0.0", via: device.gateway }] : device.routes ?? [];
    return table.map(({ network, mask, via }) => ({ address: parseIp(network), prefix: parseMask(mask), next: parseIp(via) })).filter(({ address, prefix, next }) => address !== null && prefix !== null && next !== null);
  }
  function receiversOf(network, port) {
    const { receivers } = planOf(network);
    if (!receivers.has(port)) receivers.set(port, findReceivers(network, port));
    return receivers.get(port);
  }
  function findReceivers(network, port) {
    const found = [];
    const seen = /* @__PURE__ */ new Set([port.cable.id]);
    const queue = [{ cable: port.cable, to: otherEnd(port.cable, port.device.id), way: [port.cable.id] }];
    for (const { cable, to, way } of queue) {
      const device = deviceOf(network, to);
      if (device.type !== "switch") {
        const target = portsOf(network, device).find((other) => other.cable === cable);
        if (target !== void 0) found.push({ ...target, way });
        continue;
      }
      for (const next of cablesOf(network, to)) {
        if (seen.has(next.id)) continue;
        seen.add(next.id);
        queue.push({ cable: next, to: otherEnd(next, to), way: [...way, next.id] });
      }
    }
    return found;
  }
  function chooseRoute(ports, routes, target) {
    const directTo = (next) => ports.filter(({ ip, prefix }) => isInNetwork(next, ip, prefix)).sort((a, b) => b.prefix - a.prefix);
    const direct = directTo(target).map((port) => ({ port, prefix: port.prefix, next: target }));
    const routed = routes.flatMap(({ address, prefix, next }) => {
      if (!isInNetwork(target, address, prefix)) return [];
      const [port] = directTo(next);
      return port === void 0 ? [] : [{ port, prefix: prefix - 0.5, next }];
    });
    return [...direct, ...routed].sort((a, b) => b.prefix - a.prefix)[0];
  }
  function send(network, from, target) {
    const way = [];
    let source = null;
    let device = from;
    for (let hop = 0; hop < MAX_HOPS; hop += 1) {
      const ports = portsOf(network, device);
      if (ports.some(({ ip }) => ip === target)) return { ok: true, device, way, source: source ?? target };
      const fail = (reason) => ({ ok: false, reason, at: device, way });
      if (hop > 0 && device.type !== "router") return fail("noForward");
      if (ports.length === 0) return fail("noAddress");
      const route = chooseRoute(ports, planOf(network).routes.get(device.id), target);
      if (route === void 0) return fail("noRoute");
      source ??= route.port.ip;
      const receivers = receiversOf(network, route.port).filter(({ ip }) => ip === route.next);
      if (receivers.length === 0) return fail("noReceiver");
      if (receivers.length > 1 || route.port.ip === route.next) return fail("duplicate");
      way.push(...receivers[0].way);
      device = receivers[0].device;
    }
    return { ok: false, reason: "loop", at: device, way };
  }
  function ping(network, fromId, target) {
    const { pings } = planOf(network);
    const key = `${fromId} ${target}`;
    if (!pings.has(key)) pings.set(key, findAnswer(network, fromId, target));
    return pings.get(key);
  }
  function findAnswer(network, fromId, target) {
    const from = deviceOf(network, fromId);
    const there = send(network, from, target);
    if (!there.ok) return there;
    const back = send(network, there.device, there.source);
    if (!back.ok) return { ...back, isReturn: true };
    if (back.device !== from) return { ok: false, reason: "duplicate", at: back.device, way: there.way, isReturn: true };
    return there;
  }
  var dnsName = (name) => name.trim().toLowerCase().replace(/\.$/, "");
  var hostName = (address) => dnsName(
    address.trim().replace(/^https?:\/\//i, "").replace(/[/:].*$/, "")
  );
  function browse(network, fromId, address) {
    const from = deviceOf(network, fromId);
    const name = hostName(address);
    const steps = [];
    const fail = (reason, result2 = {}) => ({ ok: false, reason, at: result2.at, way: result2.way ?? [], isReturn: result2.isReturn, steps });
    let target = parseIp(name);
    if (target === null) {
      const server = parseIp(from.dns);
      if (server === null) return fail("noDns");
      steps.push({ type: "dnsQuery", name, ip: server });
      const result2 = ping(network, fromId, server);
      if (!result2.ok) return fail(result2.reason, result2);
      const records = planOf(network).records.get(result2.device.id);
      if (records.size === 0) return fail("notDns", result2);
      target = records.get(name) ?? null;
      if (target === null) return fail("unknownName", result2);
      steps.push({ type: "dnsAnswer", name, ip: target });
    }
    steps.push({ type: "connect", ip: target });
    const result = ping(network, fromId, target);
    if (!result.ok) return fail(result.reason, result);
    if (!result.device.web) return fail("noWeb", result);
    steps.push({ type: "connected", ip: target }, { type: "request", name }, { type: "response" });
    return { ok: true, way: result.way, steps };
  }

  // grade.js
  var TYPES = ["pc", "server", "switch", "router"];
  var ROUNDS = 8;
  var nameOf = ({ name }) => name.trim().toLowerCase();
  function pairHosts(mine, goal) {
    if (TYPES.some((type) => [mine, goal].map(({ devices }) => devices.filter((device) => device.type === type).length).reduce((a, b) => a - b) !== 0)) return null;
    const pairs = goal.devices.filter(isHost).map((host) => [mine.devices.filter((other) => other.type === host.type && nameOf(other) === nameOf(host)), host]);
    return pairs.every(([found]) => found.length === 1) && new Set(pairs.map(([[found]]) => found)).size === pairs.length ? pairs.map(([[found], host]) => [found, host]) : null;
  }
  function networkText({ ip, mask } = {}) {
    const [address, prefix] = [parseIp(ip), parseMask(mask)];
    return address === null || prefix === null ? "" : `${networkOf(address, prefix)}/${prefix}`;
  }
  function wiringOf(network, hosts, colors, withNetworks) {
    const numberOf = (text) => {
      if (!colors.has(text)) colors.set(text, colors.size);
      return colors.get(text);
    };
    const addressesOf = (device) => withNetworks ? [device.type === "router" ? cablesOf(network, device.id).map(({ id }) => networkText(device.ports[id])) : [networkText(device)]].flat().sort() : [];
    let current = new Map(network.devices.map((device) => [device.id, numberOf([device.type, hosts.indexOf(device), ...addressesOf(device)].join())]));
    for (let round = 0; round < ROUNDS; round += 1) {
      const neighbours = (id) => cablesOf(network, id).map(({ of }) => current.get(of.find((end) => end !== id)));
      current = new Map([...current].map(([id, color]) => [id, numberOf([color, ...neighbours(id).sort((a, b) => a - b)].join())]));
    }
    return [...current.values()].sort((a, b) => a - b).join();
  }
  var behaviourOf = (network, hosts, names) => hosts.flatMap((from) => [
    ...hosts.map((to) => {
      const target = parseIp(to.ip);
      return target !== null && ping(network, from.id, target).device === to;
    }),
    ...names.map((name) => browse(network, from.id, name).ok)
  ]).join();
  function grade(seed, answer, params, maxPoints) {
    if (answer === null) return { points: 0 };
    const { key, settings } = params;
    if (key === null || settings.grading === "manual") return { manual: true };
    const pairs = pairHosts(answer, key);
    if (pairs === null) return { manual: true };
    const [mine, goal] = [pairs.map(([found]) => found), pairs.map(([, host]) => host)];
    const colors = /* @__PURE__ */ new Map();
    const [myWiring, wiring] = [wiringOf(answer, mine, colors, settings.grading === "networks"), wiringOf(key, goal, colors, settings.grading === "networks")];
    if (myWiring !== wiring) return { manual: true };
    const works = goal.some((from) => goal.some((to) => from !== to && parseIp(to.ip) !== null && ping(key, from.id, parseIp(to.ip)).ok));
    const names = [...new Set(key.devices.flatMap(({ records = [] }) => records.map(({ name }) => dnsName(name))))];
    return works && behaviourOf(answer, mine, names) === behaviourOf(key, goal, names) ? { points: maxPoints } : { manual: true };
  }
  return __toCommonJS(grade_exports);
})();
function grade(seed, answer, params, maxPoints) {
  return grader.grade(seed, answer, params, maxPoints);
}

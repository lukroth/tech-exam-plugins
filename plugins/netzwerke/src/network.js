import { isHostAddress, isInNetwork, parseIp, parseMask } from './ip.js';

/**
 * Was in einem Netz geschieht. Oberfläche und Bewerter rechnen beide damit.
 *
 * `{ devices: [{ id, type, name, x, y, … }], cables: [{ id, of: [id, id] }] }`
 *
 * - `pc` und `server`: `ip`, `mask`, `gateway`, `dns`, ein einziges Kabel
 * - `server` dazu: `web` (liefert Webseiten), `records: [{ name, ip }]` (DNS)
 * - `router`: `ports: { [Kabel]: { ip, mask } }`, `routes: [{ network, mask, via }]`
 * - `switch`: nichts
 *
 * Alle Adressen stehen da, wie sie getippt wurden.
 */
const MAX_HOPS = 32;

export const isHost = ({ type }) => type === 'pc' || type === 'server';
const otherEnd = ({ of: [a, b] }, id) => (a === id ? b : a);

/** Was sich zu einem Netz einmal ausrechnen lässt. Ein geändertes Netz ist immer ein neues Objekt. */
const plans = new WeakMap();
function planOf(network) {
  if (!plans.has(network)) {
    const cables = new Map(network.devices.map(({ id }) => [id, []]));
    for (const cable of network.cables) for (const id of cable.of) cables.get(id).push(cable);
    const plan = { devices: new Map(network.devices.map(device => [device.id, device])), cables, receivers: new Map(), pings: new Map() };
    plan.ports = new Map(network.devices.map(device => [device.id, readPorts(device, cables.get(device.id))]));
    plan.routes = new Map(network.devices.map(device => [device.id, readRoutes(device)]));
    plan.records = new Map(network.devices.map(({ id, records = [] }) => [id, new Map(records.map(({ name, ip }) => [dnsName(name), parseIp(ip)]).reverse())]));
    plans.set(network, plan);
  }
  return plans.get(network);
}

export const cablesOf = (network, id) => planOf(network).cables.get(id);
const deviceOf = (network, id) => planOf(network).devices.get(id);
const portsOf = (network, { id }) => planOf(network).ports.get(id);

/** Die Anschlüsse eines Geräts mit einer brauchbaren Adresse. */
function readPorts(device, cables) {
  if (device.type === 'switch') return [];
  return cables
    .map(cable => {
      const { ip, mask } = isHost(device) ? device : (device.ports[cable.id] ?? {});
      return { device, cable, ip: parseIp(ip), prefix: parseMask(mask) };
    })
    .filter(({ ip, prefix }) => ip !== null && prefix !== null && isHostAddress(ip, prefix));
}

/** Die brauchbaren Routen eines Geräts; ein Gateway ist die Route für alles. */
function readRoutes(device) {
  const table = isHost(device) ? [{ network: '0.0.0.0', mask: '0.0.0.0', via: device.gateway }] : (device.routes ?? []);
  return table
    .map(({ network, mask, via }) => ({ address: parseIp(network), prefix: parseMask(mask), next: parseIp(via) }))
    .filter(({ address, prefix, next }) => address !== null && prefix !== null && next !== null);
}

/** Alle Anschlüsse, die ein Paket ohne Router erreicht, mit den Kabeln bis dorthin. */
function receiversOf(network, port) {
  const { receivers } = planOf(network);
  if (!receivers.has(port)) receivers.set(port, findReceivers(network, port));
  return receivers.get(port);
}

function findReceivers(network, port) {
  const found = [];
  const seen = new Set([port.cable.id]);
  const queue = [{ cable: port.cable, to: otherEnd(port.cable, port.device.id), way: [port.cable.id] }];
  for (const { cable, to, way } of queue) {
    const device = deviceOf(network, to);
    if (device.type !== 'switch') {
      const target = portsOf(network, device).find(other => other.cable === cable);
      if (target !== undefined) found.push({ ...target, way });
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

/** Wohin ein Gerät ein Paket weitergibt: der genaueste passende Eintrag gewinnt. */
function chooseRoute(ports, routes, target) {
  const directTo = next => ports.filter(({ ip, prefix }) => isInNetwork(next, ip, prefix)).sort((a, b) => b.prefix - a.prefix);
  const direct = directTo(target).map(port => ({ port, prefix: port.prefix, next: target }));
  const routed = routes.flatMap(({ address, prefix, next }) => {
    if (!isInNetwork(target, address, prefix)) return [];
    const [port] = directTo(next);
    // Was direkt angeschlossen ist, gilt vor einer gleich genauen Route.
    return port === undefined ? [] : [{ port, prefix: prefix - 0.5, next }];
  });
  return [...direct, ...routed].sort((a, b) => b.prefix - a.prefix)[0];
}

/** Ein Paket von einem Gerät zu einer Adresse. `reason` sagt, woran es scheitert, `at`, bei welchem Gerät. */
function send(network, from, target) {
  const way = [];
  let source = null;
  let device = from;
  for (let hop = 0; hop < MAX_HOPS; hop += 1) {
    const ports = portsOf(network, device);
    if (ports.some(({ ip }) => ip === target)) return { ok: true, device, way, source: source ?? target };
    const fail = reason => ({ ok: false, reason, at: device, way });
    if (hop > 0 && device.type !== 'router') return fail('noForward');
    if (ports.length === 0) return fail('noAddress');
    const route = chooseRoute(ports, planOf(network).routes.get(device.id), target);
    if (route === undefined) return fail('noRoute');
    source ??= route.port.ip;
    const receivers = receiversOf(network, route.port).filter(({ ip }) => ip === route.next);
    if (receivers.length === 0) return fail('noReceiver');
    if (receivers.length > 1 || route.port.ip === route.next) return fail('duplicate');
    way.push(...receivers[0].way);
    device = receivers[0].device;
  }
  return { ok: false, reason: 'loop', at: device, way };
}

/** Hin und zurück: Ohne Weg für die Antwort bleibt auch ein Ping, der ankommt, unbeantwortet. */
export function ping(network, fromId, target) {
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
  // Eine doppelte Adresse: Die Antwort landet bei jemand anderem.
  if (back.device !== from) return { ok: false, reason: 'duplicate', at: back.device, way: there.way, isReturn: true };
  return there;
}

/** Ein Name, wie ihn DNS vergleicht: gross oder klein ist gleich, der Punkt am Ende überflüssig. */
export const dnsName = name => name.trim().toLowerCase().replace(/\.$/, '');

/** `http://Www.Beispiel.ch/seite` → `www.beispiel.ch` */
const hostName = address =>
  dnsName(
    address
      .trim()
      .replace(/^https?:\/\//i, '')
      .replace(/[/:].*$/, ''),
  );

/** Eine Webseite aufrufen: Name auflösen, dann den Server fragen. `steps` nennt, was der Reihe nach geschieht. */
export function browse(network, fromId, address) {
  const from = deviceOf(network, fromId);
  const name = hostName(address);
  const steps = [];
  const fail = (reason, result = {}) => ({ ok: false, reason, at: result.at, way: result.way ?? [], isReturn: result.isReturn, steps });
  let target = parseIp(name);
  if (target === null) {
    const server = parseIp(from.dns);
    if (server === null) return fail('noDns');
    steps.push({ type: 'dnsQuery', name, ip: server });
    const result = ping(network, fromId, server);
    if (!result.ok) return fail(result.reason, result);
    const records = planOf(network).records.get(result.device.id);
    if (records.size === 0) return fail('notDns', result);
    target = records.get(name) ?? null;
    if (target === null) return fail('unknownName', result);
    steps.push({ type: 'dnsAnswer', name, ip: target });
  }
  steps.push({ type: 'connect', ip: target });
  const result = ping(network, fromId, target);
  if (!result.ok) return fail(result.reason, result);
  if (!result.device.web) return fail('noWeb', result);
  steps.push({ type: 'connected', ip: target }, { type: 'request', name }, { type: 'response' });
  return { ok: true, way: result.way, steps };
}

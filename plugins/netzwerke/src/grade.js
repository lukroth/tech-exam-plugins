import { networkOf, parseIp, parseMask } from './ip.js';
import { browse, hostName, isHost, ping, segmentsOf } from './network.js';

const TYPES = ['pc', 'server', 'switch', 'router'];
const nameOf = ({ name }) => name.trim().toLowerCase();

/** Zu jedem PC und Server der Lösung das Gerät mit demselben Namen. `null`, wenn sie nicht eindeutig zusammenpassen. */
function pairHosts(mine, goal) {
  if (TYPES.some(type => [mine, goal].map(({ devices }) => devices.filter(device => device.type === type).length).reduce((a, b) => a - b) !== 0)) return null;
  const pairs = goal.devices.filter(isHost).map(host => [mine.devices.filter(other => other.type === host.type && nameOf(other) === nameOf(host)), host]);
  return pairs.every(([found]) => found.length === 1) && new Set(pairs.map(([[found]]) => found)).size === pairs.length
    ? pairs.map(([[found], host]) => [found, host])
    : null;
}

function hasSameNetwork(a, b) {
  const [first, second] = [a, b].map(({ ip, mask }) => ({ ip: parseIp(ip), prefix: parseMask(mask) }));
  if (second.ip === null || second.prefix === null) return first.ip === null || first.prefix === null;
  return first.ip !== null && first.prefix === second.prefix && networkOf(first.ip, first.prefix) === networkOf(second.ip, second.prefix);
}

/** Wer wen erreicht und welche Webseiten sieht. */
function behaviourOf(network, hosts, names) {
  const groups = segmentsOf(network);
  return hosts.flatMap((from, index) => [
    ...hosts.map(to => {
      const target = parseIp(to.ip);
      return target !== null && ping(network, from.id, target).device === to;
    }),
    ...names.map(name => browse(network, from.id, name).ok),
    hosts.findIndex(other => groups.get(other.id) === groups.get(from.id)) - index,
  ]);
}

/**
 * Volle Punkte, wenn das Netz dasselbe leistet wie die Musterlösung: gleich
 * viele Geräte jeder Art, dieselben PCs und Server an denselben Switches, und
 * jeder erreicht dieselben Geräte und Webseiten. Alles andere bewertet die Lehrperson.
 */
export function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { key, settings } = params;
  if (key === null || settings.grading === 'manual') return { manual: true };
  const pairs = pairHosts(answer, key);
  if (pairs === null) return { manual: true };
  if (settings.grading === 'networks' && !pairs.every(([mine, goal]) => hasSameNetwork(mine, goal))) return { manual: true };
  const names = [...new Set(key.devices.flatMap(({ records = [] }) => records.map(({ name }) => hostName(name))))];
  const [mine, goal] = [0, 1].map(side =>
    behaviourOf(
      side === 0 ? answer : key,
      pairs.map(pair => pair[side]),
      names,
    ),
  );
  const works =
    pairs.length > 1 && pairs.some(([, from]) => pairs.some(([, to]) => from !== to && parseIp(to.ip) !== null && ping(key, from.id, parseIp(to.ip)).ok));
  return works && mine.every((value, index) => value === goal[index]) ? { points: maxPoints } : { manual: true };
}

import { networkOf, parseIp, parseMask } from './ip.js';
import { browse, cablesOf, dnsName, isHost, ping } from './network.js';

const TYPES = ['pc', 'server', 'switch', 'router'];
/** So weit reicht der Vergleich der Verkabelung, in Kabeln. */
const ROUNDS = 8;
const nameOf = ({ name }) => name.trim().toLowerCase();

/** Zu jedem PC und Server der Lösung das Gerät mit demselben Namen. `null`, wenn sie nicht eindeutig zusammenpassen. */
function pairHosts(mine, goal) {
  if (TYPES.some(type => [mine, goal].map(({ devices }) => devices.filter(device => device.type === type).length).reduce((a, b) => a - b) !== 0)) return null;
  const pairs = goal.devices.filter(isHost).map(host => [mine.devices.filter(other => other.type === host.type && nameOf(other) === nameOf(host)), host]);
  return pairs.every(([found]) => found.length === 1) && new Set(pairs.map(([[found]]) => found)).size === pairs.length
    ? pairs.map(([[found], host]) => [found, host])
    : null;
}

/** `192.168.1.0/24` zu einer Adresse mit Maske; leer, solange etwas fehlt. */
function networkText({ ip, mask } = {}) {
  const [address, prefix] = [parseIp(ip), parseMask(mask)];
  return address === null || prefix === null ? '' : `${networkOf(address, prefix)}/${prefix}`;
}

/**
 * Wie das Netz verkabelt ist, unabhängig von Nummern und Reihenfolge. Jedes
 * Gerät bekommt eine Farbe: PCs und Server ihre Stelle in `hosts`, Switches und
 * Router ihre Art. Dann färben die Nachbarn Runde für Runde mit. Sind am Ende
 * alle Farben gleich, hängt alles gleich zusammen. `colors` gilt für beide Netze.
 */
function wiringOf(network, hosts, colors, withNetworks) {
  const numberOf = text => {
    if (!colors.has(text)) colors.set(text, colors.size);
    return colors.get(text);
  };
  const addressesOf = device =>
    withNetworks
      ? [device.type === 'router' ? cablesOf(network, device.id).map(({ id }) => networkText(device.ports[id])) : [networkText(device)]].flat().sort()
      : [];
  let current = new Map(network.devices.map(device => [device.id, numberOf([device.type, hosts.indexOf(device), ...addressesOf(device)].join())]));
  for (let round = 0; round < ROUNDS; round += 1) {
    const neighbours = id => cablesOf(network, id).map(({ of }) => current.get(of.find(end => end !== id)));
    current = new Map([...current].map(([id, color]) => [id, numberOf([color, ...neighbours(id).sort((a, b) => a - b)].join())]));
  }
  return [...current.values()].sort((a, b) => a - b).join();
}

/** Wer wen erreicht und welche Webseiten sieht. */
const behaviourOf = (network, hosts, names) =>
  hosts
    .flatMap(from => [
      ...hosts.map(to => {
        const target = parseIp(to.ip);
        return target !== null && ping(network, from.id, target).device === to;
      }),
      ...names.map(name => browse(network, from.id, name).ok),
    ])
    .join();

/**
 * Volle Punkte, wenn das Netz dasselbe leistet wie die Musterlösung: gleich
 * viele Geräte jeder Art, gleich verkabelt, und jeder
 * PC und Server erreicht dieselben Geräte und Webseiten. Alles andere bewertet die Lehrperson.
 */
export function grade(seed, answer, params, maxPoints) {
  if (answer === null) return { points: 0 };
  const { key, settings } = params;
  if (key === null || settings.grading === 'manual') return { manual: true };
  const pairs = pairHosts(answer, key);
  if (pairs === null) return { manual: true };
  const [mine, goal] = [pairs.map(([found]) => found), pairs.map(([, host]) => host)];
  const colors = new Map();
  const [myWiring, wiring] = [wiringOf(answer, mine, colors, settings.grading === 'networks'), wiringOf(key, goal, colors, settings.grading === 'networks')];
  if (myWiring !== wiring) return { manual: true };
  // Eine Lösung, in der niemand jemanden erreicht, ist noch keine.
  const works = goal.some(from => goal.some(to => from !== to && parseIp(to.ip) !== null && ping(key, from.id, parseIp(to.ip)).ok));
  const names = [...new Set(key.devices.flatMap(({ records = [] }) => records.map(({ name }) => dnsName(name))))];
  return works && behaviourOf(answer, mine, names) === behaviourOf(key, goal, names) ? { points: maxPoints } : { manual: true };
}

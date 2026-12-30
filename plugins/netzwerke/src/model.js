import { cablesOf } from './network.js';

export const EMPTY = { devices: [], cables: [] };
export const MAX_DEVICES = 30;
export const MAX_NAME_CHARS = 40;
/** Routen je Router, DNS-Einträge je Server. */
export const MAX_ROWS = 8;
/** So viele Kabel passen an ein Gerät. */
const PLUGS = { pc: 1, server: 1, switch: 24, router: 6 };

const NEW = {
  pc: { ip: '', mask: '', gateway: '', dns: '' },
  server: { ip: '', mask: '', gateway: '', dns: '', web: false, records: [] },
  switch: {},
  router: { ports: {}, routes: [] },
};

const nextId = items => 1 + Math.max(0, ...items.map(({ id }) => id));

/** In allen Sprachen gleich: Nach dem Namen ordnet der Bewerter die Geräte denen der Lösung zu. */
const LABELS = { pc: 'PC', server: 'Server', switch: 'Switch', router: 'Router' };

export function addDevice(network, type, x, y) {
  const taken = new Set(network.devices.map(({ name }) => name));
  const label = LABELS[type];
  let number = 1;
  while (taken.has(`${label} ${number}`)) number += 1;
  const device = { id: nextId(network.devices), type, name: `${label} ${number}`, x, y, ...structuredClone(NEW[type]) };
  return { network: { ...network, devices: [...network.devices, device] }, id: device.id };
}

export function updateDevice(network, id, changes) {
  return { ...network, devices: network.devices.map(device => (device.id === id ? { ...device, ...changes } : device)) };
}

/** Mit einem Kabel gehen auch die Adressen, die am Router daran hingen. */
export function removeCable(network, id) {
  return {
    cables: network.cables.filter(cable => cable.id !== id),
    devices: network.devices.map(device => {
      if (device.ports?.[id] === undefined) return device;
      const { [id]: _, ...ports } = device.ports;
      return { ...device, ports };
    }),
  };
}

export function removeDevice(network, id) {
  const rest = cablesOf(network, id).reduce((current, cable) => removeCable(current, cable.id), network);
  return { ...rest, devices: rest.devices.filter(device => device.id !== id) };
}

/** `full`: Am Gerät `at` ist nichts mehr frei. `double`: Die beiden sind schon verbunden. */
export function connect(network, a, b) {
  if (cablesOf(network, a).some(({ of }) => of.includes(b))) return { problem: 'double' };
  const at = [a, b].map(id => network.devices.find(device => device.id === id)).find(({ id, type }) => cablesOf(network, id).length >= PLUGS[type]);
  if (at !== undefined) return { problem: 'full', at };
  return { network: { ...network, cables: [...network.cables, { id: nextId(network.cables), of: [a, b] }] } };
}

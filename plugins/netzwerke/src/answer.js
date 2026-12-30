import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { cablesOf, isHost } from './network.js';
import { TEXTS } from './texts.js';

/** Knapp unter der Grenze von tech-exam, die für Daten und Text zusammen gilt. */
const MAX_TEXT_CHARS = 10_000;

function describe(device, network, texts) {
  const { fields } = texts;
  const list = names => names.filter(name => device[name]?.trim()).map(name => `${fields[name]} ${device[name].trim()}`);
  const nameOf = id => network.devices.find(other => other.id === id).name;
  const lines = [[`${device.name} (${texts.names[device.type]})`, list(['ip', 'mask', 'gateway', 'dns']).join(', ')].filter(Boolean).join(': ')];
  if (device.web) lines.push(`  ${fields.web}`);
  for (const { id, of } of device.type === 'router' ? cablesOf(network, device.id) : []) {
    const { ip = '', mask = '' } = device.ports[id] ?? {};
    lines.push(`  ${texts.port(nameOf(of.find(end => end !== device.id)))}: ${ip} ${mask}`.trimEnd());
  }
  for (const { network: target, mask, via } of device.routes ?? []) lines.push(`  ${texts.routes}: ${target} ${mask} → ${via}`);
  for (const { name, ip } of device.records ?? []) lines.push(`  DNS: ${name} → ${ip}`);
  return lines.join('\n');
}

/** Das Netz in Worten, zum Lesen ohne Zeichnung. */
export function answerOf(network, locale) {
  if (network.devices.length === 0) return { data: null, text: '', complete: false };
  const texts = textsFor(TEXTS, locale);
  const nameOf = id => network.devices.find(device => device.id === id).name;
  const text = [...network.devices.map(device => describe(device, network, texts)), ...network.cables.map(({ of }) => texts.cableOf(...of.map(nameOf)))].join(
    '\n',
  );
  const complete = network.devices.filter(isHost).every(({ ip }) => ip.trim() !== '');
  return { data: network, text: text.length > MAX_TEXT_CHARS ? `${text.slice(0, MAX_TEXT_CHARS).toWellFormed()} …` : text, complete };
}

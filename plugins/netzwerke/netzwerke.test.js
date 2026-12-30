import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { answerOf } from './src/answer.js';
import { formatIp, isHostAddress, networkOf, parseIp, parseMask } from './src/ip.js';
import { addDevice, connect, EMPTY, MAX_DEVICES, MAX_NAME_CHARS, MAX_ROWS, removeCable, removeDevice, updateDevice } from './src/model.js';
import { browse, ping } from './src/network.js';
import { TEXTS } from './src/texts.js';

const read = name => readFileSync(join(import.meta.dirname, name), 'utf8');
const { examples } = JSON.parse(read('plugin.json'));
/** Der gebaute Bewerter, wie er ausgeliefert wird. */
const grade = runInNewContext(`${read('grader.js')}; grade`);

const MASK = '255.255.255.0';
/** `{ A: ['pc', { ip }] }` und `['A-S', …]`. Ein Gerät hat so die Nummer seiner Stelle. */
function build(devices, cables) {
  const names = Object.keys(devices);
  return {
    devices: Object.entries(devices).map(([name, [type, settings = {}]], index) => ({
      id: index + 1,
      type,
      name,
      x: 0,
      y: 0,
      ...(type === 'router' ? { ports: {}, routes: [] } : {}),
      ...(type === 'pc' || type === 'server' ? { ip: '', mask: MASK, gateway: '', dns: '' } : {}),
      ...settings,
    })),
    cables: cables.map((cable, index) => ({ id: index + 1, of: cable.split('-').map(name => names.indexOf(name) + 1) })),
  };
}
const change = (network, name, changes) => updateDevice(network, network.devices.find(device => device.name === name).id, changes);
const pingFrom = (network, from, ip) => {
  const { ok, reason, at, isReturn } = ping(network, network.devices.find(({ name }) => name === from).id, parseIp(ip));
  return ok ? 'ok' : [reason, at.name, ...(isReturn ? ['zurück'] : [])].join(' ');
};

/** A und B links, C rechts, dazwischen zwei Router. */
const routed = build(
  {
    A: ['pc', { ip: '10.1.0.2', gateway: '10.1.0.1' }],
    B: ['pc', { ip: '10.1.0.3', gateway: '10.1.0.1' }],
    S: ['switch'],
    R1: [
      'router',
      { ports: { 3: { ip: '10.1.0.1', mask: MASK }, 4: { ip: '10.9.0.1', mask: '/30' } }, routes: [{ network: '10.2.0.0', mask: MASK, via: '10.9.0.2' }] },
    ],
    R2: [
      'router',
      { ports: { 4: { ip: '10.9.0.2', mask: '/30' }, 5: { ip: '10.2.0.1', mask: MASK } }, routes: [{ network: '0.0.0.0', mask: '0.0.0.0', via: '10.9.0.1' }] },
    ],
    C: ['pc', { ip: '10.2.0.2', gateway: '10.2.0.1' }],
  },
  ['A-S', 'B-S', 'S-R1', 'R1-R2', 'R2-C'],
);

describe('Adressen', () => {
  it('liest und schreibt sie', () => {
    expect(formatIp(parseIp(' 192.168.1.255 '))).toBe('192.168.1.255');
    expect(['1.2.3', '1.2.3.256', '1.2.3.04', 'a.b.c.d', '', undefined, '1.2.3.4.5', '1.2.3.-4'].map(parseIp)).toEqual(Array(8).fill(null));
  });

  it('kennt Masken in beiden Schreibweisen', () => {
    expect(['255.255.255.0', '/24', '26', '255.255.255.192', '0.0.0.0', '255.255.255.255'].map(parseMask)).toEqual([24, 24, 26, 26, 0, 32]);
    expect(['255.0.255.0', '/33', '0.0.0.255', ''].map(parseMask)).toEqual([null, null, null, null]);
  });

  it('unterscheidet Netz, Gerät und Broadcast', () => {
    expect(formatIp(networkOf(parseIp('192.168.1.200'), 26))).toBe('192.168.1.192');
    expect(['192.168.1.0', '192.168.1.1', '192.168.1.255'].map(ip => isHostAddress(parseIp(ip), 24))).toEqual([false, true, false]);
    expect(['127.0.0.5', '0.0.0.5', '224.0.0.5', '255.255.255.5'].some(ip => isHostAddress(parseIp(ip), 24))).toBe(false);
  });
});

describe('ein Ping', () => {
  it('kommt über Switch und Router hin und zurück', () => {
    expect(pingFrom(routed, 'A', '10.1.0.3')).toBe('ok');
    expect(pingFrom(routed, 'A', '10.2.0.2')).toBe('ok');
    expect(pingFrom(routed, 'C', '10.1.0.3')).toBe('ok');
    expect(pingFrom(routed, 'A', '10.1.0.2')).toBe('ok');
    expect(pingFrom(routed, 'C', '10.9.0.1')).toBe('ok');
    expect(ping(routed, 1, parseIp('10.2.0.2')).way).toEqual([1, 3, 4, 5]);
  });

  it.each([
    ['ohne Gateway', change(routed, 'A', { gateway: '' }), 'noRoute A'],
    ['mit einem Gateway ausserhalb des Netzes', change(routed, 'A', { gateway: '10.9.0.1' }), 'noRoute A'],
    ['ohne Adresse', change(routed, 'A', { ip: '' }), 'noAddress A'],
    ['mit der Netzadresse', change(routed, 'A', { ip: '10.1.0.0' }), 'noAddress A'],
    ['ohne Gateway beim Ziel', change(routed, 'C', { gateway: '' }), 'noRoute C zurück'],
    ['ohne Route', change(routed, 'R1', { routes: [] }), 'noRoute R1'],
    ['ohne Rückweg', change(routed, 'R2', { routes: [] }), 'noRoute R2 zurück'],
    ['ohne Ziel', change(routed, 'C', { ip: '10.2.0.9' }), 'noReceiver R2'],
    ['ohne Kabel am Ziel', removeCable(routed, 5), 'loop R2'],
    ['mit doppelter Adresse', change(routed, 'B', { ip: '10.1.0.2' }), 'duplicate R1 zurück'],
    ['mit zu grosser Maske', change(routed, 'A', { mask: '255.0.0.0' }), 'noReceiver A'],
    ['über einen PC als Gateway', change(routed, 'A', { gateway: '10.1.0.3' }), 'noForward B'],
  ])('scheitert %s', (_, network, expected) => {
    expect(pingFrom(network, 'A', '10.2.0.2')).toBe(expected);
  });

  it('bemerkt, wenn zwei Router einander das Paket zuspielen', () => {
    const loop = change(routed, 'R2', { ports: { 4: { ip: '10.9.0.2', mask: '/30' } }, routes: [{ network: '10.2.0.0', mask: MASK, via: '10.9.0.1' }] });
    expect(pingFrom(loop, 'A', '10.2.0.2')).toMatch(/^loop/);
  });

  it('nimmt die genauere Route', () => {
    const precise = change(routed, 'R1', {
      routes: [
        { network: '10.0.0.0', mask: '255.0.0.0', via: '10.1.0.3' },
        { network: '10.2.0.0', mask: MASK, via: '10.9.0.2' },
      ],
    });
    expect(pingFrom(precise, 'A', '10.2.0.2')).toBe('ok');
  });

  it('nimmt zum nächsten Router den genaueren Anschluss, egal in welcher Reihenfolge verkabelt ist', () => {
    const wide = change(routed, 'R1', { ports: { 3: { ip: '10.1.0.1', mask: '/8' }, 4: { ip: '10.9.0.1', mask: '/30' } } });
    expect(pingFrom(wide, 'C', '10.1.0.2')).toBe('ok');
    expect(pingFrom({ ...wide, cables: wide.cables.toReversed() }, 'C', '10.1.0.2')).toBe('ok');
  });

  it('kommt auch mit einem Ring aus Switches zurecht', () => {
    const ring = build({ A: ['pc', { ip: '10.0.0.1' }], S: ['switch'], T: ['switch'], U: ['switch'], B: ['pc', { ip: '10.0.0.2' }] }, [
      'A-S',
      'S-T',
      'T-U',
      'U-S',
      'T-B',
    ]);
    expect(pingFrom(ring, 'A', '10.0.0.2')).toBe('ok');
  });
});

describe('eine Webseite', () => {
  const site = examples[1].solution.data;
  const open = (network, address) => {
    const { ok, reason } = browse(network, 1, address);
    return ok ? 'ok' : reason;
  };

  it('öffnet sich über den Namen und über die Adresse', () => {
    expect(open(site, 'http://WWW.schule.ch/index.html')).toBe('ok');
    expect(open(site, '10.0.0.2')).toBe('ok');
    expect(browse(site, 1, 'www.schule.ch').steps.map(({ type }) => type)).toEqual(['dnsQuery', 'dnsAnswer', 'connect', 'connected', 'request', 'response']);
  });

  it.each([
    ['ohne DNS-Server', change(site, 'PC 1', { dns: '' }), 'www.schule.ch', 'noDns'],
    ['mit falschem DNS-Server', change(site, 'PC 1', { dns: '10.0.0.9' }), 'www.schule.ch', 'noReceiver'],
    ['ohne DNS-Einträge', change(site, 'Server 1', { records: [] }), 'www.schule.ch', 'notDns'],
    ['mit unbekanntem Namen', site, 'www.andere.ch', 'unknownName'],
    [
      'mit einer Webadresse statt eines Namens im DNS',
      change(site, 'Server 1', { records: [{ name: 'http://www.schule.ch/', ip: '10.0.0.2' }] }),
      'www.schule.ch',
      'unknownName',
    ],
    ['ohne Webserver', change(site, 'Server 1', { web: false }), 'www.schule.ch', 'noWeb'],
  ])('öffnet sich nicht %s', (_, network, address, expected) => {
    expect(open(network, address)).toBe(expected);
  });

  it('hat zu jedem Grund einen Text, in allen Sprachen', () => {
    const reasons = Object.keys(TEXTS.de.reasons).sort();
    for (const texts of Object.values(TEXTS)) expect(Object.keys(texts.reasons).sort()).toEqual(reasons);
    const used = [...read('src/network.js').matchAll(/(?:fail\(|reason: )'(\w+)'/g)].map(([, reason]) => reason);
    expect([...new Set(used)].sort()).toEqual(reasons);
  });
});

describe('das Zeichnen', () => {
  it('nummeriert Geräte und füllt Lücken', () => {
    const { network } = addDevice(addDevice(EMPTY, 'pc', 1, 2).network, 'pc', 3, 4);
    expect(network.devices.map(({ id, name }) => [id, name])).toEqual([
      [1, 'PC 1'],
      [2, 'PC 2'],
    ]);
    expect(addDevice(removeDevice(network, 1), 'pc', 0, 0).network.devices.at(-1)).toMatchObject({ id: 3, name: 'PC 1' });
  });

  it('verbindet nur, was frei ist', () => {
    expect(connect(routed, 1, 3)).toEqual({ problem: 'double' });
    expect(connect(routed, 1, 4)).toMatchObject({ problem: 'full', at: { name: 'A' } });
    expect(connect(routed, 3, 5).network.cables.at(-1)).toEqual({ id: 6, of: [3, 5] });
  });

  it('nimmt mit einem Gerät auch seine Kabel und deren Adressen weg', () => {
    const rest = removeDevice(routed, 3);
    expect(rest.cables.map(({ id }) => id)).toEqual([4, 5]);
    expect(Object.keys(rest.devices.find(({ name }) => name === 'R1').ports)).toEqual(['4']);
  });
});

describe('die Antwort', () => {
  it('ist leer ohne Geräte und fertig, wenn jeder PC und Server eine Adresse hat', () => {
    expect(answerOf(EMPTY, 'de')).toEqual({ data: null, text: '', complete: false });
    expect(answerOf(routed, 'de').complete).toBe(true);
    expect(answerOf(change(routed, 'A', { ip: ' ' }), 'de').complete).toBe(false);
  });

  it('nennt alle Einstellungen', () => {
    const { text } = answerOf(routed, 'de');
    expect(text).toContain('A (PC): IP-Adresse 10.1.0.2, Subnetzmaske 255.255.255.0, Gateway 10.1.0.1');
    expect(text).toContain('  Anschluss zu R2: 10.9.0.1 /30');
    expect(text).toContain('  Routen: 10.2.0.0 255.255.255.0 → 10.9.0.2');
    expect(text).toContain('Kabel A – S');
  });

  it('passt voll ausgefüllt in die Grenzen von tech-exam', () => {
    const { limits } = JSON.parse(read('../../schnittstelle/grenzen.json'));
    // Jedes Anführungszeichen zählt im JSON doppelt.
    const [name, address] = ['"'.repeat(MAX_NAME_CHARS), '255.255.255.255/32'];
    let network = EMPTY;
    for (let count = 0; count < MAX_DEVICES; count += 1) network = addDevice(network, 'server', 0, 0).network;
    for (const { id } of network.devices)
      network = updateDevice(network, id, {
        name,
        ip: address,
        mask: address,
        gateway: address,
        dns: address,
        records: Array(MAX_ROWS).fill({ name, ip: address }),
      });
    const answer = answerOf(network, 'de');
    expect(JSON.stringify(answer).length).toBeLessThan(limits.answerChars);
    expect(answer.text.length).toBeLessThan(limits.answerTextChars);
  });
});

describe('der Bewerter', () => {
  const [first] = examples;
  const key = first.solution.data;
  const gradeWith = (answer, changes = {}, solution = key) => grade(0, answer, { settings: { ...first.settings, ...changes }, key: solution, text: '' }, 4);

  it.each(examples.map(example => [example.title.de, example]))(
    'gibt für die Musterlösung volle Punkte: %s',
    (_, { settings, starter, solution, maxPoints }) => {
      expect(answerOf(solution.data, 'de')).toMatchObject(solution);
      const params = { settings, key: solution.data, text: '' };
      expect(grade(0, solution.data, params, maxPoints)).toEqual({ points: maxPoints });
      if (starter !== null) expect(grade(0, starter.data, params, maxPoints)).toEqual({ manual: true });
    },
  );

  it('lässt freie Wahl, wo es sie gibt', () => {
    expect(gradeWith(change(key, 'PC A', { ip: '192.168.1.77', mask: '/24' }))).toEqual({ points: 4 });
    const other = key.devices.reduce((network, { id, ip, gateway, ports }) => {
      const swap = text => text?.replace('192.168.', '10.0.');
      const swapped = ports && Object.fromEntries(Object.entries(ports).map(([cable, port]) => [cable, { ...port, ip: swap(port.ip) }]));
      return updateDevice(network, id, ip === undefined ? (ports ? { ports: swapped } : {}) : { ip: swap(ip), gateway: swap(gateway) });
    }, key);
    expect(gradeWith(other)).toEqual({ manual: true });
    expect(gradeWith(other, { grading: 'free' })).toEqual({ points: 4 });
  });

  it.each([
    ['ein falsches Gateway', change(key, 'PC C', { gateway: '192.168.1.1' })],
    ['zweimal dieselbe Adresse', change(key, 'PC B', { ip: '192.168.1.10' })],
    ['ein fehlendes Kabel', removeCable(key, 1)],
    ['ein Gerät zu viel', addDevice(key, 'switch', 0, 0).network],
    ['einen anderen Namen', change(key, 'PC A', { name: 'PC X' })],
    ['einen doppelten Namen', change(key, 'PC A', { name: 'PC B' })],
    ['einen PC am falschen Switch', { ...key, cables: key.cables.map(cable => (cable.id === 2 ? { id: 2, of: [2, 5] } : cable)) }],
    [
      'einen Router mit anderer Maske',
      change(key, 'Router', { ports: { 3: { ip: '192.168.1.1', mask: '/16' }, 4: { ip: '192.168.2.1', mask: MASK } } }),
      'networks',
    ],
  ])('überlässt der Lehrperson %s', (_, answer, grading = 'free') => {
    expect(gradeWith(answer, { grading })).toEqual({ manual: true });
  });

  it('merkt, wenn ein Switch nur danebensteht', () => {
    const { settings, solution } = examples[1];
    const loose = { ...solution.data, cables: [{ id: 1, of: [1, 3] }] };
    expect(gradeWith(loose, settings, solution.data)).toEqual({ manual: true });
  });

  it('achtet nicht auf Reihenfolge und Nummern', () => {
    const swap = id => 100 - id;
    const other = {
      devices: key.devices.map(device => ({ ...device, id: swap(device.id) })).toReversed(),
      cables: key.cables.map(({ id, of }) => ({ id, of: of.map(swap).toReversed() })).toReversed(),
    };
    expect(gradeWith(other)).toEqual({ points: 4 });
  });

  it('bewertet nichts von selbst ohne brauchbare Musterlösung oder auf Wunsch', () => {
    expect(gradeWith(key, { grading: 'manual' })).toEqual({ manual: true });
    expect(gradeWith(key, {}, null)).toEqual({ manual: true });
    expect(gradeWith(first.starter.data, {}, first.starter.data)).toEqual({ manual: true });
  });

  it('gibt für nichts keine Punkte', () => {
    expect(gradeWith(null)).toEqual({ points: 0 });
  });

  it('bleibt auch mit vielen Servern und Namen schnell', () => {
    const servers = Array.from({ length: 24 }, (_, index) => [
      `S${index}`,
      [
        'server',
        {
          ip: `10.0.${index % 2}.${index + 2}`,
          gateway: `10.0.${index % 2}.1`,
          dns: '10.0.0.2',
          records: Array.from({ length: 8 }, (_, row) => ({ name: `n${index}-${row}.ch`, ip: '10.0.0.2' })),
        },
      ],
    ]);
    const router = ['router', { ports: { 25: { ip: '10.0.0.1', mask: MASK }, 26: { ip: '10.0.1.1', mask: MASK } } }];
    const network = build({ ...Object.fromEntries(servers), X0: ['switch'], X1: ['switch'], R: router }, [
      ...servers.map(([name], index) => `${name}-X${index % 2}`),
      'X0-R',
      'X1-R',
    ]);
    const started = performance.now();
    expect(gradeWith(network, {}, structuredClone(network))).toEqual({ points: 4 });
    expect(performance.now() - started).toBeLessThan(200);
  });

  it('bleibt auch bei einem grossen Netz schnell', () => {
    let network = addDevice(EMPTY, 'switch', 0, 0).network;
    for (let count = 1; count < MAX_DEVICES; count += 1) {
      const added = addDevice(network, 'pc', 0, 0);
      network = updateDevice(added.network, added.id, { ip: `10.0.0.${count}`, mask: '/24' });
      if (count <= 23) network = connect(network, 1, added.id).network;
    }
    const started = performance.now();
    expect(gradeWith(network, {}, network)).toEqual({ points: 4 });
    // tech-exam gibt dem Bewerter 1,5 Sekunden, auf einer langsameren Maschine.
    expect(performance.now() - started).toBeLessThan(200);
  });
});

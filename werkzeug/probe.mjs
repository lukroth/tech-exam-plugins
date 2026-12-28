#!/usr/bin/env node
/**
 * Probiert ein Plugin auf dem eigenen Rechner aus:
 *
 *     node werkzeug/probe.mjs <ordner> [--port 4173] [--laufzeit <adresse>]
 *
 * Jede Datei wird bei jeder Anfrage frisch gelesen: Nach einer Änderung in
 * `dist/` genügt «Von vorn», nach einer in `plugin.json` lädst du die Seite neu.
 *
 * `--laufzeit`: von wo die Hilfsbibliothek kommt, die in tech-exam jedes Plugin
 * lädt. Ohne Angabe von dort, wo tech-exam sie ausliefert.
 */
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { parseArgs } from 'node:util';
import { LIMITS, readPackage } from './paket.mjs';

const {
  positionals: [folder],
  values: { laufzeit, port },
} = parseArgs({
  allowPositionals: true,
  options: {
    laufzeit: { type: 'string', default: 'https://tech-exam-plugins.tech-exam-plugins.workers.dev' },
    port: { type: 'string', default: '4173' },
  },
});
if (folder === undefined) throw new Error('Aufruf: node werkzeug/probe.mjs <ordner> [--port 4173] [--laufzeit <adresse>]');

/** Alles andere erkennt der Browser selbst. */
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm',
};

/** Auch mit Fehlern in `plugin.json` soll die Seite starten und sie nennen. */
const objectsIn = value => (Array.isArray(value) ? value.filter(entry => typeof entry === 'object' && entry !== null) : []);

/** Was die Seite vom Plugin wissen muss. */
function describePlugin() {
  const { problems, manifest } = readPackage(folder);
  const { name, schnittstelle, settings, examples } = manifest ?? {};
  return {
    problems,
    name: name?.de ?? folder,
    schnittstelle,
    settings: Object.fromEntries(objectsIn(settings).map(field => [field.key, field.default])),
    examples: objectsIn(examples),
    limits: LIMITS,
  };
}

/** Der Inhalt zu einem Pfad; `null`: gibt es nicht. */
async function contentOf(pathname) {
  if (pathname === '/') return readFileSync(join(import.meta.dirname, 'probe.html'));
  if (pathname === '/probe.json') return JSON.stringify(describePlugin());
  if (pathname.startsWith('/_runtime/')) {
    const response = await fetch(new URL(pathname, laufzeit));
    if (!response.ok) throw new Error(`${response.url} antwortet mit ${response.status}. Stimmt --laufzeit?`);
    return Buffer.from(await response.arrayBuffer());
  }
  // Nur, was zum Paket gehört.
  return readPackage(folder).files.get(pathname.slice(1)) ?? null;
}

const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  try {
    const content = await contentOf(pathname);
    if (content === null) console.error(`${pathname} gibt es im Paket nicht`);
    response.writeHead(content === null ? 404 : 200, {
      'Content-Type': pathname === '/' ? TYPES['.html'] : (TYPES[extname(pathname)] ?? ''),
      'Cache-Control': 'no-store',
    });
    response.end(content);
  } catch (error) {
    console.error(`${pathname}: ${error.message}`);
    response.writeHead(502).end();
  }
});
server.listen(Number(port), '127.0.0.1', () => console.log(`${folder}: http://localhost:${port}`));

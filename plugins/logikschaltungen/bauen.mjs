#!/usr/bin/env node
/**
 * Baut `dist/` aus `src/`, dem Simulator und dem Stylesheet, das er braucht.
 *
 *     node plugins/logikschaltungen/bauen.mjs
 *
 * Woher beides kommt und welche Prüfsummen es haben muss, steht in
 * `herkunft.json`; am Simulator selbst ändert das Skript nichts. Weicht etwas
 * ab, bleibt `dist/` stehen. Nach einem bewussten Wechsel des Commits trägt
 * `--neu` die neuen Prüfsummen ein. Braucht git, npm, tar und das Netz.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const folder = import.meta.dirname;
const originFile = join(folder, 'herkunft.json');
const origin = JSON.parse(readFileSync(originFile, 'utf8'));
const accept = process.argv.includes('--neu');

const work = mkdtempSync(join(tmpdir(), 'logikschaltungen-'));
const run = (cwd, command, ...args) => execFileSync(command, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8' }).trim();

/** Ohne den Verweis auf die Source-Map; sie liegt nicht im Paket. */
function readBuilt(...path) {
  return readFileSync(join(work, ...path), 'utf8').replace(/\n(\/\/# sourceMappingURL=\S+|\/\*# sourceMappingURL=\S+ \*\/)\s*$/, '\n');
}

function verified(name, content) {
  const sha256 = createHash('sha256').update(content).digest('hex');
  if (accept) origin[name].sha256 = sha256;
  else if (sha256 !== origin[name].sha256) throw new Error(`${name}: Prüfsumme ${sha256} statt ${origin[name].sha256}`);
  return content;
}

function buildSimulator() {
  const { repo, commit } = origin.simulator;
  const source = join(work, 'simulator');
  mkdirSync(source);
  run(source, 'git', 'init', '--quiet');
  run(source, 'git', 'fetch', '--quiet', '--depth', '1', repo, commit);
  run(source, 'git', 'checkout', '--quiet', 'FETCH_HEAD');
  // Ohne Installationsskripte: Gebraucht wird nur esbuild, nicht die Desktop-App.
  run(source, 'npm', 'ci', '--ignore-scripts', '--no-audit', '--no-fund');
  run(source, process.execPath, 'tools/bundle.js', '--dist');
  return readBuilt('simulator', 'simulator', 'lib', 'bundle.js');
}

function fetchBootstrap() {
  const archive = run(work, 'npm', 'pack', '--silent', origin.bootstrap.package);
  run(work, 'tar', '-xzf', archive);
  return readBuilt('package', 'dist', 'css', 'bootstrap.min.css');
}

try {
  const files = {
    'simulator.js': verified('simulator', buildSimulator()),
    'bootstrap.min.css': verified('bootstrap', fetchBootstrap()),
  };
  const dist = join(folder, 'dist');
  rmSync(dist, { recursive: true, force: true });
  cpSync(join(folder, 'src'), dist, { recursive: true, filter: path => !path.includes('.test.') });
  for (const [name, content] of Object.entries(files)) writeFileSync(join(dist, name), content);
  if (accept) writeFileSync(originFile, `${JSON.stringify(origin, null, 2)}\n`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

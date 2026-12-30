#!/usr/bin/env node
/**
 * Baut `dist/` aus `src/` und dem Simulator CircuitJS1.
 *
 *     node plugins/stromkreise/bauen.mjs
 *
 * Anders als bei den Logikschaltungen wird der Simulator nicht fertig
 * übernommen: `src/app.js` greift in seine Klassen ein und wird mit ihm
 * zusammen gebündelt. Woher er kommt, steht in `herkunft.json`, dazu die
 * Prüfsumme über seinen Quelltext. Weicht sie ab, bleibt `dist/` stehen. Nach
 * einem bewussten Wechsel des Commits trägt `--neu` die neue ein. Braucht git,
 * npm und das Netz.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const folder = import.meta.dirname;
const originFile = join(folder, 'herkunft.json');
const origin = JSON.parse(readFileSync(originFile, 'utf8'));
const LANGUAGES = ['de', 'en', 'fr', 'it'];

const work = mkdtempSync(join(tmpdir(), 'stromkreise-'));
const run = (cwd, command, ...args) => execFileSync(command, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8', maxBuffer: 1e8 });

/** Dieselben Ordner wie im Repo, damit die Importe in `src/` stimmen; der Simulator liegt neben `src/`. */
const place = join(work, 'plugins', 'stromkreise');
const simulator = join(place, 'simulator');

try {
  cpSync(join(folder, 'src'), join(place, 'src'), { recursive: true });
  cpSync(join(folder, '../../gemeinsam/plugin'), join(work, 'gemeinsam/plugin'), { recursive: true });
  mkdirSync(simulator);
  run(simulator, 'git', 'init', '--quiet');
  run(simulator, 'git', 'config', 'core.autocrlf', 'false');
  run(simulator, 'git', 'fetch', '--quiet', '--depth', '1', '--filter=blob:none', origin.circuitjs1.repo, origin.circuitjs1.commit);
  run(simulator, 'git', 'sparse-checkout', 'set', 'ts');
  run(simulator, 'git', 'checkout', '--quiet', 'FETCH_HEAD');

  const sha256 = createHash('sha256')
    .update(run(simulator, 'git', 'ls-tree', '-r', 'HEAD', 'ts'))
    .digest('hex');
  if (process.argv.includes('--neu')) {
    origin.circuitjs1.sha256 = sha256;
    writeFileSync(originFile, `${JSON.stringify(origin, null, 2)}\n`);
  } else if (sha256 !== origin.circuitjs1.sha256) throw new Error(`Prüfsumme ${sha256} statt ${origin.circuitjs1.sha256}`);

  const ts = join(simulator, 'ts');
  run(ts, 'npm', 'ci', '--ignore-scripts', '--no-audit', '--no-fund');
  // Neben den Bibliotheken des Simulators, sonst fände die Einstellung Vite nicht.
  cpSync(join(folder, 'src', 'vite.config.js'), join(ts, 'plugin.config.mjs'));
  run(ts, process.execPath, 'node_modules/vite/bin/vite.js', 'build', '--config', 'plugin.config.mjs', '--logLevel', 'warn');

  const dist = join(folder, 'dist');
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(join(dist, 'locale'), { recursive: true });
  cpSync(join(folder, 'src', 'index.html'), join(dist, 'index.html'));
  for (const file of ['app.js', 'app.css']) cpSync(join(ts, 'out', file), join(dist, file));
  for (const language of LANGUAGES) cpSync(join(ts, 'public', 'locale', `locale_${language}.txt`), join(dist, 'locale', `locale_${language}.txt`));
} finally {
  rmSync(work, { recursive: true, force: true });
}

#!/usr/bin/env node
/**
 * Baut `dist/` aus dem Editor von Tom Hofmann, `original.patch` und `src/`.
 *
 *     node plugins/bottom-python-editor/bauen.mjs
 *
 * Welcher Stand des Editors es ist, steht in `herkunft.json`; Pyodide kommt in
 * der Fassung aus seinem `package-lock.json`. Passt der Patch nicht mehr, bleibt
 * `dist/` stehen. Braucht git, npm und das Netz.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const folder = import.meta.dirname;
const { repo, commit } = JSON.parse(readFileSync(join(folder, 'herkunft.json'), 'utf8'));
const work = mkdtempSync(join(tmpdir(), 'bottom-python-editor-'));
const run = (command, ...args) => execFileSync(command, args, { cwd: work, stdio: ['ignore', 'ignore', 'inherit'] });
const own = name => join(folder, 'src', name);

try {
  run('git', 'init', '--quiet');
  run('git', 'fetch', '--quiet', '--depth', '1', repo, commit);
  run('git', 'checkout', '--quiet', 'FETCH_HEAD');
  run('git', 'apply', join(folder, 'original.patch'));
  for (const name of ['app.js', 'answer.js', 'kara.js', 'python-worker.ts', 'storage-manager.ts']) cpSync(own(name), join(work, 'src', name));
  cpSync(own('vite.config.js'), join(work, 'vite.config.plugin.js'));
  run('npm', 'ci', '--ignore-scripts', '--no-audit', '--no-fund');
  run('npx', 'vite', 'build', '--config', 'vite.config.plugin.js');

  // Vite legt die grosse Datei sonst als Text ein zweites Mal hinein, und das Paket wäre doppelt so gross.
  if (readFileSync(join(work, 'plugin/app.js'), 'utf8').includes('data:application/wasm')) throw new Error('app.js enthält pyodide.asm.wasm');

  const dist = join(folder, 'dist');
  rmSync(dist, { recursive: true, force: true });
  for (const name of ['index.html', 'style.css', 'lizenzen']) cpSync(own(name), join(dist, name), { recursive: true });
  cpSync(join(work, 'plugin/app.js'), join(dist, 'app.js'));
  const pyodide = join(work, 'node_modules/pyodide');
  cpSync(join(pyodide, 'pyodide.asm.wasm'), join(dist, 'pyodide/pyodide.asm.wasm'));
  // Die Endung `.zip` nimmt tech-exam nicht an.
  cpSync(join(pyodide, 'python_stdlib.zip'), join(dist, 'pyodide/python_stdlib.data'));
} finally {
  rmSync(work, { recursive: true, force: true });
}

import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LIMITS, readPackage } from './paket.mjs';

const TEMPLATE = join(import.meta.dirname, '../vorlage');

let folder;
beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), 'paket-'));
  cpSync(TEMPLATE, folder, { recursive: true });
});
afterEach(() => rmSync(folder, { recursive: true, force: true }));

const problemsOf = (...args) => readPackage(folder, ...args).problems;

function changeManifest(change) {
  const path = join(folder, 'plugin.json');
  const manifest = JSON.parse(readFileSync(path, 'utf8'));
  change(manifest);
  writeFileSync(path, JSON.stringify(manifest));
}

describe('readPackage', () => {
  it('nimmt die Vorlage an', () => {
    const { problems, manifest, files } = readPackage(folder);
    expect(problems).toEqual([]);
    expect(manifest.id).toBe('mein-plugin');
    expect([...files.keys()].sort()).toEqual(['LICENSE', 'dist/app.js', 'dist/index.html', 'dist/style.css', 'plugin.json']);
  });

  it('rechnet dieselbe Prüfsumme wie der Befehl in der Anleitung', () => {
    const command = 'find plugin.json LICENSE dist -type f | LC_ALL=C sort | xargs sha256sum | sha256sum';
    const [expected] = execFileSync('sh', ['-c', command], { cwd: folder, encoding: 'utf8' }).split(' ');
    expect(readPackage(folder).sha256).toBe(expected);
  });

  it.each(['plugin.json', 'LICENSE', 'dist/index.html'])('verlangt %s', path => {
    rmSync(join(folder, path));
    expect(problemsOf()).toEqual([`${path} fehlt`]);
  });

  it('nimmt die Lizenz aus der Wurzel des Repos, wenn dem Ordner eine fehlt', () => {
    const { sha256 } = readPackage(folder);
    rmSync(join(folder, 'LICENSE'));
    const found = readPackage(folder, TEMPLATE);
    expect(found.problems).toEqual([]);
    expect(found.sha256).toBe(sha256);
  });

  it('nennt unbekannte, fehlende und falsche Felder', () => {
    changeManifest(manifest => {
      manifest.autor = 'ich';
      delete manifest.network.sendsAnswers;
      manifest.settings[0].min = 'zwei';
    });
    expect(problemsOf()).toEqual([
      expect.stringContaining('network.sendsAnswers'),
      expect.stringContaining('settings.0.min'),
      expect.stringContaining('autor'),
    ]);
  });

  it('weist eine Datei ab, die kein JSON ist', () => {
    writeFileSync(join(folder, 'plugin.json'), '{');
    expect(problemsOf()).toEqual(['plugin.json ist kein gültiges JSON in UTF-8']);
  });

  it('weist fremde Endungen und Links ab', () => {
    writeFileSync(join(folder, 'dist/daten.xml'), '<a/>');
    symlinkSync('/etc/hostname', join(folder, 'dist/name.txt'));
    expect(problemsOf()).toHaveLength(2);
    expect(problemsOf()).toEqual(expect.arrayContaining([expect.stringContaining('dist/daten.xml'), expect.stringContaining('dist/name.txt')]));
  });

  it('hält die Grenzen für Grösse und Anzahl ein', () => {
    writeFileSync(join(folder, 'dist/gross.bin'), Buffer.alloc(LIMITS.fileBytes + 1));
    expect(problemsOf()).toEqual([expect.stringContaining('dist/gross.bin ist')]);

    writeFileSync(join(folder, 'dist/gross.bin'), Buffer.alloc(LIMITS.fileBytes));
    writeFileSync(join(folder, 'dist/gross2.bin'), Buffer.alloc(LIMITS.fileBytes));
    expect(problemsOf()).toEqual([expect.stringContaining('Das Paket ist')]);

    rmSync(join(folder, 'dist/gross.bin'));
    rmSync(join(folder, 'dist/gross2.bin'));
    for (let index = 0; index < LIMITS.files; index++) writeFileSync(join(folder, `dist/${index}.txt`), 'x');
    expect(problemsOf()).toEqual([expect.stringContaining(`erlaubt sind ${LIMITS.files}`)]);
  });
});

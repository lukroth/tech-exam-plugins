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
    expect([...files.keys()].sort()).toEqual(['LICENSE', 'dist/app.js', 'dist/index.html', 'dist/style.css', 'grader.js', 'plugin.json']);
  });

  it.each([
    ['mit Bewerter', true, 'plugin.json LICENSE dist grader.js'],
    // Dann liegt `grader.js` zwar da, gehört aber nicht zum Paket.
    ['ohne Bewerter', false, 'plugin.json LICENSE dist'],
  ])('rechnet dieselbe Prüfsumme wie der Befehl von Hand, %s', (_, grader, paths) => {
    changeManifest(manifest => {
      manifest.grader = grader;
    });
    const command = `find ${paths} -type f | LC_ALL=C sort | xargs sha256sum | sha256sum`;
    const [expected] = execFileSync('sh', ['-c', command], { cwd: folder, encoding: 'utf8' }).split(' ');
    expect(readPackage(folder).sha256).toBe(expected);
  });

  it.each(['plugin.json', 'LICENSE', 'dist/index.html', 'grader.js'])('verlangt %s', path => {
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

  it.each([
    ['ohne', undefined],
    ['mit leerer Liste', []],
  ])('verlangt eine Beispielaufgabe: %s', (_, examples) => {
    changeManifest(manifest => {
      manifest.examples = examples;
    });
    expect(problemsOf()).toEqual(['plugin.json: Es fehlt eine fertige Beispielaufgabe (examples), siehe docs/plugin-json.md']);
  });

  it('nennt das Feld, das in einer Beispielaufgabe fehlt', () => {
    changeManifest(manifest => {
      delete manifest.examples[0].solution;
    });
    expect(problemsOf()).toEqual([expect.stringContaining('examples.0.solution')]);
  });

  it.each([
    ['leer', '', 'grader.js ist leer'],
    ['mit Nullzeichen', '// \0', 'grader.js enthält ein Nullzeichen'],
    ['nicht in UTF-8', Buffer.from([0x2f, 0x2f, 0xff]), 'grader.js ist kein UTF-8'],
    ['mit Tippfehler', '// Bewerter\nfunction grade( {', 'grader.js:2: '],
    ['als Modul', 'export function grade() {}', 'grader.js:1: '],
  ])('weist einen Bewerter ab: %s', (_, code, problem) => {
    writeFileSync(join(folder, 'grader.js'), code);
    expect(problemsOf()).toEqual([expect.stringContaining(problem)]);
  });

  it('führt den Bewerter nicht aus', () => {
    writeFileSync(join(folder, 'grader.js'), 'throw new Error();');
    expect(problemsOf()).toEqual([]);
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
    writeFileSync(join(folder, 'grader.js'), ' '.repeat(LIMITS.graderBytes + 1));
    expect(problemsOf()).toEqual([expect.stringContaining('grader.js ist')]);
    writeFileSync(join(folder, 'grader.js'), ' '.repeat(LIMITS.graderBytes));

    // Eine Datei darf fast das ganze Paket ausmachen, für den Rest bleibt Platz.
    writeFileSync(join(folder, 'dist/gross.bin'), Buffer.alloc(LIMITS.packageBytes - 2 * LIMITS.graderBytes));
    expect(problemsOf()).toEqual([]);
    writeFileSync(join(folder, 'dist/gross2.bin'), Buffer.alloc(2 * LIMITS.graderBytes));
    expect(problemsOf()).toEqual([expect.stringContaining('Das Paket ist')]);

    rmSync(join(folder, 'dist/gross.bin'));
    rmSync(join(folder, 'dist/gross2.bin'));
    for (let index = 0; index < LIMITS.files; index++) writeFileSync(join(folder, `dist/${index}.txt`), 'x');
    expect(problemsOf()).toEqual([expect.stringContaining(`erlaubt sind ${LIMITS.files}`)]);
  });
});

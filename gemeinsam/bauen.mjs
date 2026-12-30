/**
 * Baut `dist/` eines Plugins aus seinem `src/`, für alle Plugins hier, die
 * ganz bei uns entstehen und nur Bibliotheken von npm mitbringen.
 *
 * `src/package.json` und `src/package-lock.json` halten die Bibliotheken fest,
 * darunter esbuild. Darum entsteht bei jedem Lauf dasselbe. Was jede
 * mitgelieferte Bibliothek an Lizenz verlangt, sammelt der Bau in
 * `dist/LIZENZEN.txt`; was dort fehlt, steht in `src/LIZENZ….txt`. Braucht npm
 * und das Netz.
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

const LICENSE_FILE = /^(licen[cs]e|copying|notice)/i;

/** `node_modules/@a/b/x.js` → `node_modules/@a/b`, auch verschachtelt. */
function packageFolder(path) {
  const [, folder] = /^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(path) ?? [];
  return folder;
}

function licenseOf(work, folder) {
  const { name, version, license, repository } = JSON.parse(readFileSync(join(work, folder, 'package.json'), 'utf8'));
  const files = readdirSync(join(work, folder)).filter(file => LICENSE_FILE.test(file));
  if (files.length === 0) throw new Error(`${name} bringt keinen Lizenztext mit`);
  const source = typeof repository === 'string' ? repository : (repository?.url ?? '');
  const texts = files.sort().map(file => readFileSync(join(work, folder, file), 'utf8').trim());
  return [`${name} ${version} (${license})`, source, '', ...texts].join('\n').replaceAll('\r', '');
}

/**
 * @param {string} folder der Ordner des Plugins
 * @param {{ scripts?: string[], copy?: Record<string, string> }} options
 *   `scripts`: was in `src/` gebündelt wird, jedes für sich, als gewöhnliches Skript.
 *   `copy`: Dateien aus `node_modules/`, mit ihrem Namen in `dist/`.
 *   `grader`: Das Skript in `src/`, das `grade` exportiert. Daraus entsteht `grader.js`,
 *   wenn Bewerter und Oberfläche sich Code teilen.
 *   `bundling`: weitere Angaben für esbuild, etwa Anpassungen an einer Bibliothek.
 */
export async function buildPlugin(folder, { scripts = ['app.js'], copy = {}, grader, bundling = {} } = {}) {
  const copyOfRepo = mkdtempSync(join(tmpdir(), `${basename(folder)}-`));
  // Dieselbe Tiefe wie im Repo, damit die Pfade nach `gemeinsam/` stimmen.
  const work = join(copyOfRepo, 'plugins', basename(folder), 'src');
  try {
    cpSync(join(folder, 'src'), work, { recursive: true, filter: path => !path.includes('.test.') });
    cpSync(join(import.meta.dirname, 'plugin'), join(copyOfRepo, 'gemeinsam/plugin'), { recursive: true, filter: path => !path.includes('.test.') });
    // Ohne Installationsskripte: esbuild läuft auch so.
    execFileSync('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: work, stdio: ['ignore', 'ignore', 'inherit'] });

    const esbuild = createRequire(join(work, 'package.json'))('esbuild');
    const { metafile } = await esbuild.build({
      absWorkingDir: work,
      entryPoints: scripts,
      outdir: 'fertig',
      bundle: true,
      minify: true,
      format: 'iife',
      target: ['chrome109', 'safari16.4'],
      // Bibliotheken fragen nach Node; im Browser kommt es nie so weit.
      external: ['fs', 'path', 'crypto'],
      charset: 'utf8',
      legalComments: 'none',
      metafile: true,
      logLevel: 'warning',
      ...bundling,
    });

    if (grader !== undefined) {
      esbuild.buildSync({
        absWorkingDir: work,
        entryPoints: [grader],
        outfile: 'grader.js',
        bundle: true,
        format: 'iife',
        globalName: 'grader',
        target: 'es2022',
        charset: 'utf8',
        banner: { js: '/* Gebaut mit bauen.mjs. Hier nichts von Hand ändern. */' },
        footer: { js: 'function grade(seed, answer, params, maxPoints) {\n  return grader.grade(seed, answer, params, maxPoints);\n}' },
        logLevel: 'warning',
      });
      cpSync(join(work, 'grader.js'), join(folder, 'grader.js'));
    }

    const packages = [...Object.keys(metafile.inputs), ...Object.keys(copy).map(path => `node_modules/${path}`)].map(packageFolder);
    const licenses = [...new Set(packages.filter(Boolean))].sort().map(path => licenseOf(work, path));
    const notices = readdirSync(work).filter(file => /^LIZENZ.*\.txt$/.test(file));
    licenses.push(...notices.sort().map(file => readFileSync(join(work, file), 'utf8').trim()));

    const dist = join(folder, 'dist');
    rmSync(dist, { recursive: true, force: true });
    mkdirSync(dist);
    for (const name of ['index.html', 'style.css']) if (existsSync(join(work, name))) cpSync(join(work, name), join(dist, name));
    cpSync(join(work, 'fertig'), dist, { recursive: true });
    for (const [from, to] of Object.entries(copy)) {
      mkdirSync(join(dist, to, '..'), { recursive: true });
      writeFileSync(join(dist, to), readFileSync(join(work, 'node_modules', from)));
    }
    if (licenses.length > 0) writeFileSync(join(dist, 'LIZENZEN.txt'), `${licenses.join(`\n\n${'='.repeat(80)}\n\n`)}\n`);
  } finally {
    rmSync(copyOfRepo, { recursive: true, force: true });
  }
}

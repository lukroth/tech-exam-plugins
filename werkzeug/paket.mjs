/**
 * Liest den Ordner eines Plugins, wie tech-exam ihn liest: `plugin.json`, die
 * Lizenz, `dist/` und, wenn das Plugin selbst bewertet, `grader.js`. Geprüft wird gegen `schnittstelle/`; eigene Regeln gibt es
 * hier keine. Was tech-exam darüber hinaus verlangt, steht in `docs/plugin-json.md`.
 */
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs';
import { basename, extname, join, relative, sep } from 'node:path';
import { Script } from 'node:vm';
import { z } from 'zod';

const fromInterface = name => JSON.parse(readFileSync(join(import.meta.dirname, '../schnittstelle', name), 'utf8'));

const { limits, extensions } = fromInterface('grenzen.json');
const manifestSchema = z.fromJSONSchema(fromInterface('plugin.schema.json'));

export const LIMITS = limits;

/** In dieser Reihenfolge gilt die erste, die es gibt, im Ordner des Plugins vor der Wurzel des Repos. */
const LICENSE_NAMES = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'COPYING'];
/** Dürfen ohne Endung in `dist/` liegen. */
const PLAIN_NAMES = ['LICENSE', 'NOTICE', 'COPYING'];

const isAllowedFile = path => PLAIN_NAMES.includes(basename(path)) || extensions.includes(extname(path).slice(1).toLowerCase());

const sha256 = content => createHash('sha256').update(content).digest('hex');

/**
 * Dieselbe Prüfsumme, die tech-exam beim Hinzufügen ausrechnet. Von Hand, im
 * Ordner des Plugins:
 *
 *     find plugin.json LICENSE dist -type f | LC_ALL=C sort | xargs sha256sum | sha256sum
 *
 * Bewertet das Plugin selbst, steht `grader.js` nach `dist`.
 */
function checksum(files) {
  const paths = [...files.keys()].sort((a, b) => (a < b ? -1 : 1));
  return sha256(paths.map(path => `${sha256(files.get(path))}  ${path}\n`).join(''));
}

/** Bei einem Feld mit mehreren Formen zählt die, zu der am wenigsten fehlt. */
function describeIssue({ code, path, message, errors = [] }) {
  if (code === 'invalid_union' && errors.length > 0) {
    const [closest] = errors.toSorted((a, b) => a.length - b.length);
    return closest.flatMap(issue => describeIssue({ ...issue, path: [...path, ...issue.path] }));
  }
  if (path.join('.') === 'examples' && ['invalid_type', 'too_small'].includes(code)) {
    return ['plugin.json: Es fehlt eine fertige Beispielaufgabe (examples), siehe docs/plugin-json.md'];
  }
  return [`plugin.json: ${path.join('.') || 'Inhalt'}: ${message}`];
}

function readManifest(content, problems) {
  let value;
  try {
    value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(content));
  } catch {
    problems.push('plugin.json ist kein gültiges JSON in UTF-8');
    return null;
  }
  const { success, error } = manifestSchema.safeParse(value);
  if (!success) problems.push(...error.issues.flatMap(describeIssue));
  return value;
}

/** Was gegen den Bewerter spricht. Er wird nur übersetzt, nie ausgeführt: Hier landet auch Code von Fremden. */
function graderProblems(content) {
  if (content.length === 0) return ['grader.js ist leer'];
  let code;
  try {
    code = new TextDecoder('utf-8', { fatal: true }).decode(content);
  } catch {
    return ['grader.js ist kein UTF-8'];
  }
  if (code.includes('\0')) return ['grader.js enthält ein Nullzeichen'];
  try {
    new Script(code, { filename: 'grader.js' });
    return [];
  } catch (error) {
    // Der Stapel beginnt mit Datei und Zeile.
    return [`${error.stack.split('\n')[0]}: ${error.message}`];
  }
}

function listDist(folder, problems) {
  const paths = [];
  // Mit den Dateitypen, denn so folgt Node keinem symbolischen Link.
  for (const entry of readdirSync(join(folder, 'dist'), { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const path = relative(folder, join(entry.parentPath, entry.name)).replaceAll(sep, '/');
    if (!isAllowedFile(path)) problems.push(`${path}: Diese Endung ist nicht erlaubt`);
    else if (path.length > LIMITS.pathChars) problems.push(`${path}: Der Pfad ist länger als ${LIMITS.pathChars} Zeichen`);
    else paths.push(path);
  }
  if (paths.length > LIMITS.files) problems.push(`dist/ enthält ${paths.length} Dateien, erlaubt sind ${LIMITS.files}`);
  return paths;
}

/**
 * @param {string} folder der Ordner des Plugins
 * @param {string} root die Wurzel des Repos: Fehlt dem Ordner die Lizenz, gilt ihre
 * @returns {{ problems: string[], manifest: any, files: Map<string, Buffer>, bytes: number, sha256: string }}
 */
export function readPackage(folder, root = folder) {
  const problems = [];
  const files = new Map();

  /** Ohne `maxBytes` gilt nur die Grenze für das ganze Paket. */
  function add(path, source, maxBytes = Infinity) {
    if (!lstatSync(source).isFile()) {
      problems.push(`${path} ist keine gewöhnliche Datei`);
      return;
    }
    const content = readFileSync(source);
    if (content.length > maxBytes) problems.push(`${path} ist ${content.length} Bytes gross, erlaubt sind ${maxBytes}`);
    files.set(path, content);
  }

  let manifest = null;
  if (existsSync(join(folder, 'plugin.json'))) {
    add('plugin.json', join(folder, 'plugin.json'), LIMITS.manifestBytes);
    if (files.has('plugin.json')) manifest = readManifest(files.get('plugin.json'), problems);
  } else problems.push('plugin.json fehlt');

  const license = [folder, root].flatMap(place => LICENSE_NAMES.map(name => join(place, name))).find(path => existsSync(path));
  if (license !== undefined) add('LICENSE', license, LIMITS.licenseBytes);
  else problems.push('LICENSE fehlt');

  if (lstatSync(join(folder, 'dist'), { throwIfNoEntry: false })?.isDirectory()) {
    for (const path of listDist(folder, problems)) add(path, join(folder, path));
  }
  if (!files.has('dist/index.html')) problems.push('dist/index.html fehlt');

  // Ohne `grader: true` überliest tech-exam die Datei.
  if (manifest?.grader === true) {
    const path = join(folder, 'grader.js');
    if (existsSync(path)) {
      add('grader.js', path, LIMITS.graderBytes);
      if (files.has('grader.js')) problems.push(...graderProblems(files.get('grader.js')));
    } else problems.push('grader.js fehlt');
  }

  const bytes = files.values().reduce((total, content) => total + content.length, 0);
  if (bytes > LIMITS.packageBytes) problems.push(`Das Paket ist ${bytes} Bytes gross, erlaubt sind ${LIMITS.packageBytes}`);

  return { problems, manifest, files, bytes, sha256: checksum(files) };
}

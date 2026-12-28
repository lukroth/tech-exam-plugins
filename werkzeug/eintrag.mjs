/**
 * Ein Eintrag im Verzeichnis der geprüften Plugins: seine Form, und ob er zu dem
 * passt, was im genannten Repo liegt. Aus dem Repo wird nichts ausgeführt.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { z } from 'zod';
import { LIMITS, readPackage } from './paket.mjs';

const FOLDER = '[A-Za-z0-9_][A-Za-z0-9._-]{0,99}';

export const entrySchema = z.strictObject({
  repo: z
    .string()
    .regex(/^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9._-]{1,100}$/, 'muss konto/name sein, klein geschrieben')
    .refine(repo => !/(\/\.{1,2}|\.git)$/.test(repo), 'ist kein Name eines Repos'),
  /** Leer: die Wurzel des Repos. */
  path: z.string().regex(new RegExp(`^(?:${FOLDER}(?:/${FOLDER}){0,4})?$`), 'ist kein Ordner im Repo'),
  commit: z.string().regex(/^[0-9a-f]{40}$/, 'muss die ganze Kennung des Commits sein'),
  packageSha256: z.string().regex(/^[0-9a-f]{64}$/, 'ist keine Prüfsumme'),
  /** Siehe {@link caseOf}. */
  case: z.enum(['A', 'B', 'C']),
  reviewedAt: z.iso.date(),
  note: z.string().max(1000),
});

/**
 * A: läuft ganz im Browser. B: lädt von anderen Servern, schickt aber laut
 * eigener Angabe keine Antworten dorthin. C: schickt Antworten an einen Server.
 */
export function caseOf({ level, sendsAnswers }) {
  if (level === 'none') return 'A';
  return sendsAnswers ? 'C' : 'B';
}

/**
 * Der Commit zu einem Branch, einem Tag oder einer Kennung. Er zählt nur, wenn
 * ein Branch oder Tag dieses Repos zu ihm führt: Unter dem Namen eines Repos gibt
 * GitHub auch Commits aus dessen Forks heraus.
 *
 * @param {string} url woher geklont wird
 * @param {string} ref
 * @param {string} work ein leerer Ordner
 */
export function resolveCommit(url, ref, work) {
  const git = (...args) =>
    execFileSync('git', args, { cwd: work, encoding: 'utf8', env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' } }).trim();

  // Nur die Commits, keine Dateien.
  git('clone', '--quiet', '--bare', '--filter=tree:0', '--', url, 'repo.git');
  let commit;
  try {
    commit = git('-C', 'repo.git', 'rev-parse', '--quiet', '--verify', '--end-of-options', `${ref}^{commit}`);
  } catch {
    throw new Error(`${ref} gibt es in ${url} auf keinem Branch und keinem Tag`);
  }
  if (git('-C', 'repo.git', 'for-each-ref', '--count=1', `--contains=${commit}`, 'refs/heads', 'refs/tags') === '') {
    throw new Error(`Zu ${commit} führt in ${url} kein Branch und kein Tag`);
  }
  return commit;
}

/** Packt das Archiv eines Repos aus, wenn es in den Grenzen bleibt. */
export function unpackRepo(archive, target) {
  if (archive.length > LIMITS.archiveBytes) throw new Error(`Das Repo ist gepackt ${archive.length} Bytes gross, erlaubt sind ${LIMITS.archiveBytes}`);
  let tar;
  try {
    tar = gunzipSync(archive, { maxOutputLength: LIMITS.archiveUnpackedBytes });
  } catch (error) {
    if (error.code !== 'ERR_BUFFER_TOO_LARGE') throw error;
    throw new Error(`Das Repo ist entpackt grösser als ${LIMITS.archiveUnpackedBytes} Bytes`);
  }
  mkdirSync(target);
  execFileSync('tar', ['-x', '-f', '-', '--strip-components=1', '-C', target], { input: tar });
  const entries = readdirSync(target, { recursive: true, withFileTypes: true }).length;
  if (entries > LIMITS.archiveEntries) throw new Error(`Das Repo enthält ${entries} Dateien und Ordner, erlaubt sind ${LIMITS.archiveEntries}`);
}

/**
 * Holt ein Plugin von GitHub und prüft es.
 *
 * @param {{ repo: string, path: string, ref: string }} source `ref`: Branch, Tag oder Commit
 */
export async function fetchPlugin({ repo, path, ref }) {
  const work = mkdtempSync(join(tmpdir(), 'verzeichnis-'));
  try {
    const commit = resolveCommit(`https://github.com/${repo}.git`, ref, work);
    const response = await fetch(`https://codeload.github.com/${repo}/tar.gz/${commit}`);
    if (!response.ok) throw new Error(`GitHub antwortet für ${repo} mit ${response.status}`);
    const root = join(work, 'inhalt');
    unpackRepo(Buffer.from(await response.arrayBuffer()), root);

    const plugin = readPackage(join(root, path), root);
    if (plugin.problems.length > 0) throw new Error(plugin.problems.join('\n'));
    return { commit, ...plugin };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** Der Eintrag zu einem geholten Plugin und der Name seiner Datei. */
export function entryFor({ repo, path }, { commit, manifest, sha256 }, { reviewedAt, note }) {
  const entry = { repo, path, commit, packageSha256: sha256, case: caseOf(manifest.network), reviewedAt, note };
  return { file: `${manifest.id}.json`, entry: entrySchema.parse(entry) };
}

/** Was im Eintrag anders steht als in seinem Repo. */
export function differences(file, entry, plugin) {
  const expected = entryFor(entry, plugin, entry);
  return [
    ...(file === expected.file ? [] : [`Die Datei muss ${expected.file} heissen`]),
    ...['packageSha256', 'case'].filter(key => entry[key] !== expected.entry[key]).map(key => `${key} muss ${expected.entry[key]} sein`),
  ];
}

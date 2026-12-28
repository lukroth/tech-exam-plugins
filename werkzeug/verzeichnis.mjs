#!/usr/bin/env node
/**
 * Das Verzeichnis der geprüften Plugins:
 *
 *     node werkzeug/verzeichnis.mjs                 prüft die Form aller Einträge
 *     node werkzeug/verzeichnis.mjs --seit <stand>  dazu den Inhalt aller, die sich seither geändert haben
 *     node werkzeug/verzeichnis.mjs --neu <konto/name[/ordner]> [--stand <branch, tag oder commit>] [--notiz <text>]
 *                                                   schreibt einen Eintrag, ohne --stand zum Haupt-Branch
 */
import { execFileSync } from 'node:child_process';
import { appendFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { parseArgs } from 'node:util';
import { z } from 'zod';
import { differences, entryFor, entrySchema, fetchPlugin, unpackRepo } from './eintrag.mjs';

const ROOT = join(import.meta.dirname, '..');
const DIRECTORY = join(ROOT, 'verzeichnis');

/** Womit ein Plugin andere Server erreichen oder sich selbst ersetzen kann: Diese Stellen schaut sich jemand an. */
const CALLS = /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|RTCPeerConnection|importScripts|location)\b/g;

const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { maxBuffer: 1024 ** 3 });

function readEntry(file) {
  let value;
  try {
    value = JSON.parse(readFileSync(join(DIRECTORY, file), 'utf8'));
  } catch {
    throw new Error(`verzeichnis/${file} ist kein gültiges JSON`);
  }
  const { success, data, error } = entrySchema.safeParse(value);
  if (!success) throw new Error(`verzeichnis/${file}:\n${z.prettifyError(error)}`);
  return data;
}

/** Das Verzeichnis liest tech-exam aus dem Archiv dieses Repos, und das darf nicht zu gross werden. */
function checkOwnSize() {
  const work = mkdtempSync(join(tmpdir(), 'repo-'));
  try {
    unpackRepo(git('archive', '--format=tar.gz', '--prefix=repo/', 'HEAD'), join(work, 'inhalt'));
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** Für die Person, die den Eintrag freigibt: wohin das Plugin spricht, an welchen Stellen und ob es selbst bewertet. */
function summary({ repo, path }, { commit, manifest, files, bytes }) {
  const { level, hosts = [], sendsAnswers } = manifest.network;
  const calls = [...files].flatMap(([file, content]) => {
    const counts = Object.entries(Object.groupBy(content.toString('latin1').match(CALLS) ?? [], call => call));
    return file.startsWith('dist/') && counts.length > 0 ? [`  - \`${file}\`: ${counts.map(([call, found]) => `${call} ${found.length}×`).join(', ')}`] : [];
  });
  return [
    `### ${manifest.id} ${manifest.version}`,
    '',
    `- [Quelle](https://github.com/${repo}/tree/${commit}/${path}), Lizenz ${manifest.license}, ${bytes} Bytes`,
    `- Netz: ${level}, Server: ${hosts.map(host => `\`${host}\``).join(', ') || 'keine'}, schickt Antworten: ${sendsAnswers ? 'ja' : 'nein, nach eigener Angabe'}`,
    '- Stellen zum Ansehen:',
    ...(calls.length > 0 ? calls : ['  - keine']),
    `- Bewertet selbst: ${manifest.grader === true ? 'ja. Steht in `feedback` nichts aus `params.key`? Lernende lesen es' : 'nein'}`,
    '',
  ].join('\n');
}

async function checkContent(file) {
  const entry = readEntry(file);
  const plugin = await fetchPlugin({ ...entry, ref: entry.commit });
  const problems = differences(file, entry, plugin);
  if (problems.length > 0) throw new Error(`verzeichnis/${file}:\n${problems.join('\n')}`);

  const text = summary(entry, plugin);
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
}

function changedEntries(since) {
  const paths = git('diff', '-z', '--name-only', '--no-renames', '--diff-filter=d', '--end-of-options', since, 'HEAD', '--', 'verzeichnis').toString();
  return paths
    .split('\0')
    .filter(path => /^verzeichnis\/[^/]+\.json$/.test(path))
    .map(path => basename(path));
}

async function addEntry(address, ref, note) {
  const [owner, name, ...folders] = address.split('/');
  const source = { repo: `${owner}/${name}`.toLowerCase(), path: folders.join('/') };
  const reviewedAt = new Date().toISOString().slice(0, 10);
  const { file, entry } = entryFor(source, await fetchPlugin({ ...source, ref }), { reviewedAt, note });
  writeFileSync(join(DIRECTORY, file), `${JSON.stringify(entry, null, 2)}\n`);
  console.log(`verzeichnis/${file} geschrieben`);
}

const { neu, stand, notiz, seit } = parseArgs({
  options: { neu: { type: 'string' }, stand: { type: 'string', default: 'HEAD' }, notiz: { type: 'string', default: '' }, seit: { type: 'string' } },
}).values;

if (neu !== undefined) {
  await addEntry(neu, stand, notiz);
} else {
  const files = readdirSync(DIRECTORY).filter(file => file.endsWith('.json'));
  files.forEach(readEntry);
  checkOwnSize();
  console.log(`Verzeichnis: ${files.length} Einträge in Ordnung`);
  if (seit !== undefined) for (const file of changedEntries(seit)) await checkContent(file);
}

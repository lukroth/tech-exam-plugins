import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { caseOf, differences, entryFor, entrySchema, resolveCommit, unpackRepo } from './eintrag.mjs';
import { readPackage } from './paket.mjs';

const ENTRY = {
  repo: 'konto/name',
  path: 'plugins/zaehler',
  commit: 'a'.repeat(40),
  packageSha256: 'b'.repeat(64),
  case: 'A',
  reviewedAt: '2026-12-28',
  note: '',
};

let work;
beforeEach(() => {
  work = mkdtempSync(join(tmpdir(), 'eintrag-'));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

describe('entrySchema', () => {
  it.each([{}, { path: '' }, { repo: 'konto/name.js' }])('nimmt an: %o', change => {
    expect(entrySchema.safeParse({ ...ENTRY, ...change }).success).toBe(true);
  });

  it.each([
    { repo: 'Konto/name' },
    { repo: 'name' },
    { repo: 'konto/..' },
    { repo: 'konto/name.git' },
    { path: '../name' },
    { path: '/name' },
    { path: 'a/b/c/d/e/f' },
    { path: undefined },
    { commit: 'main' },
    { packageSha256: 'B'.repeat(64) },
    { case: 'D' },
    { reviewedAt: '28.12.2026' },
    { note: undefined },
    { hinweis: '' },
  ])('weist ab: %o', change => {
    expect(entrySchema.safeParse({ ...ENTRY, ...change }).success).toBe(false);
  });
});

describe('caseOf', () => {
  it.each([
    ['A', { level: 'none', sendsAnswers: false }],
    ['B', { level: 'start', sendsAnswers: false }],
    ['B', { level: 'always', sendsAnswers: false }],
    ['C', { level: 'always', sendsAnswers: true }],
  ])('%s: %o', (expected, network) => {
    expect(caseOf(network)).toBe(expected);
  });
});

describe('Eintrag und Repo', () => {
  const plugin = { commit: ENTRY.commit, ...readPackage(join(import.meta.dirname, '../vorlage')) };

  it('passen zusammen, wenn der Eintrag aus dem Repo stammt', () => {
    const { file, entry } = entryFor(ENTRY, plugin, ENTRY);
    expect(file).toBe('mein-plugin.json');
    expect(differences(file, entry, plugin)).toEqual([]);
  });

  it('passen nicht bei anderem Namen, Inhalt oder Netz', () => {
    expect(differences('zaehler.json', { ...ENTRY, case: 'B' }, plugin)).toEqual([
      'Die Datei muss mein-plugin.json heissen',
      `packageSha256 muss ${plugin.sha256} sein`,
      'case muss A sein',
    ]);
  });
});

describe('ein Repo', () => {
  let repo;
  const git = (...args) => execFileSync('git', ['-C', repo, '-c', 'user.name=Test', '-c', 'user.email=test@example.org', ...args], { encoding: 'utf8' }).trim();
  const commit = message => {
    git('commit', '--quiet', '--allow-empty', '-m', message);
    return git('rev-parse', 'HEAD');
  };
  const resolve = (ref, url = repo) => {
    const target = mkdtempSync(join(work, 'klon-'));
    return resolveCommit(url, ref, target);
  };

  beforeEach(() => {
    repo = join(work, 'repo');
    mkdirSync(repo);
    git('init', '--quiet', '--initial-branch=main');
  });

  it('findet einen älteren Commit auf dem Branch', () => {
    const older = commit('eins');
    commit('zwei');
    expect(resolve(older)).toBe(older);
  });

  it('löst ein Tag auf, auch wenn kein Branch mehr dorthin führt', () => {
    commit('eins');
    git('checkout', '--quiet', '--detach');
    const tagged = commit('zwei');
    git('tag', '-a', 'v1', '-m', 'v1');
    git('checkout', '--quiet', 'main');
    expect(resolve('v1')).toBe(tagged);
  });

  it('weist einen Commit ab, der nur in einem Pull Request steht', () => {
    commit('eins');
    git('checkout', '--quiet', '--detach');
    const foreign = commit('von anderswo');
    git('update-ref', 'refs/pull/1/head', foreign);
    git('checkout', '--quiet', 'main');
    // Vom Pfad kopiert git auch, wozu nichts führt; über das Protokoll fehlt der Commit ganz.
    expect(() => resolve(foreign)).toThrow('kein Branch und kein Tag');
    expect(() => resolve(foreign, `file://${repo}`)).toThrow('auf keinem Branch und keinem Tag');
  });

  it('packt den Inhalt ohne den obersten Ordner aus', () => {
    mkdirSync(join(repo, 'plugins'));
    writeFileSync(join(repo, 'plugins/liesmich.md'), 'Hallo');
    git('add', '.');
    commit('eins');
    const archive = execFileSync('git', ['-C', repo, 'archive', '--format=tar.gz', '--prefix=repo-main/', 'HEAD']);
    unpackRepo(archive, join(work, 'inhalt'));
    expect(execFileSync('cat', [join(work, 'inhalt/plugins/liesmich.md')], { encoding: 'utf8' })).toBe('Hallo');
  });
});

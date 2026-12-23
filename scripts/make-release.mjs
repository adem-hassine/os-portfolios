#!/usr/bin/env node
/**
 * Publish a verified source snapshot to release/<os>.
 * Each single-OS release keeps its own history and excludes other OS folders.
 * The source checkout is untouched and nothing is pushed.
 *
 *   npm run release -- macos
 *   npm run release -- windows --from feat/x
 *   npm run release -- --all
 */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findMissingAssets } from './lib/asset-refs.mjs';

/** Release name → OS folders it keeps. */
const RELEASES = {
  macos: ['macos'],
  ubuntu: ['ubuntu'],
  windows: ['windows'],
  all: ['macos', 'ubuntu', 'windows'],
};

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
const gitOk = (args, cwd = root) => spawnSync('git', args, { cwd, encoding: 'utf8' }).status === 0;
const run = (cmd, args, cwd) => {
  const res = spawnSync(cmd, args, { cwd, encoding: 'utf8', shell: process.platform === 'win32' });
  return { ok: res.status === 0, output: `${res.stdout ?? ''}${res.stderr ?? ''}` };
};

const args = process.argv.slice(2);
const fromIndex = args.indexOf('--from');
const from = fromIndex >= 0 ? args[fromIndex + 1] : 'main';
if (!from || from.startsWith('--')) {
  console.error('--from requires a source ref.');
  process.exit(1);
}
const names = args.includes('--all')
  ? Object.keys(RELEASES)
  : args.filter((a, i) => !a.startsWith('--') && (fromIndex < 0 || i !== fromIndex + 1));

const unknown = names.filter(n => !Object.hasOwn(RELEASES, n));
if (!names.length || unknown.length) {
  console.error(`Usage: npm run release -- <${Object.keys(RELEASES).join('|')}> [--from <ref>] | --all`);
  if (unknown.length) console.error(`Unknown release: ${unknown.join(', ')}`);
  process.exit(1);
}
if (!gitOk(['rev-parse', '--verify', '--quiet', `${from}^{commit}`])) {
  console.error(`Source ref not found: ${from}`);
  process.exit(1);
}

const source = git(['rev-parse', `${from}^{commit}`]);
const sourceSha = source.slice(0, 7);
if (!gitOk(['rev-parse', '--verify', '--quiet', `${source}:src/os`])) {
  console.error(`${from} has no src/os/ folder, so it predates the per-OS layout. Pick a newer --from.`);
  process.exit(1);
}
const osInSource = git(['ls-tree', '-d', '--name-only', `${source}:src/os/`])
  .split('\n')
  .filter(Boolean);

/** Paths a release must not contain: every OS folder it doesn't keep. */
const strippedPaths = keep => osInSource.filter(id => !keep.includes(id)).flatMap(id => [`src/os/${id}`, `public/${id}`]);

function verify(worktree) {
  const missing = findMissingAssets(worktree);
  if (missing.length) return { ok: false, step: 'assets', output: missing.map(m => `${m.file}: ${m.ref}`).join('\n') };
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'release-dist-'));
  try {
    for (const [step, cmd, cmdArgs] of [
      ['type-check', 'npx', ['tsc', '-p', 'tsconfig.app.json', '--noEmit']],
      ['build', 'npx', ['vite', 'build', '--logLevel', 'error', '--outDir', outDir, '--emptyOutDir']],
    ]) {
      const res = run(cmd, cmdArgs, worktree);
      if (!res.ok) return { ok: false, step, output: res.output };
    }
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
  return { ok: true };
}

function cleanupWorktree(worktree) {
  // Unlink the node_modules junction first so removing the worktree can never
  // follow it into the real node_modules.
  const link = path.join(worktree, 'node_modules');
  if (fs.existsSync(link)) fs.unlinkSync(link);
  gitOk(['worktree', 'remove', '--force', worktree]);
  fs.rmSync(worktree, { recursive: true, force: true });
}

const results = [];
for (const name of names) {
  const keep = RELEASES[name];
  const branch = `release/${name}`;
  const ref = `refs/heads/${branch}`;
  const exists = gitOk(['show-ref', '--verify', '--quiet', ref]);
  const previous = exists ? git(['rev-parse', ref]) : null;
  const strip = strippedPaths(keep);
  console.log(`\n▶ ${branch} (${keep.join(', ')}) from ${from} @ ${sourceSha}`);

  const absent = keep.filter(id => !osInSource.includes(id));
  if (absent.length) {
    console.error(`  ✗ Source is missing OS folders: ${absent.join(', ')}`);
    results.push({ branch, ok: false });
    continue;
  }
  if (git(['worktree', 'list', '--porcelain']).split('\n').includes(`branch ${ref}`)) {
    console.error(`  ✗ ${branch} is checked out. Switch to another branch first.`);
    results.push({ branch, ok: false });
    continue;
  }

  const worktree = fs.mkdtempSync(path.join(os.tmpdir(), `release-${name}-`));
  fs.rmSync(worktree, { recursive: true, force: true });
  let ok = false;
  try {
    git(['worktree', 'add', '--quiet', '--detach', worktree, source]);
    if (strip.length) git(['rm', '-r', '-f', '--quiet', '--ignore-unmatch', '--', ...strip], worktree);

    fs.symlinkSync(path.join(root, 'node_modules'), path.join(worktree, 'node_modules'), 'junction');
    const check = verify(worktree);
    console.log(`  ${check.ok ? '✓' : '✗'} assets, type-check, build${check.ok ? '' : ` (failed at ${check.step})`}`);
    if (!check.ok) throw new Error(check.output.split('\n').slice(0, 40).join('\n'));

    const tree = git(['write-tree'], worktree);
    if (!previous || git(['rev-parse', `${previous}^{tree}`]) !== tree) {
      const message = `${name === 'all' ? 'common' : name} - release from ${from} ${sourceSha}`;
      const parents = previous ? ['-p', previous] : [];
      const commit = git(['commit-tree', tree, ...parents, '-m', message], worktree);
      // Compare-and-swap prevents overwriting a concurrent branch update.
      git(['update-ref', ref, commit, previous ?? '0'.repeat(source.length)]);
    }
    console.log(`  ✓ ${branch} → ${git(['rev-parse', '--short', branch])}`);
    ok = true;
  } catch (error) {
    console.error(`  ✗ ${error.message}`);
  } finally {
    cleanupWorktree(worktree);
  }
  results.push({ branch, ok });
}

gitOk(['worktree', 'prune']);
console.log('\nReleases:');
for (const { branch, ok } of results) console.log(`  ${ok ? 'OK  ' : 'FAIL'}  ${branch}`);
const done = results.filter(r => r.ok).map(r => r.branch);
if (done.length) console.log(`\nPush with:\n  git push origin ${done.join(' ')}`);
process.exit(results.every(r => r.ok) ? 0 : 1);

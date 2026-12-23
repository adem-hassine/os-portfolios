#!/usr/bin/env node
/**
 * Proves every OS under src/os/ stands alone: for each one, copy the project
 * to a temp folder, delete every other OS folder (src/os/<id> and
 * public/<id>), then check asset paths, type-check and build.
 *
 *   npm run verify:os-isolation            # check every OS
 *   npm run verify:os-isolation -- windows # check only the listed OS(es)
 *   ... -- --keep                          # keep the temp copies for inspection
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findMissingAssets } from './lib/asset-refs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const osDir = path.join(root, 'src', 'os');
const SKIP = new Set(['node_modules', 'dist', '.git', '.idea', '.claude']);

const args = process.argv.slice(2);
const keep = args.includes('--keep');
const all = fs
  .readdirSync(osDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name);
const wanted = args.filter(a => !a.startsWith('--'));
const unknown = wanted.filter(id => !all.includes(id));
if (unknown.length) {
  console.error(`Unknown OS: ${unknown.join(', ')}. Available: ${all.join(', ')}`);
  process.exit(1);
}
const targets = wanted.length ? wanted : all;

const run = (cmd, cmdArgs, cwd) => {
  const res = spawnSync(cmd, cmdArgs, { cwd, stdio: 'pipe', encoding: 'utf8', shell: process.platform === 'win32' });
  return { ok: res.status === 0, output: `${res.stdout ?? ''}${res.stderr ?? ''}` };
};

const results = [];
for (const id of targets) {
  const work = fs.mkdtempSync(path.join(os.tmpdir(), `os-isolation-${id}-`));
  process.stdout.write(`\n▶ ${id}: only src/os/${id} kept (${work})\n`);

  fs.cpSync(root, work, {
    recursive: true,
    filter: src => !SKIP.has(path.basename(src)) || path.dirname(src) !== root,
  });
  for (const other of all.filter(o => o !== id)) {
    fs.rmSync(path.join(work, 'src', 'os', other), { recursive: true, force: true });
    fs.rmSync(path.join(work, 'public', other), { recursive: true, force: true });
  }
  // Reuse installed packages; a junction needs no admin rights on Windows.
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(work, 'node_modules'), 'junction');

  // `tsc -p` (not `-b`) so no build info is written into the shared node_modules.
  const steps = [
    ['type-check', 'npx', ['tsc', '-p', 'tsconfig.app.json', '--noEmit']],
    ['build', 'npx', ['vite', 'build', '--logLevel', 'error']],
  ];
  let failed = null;
  const missing = findMissingAssets(work);
  process.stdout.write(`  ${missing.length ? '✗' : '✓'} assets\n`);
  if (missing.length) {
    failed = { step: 'assets', output: missing.map(m => `${m.file}: ${m.ref} not in public/`).join('\n') };
  }
  for (const [name, cmd, cmdArgs] of failed ? [] : steps) {
    const res = run(cmd, cmdArgs, work);
    process.stdout.write(`  ${res.ok ? '✓' : '✗'} ${name}\n`);
    if (!res.ok) {
      failed = { step: name, output: res.output };
      break;
    }
  }
  results.push({ id, failed });
  if (failed) console.error(failed.output.split('\n').slice(0, 40).join('\n'));

  if (!keep) {
    fs.unlinkSync(path.join(work, 'node_modules'));
    fs.rmSync(work, { recursive: true, force: true });
  }
}

console.log('\nOS isolation:');
for (const { id, failed } of results) console.log(`  ${failed ? 'FAIL' : 'PASS'}  ${id}${failed ? ` (${failed.step})` : ''}`);
process.exit(results.some(r => r.failed) ? 1 : 0);

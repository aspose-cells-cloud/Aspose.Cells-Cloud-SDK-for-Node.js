#!/usr/bin/env node
// Portable Node test runner.
//
// Node 18 does not expand globs on Windows, while Node 22+ treats a directory
// argument differently. This runner discovers *.test.js files itself and
// passes explicit paths to the built-in test runner.
//
// Usage:
//   node scripts/run-tests.mjs tests
//   node scripts/run-tests.mjs tests/integration --test-name-pattern MyCase

import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const roots = [];
const extra = [];

for (const arg of args) {
  if (arg.startsWith('--')) {
    extra.push(arg);
  } else {
    roots.push(arg);
  }
}

if (roots.length === 0) {
  roots.push('tests');
}

const files = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(path);
    } else if (entry.isFile() && entry.name.endsWith('.test.js')) {
      files.push(resolve(path));
    }
  }
}

for (const root of roots) {
  const stat = statSync(root, { throwIfNoEntry: false });
  if (!stat) {
    continue;
  }
  if (stat.isDirectory()) {
    walk(root);
  } else if (root.endsWith('.test.js')) {
    files.push(resolve(root));
  }
}

if (files.length === 0) {
  console.error(`No *.test.js files found under: ${roots.join(', ')}`);
  process.exit(1);
}

files.sort();
const result = spawnSync(
  process.execPath,
  ['--test', '--test-concurrency=1', ...extra, ...files],
  { stdio: 'inherit' },
);

process.exit(result.status === null ? 1 : result.status);

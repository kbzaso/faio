#!/usr/bin/env node
// Cuts a version from CHANGELOG.md into package.json.
//
//   pnpm release              # top section is [Unreleased]: pass a bump
//   pnpm release minor        # patch | minor | major
//   pnpm release --dry-run    # print the plan, change nothing
//
// The changelog is the source of truth. If its first `## ` heading already
// names a version (`## [0.2.0]` or `## [0.2.0] - 2026-12-16`), that version
// is the release and package.json is synced to it. Otherwise the bump argument
// names it: the [Unreleased] section becomes a dated entry and a fresh, empty
// [Unreleased] is left above it. Nothing is committed or tagged — that stays
// manual on purpose.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const changelogPath = join(root, 'CHANGELOG.md');
const pkgPath = join(root, 'package.json');

const SEMVER = /^\d+\.\d+\.\d+$/;
const HEADING = /^## \[?(\d+\.\d+\.\d+|Unreleased)\]?(?:\s+[-—]\s+(\d{4}-\d{2}-\d{2}))?\s*$/;
const BUMPS = ['patch', 'minor', 'major'];

const fail = (message) => {
  console.error(`release: ${message}`);
  process.exit(1);
};

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const bump = args.find((arg) => !arg.startsWith('--'));

const changelog = readFileSync(changelogPath, 'utf8');
const pkgRaw = readFileSync(pkgPath, 'utf8');

const current = pkgRaw.match(/"version":\s*"([^"]+)"/)?.[1];
if (!current || !SEMVER.test(current)) {
  fail(`package.json has no semver "version" (found ${current ?? 'nothing'})`);
}

const lines = changelog.split('\n');
const at = lines.findIndex((line) => line.startsWith('## '));
if (at === -1) fail('CHANGELOG.md has no "## " section — nothing to release');

const heading = lines[at].match(HEADING);
if (!heading) fail(`unrecognised changelog heading: ${lines[at]}`);

// Local calendar day, not UTC: a release cut after midnight should carry the
// day it was cut on.
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

const [major, minor, patch] = current.split('.').map(Number);
let next;
let changelogNote;

if (heading[1] === 'Unreleased') {
  if (!bump) fail('the top section is [Unreleased] — pass a bump: pnpm release patch|minor|major');
  if (!BUMPS.includes(bump)) fail(`unknown bump "${bump}" — use ${BUMPS.join(', ')}`);

  // An empty section would cut a version that announces nothing.
  const end = lines.findIndex((line, i) => i > at && line.startsWith('## '));
  const body = lines.slice(at + 1, end === -1 ? lines.length : end);
  if (!body.some((line) => line.trim())) fail('[Unreleased] is empty — write the changes first');

  next = bump === 'patch'
    ? `${major}.${minor}.${patch + 1}`
    : bump === 'minor'
      ? `${major}.${minor + 1}.0`
      : `${major + 1}.0.0`;

  // A fresh, empty [Unreleased] above the dated entry this section becomes.
  lines[at] = `## [Unreleased]\n\n## [${next}] - ${today}`;
  changelogNote = `## [Unreleased] → ## [${next}] - ${today}`;
} else {
  next = heading[1];
  const [a, b, c] = next.split('.').map(Number);
  if ((a - major || b - minor || c - patch) <= 0) {
    fail(`changelog top is ${next}, not newer than package.json ${current} — nothing to release`);
  }
  if (heading[2]) {
    changelogNote = `## [${next}] (already dated)`;
  } else {
    lines[at] = `## [${next}] - ${today}`;
    changelogNote = `## [${next}] → ## [${next}] - ${today}`;
  }
}

const pkgNext = pkgRaw.replace(/("version":\s*")[^"]+(")/, `$1${next}$2`);
if (pkgNext === pkgRaw) fail('could not find the "version" key in package.json');

console.log(`${dryRun ? '[dry-run] ' : ''}release ${current} → ${next}${bump && heading[1] === 'Unreleased' ? ` (${bump})` : ''}`);
console.log(`  package.json   "version": "${current}" → "${next}"`);
console.log(`  CHANGELOG.md   ${changelogNote}`);

if (!dryRun) {
  writeFileSync(changelogPath, lines.join('\n'));
  writeFileSync(pkgPath, pkgNext);
}
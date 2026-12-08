#!/usr/bin/env node
/**
 * Open Arbor Public Repository Hygiene Gate (scripts/check-public-hygiene.mjs)
 * Blocks internal directives, agent configs, secret files, local workstation paths,
 * and scrubbed personal/internal identifiers from entering public commits or builds.
 *
 * Usage:
 *   node scripts/check-public-hygiene.mjs           # scans git ls-files (or workspace tree in Docker)
 *   node scripts/check-public-hygiene.mjs --staged  # scans staged files for pre-commit hook
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const stagedOnly = process.argv.includes('--staged');

const BLOCKED_PATH_PATTERNS = [
  { name: 'internal directive/dispatch/frontend brief', re: /(?:^|\/)(?:DIRECTIVE_|DISPATCH_|HERMES_|OPENARBOR_FRONTEND_)/i },
  { name: 'agent runtime directory', re: /^\.agents\// },
  { name: 'internal marketing/directives directory', re: /^(?:marketing|directives)\// },
  { name: 'internal strategy/brand doc', re: /^docs\/(?:0\d|1[01245]|099)_/ },
  { name: 'internal 2031 strategic spec', re: /^docs\/13_STRATEGIC_/ },
  { name: 'secret, key, or backup artifact', re: /\.(?:env|pem|key|token|pat|swp|bak|backup)$/i },
];

const CONTENT_EXEMPT_PATHS = new Set([
  '.gitignore',
  '.dockerignore',
  '.gcloudignore',
  'scripts/check-public-hygiene.mjs',
]);

const BINARY_EXTENSIONS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.gz', '.zip', '.tar',
]);

const BLOCKED_CONTENT_PATTERNS = [
  { name: 'local home directory path', re: /\/home\/george\//i },
  { name: 'internal vault path', re: /Myceliate_Master\//i },
  { name: 'internal brain record reference', re: /\bbodhi\/[a-z0-9_-]+/i },
  { name: 'internal COMPOST exchange reference', re: /\bCOMPOST\// },
  { name: 'scrubbed personal credential claim', re: /Oak Wilt Qualified/i },
];

function walkFiles(dir, relPrefix = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'out') continue;
      if (rel === 'deploy/fixtures') continue;
      results.push(...walkFiles(path.join(dir, entry.name), rel));
    } else if (entry.isFile()) {
      results.push(rel);
    }
  }
  return results;
}

function listTargetFiles() {
  const hasGit = fs.existsSync(path.join(rootDir, '.git'));
  if (stagedOnly) {
    const out = execFileSync(
      'git',
      ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'],
      { cwd: rootDir, encoding: 'utf8' }
    );
    return out.split('\0').filter(Boolean);
  }
  if (hasGit) {
    const out = execFileSync('git', ['ls-files', '-z'], { cwd: rootDir, encoding: 'utf8' });
    return out.split('\0').filter(Boolean);
  }
  return walkFiles(rootDir).sort();
}

const files = listTargetFiles();
const violations = [];

for (const relPath of files) {
  const normalized = relPath.replace(/\\/g, '/');

  for (const rule of BLOCKED_PATH_PATTERNS) {
    if (rule.re.test(normalized)) {
      violations.push({ file: normalized, line: 0, rule: `blocked path (${rule.name})` });
    }
  }

  if (CONTENT_EXEMPT_PATHS.has(normalized)) continue;
  const ext = path.extname(normalized).toLowerCase();
  if (BINARY_EXTENSIONS.has(ext)) continue;

  const absPath = path.join(rootDir, normalized);
  if (!fs.existsSync(absPath) || !fs.statSync(absPath).isFile()) continue;

  const raw = fs.readFileSync(absPath, 'utf8');
  const lines = raw.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    for (const rule of BLOCKED_CONTENT_PATTERNS) {
      if (rule.re.test(lineText)) {
        violations.push({
          file: normalized,
          line: i + 1,
          rule: `blocked content (${rule.name})`,
        });
      }
    }
  }
}

if (violations.length > 0) {
  console.error(`[FAIL] Public repository hygiene gate found ${violations.length} violation(s):`);
  for (const v of violations) {
    const loc = v.line > 0 ? `${v.file}:${v.line}` : v.file;
    console.error(`  - ${loc}: ${v.rule}`);
  }
  process.exit(1);
}

console.log(
  `[PASS] Public repository hygiene gate verified (${files.length} ${stagedOnly ? 'staged' : 'tracked'} files, 0 blocked paths or internal leaks)`
);

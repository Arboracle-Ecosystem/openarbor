#!/usr/bin/env node
/**
 * Open Arbor v2.2 Static Multi-Page Web Builder (esbuild)
 * Bundles certified src/core engines, municipal ordinance commons, 41-tool catalog,
 * JSON Schemas, multi-page UI modules, static crawlable Case Gallery (D3),
 * Service Worker (D4), and Falsifiability Page (D7) into a self-contained static artifact in out/.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { generateCasesAndMethods } from './generate-cases-and-methods.mjs';
import { generatePwaAssets } from './pwa-assets.mjs';
import { GALLERY_CASES } from './pages/masterwork-core.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'out');

fs.mkdirSync(outDir, { recursive: true });

await esbuild.build({
  entryPoints: [path.join(rootDir, 'web/app.js')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  minifyWhitespace: true,
  minifySyntax: true,
  outfile: path.join(outDir, 'openarbor-bundle.js'),
  alias: {
    'node:crypto': path.join(rootDir, 'web/crypto-shim.js'),
  },
  legalComments: 'inline',
});

// 1. Copy root portal HTML, shared stylesheet, discovery/404 assets, and offline Service Worker (if present)
fs.copyFileSync(path.join(rootDir, 'web/index.html'), path.join(outDir, 'index.html'));
fs.copyFileSync(path.join(rootDir, 'web/styles.css'), path.join(outDir, 'styles.css'));
for (const rootStaticFile of ['robots.txt', 'llms.txt', 'llms-full.txt', '404.html']) {
  const srcPath = path.join(rootDir, 'web', rootStaticFile);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(outDir, rootStaticFile));
  }
}
const swSrcPath = path.join(rootDir, 'web/sw.js');
if (fs.existsSync(swSrcPath)) {
  fs.copyFileSync(swSrcPath, path.join(outDir, 'sw.js'));
}
fs.rmSync(path.join(outDir, '.nojekyll'), { force: true });

// 2. Copy route index.html pages (/demo/, /tools/, /ordinances/, /mcp/, /spec/, /boundary/)
const routes = ['demo', 'tools', 'ordinances', 'mcp', 'spec', 'boundary'];
for (const route of routes) {
  const srcHtml = path.join(rootDir, 'web', route, 'index.html');
  if (fs.existsSync(srcHtml)) {
    const destRouteDir = path.join(outDir, route);
    fs.mkdirSync(destRouteDir, { recursive: true });
    fs.copyFileSync(srcHtml, path.join(destRouteDir, 'index.html'));
  }
}

// 3. Copy JSON Schemas to out/schemas/
const schemasSrcDir = path.join(rootDir, 'schemas');
const schemasOutDir = path.join(outDir, 'schemas');
if (fs.existsSync(schemasSrcDir)) {
  fs.mkdirSync(schemasOutDir, { recursive: true });
  for (const file of fs.readdirSync(schemasSrcDir).sort()) {
    if (file.endsWith('.json')) {
      fs.copyFileSync(path.join(schemasSrcDir, file), path.join(schemasOutDir, file));
    }
  }
}

// 4. Copy open datasets to out/data/ordinances/ and out/data/catalog/
const dataSubdirs = ['ordinances', 'catalog'];
for (const sub of dataSubdirs) {
  const srcSubDir = path.join(rootDir, 'data', sub);
  const destSubDir = path.join(outDir, 'data', sub);
  if (fs.existsSync(srcSubDir)) {
    fs.mkdirSync(destSubDir, { recursive: true });
    for (const file of fs.readdirSync(srcSubDir).sort()) {
      if (file.endsWith('.json')) {
        fs.copyFileSync(path.join(srcSubDir, file), path.join(destSubDir, file));
      }
    }
  }
}

// 4b. Copy portable Steward Agent Pack to out/agents/openarbor-steward/
const agentsSrcDir = path.join(rootDir, 'agents', 'openarbor-steward');
const agentsOutDir = path.join(outDir, 'agents', 'openarbor-steward');
if (fs.existsSync(agentsSrcDir)) {
  fs.mkdirSync(agentsOutDir, { recursive: true });
  for (const file of fs.readdirSync(agentsSrcDir).sort()) {
    const srcFile = path.join(agentsSrcDir, file);
    if (fs.statSync(srcFile).isFile()) {
      fs.copyFileSync(srcFile, path.join(agentsOutDir, file));
    }
  }
}

// 4c. Copy root license, notice, governance, citation, contributing, errata, cohort, and layer docs into out/
for (const rootDoc of ['LICENSE', 'LICENSE-DATA', 'NOTICE', 'CONTRIBUTING.md', 'GOVERNANCE.md', 'CITATION.cff', 'codemeta.json']) {
  const srcDoc = path.join(rootDir, rootDoc);
  if (fs.existsSync(srcDoc)) {
    fs.copyFileSync(srcDoc, path.join(outDir, rootDoc));
  }
}
const correctionsSrc = path.join(rootDir, 'data', 'ordinances', 'CORRECTIONS.md');
if (fs.existsSync(correctionsSrc)) {
  const ordOutDir = path.join(outDir, 'data', 'ordinances');
  fs.mkdirSync(ordOutDir, { recursive: true });
  fs.copyFileSync(correctionsSrc, path.join(ordOutDir, 'CORRECTIONS.md'));
}
const cohortsSrcDir = path.join(rootDir, 'data', 'cohorts');
if (fs.existsSync(cohortsSrcDir)) {
  const cohortsOutDir = path.join(outDir, 'data', 'cohorts');
  fs.mkdirSync(cohortsOutDir, { recursive: true });
  for (const cohortFile of ['README.md', 'published_cohort.jsonl']) {
    const srcCohort = path.join(cohortsSrcDir, cohortFile);
    if (fs.existsSync(srcCohort)) {
      fs.copyFileSync(srcCohort, path.join(cohortsOutDir, cohortFile));
    }
  }
}
const layersSrc = path.join(rootDir, 'docs', 'LAYERS.md');
if (fs.existsSync(layersSrc)) {
  const docsOutDir = path.join(outDir, 'docs');
  fs.mkdirSync(docsOutDir, { recursive: true });
  fs.copyFileSync(layersSrc, path.join(docsOutDir, 'LAYERS.md'));
}

// 4d. Copy did:web public key & static revocation list artifacts to out/
const didSrcPath = path.join(rootDir, 'web/.well-known/did.json');
if (fs.existsSync(didSrcPath)) {
  const wellKnownOut = path.join(outDir, '.well-known');
  fs.mkdirSync(wellKnownOut, { recursive: true });
  fs.copyFileSync(didSrcPath, path.join(wellKnownOut, 'did.json'));
}
const revocationSrcPath = path.join(rootDir, 'web/credentials/revocation-list.json');
if (fs.existsSync(revocationSrcPath)) {
  const credentialsOut = path.join(outDir, 'credentials');
  fs.mkdirSync(credentialsOut, { recursive: true });
  fs.copyFileSync(revocationSrcPath, path.join(credentialsOut, 'revocation-list.json'));
}

// 5. Generate Deliverable D3 (/cases/ + 5 static case pages), Deliverable D7 (/methods/), PWA Manifest & Icons, and sitemap.xml
generateCasesAndMethods(rootDir, outDir);
generatePwaAssets(outDir);
generateSitemapXml(rootDir, outDir);

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateSitemapXml(repoRoot, destDir) {
  const origin = 'https://openarbor.org';
  const lastmod = '2026-12-20';
  const entries = [
    // 7 Portal routes
    { loc: `${origin}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${origin}/demo/`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${origin}/ordinances/`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${origin}/tools/`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/mcp/`, changefreq: 'monthly', priority: '0.9' },
    { loc: `${origin}/spec/`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/boundary/`, changefreq: 'monthly', priority: '0.7' },
    // 8 Static cases, proof, and errata routes
    { loc: `${origin}/cases/`, changefreq: 'monthly', priority: '0.9' },
    ...GALLERY_CASES.map((c) => ({
      loc: `${origin}/cases/${c.slug}/`,
      changefreq: 'monthly',
      priority: '0.8',
    })),
    { loc: `${origin}/methods/`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${origin}/corrections/`, changefreq: 'weekly', priority: '0.8' },
    // 12 Documentation routes (/docs/ + 11 manifest pages)
    { loc: `${origin}/docs/`, changefreq: 'monthly', priority: '0.9' },
  ];

  const manifestPath = path.join(repoRoot, 'docs/manifest.json');
  if (fs.existsSync(manifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    for (const section of manifest.sections || []) {
      for (const page of section.pages || []) {
        const slug = String(page.file || '').replace(/\.md$/i, '');
        if (!slug) continue;
        const isLegacyStub = slug === '13_RCA_PRACTICE_SPECIFICATION_v1';
        entries.push({
          loc: `${origin}/docs/${slug}.html`,
          changefreq: isLegacyStub ? 'yearly' : 'monthly',
          priority: isLegacyStub ? '0.4' : '0.8',
        });
      }
    }
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>${escapeXml(entry.changefreq)}</changefreq>\n    <priority>${escapeXml(entry.priority)}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ];
  fs.writeFileSync(path.join(destDir, 'sitemap.xml'), lines.join('\n'), 'utf8');
}

// 6. Stamp deterministic build digest into out/sw.js CACHE_NAME so every deploy cleanly rotates old SW caches
const swOutPath = path.join(outDir, 'sw.js');
if (fs.existsSync(swOutPath)) {
  const buildHash = crypto
    .createHash('sha256')
    .update(fs.readFileSync(path.join(outDir, 'styles.css')))
    .update(fs.readFileSync(path.join(outDir, 'openarbor-bundle.js')))
    .update(fs.readFileSync(path.join(outDir, 'index.html')))
    .update(fs.readFileSync(path.join(outDir, 'icons/icon-512.png')))
    .digest('hex')
    .slice(0, 8);
  const swRaw = fs.readFileSync(swOutPath, 'utf8');
  const swStamped = swRaw.replace(
    /const CACHE_NAME = 'openarbor-[^']+';/,
    `const CACHE_NAME = 'openarbor-field-v2.2.0-${buildHash}';`
  );
  fs.writeFileSync(swOutPath, swStamped, 'utf8');
}

function listOutFiles(dir, prefix = 'out') {
  const items = [];
  for (const entry of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, entry);
    const rel = `${prefix}/${entry}`;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      items.push(...listOutFiles(full, rel));
    } else {
      items.push({ rel, size: stat.size });
    }
  }
  return items;
}

const files = listOutFiles(outDir);
console.log('Open Arbor static web build complete -> out/');
for (const f of files) {
  console.log(`  - ${f.rel} (${f.size} bytes)`);
}

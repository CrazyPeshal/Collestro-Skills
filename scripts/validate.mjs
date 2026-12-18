#!/usr/bin/env node
/**
 * Collestro validator — structural gate for the repository (CI runs this on every push/PR).
 * Fails (exit 1) when any of the following is true:
 *   1. A skills/<name>/SKILL.md entry point is missing, lacks frontmatter,
 *      has no "name:" (or the name does not match the folder), or a
 *      description shorter than 40 characters.
 *   2. SKILL.md exceeds its line limit (500; the router collestro-skills: 250);
 *      depth files under skills/<name>/ exceed 5000 lines.
 *   3. Leftover placeholders in skills/**.md or README.md
 *      (UNKNOWN, TBD, TODO, FIXME, XXX, "Lorem ipsum", 待补充, 【…】).
 *   4. A relative .md link inside skills/**.md points at a missing file.
 *   5. manifest.json is missing/unparseable or references missing icon files;
 *      a required brand asset under assets/ is missing.
 *   6. CHANGELOG.md has no entry for the current manifest version.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = path.join(ROOT, 'skills');
const errors = [];

const CORE_LIMIT = 250;   // the always-loaded router skill
const BODY_LIMIT = 500;   // every other SKILL.md entry point
const REF_LIMIT = 5000;   // depth files under skills/<name>/
const REQUIRED_ASSETS = [
  'assets/logo-light.svg', 'assets/logo-dark.svg', 'assets/banner.svg',
  'assets/social-preview.png', 'assets/favicon.svg', 'assets/icon.png',
  'assets/how-it-works-light.svg', 'assets/gates-light.svg',
  'assets/gates-dark.svg', 'assets/BRANDING.md',
];
const PLACEHOLDERS = [
  /\bUNKNOWN\b/, /\bTBD\b/, /\bTODO\b/, /\bFIXME\b/, /\bXXX\b/,
  /Lorem ipsum (dolor|sit)/i, /待补充/, /【[^】]{1,40}】/,
];

function walk(dir, ext) {
  const out = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) out.push(...walk(p, ext));
    else if (!ext || p.endsWith(ext)) out.push(p);
  }
  return out;
}

function checkPlaceholders(rel, text) {
  for (const re of PLACEHOLDERS) {
    const m = text.match(re);
    if (m) errors.push(`${rel}: leftover placeholder ${JSON.stringify(m[0].slice(0, 30))}`);
  }
}

function checkRelativeLinks(rel, text, dir) {
  for (const m of text.matchAll(/\]\(([^)#\s]+)\)/g)) {
    const target = m[1];
    if (/^[a-z]+:\/\//i.test(target)) continue; // absolute URL
    if (target.endsWith('.md')) {
      const resolved = path.resolve(dir, target);
      if (!fs.existsSync(resolved)) errors.push(`${rel}: broken link -> ${target}`);
    }
  }
}

// 1–4: skill entry points
const skillDirs = fs.readdirSync(SKILLS, { withFileTypes: true })
  .filter(e => e.isDirectory()).map(e => e.name).sort();
for (const name of skillDirs) {
  const rel = `skills/${name}/SKILL.md`;
  const entry = path.join(SKILLS, name, 'SKILL.md');
  if (!fs.existsSync(entry)) { errors.push(`${rel}: missing SKILL.md entry point`); continue; }
  const text = fs.readFileSync(entry, 'utf8');
  const fm = /^---\n([\s\S]*?)\n---/.exec(text);
  if (!fm) errors.push(`${rel}: missing frontmatter block`);
  else {
    const nameM = (/^name:\s*(.+)$/m.exec(fm[1]) || [])[1];
    if (!nameM || !nameM.trim()) errors.push(`${rel}: frontmatter has no "name:"`);
    else if (nameM.trim() !== name) errors.push(`${rel}: frontmatter name "${nameM.trim()}" does not match folder "${name}"`);
    const desc = (/^description:\s*(.+)$/m.exec(fm[1]) || [])[1] || '';
    if (desc.trim().length < 40) errors.push(`${rel}: description too short to trigger reliably (${desc.trim().length} chars)`);
  }
  const lines = text.split('\n').length;
  const limit = name === 'collestro-skills' ? CORE_LIMIT : BODY_LIMIT;
  if (lines > limit) errors.push(`${rel}: ${lines} lines exceeds the ${limit}-line limit`);
  checkPlaceholders(rel, text);
  checkRelativeLinks(rel, text, path.dirname(entry));
}

// 2–4: depth files (plain Markdown; entry points handled above)
const depthFiles = walk(SKILLS, '.md').filter(f => path.basename(f) !== 'SKILL.md');
for (const file of depthFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);
  const lines = text.split('\n').length;
  if (lines > REF_LIMIT) errors.push(`${rel}: ${lines} lines exceeds the ${REF_LIMIT}-line limit`);
  checkPlaceholders(rel, text);
  checkRelativeLinks(rel, text, path.dirname(file));
}

// 3: README is the front door — no placeholders allowed there either
const readmePath = path.join(ROOT, 'README.md');
if (fs.existsSync(readmePath)) {
  checkPlaceholders('README.md', fs.readFileSync(readmePath, 'utf8'));
} else {
  errors.push('README.md missing');
}

// 5: manifest + icons + brand assets
const mfPath = path.join(ROOT, 'manifest.json');
try {
  const mf = JSON.parse(fs.readFileSync(mfPath, 'utf8'));
  for (const k of ['id', 'name', 'version', 'description']) {
    if (!mf[k]) errors.push(`manifest.json: missing "${k}"`);
  }
  for (const icon of Object.values(mf.icons || {})) {
    if (!fs.existsSync(path.join(ROOT, icon))) errors.push(`manifest.json: icon missing -> ${icon}`);
  }
  // 6: changelog mentions current version
  const clPath = path.join(ROOT, 'CHANGELOG.md');
  if (!fs.existsSync(clPath)) errors.push('CHANGELOG.md missing');
  else if (!fs.readFileSync(clPath, 'utf8').includes(mf.version)) {
    errors.push(`CHANGELOG.md: no entry for version ${mf.version}`);
  }
} catch (e) {
  errors.push(`manifest.json: unparseable (${e.message})`);
}
for (const a of REQUIRED_ASSETS) {
  if (!fs.existsSync(path.join(ROOT, a))) errors.push(`missing required asset -> ${a}`);
}

// report
if (errors.length) {
  console.error(`VALIDATOR: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
} else {
  console.log(`VALIDATOR: OK — ${skillDirs.length} skills with SKILL.md entry points, ${depthFiles.length} depth files checked, manifest + changelog + brand assets consistent, no placeholders, no broken plugin links`);
}

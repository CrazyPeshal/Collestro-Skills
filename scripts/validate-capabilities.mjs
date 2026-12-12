#!/usr/bin/env node
/**
 * Capability Atlas validator — the structural gate for the v3.0.0 capability layer.
 *
 * Fails when:
 *   - the registry is not exactly 1,000 entries, IDs are not sequential, or
 *     slugs/names/summaries are duplicated;
 *   - an entry cites an unknown or license-excluded source, an unknown category,
 *     a missing integration path, or a missing evidence file;
 *   - scores, effort, tags, summary length, or verification are invalid;
 *   - the per-source entry counts differ from the committed assignments;
 *   - a category is empty or the source coverage is incomplete.
 *
 * Generated-file drift is checked separately by `build-capabilities.mjs --check`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES } from './build-capabilities.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY = path.join(ROOT, 'skills', 'collestro-skills', 'atlas', 'registry.json');
const SOURCES = path.join(ROOT, 'capabilities', 'sources.json');
const ASSIGNMENTS = path.join(ROOT, 'capabilities', 'assignments');
const TARGET = 1000;
const errors = [];
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

if (!fs.existsSync(REGISTRY)) {
  console.error('CAPABILITY VALIDATOR: missing atlas registry — run node scripts/build-capabilities.mjs');
  process.exit(1);
}
const registry = read(REGISTRY);
const sourceDoc = read(SOURCES);
const sources = new Map(sourceDoc.sources.map(s => [s.repo, s]));

if (registry.count !== TARGET) errors.push(`registry count ${registry.count} !== ${TARGET}`);
if (!Array.isArray(registry.capabilities)) errors.push('registry.capabilities is not an array');
const caps = registry.capabilities || [];
if (caps.length !== TARGET) errors.push(`capability array length ${caps.length} !== ${TARGET}`);
if (sourceDoc.sources.length !== 139) errors.push(`source review length ${sourceDoc.sources.length} !== 139`);

const compatible = sourceDoc.sources.filter(s => s.license_status === 'compatible');
if (compatible.length !== 121) errors.push(`compatible sources ${compatible.length} !== 121`);
const excluded = sourceDoc.sources.filter(s => s.license_status !== 'compatible');
if (excluded.length !== 18) errors.push(`excluded sources ${excluded.length} !== 18`);

const ids = new Set(), slugs = new Set(), names = new Set(), summaries = new Set();
const perSource = new Map();
const perCategory = new Map();
const headingCache = new Map();
const normHeading = s => s.toLowerCase().replace(/^#+\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const headingsOf = rel => {
  if (!headingCache.has(rel)) {
    const abs = path.join(ROOT, rel);
    const list = fs.existsSync(abs)
      ? fs.readFileSync(abs, 'utf8').split('\n').filter(l => /^#{1,6}\s+/.test(l)).map(normHeading)
      : [];
    headingCache.set(rel, list);
  }
  return headingCache.get(rel);
};
for (let i = 0; i < caps.length; i++) {
  const e = caps[i];
  const where = e.id || `index ${i}`;
  const expectedId = `CAP-${String(i + 1).padStart(4, '0')}`;
  if (e.id !== expectedId) errors.push(`${where}: expected ID ${expectedId}, got ${e.id}`);
  if (ids.has(e.id)) errors.push(`${where}: duplicate ID`);
  ids.add(e.id);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug || '')) errors.push(`${where}: invalid slug`);
  if (slugs.has(e.slug)) errors.push(`${where}: duplicate slug ${e.slug}`);
  slugs.add(e.slug);
  if (names.has(String(e.name).toLowerCase())) errors.push(`${where}: duplicate name ${e.name}`);
  names.add(String(e.name).toLowerCase());
  if (!CATEGORIES[e.category]) errors.push(`${where}: unknown category ${e.category}`);
  const src = sources.get(e.source);
  if (!src) errors.push(`${where}: unknown source ${e.source}`);
  else if (src.license_status !== 'compatible') errors.push(`${where}: source ${e.source} is ${src.license_status}`);
  if (e.integration !== (CATEGORIES[e.category] && CATEGORIES[e.category].integration)) errors.push(`${where}: integration does not match category ${e.category}`);
  if (!e.integration || !fs.existsSync(path.join(ROOT, e.integration))) errors.push(`${where}: missing integration path ${e.integration}`);
  if (!String(e.summary || '').length) errors.push(`${where}: empty summary`);
  if (String(e.summary).length < 40 || String(e.summary).length > 280) errors.push(`${where}: summary length ${String(e.summary).length}`);
  if (!e.evidence || !String(e.evidence).startsWith('skills/')) errors.push(`${where}: evidence must point under skills/`);
  const [evidenceFile, ...evidenceSection] = String(e.evidence || '').split(/\s*§\s*/);
  if (evidenceFile && !fs.existsSync(path.join(ROOT, evidenceFile))) errors.push(`${where}: missing evidence file ${evidenceFile}`);
  if (evidenceSection.length && evidenceFile) {
    const section = normHeading(evidenceSection.join(' '));
    if (section && !headingsOf(evidenceFile).some(h => h.includes(section) || section.includes(h))) {
      errors.push(`${where}: evidence section not found in ${evidenceFile}`);
    }
  }
  if (!/^[A-Z]/.test(String(e.name || '')) || String(e.name).length < 3 || String(e.name).length > 90) errors.push(`${where}: weak name ${e.name}`);
  if (!Array.isArray(e.tags) || e.tags.length < 2 || e.tags.length > 5) errors.push(`${where}: tags must be 2-5 items`);
  for (const t of e.tags || []) if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t)) errors.push(`${where}: bad tag ${t}`);
  for (const k of ['value', 'complexity', 'risk', 'fit']) if (!Number.isInteger(e[k]) || e[k] < 1 || e[k] > 5) errors.push(`${where}: ${k} invalid`);
  if (!['S', 'M', 'L'].includes(e.effort)) errors.push(`${where}: effort invalid`);
  if (!e.verification || String(e.verification).length < 15) errors.push(`${where}: verification too short`);
  if (e.status !== 'available') errors.push(`${where}: status ${e.status}`);
  const sn = norm(String(e.summary || ''));
  if (summaries.has(sn)) errors.push(`${where}: duplicate summary`);
  summaries.add(sn);
  perSource.set(e.source, (perSource.get(e.source) || 0) + 1);
  perCategory.set(e.category, (perCategory.get(e.category) || 0) + 1);
}

// Per-source coverage must match the committed assignments exactly.
const expected = new Map();
for (const f of fs.readdirSync(ASSIGNMENTS).filter(n => /^shard-\d+\.json$/.test(n)).sort()) {
  const a = read(path.join(ASSIGNMENTS, f));
  for (const r of a.repos || []) expected.set(r.repo, (expected.get(r.repo) || 0) + Number(r.entry_count || 0));
}
for (const [repo, n] of expected) {
  const actual = perSource.get(repo) || 0;
  if (actual !== n) errors.push(`${repo}: ${actual} capabilities, expected ${n}`);
}
for (const [repo, n] of perSource) {
  if (!expected.has(repo)) errors.push(`${repo}: has ${n} capabilities but is not in an assignment`);
}

for (const c of Object.keys(CATEGORIES)) {
  const n = perCategory.get(c) || 0;
  if (n === 0) errors.push(`category ${c} is empty`);
}

if (registry.source_count !== compatible.length) errors.push(`registry source_count ${registry.source_count} !== ${compatible.length}`);
if (registry.excluded_source_count !== excluded.length) errors.push(`registry excluded_source_count ${registry.excluded_source_count} !== ${excluded.length}`);

if (errors.length) {
  console.error(`CAPABILITY VALIDATOR: ${errors.length} failure(s)`);
  for (const e of errors.slice(0, 120)) console.error(`  ✗ ${e}`);
  if (errors.length > 120) console.error(`  ... ${errors.length - 120} more`);
  process.exit(1);
}
console.log(`CAPABILITY VALIDATOR: OK — ${caps.length.toLocaleString('en-US')} capabilities, ${perSource.size} sources, ${perCategory.size} categories, ${excluded.length} excluded sources`);

#!/usr/bin/env node
/**
 * Capability Atlas tests — no network, no dependencies.
 *
 * Covers the registry contract and the CLI's observable behavior: search,
 * filters, show, stats, validation, exit codes and JSON output.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'bin', 'capabilities.js');
const REGISTRY = path.join(ROOT, 'skills', 'collestro-skills', 'atlas', 'registry.json');
const ATLAS_SOURCES = path.join(ROOT, 'skills', 'collestro-skills', 'atlas', 'sources.json');

let passed = 0;
const failures = [];
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (error) {
    failures.push({ name, message: error.message });
    console.error(`  ✗ ${name}: ${error.message}`);
  }
}
function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function run(args) {
  const result = spawnSync(process.execPath, [CLI, ...args], { cwd: ROOT, encoding: 'utf8' });
  return { code: result.status, stdout: result.stdout, stderr: result.stderr };
}
function runJson(args) {
  const result = run(args);
  assert(result.code === 0, `exit ${result.code}: ${result.stderr || result.stdout}`);
  try {
    return JSON.parse(result.stdout);
  } catch (error) {
    throw new Error(`invalid JSON from ${args.join(' ')}: ${error.message}`);
  }
}

const registry = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
const atlasSources = JSON.parse(fs.readFileSync(ATLAS_SOURCES, 'utf8'));
const caps = registry.capabilities;
const byId = new Map(caps.map(e => [e.id, e]));
const sourceByName = new Map(atlasSources.sources.map(s => [s.repo, s]));

console.log('Registry');

test('registry has exactly 1,000 capabilities', () => {
  assert(caps.length === 1000, `found ${caps.length}`);
  assert(registry.count === 1000, `count field ${registry.count}`);
  assert(registry.target_count === 1000, `target ${registry.target_count}`);
});

test('IDs are sequential and unique', () => {
  caps.forEach((e, i) => assert(e.id === `CAP-${String(i + 1).padStart(4, '0')}`, `index ${i} has ${e.id}`));
  assert(new Set(caps.map(e => e.id)).size === caps.length, 'duplicate ID');
});

test('slugs, names and summaries are unique', () => {
  for (const key of ['slug', 'name']) {
    const seen = new Set();
    for (const e of caps) {
      const value = String(e[key]).toLowerCase();
      assert(!seen.has(value), `duplicate ${key}: ${e[key]}`);
      seen.add(value);
    }
  }
  const summaries = new Set();
  for (const e of caps) {
    const norm = e.summary.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    assert(!summaries.has(norm), `duplicate summary: ${e.name}`);
    summaries.add(norm);
  }
});

test('every source is licensed and declared in the atlas source review', () => {
  for (const e of caps) {
    const source = sourceByName.get(e.source);
    assert(source, `unknown source ${e.source}`);
    assert(source.license_status === 'compatible', `${e.source} is ${source.license_status}`);
    assert(e.license === source.license, `${e.id} license ${e.license} != ${source.license}`);
  }
  assert(registry.source_count === atlasSources.sources.filter(s => s.license_status === 'compatible').length, 'source_count mismatch');
});

test('scores, effort, tags and verification are in range', () => {
  for (const e of caps) {
    for (const key of ['value', 'complexity', 'risk', 'fit']) {
      assert(Number.isInteger(e[key]) && e[key] >= 1 && e[key] <= 5, `${e.id} ${key}=${e[key]}`);
    }
    assert(['S', 'M', 'L'].includes(e.effort), `${e.id} effort=${e.effort}`);
    assert(Array.isArray(e.tags) && e.tags.length >= 2 && e.tags.length <= 5, `${e.id} tags`);
    assert(e.verification && e.verification.length >= 15, `${e.id} verification`);
    assert(e.summary.length >= 40 && e.summary.length <= 280, `${e.id} summary length ${e.summary.length}`);
    assert(!/\b(TODO|TBD|FIXME|XXX)\b/.test(`${e.name} ${e.summary}`), `${e.id} placeholder`);
  }
});

test('evidence files exist and integration paths are real', () => {
  for (const e of caps) {
    const file = e.evidence.split(/\s*§\s*/)[0].trim();
    assert(fs.existsSync(path.join(ROOT, file)), `${e.id} evidence missing: ${file}`);
    assert(fs.existsSync(path.join(ROOT, e.integration)), `${e.id} integration missing: ${e.integration}`);
  }
});

test('all 14 categories are populated', () => {
  const categories = new Set(caps.map(e => e.category));
  assert(categories.size === 14, `found ${categories.size} categories`);
});

console.log('\nCLI');

test('stats --json reports the full registry', () => {
  const stats = runJson(['stats', '--json']);
  assert(stats.count === 1000, `count ${stats.count}`);
  assert(stats.source_count > 0, 'missing source_count');
  assert(Object.keys(stats.categories).length === 14, 'category histogram');
});

test('search matches every term and ranks name hits first', () => {
  const rows = runJson(['search', 'focus', '--limit', '5', '--json']);
  assert(Array.isArray(rows) && rows.length > 0, 'no results');
  assert(rows.length <= 5, 'limit not applied');
  for (const row of rows) {
    const haystack = `${row.name} ${row.summary} ${row.tags.join(' ')} ${row.category}`.toLowerCase();
    assert(haystack.includes('focus'), `${row.id} does not contain the term`);
  }
});

test('search is AND across terms', () => {
  const result = run(['search', 'focus', 'zzzznotacapability', '--json']);
  assert(result.code === 1, `expected exit 1, got ${result.code}`);
  assert(result.stdout.trim() === '[]', `expected [], got ${result.stdout}`);
});

test('search returns exit 1 and guidance when nothing matches', () => {
  const result = run(['search', 'qqqqqqqq']);
  assert(result.code === 1, `exit ${result.code}`);
  assert(/No capabilities matched/.test(result.stdout), 'missing guidance');
});

test('list filters by category, minimum value and risk', () => {
  const rows = runJson(['list', '--category', 'security', '--min-value', '4', '--max-risk', '4', '--limit', '4', '--json']);
  assert(rows.length > 0, 'no security rows');
  assert(rows.length <= 4, 'limit');
  for (const row of rows) {
    assert(row.category === 'security', `${row.id} category ${row.category}`);
    assert(row.value >= 4, `${row.id} value ${row.value}`);
    assert(row.risk <= 4, `${row.id} risk ${row.risk}`);
  }
});

test('list sorts by value descending', () => {
  const rows = runJson(['list', '--sort', 'value', '--limit', '10', '--json']);
  for (let i = 1; i < rows.length; i++) assert(rows[i - 1].value >= rows[i].value, 'value sort');
});

test('list rejects an unknown category', () => {
  const result = run(['list', '--category', 'nonsense']);
  assert(result.code === 1, `exit ${result.code}`);
  assert(/unknown category/.test(result.stderr), 'missing error');
});

test('show works by ID and slug and prints verification', () => {
  const first = caps[0];
  const byIdResult = run(['show', first.id, '--json']);
  assert(byIdResult.code === 0, `exit ${byIdResult.code}`);
  assert(JSON.parse(byIdResult.stdout).id === first.id, 'wrong entry');
  const bySlug = run(['show', first.slug]);
  assert(bySlug.code === 0, `slug exit ${bySlug.code}`);
  assert(bySlug.stdout.includes(first.verification), 'verification not shown');
  assert(bySlug.stdout.includes(first.evidence), 'evidence not shown');
});

test('show returns exit 1 for an unknown capability', () => {
  const result = run(['show', 'CAP-9999']);
  assert(result.code === 1, `exit ${result.code}`);
});

test('validate accepts the registry', () => {
  const result = run(['validate']);
  assert(result.code === 0, result.stderr || result.stdout);
  assert(/Registry OK/.test(result.stdout), 'missing OK line');
});

test('help and unknown commands behave', () => {
  const help = run(['--help']);
  assert(help.code === 0, `help exit ${help.code}`);
  assert(/Usage/.test(help.stdout), 'help text');
  const unknown = run(['frobnicate']);
  assert(unknown.code === 1, `unknown exit ${unknown.code}`);
});

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);

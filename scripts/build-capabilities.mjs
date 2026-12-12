#!/usr/bin/env node
/**
 * Capability Atlas builder.
 *
 * Input:  capabilities/data/shard-{1..4}.json  (2,500-entry shards; 250 each when complete)
 *         capabilities/sources.json            (139 source repos + license review)
 *         capabilities/assignments/shard-*.json (per-source entry budgets)
 * Output: skills/collestro-skills/atlas/registry.json
 *         skills/collestro-skills/atlas/README.md
 *         skills/collestro-skills/atlas/sources.json
 *         skills/collestro-skills/atlas/by-category/*.md
 *         CATALOG.md, ROADMAP.md, PROGRESS.md
 *         capabilities/LICENSE-REVIEW.md
 *
 *   node scripts/build-capabilities.mjs           # write generated files (partial data allowed)
 *   node scripts/build-capabilities.mjs --check   # fail if stale or coverage is incomplete
 *
 * The atlas is generated from the checked-in data; never hand-edit the outputs.
 * Batches of 25 are a reporting unit: entries are chunked in file order, so every
 * completed shard adds ten batches to PROGRESS.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'capabilities', 'data');
const SOURCES = path.join(ROOT, 'capabilities', 'sources.json');
const ASSIGNMENTS = path.join(ROOT, 'capabilities', 'assignments');
const CHECK = process.argv.includes('--check');
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8')).version;
const TARGET = 1000;
const BATCH_SIZE = 25;

export const CATEGORIES = {
  architecture:        { label: 'Architecture',        integration: 'skills/collestro-plan/SKILL.md' },
  performance:         { label: 'Performance',         integration: 'skills/collestro-web/SKILL.md' },
  security:            { label: 'Security',            integration: 'skills/collestro-secure/SKILL.md' },
  accessibility:       { label: 'Accessibility',       integration: 'skills/collestro-design/SKILL.md' },
  ux:                  { label: 'UX',                  integration: 'skills/collestro-design/SKILL.md' },
  automation:          { label: 'Automation',          integration: 'skills/collestro-ship/SKILL.md' },
  testing:             { label: 'Testing',             integration: 'skills/collestro-build/references/testing.md' },
  observability:       { label: 'Observability',       integration: 'skills/collestro-debug/references/observability-triage-depth.md' },
  dx:                  { label: 'Developer experience', integration: 'skills/collestro-skills/SKILL.md' },
  'ai-ml':             { label: 'AI / ML',             integration: 'skills/collestro-ai/SKILL.md' },
  data:                { label: 'Data',                integration: 'skills/collestro-build/SKILL.md' },
  release:             { label: 'Release',             integration: 'skills/collestro-ship/SKILL.md' },
  mobile:              { label: 'Mobile',              integration: 'skills/collestro-android/SKILL.md' },
  'agent-methodology': { label: 'Agent methodology',   integration: 'skills/collestro-skills/SKILL.md' },
};

const CATEGORY_ORDER = Object.keys(CATEGORIES);
const PLACEHOLDERS = [/\bTODO\b/, /\bTBD\b/, /\bUNKNOWN\b/, /\bFIXME\b/, /\bXXX\b/, /Lorem ipsum/i, /待补充/, /【[^】]{1,40}】/];

const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const clean = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const tableCell = s => clean(s).replace(/\|/g, '\\|');
const normHeading = s => clean(s).toLowerCase().replace(/^#+\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();

function fail(msg) {
  console.error(`CAPABILITY BUILD: ${msg}`);
  process.exit(1);
}

function loadSources() {
  const data = readJson(SOURCES);
  if (!Array.isArray(data.sources) || data.sources.length !== 139) fail('capabilities/sources.json must contain 139 sources');
  const byRepo = new Map();
  for (const s of data.sources) {
    if (!s.repo || !s.url || !s.license_status) fail(`bad source record: ${JSON.stringify(s).slice(0, 120)}`);
    if (byRepo.has(s.repo)) fail(`duplicate source: ${s.repo}`);
    byRepo.set(s.repo, s);
  }
  return { data, byRepo };
}

function loadExpected() {
  const expected = new Map();
  if (!fs.existsSync(ASSIGNMENTS)) return expected;
  for (const f of fs.readdirSync(ASSIGNMENTS).filter(n => /^shard-\d+\.json$/.test(n)).sort()) {
    const a = readJson(path.join(ASSIGNMENTS, f));
    for (const r of a.repos || []) {
      expected.set(r.repo, (expected.get(r.repo) || 0) + Number(r.entry_count || 0));
    }
  }
  return expected;
}

/** Verify that the evidence citation names a real heading in a real local file. */
function checkEvidence(where, evidence) {
  const [filePart, ...rest] = clean(evidence).split(/\s*§\s*/);
  if (!filePart.startsWith('skills/')) fail(`${where}: evidence must point under skills/ -> ${filePart}`);
  const abs = path.join(ROOT, filePart);
  if (!fs.existsSync(abs)) fail(`${where}: evidence file missing -> ${filePart}`);
  if (!rest.length) return;
  const section = normHeading(rest.join(' '));
  if (!section) return;
  const headings = fs.readFileSync(abs, 'utf8').split('\n')
    .filter(l => /^#{1,6}\s+/.test(l))
    .map(normHeading);
  if (!headings.some(h => h.includes(section) || section.includes(h))) {
    fail(`${where}: evidence section not found in ${filePart} -> §${rest.join(' § ')}`);
  }
}

function previousVersionAdded() {
  const registry = path.join(ROOT, 'skills', 'collestro-skills', 'atlas', 'registry.json');
  if (!fs.existsSync(registry)) return new Map();
  const { capabilities } = readJson(registry);
  return new Map((capabilities || []).filter(e => e.slug && e.version_added).map(e => [e.slug, e.version_added]));
}

function loadData(byRepo) {
  if (!fs.existsSync(DATA)) return [];
  const files = fs.readdirSync(DATA).filter(f => /^shard-\d+\.json$/.test(f)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  const entries = [];
  const added = previousVersionAdded();
  for (const file of files) {
    const rows = readJson(path.join(DATA, file));
    if (!Array.isArray(rows)) fail(`${file}: expected a JSON array`);
    const shardNo = Number(file.match(/\d+/)[0]);
    rows.forEach((row, index) => {
      const where = `${file}[${index}]`;
      const category = clean(row.category);
      if (!CATEGORIES[category]) fail(`${where}: unknown category "${category}"`);
      const source = clean(row.source);
      const src = byRepo.get(source);
      if (!src) fail(`${where}: source "${source}" is not in capabilities/sources.json`);
      if (src.license_status !== 'compatible') fail(`${where}: source "${source}" is not license-compatible`);
      const slug = clean(row.slug);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(`${where}: invalid slug "${slug}"`);
      const name = clean(row.name);
      if (name.length < 3 || name.length > 90) fail(`${where}: name must be 3-90 chars`);
      const summary = clean(row.summary);
      if (summary.length < 40 || summary.length > 280) fail(`${where}: summary must be 40-280 chars (${summary.length})`);
      for (const re of PLACEHOLDERS) if (re.test(summary) || re.test(name)) fail(`${where}: placeholder token in name/summary`);
      const tags = Array.isArray(row.tags) ? row.tags.map(clean) : [];
      if (tags.length < 2 || tags.length > 5) fail(`${where}: tags must contain 2-5 items`);
      for (const t of tags) if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(t)) fail(`${where}: invalid tag "${t}"`);
      for (const k of ['value', 'complexity', 'risk', 'fit']) {
        if (!Number.isInteger(row[k]) || row[k] < 1 || row[k] > 5) fail(`${where}: ${k} must be an integer 1-5`);
      }
      const effort = clean(row.effort).toUpperCase();
      if (!['S', 'M', 'L'].includes(effort)) fail(`${where}: effort must be S, M or L`);
      const verification = clean(row.verification);
      if (verification.length < 15) fail(`${where}: verification is too short`);
      const evidence = clean(row.evidence);
      checkEvidence(where, evidence);
      const integration = CATEGORIES[category].integration;
      if (!fs.existsSync(path.join(ROOT, integration))) fail(`${where}: integration path missing -> ${integration}`);

      const globalIndex = entries.length;
      entries.push({
        id: `CAP-${String(globalIndex + 1).padStart(4, '0')}`,
        slug,
        name,
        category,
        source,
        source_url: src.url,
        license: src.license,
        license_status: src.license_status,
        attribution_required: !!src.attribution_required,
        group: src.group,
        summary,
        evidence,
        tags,
        value: row.value,
        complexity: row.complexity,
        risk: row.risk,
        fit: row.fit,
        effort,
        verification,
        integration,
        status: 'available',
        version_added: added.get(slug) || VERSION,
        shard: shardNo,
        batch: Math.floor(globalIndex / BATCH_SIZE) + 1,
      });
    });
  }

  const slugs = new Set(), names = new Set(), summaries = new Set();
  for (const e of entries) {
    if (slugs.has(e.slug)) fail(`duplicate slug: ${e.slug}`);
    if (names.has(e.name.toLowerCase())) fail(`duplicate name: ${e.name}`);
    const norm = e.summary.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (summaries.has(norm)) fail(`duplicate summary: ${e.name}`);
    slugs.add(e.slug); names.add(e.name.toLowerCase()); summaries.add(norm);
  }
  return entries;
}

const categoryEntries = (entries, category) => entries.filter(e => e.category === category).sort((a, b) => a.id.localeCompare(b.id));

function sourceCounts(entries) {
  const m = new Map();
  for (const e of entries) m.set(e.source, (m.get(e.source) || 0) + 1);
  return m;
}

function renderAtlasReadme(entries, sources) {
  const catRows = CATEGORY_ORDER.map(c => `| [${CATEGORIES[c].label}](by-category/${c}.md) | ${categoryEntries(entries, c).length} |`).join('\n');
  const licensed = sources.filter(s => s.license_status === 'compatible');
  const excluded = sources.filter(s => s.license_status !== 'compatible');
  const contributing = new Set(entries.map(e => e.source)).size;
  return `# Capability Atlas

**${entries.length.toLocaleString('en-US')} sourced capabilities · ${licensed.length} compatible sources · ${CATEGORY_ORDER.length} categories · v${VERSION}**

This atlas turns the patterns documented in the repository's research notes into a searchable set of engineering capabilities. Each entry names one capability, the source repository it was adapted from, its license, a Collestro integration target, scores, effort, and a verification check. It is not a dump of copied code: the summaries are original adaptations for an agent skill pack.

**Generated file.** Do not edit by hand. Edit \`capabilities/data/shard-*.json\`, then run \`node scripts/build-capabilities.mjs\`.

## How an agent should use it

1. Start with the specialist skill for the task. Do not load the atlas first.
2. If the specialist's depth files do not cover the concern, search the atlas: \`node bin/capabilities.js search "focus management"\`.
3. Load **at most one** category page below, and at most five entries from it.
4. Apply the entry's verification check and cite its \`CAP-####\` ID in the delivery evidence.
5. Never load all 1,000 entries into context.

## Categories

| Category | Capabilities |
|---|---:|
${catRows}

## Coverage and licensing

- **${licensed.length}** source repositories passed the license review; **${contributing}** currently contribute capabilities (the rest have no entry yet).
- **${excluded.length}** sources are excluded: incompatible copyleft/source-available licenses, undetected licenses, or unavailable repositories. Reasons are in \`capabilities/LICENSE-REVIEW.md\`.
- CC BY sources are credited in each entry's \`license\` field; the registry keeps attribution metadata.
- No source code is copied. Capability summaries are original paraphrases of documented patterns.

## Query examples

\`\`\`bash
node bin/capabilities.js stats
node bin/capabilities.js search "race condition"
node bin/capabilities.js list --category security --min-value 4
node bin/capabilities.js show CAP-0042
\`\`\`

The machine-readable registry is \`registry.json\`; the source review is \`sources.json\`.`;
}

function renderCategoryPage(category, entries) {
  const rows = entries.map(e => `| ${e.id} | ${tableCell(e.name)} | [${e.source}](${e.source_url}) | ${e.value}/${e.fit} | ${e.effort} | ${tableCell(e.summary)} |`).join('\n');
  return `# ${CATEGORIES[category].label} capabilities

**${entries.length} entries.** Part of the [Capability Atlas](../README.md). Load at most five at a time; cite the capability ID and run its verification check.

| ID | Capability | Source | V/F | Effort | Summary |
|---|---|---|---|---:|---|
${rows || '| — | — | — | — | — | — |'}
`;
}

function renderCatalog(entries, sources) {
  const licensed = sources.filter(s => s.license_status === 'compatible');
  const excluded = sources.filter(s => s.license_status !== 'compatible');
  const contributing = new Set(entries.map(e => e.source)).size;
  const catRows = CATEGORY_ORDER.map(c => `| ${CATEGORIES[c].label} | ${categoryEntries(entries, c).length} |`).join('\n');
  const excludedRows = excluded.map(s => `| ${s.repo} | ${s.license} | ${tableCell(s.reason)} |`).join('\n');
  const sections = CATEGORY_ORDER.map(c => {
    const rows = categoryEntries(entries, c).map(e =>
      `| ${e.id} | ${tableCell(e.name)} | [${e.source}](${e.source_url}) | ${tableCell(e.summary)} |`).join('\n');
    return `## ${CATEGORIES[c].label}\n\n| ID | Capability | Source | Summary |\n|---|---|---|---|\n${rows || '| — | — | — | — |'}`;
  }).join('\n\n');
  return `# Capability Catalog — v${VERSION}

**${entries.length.toLocaleString('en-US')} capabilities from ${contributing} contributing repositories (${licensed.length} license-compatible).**

This is the human-readable catalog. The machine-readable registry is \`skills/collestro-skills/atlas/registry.json\`; the ranked plan is [ROADMAP.md](ROADMAP.md); build progress is [PROGRESS.md](PROGRESS.md). Generated by \`scripts/build-capabilities.mjs\` from \`capabilities/data/shard-*.json\`.

## License policy

The project is MIT. Capabilities are integrated only from sources with permissive licenses (MIT, Apache-2.0, BSD, ISC, PostgreSQL, public domain, CC0, CC BY). Copyleft, source-available, undetected, and unavailable sources are excluded. Capability text is an original adaptation, not copied source code. CC BY sources retain attribution in the registry.

| Category | Capabilities |
|---|---:|
${catRows}

## Excluded sources

| Repository | License | Reason |
|---|---|---|
${excludedRows}

## Capabilities

${sections}
`;
}

function renderRoadmap(entries) {
  const rows = entries.map(e =>
    `| ${e.id} | ${tableCell(e.name)} | [${e.source}](${e.source_url}) | ${CATEGORIES[e.category].label} | ${e.value} | ${e.complexity} | ${e.risk} | ${e.fit} | ${e.effort} | ${e.status} |`).join('\n');
  const batchCount = Math.ceil(entries.length / BATCH_SIZE) || 0;
  return `# Capability Roadmap — v${VERSION}

**${entries.length.toLocaleString('en-US')} capabilities in ${batchCount} batches of ${BATCH_SIZE}.** Scores are 1–5: value (leverage), complexity, risk, and fit with Collestro. Effort: S under an hour, M about a day, L multi-day. Status \`available\` means the entry is in the atlas, licensed, schema-valid, and queryable through \`bin/capabilities.js\`.

| ID | Capability | Source | Category | Value | Complexity | Risk | Fit | Effort | Status |
|---|---|---|---|---:|---:|---:|---:|---|---|
${rows || '| — | — | — | — | — | — | — | — | — | — |'}
`;
}

function renderProgress(entries) {
  const byBatch = new Map();
  for (const e of entries) {
    if (!byBatch.has(e.batch)) byBatch.set(e.batch, []);
    byBatch.get(e.batch).push(e);
  }
  const totalBatches = Math.ceil(TARGET / BATCH_SIZE);
  const rows = [];
  for (let i = 1; i <= totalBatches; i++) {
    const items = (byBatch.get(i) || []).sort((a, b) => a.id.localeCompare(b.id));
    const range = items.length
      ? `${items[0].id}–${items[items.length - 1].id}`
      : `CAP-${String((i - 1) * BATCH_SIZE + 1).padStart(4, '0')}–CAP-${String(i * BATCH_SIZE).padStart(4, '0')}`;
    const status = items.length === BATCH_SIZE ? 'complete' : items.length ? 'partial' : 'pending';
    rows.push(`| ${String(i).padStart(2, '0')} | ${range} | ${items.length} | ${status} | ${items.length === BATCH_SIZE ? 'schema + links + smoke' : 'not yet complete'} |`);
  }
  return `# Capability Atlas Progress — v${VERSION}

**${entries.length.toLocaleString('en-US')} of 1,000 capabilities integrated in ${Math.ceil(entries.length / BATCH_SIZE)} of ${totalBatches} batches.**

Entries arrive in four 250-entry shards (\`capabilities/data/shard-{1..4}.json\`); each completed shard closes ten reporting batches. Every committed shard regenerates the registry, catalog, roadmap, and this file, then runs the full suite (\`npm test\`). The batch table records validation scope.

| Batch | IDs | Entries | Status | Validation |
|---:|---|---:|---|---|
${rows.join('\n')}

## Totals

- Compatible source repositories: ${new Set(entries.map(e => e.source)).size}
- Categories with entries: ${new Set(entries.map(e => e.category)).size} of ${CATEGORY_ORDER.length}
- Entries with attribution required: ${entries.filter(e => e.attribution_required).length}
`;
}

function renderLicenseReview(sources) {
  const rows = sources.map(s => `| ${s.repo}${s.brief_repo ? ` (brief: ${s.brief_repo})` : ''} | ${s.license} | ${s.license_status} | ${tableCell(s.reason)} |`).join('\n');
  const compatible = sources.filter(s => s.license_status === 'compatible').length;
  const excluded = sources.length - compatible;
  return `# Source License Review

**139 repositories reviewed. ${compatible} compatible, ${excluded} excluded.** Generated from \`capabilities/sources.json\`.

License policy: the pack is MIT. Capabilities are integrated only from permissive sources. Copyleft, source-available, undetected, and unavailable sources are excluded. No source code is copied; summaries are original adaptations. CC BY sources retain attribution in the registry.

| Repository | License | Status | Reason |
|---|---|---|---|
${rows}
`;
}

function build() {
  const { data: sourceData, byRepo } = loadSources();
  const expected = loadExpected();
  const entries = loadData(byRepo);
  const counts = sourceCounts(entries);

  const sources = sourceData.sources.map(s => ({ ...s, capability_count: counts.get(s.repo) || 0 }));
  const batchNumbers = [...new Set(entries.map(e => e.batch))].sort((a, b) => a - b);
  const registry = {
    name: 'Collestro Capability Atlas',
    version: VERSION,
    generated: '2026-12-12',
    count: entries.length,
    target_count: TARGET,
    source_count: sources.filter(s => s.license_status === 'compatible').length,
    excluded_source_count: sources.filter(s => s.license_status !== 'compatible').length,
    categories: Object.fromEntries(CATEGORY_ORDER.map(c => [c, entries.filter(e => e.category === c).length])),
    batches: batchNumbers.map(n => ({
      batch: n,
      count: entries.filter(e => e.batch === n).length,
      ids: entries.filter(e => e.batch === n).map(e => e.id),
    })),
    capabilities: entries,
  };

  const outputs = [
    ['skills/collestro-skills/atlas/registry.json', JSON.stringify(registry, null, 2) + '\n'],
    ['skills/collestro-skills/atlas/sources.json', JSON.stringify({ generated: '2026-12-12', policy: sourceData.license_policy, sources }, null, 2) + '\n'],
    ['skills/collestro-skills/atlas/README.md', renderAtlasReadme(entries, sources) + '\n'],
    ['CATALOG.md', renderCatalog(entries, sources) + '\n'],
    ['ROADMAP.md', renderRoadmap(entries) + '\n'],
    ['PROGRESS.md', renderProgress(entries) + '\n'],
    ['capabilities/LICENSE-REVIEW.md', renderLicenseReview(sources) + '\n'],
  ];
  for (const category of CATEGORY_ORDER) {
    outputs.push([
      `skills/collestro-skills/atlas/by-category/${category}.md`,
      renderCategoryPage(category, categoryEntries(entries, category)) + '\n',
    ]);
  }

  const stale = [];
  for (const [rel, content] of outputs) {
    const abs = path.join(ROOT, rel);
    if (CHECK) {
      if (!fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== content) stale.push(rel);
    } else {
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      if (!fs.existsSync(abs) || fs.readFileSync(abs, 'utf8') !== content) {
        fs.writeFileSync(abs, content);
        console.log(`  wrote ${rel}`);
      }
    }
  }
  if (CHECK && stale.length) {
    console.error('CAPABILITY BUILD: stale generated files:');
    for (const s of stale) console.error(`  - ${s}`);
    process.exit(1);
  }

  const coverage = [...expected].map(([repo, n]) => [repo, counts.get(repo) || 0, n]);
  const open = coverage.filter(([, actual, want]) => actual !== want);
  console.log(`CAPABILITY BUILD: ${entries.length.toLocaleString('en-US')} capabilities · ${registry.source_count} compatible sources · ${registry.excluded_source_count} excluded · ${CATEGORY_ORDER.length} categories`);
  if (entries.length > 0) console.log(`  coverage: ${coverage.length - open.length}/${coverage.length} source budgets exact`);
  if (open.length) {
    const detail = open.slice(0, 8).map(([repo, actual, want]) => `${repo} ${actual}/${want}`).join(', ');
    console.log(`  open coverage: ${open.length} source repositories (${detail}${open.length > 8 ? ', …' : ''})`);
    if (CHECK) fail(`${open.length} source repositories do not match their assigned entry counts`);
  }
  if (CHECK && entries.length !== TARGET) fail(`registry has ${entries.length} capabilities; expected ${TARGET}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build();

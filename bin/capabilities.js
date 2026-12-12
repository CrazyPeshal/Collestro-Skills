#!/usr/bin/env node
/**
 * Collestro Capability Atlas CLI.
 *
 * Query the 1,000-entry capability registry without a network call and without
 * loading the whole atlas into an agent's context.
 *
 *   capabilities stats
 *   capabilities search "focus management"
 *   capabilities list --category security --min-value 4
 *   capabilities show CAP-0042
 *   capabilities validate
 *
 * Global flags: --json, --limit N. Exit codes: 0 ok, 1 no match/usage, 2 invalid registry.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY_PATH = path.join(ROOT, 'skills', 'collestro-skills', 'atlas', 'registry.json');
const CATEGORY_LABELS = {
  architecture: 'Architecture',
  performance: 'Performance',
  security: 'Security',
  accessibility: 'Accessibility',
  ux: 'UX',
  automation: 'Automation',
  testing: 'Testing',
  observability: 'Observability',
  dx: 'Developer experience',
  'ai-ml': 'AI / ML',
  data: 'Data',
  release: 'Release',
  mobile: 'Mobile',
  'agent-methodology': 'Agent methodology',
};

function die(message, code = 1) {
  console.error(`capabilities: ${message}`);
  process.exit(code);
}

function loadRegistry() {
  if (!fs.existsSync(REGISTRY_PATH)) die(`registry not found at ${path.relative(process.cwd(), REGISTRY_PATH) || REGISTRY_PATH}; run node scripts/build-capabilities.mjs`, 2);
  let registry;
  try {
    registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  } catch (error) {
    die(`registry is not valid JSON: ${error.message}`, 2);
  }
  if (!registry || !Array.isArray(registry.capabilities)) die('registry has no capabilities array', 2);
  return registry;
}

function parseArgs(argv) {
  const flags = { _: [] };
  const valueFlags = new Set(['category', 'source', 'tag', 'min-value', 'max-risk', 'effort', 'limit', 'sort', 'license']);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) { flags._.push(arg); continue; }
    const eq = arg.indexOf('=');
    if (eq !== -1) { flags[arg.slice(2, eq)] = arg.slice(eq + 1); continue; }
    const key = arg.slice(2);
    if (valueFlags.has(key)) {
      if (i + 1 >= argv.length) die(`--${key} needs a value`);
      flags[key] = argv[++i];
    } else {
      flags[key] = true;
    }
  }
  return flags;
}

const typeNum = (value, name) => {
  const n = Number(value);
  if (!Number.isFinite(n)) die(`--${name} must be a number`);
  return n;
};

function normalize(value) {
  return String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function searchScore(entry, tokens) {
  const name = normalize(entry.name);
  const summary = normalize(entry.summary);
  const tags = (entry.tags || []).map(normalize);
  const category = normalize(entry.category);
  let score = 0;
  for (const token of tokens) {
    let hit = 0;
    if (name === token) hit += 12; else if (name.includes(token)) hit += 6;
    if (tags.some(t => t === token)) hit += 5; else if (tags.some(t => t.includes(token))) hit += 3;
    if (summary.includes(token)) hit += 2;
    if (category.includes(token)) hit += 2;
    if (entry.id.toLowerCase() === token) hit += 20;
    if (entry.slug.includes(token)) hit += 3;
    if (hit === 0) return 0; // AND semantics: every token must match somewhere
    score += hit;
  }
  score += entry.value * 0.6 + entry.fit * 0.4;
  return score;
}

function filterEntries(entries, flags) {
  let out = entries;
  if (flags.category) {
    const category = String(flags.category).toLowerCase();
    if (!CATEGORY_LABELS[category]) die(`unknown category "${flags.category}". Valid: ${Object.keys(CATEGORY_LABELS).join(', ')}`);
    out = out.filter(e => e.category === category);
  }
  if (flags.source) {
    const source = normalize(flags.source);
    out = out.filter(e => normalize(e.source).includes(source));
  }
  if (flags.tag) {
    const tag = normalize(flags.tag);
    out = out.filter(e => (e.tags || []).some(t => normalize(t) === tag || normalize(t).includes(tag)));
  }
  if (flags.license) out = out.filter(e => normalize(e.license) === normalize(flags.license));
  if (flags['min-value'] !== undefined) {
    const min = typeNum(flags['min-value'], 'min-value');
    out = out.filter(e => e.value >= min);
  }
  if (flags['max-risk'] !== undefined) {
    const max = typeNum(flags['max-risk'], 'max-risk');
    out = out.filter(e => e.risk <= max);
  }
  if (flags.effort) {
    const effort = String(flags.effort).toUpperCase();
    if (!['S', 'M', 'L'].includes(effort)) die('--effort must be S, M or L');
    out = out.filter(e => e.effort === effort);
  }
  return out;
}

function sortEntries(entries, sort) {
  const byId = (a, b) => a.id.localeCompare(b.id);
  switch (sort) {
    case undefined:
    case 'relevance':
      return entries.slice().sort((a, b) => (b.value * b.fit) - (a.value * a.fit) || byId(a, b));
    case 'value': return entries.slice().sort((a, b) => b.value - a.value || b.fit - a.fit || byId(a, b));
    case 'fit': return entries.slice().sort((a, b) => b.fit - a.fit || b.value - a.value || byId(a, b));
    case 'risk': return entries.slice().sort((a, b) => a.risk - b.risk || b.value - a.value || byId(a, b));
    case 'complexity': return entries.slice().sort((a, b) => a.complexity - b.complexity || b.value - a.value || byId(a, b));
    case 'id': return entries.slice().sort(byId);
    default: die(`unknown --sort "${sort}". Valid: relevance, value, fit, risk, complexity, id`);
  }
}

function limit(entries, flags) {
  if (flags.limit === undefined) return entries;
  const n = typeNum(flags.limit, 'limit');
  if (n < 0) die('--limit must be >= 0');
  return entries.slice(0, n);
}

function short(entry) {
  const scores = `v${entry.value}/c${entry.complexity}/r${entry.risk}/f${entry.fit}`;
  const tags = (entry.tags || []).join(',');
  return `${entry.id}  ${entry.name}\n  ${CATEGORY_LABELS[entry.category] || entry.category} · ${entry.source} · ${entry.license} · ${scores} · ${entry.effort} · ${tags}\n  ${entry.summary}`;
}

function detailed(entry) {
  const lines = [
    `${entry.id} — ${entry.name}`,
    ''.padEnd(entry.id.length + entry.name.length + 3, '─'),
    `Category:     ${CATEGORY_LABELS[entry.category] || entry.category}`,
    `Source:       ${entry.source} (${entry.source_url})`,
    `License:      ${entry.license}${entry.attribution_required ? ' — attribution required' : ''}`,
    `Scores:       value ${entry.value}/5 · complexity ${entry.complexity}/5 · risk ${entry.risk}/5 · fit ${entry.fit}/5`,
    `Effort:       ${entry.effort}`,
    `Integration:  ${entry.integration}`,
    `Tags:         ${(entry.tags || []).join(', ')}`,
    `Evidence:     ${entry.evidence}`,
    `Status:       ${entry.status} (added in ${entry.version_added})`,
    '',
    'Summary',
    `  ${entry.summary}`,
    '',
    'Verification',
    `  ${entry.verification}`,
  ];
  return lines.join('\n');
}

function cmdSearch(flags) {
  const query = flags._.join(' ').trim();
  if (!query) die('search needs a query, e.g. capabilities search "focus management"');
  const registry = loadRegistry();
  const tokens = normalize(query).split(' ').filter(Boolean);
  const scored = registry.capabilities
    .map(entry => ({ entry, score: searchScore(entry, tokens) }))
    .filter(row => row.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id));
  const filtered = filterEntries(scored.map(r => r.entry), flags);
  const allowed = new Set(filtered.map(e => e.id));
  const rows = scored.filter(r => allowed.has(r.entry.id));
  const selected = limit(rows, flags).map(r => r.entry);
  if (flags.json) {
    console.log(JSON.stringify(selected, null, 2));
    return selected.length ? 0 : 1;
  }
  if (!selected.length) {
    console.log(`No capabilities matched "${query}". Try a broader term or: capabilities list --category ux`);
    return 1;
  }
  console.log(`Found ${rows.length} match${rows.length === 1 ? '' : 'es'} for "${query}"${rows.length > selected.length ? ` (showing ${selected.length})` : ''}:\n`);
  for (const entry of selected) console.log(short(entry) + '\n');
  console.log('Use "capabilities show <ID>" for evidence, verification, and integration path.');
  return 0;
}

function cmdList(flags) {
  const registry = loadRegistry();
  const filtered = sortEntries(filterEntries(registry.capabilities, flags), flags.sort);
  const selected = limit(filtered, flags);
  if (flags.json) {
    console.log(JSON.stringify(selected, null, 2));
    return selected.length ? 0 : 1;
  }
  if (!selected.length) {
    console.log('No capabilities matched those filters.');
    return 1;
  }
  console.log(`${filtered.length} capabilit${filtered.length === 1 ? 'y' : 'ies'}${filtered.length > selected.length ? ` (showing ${selected.length})` : ''}:\n`);
  for (const entry of selected) console.log(`${entry.id}  ${entry.name}  ·  ${entry.category} · v${entry.value} f${entry.fit} · ${entry.effort}`);
  return 0;
}

function cmdShow(flags) {
  const id = flags._[0];
  if (!id) die('show needs a capability ID, e.g. capabilities show CAP-0042');
  const registry = loadRegistry();
  const needle = id.toUpperCase();
  const entry = registry.capabilities.find(e => e.id === needle)
    || registry.capabilities.find(e => e.slug === id)
    || registry.capabilities.find(e => normalize(e.name) === normalize(id));
  if (!entry) {
    console.error(`capabilities: no entry "${id}". Try: capabilities search "${id}"`);
    return 1;
  }
  if (flags.json) console.log(JSON.stringify(entry, null, 2));
  else console.log(detailed(entry));
  return 0;
}

function cmdStats(flags) {
  const registry = loadRegistry();
  const caps = registry.capabilities;
  const count = caps.length;
  const tally = (key) => {
    const map = new Map();
    for (const e of caps) {
      const value = typeof key === 'function' ? key(e) : e[key];
      map.set(value, (map.get(value) || 0) + 1);
    }
    return [...map].sort((a, b) => b[1] - a[1]);
  };
  const categories = tally('category');
  const sources = tally('source');
  const licenses = tally('license');
  const efforts = tally('effort');
  const avg = field => count ? (caps.reduce((s, e) => s + e[field], 0) / count).toFixed(2) : '0.00';
  if (flags.json) {
    console.log(JSON.stringify({
      name: registry.name,
      version: registry.version,
      count,
      target_count: registry.target_count,
      source_count: registry.source_count,
      excluded_source_count: registry.excluded_source_count,
      categories: Object.fromEntries(categories),
      licenses: Object.fromEntries(licenses),
      effort: Object.fromEntries(efforts),
      averages: { value: Number(avg('value')), complexity: Number(avg('complexity')), risk: Number(avg('risk')), fit: Number(avg('fit')) },
      top_sources: sources.slice(0, 10).map(([source, n]) => ({ source, capabilities: n })),
    }, null, 2));
    return 0;
  }
  console.log(`${registry.name} v${registry.version}`);
  console.log(`${count.toLocaleString('en-US')} of ${registry.target_count.toLocaleString('en-US')} capabilities · ${registry.source_count} compatible sources · ${registry.excluded_source_count} excluded\n`);
  console.log('Categories');
  const width = Math.max(...categories.map(([c]) => (CATEGORY_LABELS[c] || c).length));
  for (const [category, n] of categories) {
    const bar = '█'.repeat(Math.round((n / Math.max(1, categories[0][1])) * 24));
    console.log(`  ${(CATEGORY_LABELS[category] || category).padEnd(width)}  ${String(n).padStart(4)}  ${bar}`);
  }
  console.log(`\nEffort  ${efforts.map(([e, n]) => `${e}:${n}`).join('  ')}`);
  console.log(`Averages  value ${avg('value')} · complexity ${avg('complexity')} · risk ${avg('risk')} · fit ${avg('fit')}`);
  console.log('\nLicenses');
  for (const [license, n] of licenses) console.log(`  ${license.padEnd(14)} ${n}`);
  console.log('\nTop sources');
  for (const [source, n] of sources.slice(0, 10)) console.log(`  ${source.padEnd(34)} ${n}`);
  return 0;
}

function cmdValidate(flags) {
  const registry = loadRegistry();
  const errors = [];
  const caps = registry.capabilities;
  if (caps.length !== 1000) errors.push(`expected 1000 capabilities, found ${caps.length}`);
  if (registry.count !== caps.length) errors.push(`count field ${registry.count} !== array length ${caps.length}`);
  const ids = new Set(), slugs = new Set();
  caps.forEach((e, i) => {
    const expected = `CAP-${String(i + 1).padStart(4, '0')}`;
    if (e.id !== expected) errors.push(`index ${i}: expected ${expected}, found ${e.id}`);
    if (ids.has(e.id)) errors.push(`${e.id}: duplicate ID`);
    ids.add(e.id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug || '')) errors.push(`${e.id}: invalid slug`);
    if (slugs.has(e.slug)) errors.push(`${e.id}: duplicate slug ${e.slug}`);
    slugs.add(e.slug);
    if (!CATEGORY_LABELS[e.category]) errors.push(`${e.id}: unknown category ${e.category}`);
    if (!e.source || !e.license) errors.push(`${e.id}: missing source or license`);
    for (const k of ['value', 'complexity', 'risk', 'fit']) if (!Number.isInteger(e[k]) || e[k] < 1 || e[k] > 5) errors.push(`${e.id}: ${k} invalid`);
    if (!['S', 'M', 'L'].includes(e.effort)) errors.push(`${e.id}: effort invalid`);
    if (!Array.isArray(e.tags) || e.tags.length < 2) errors.push(`${e.id}: fewer than 2 tags`);
    if (!e.verification || e.verification.length < 15) errors.push(`${e.id}: verification too short`);
    if (!e.integration) errors.push(`${e.id}: missing integration path`);
  });
  if (flags.json) {
    console.log(JSON.stringify({ ok: errors.length === 0, count: caps.length, errors }, null, 2));
  } else if (errors.length) {
    console.error(`Registry invalid: ${errors.length} problem(s)`);
    for (const e of errors.slice(0, 50)) console.error(`  ✗ ${e}`);
    if (errors.length > 50) console.error(`  ... ${errors.length - 50} more`);
  } else {
    console.log(`Registry OK — ${caps.length.toLocaleString('en-US')} capabilities, ${new Set(caps.map(e => e.source)).size} sources, ${new Set(caps.map(e => e.category)).size} categories.`);
  }
  return errors.length ? 2 : 0;
}

function usage() {
  console.log(`Collestro Capability Atlas — query 1,000 sourced engineering capabilities.

Usage
  capabilities <command> [options]

Commands
  search <terms...>        Rank capabilities by relevance; every term must match
  list                     Filter and sort the registry
  show <ID|slug|name>      Full entry: scores, evidence, verification, integration
  stats                    Totals, category histogram, license and source breakdown
  validate                 Check registry schema and completeness

Filters (list, search)
  --category <name>        architecture, performance, security, accessibility, ux,
                           automation, testing, observability, dx, ai-ml, data,
                           release, mobile, agent-methodology
  --source <owner/repo>    Substring match on the source repository
  --tag <tag>              Match a tag
  --license <spdx>         Exact license match
  --min-value <1-5>        Minimum value score
  --max-risk <1-5>         Maximum risk score
  --effort <S|M|L>         Filter by effort
  --sort <field>           relevance, value, fit, risk, complexity, id
  --limit <n>              Cap the number of results (default: all)
  --json                   Machine-readable output

Exit codes
  0 success · 1 no match or bad usage · 2 invalid registry

Examples
  capabilities search "focus management" --limit 5
  capabilities list --category security --min-value 4 --sort risk
  capabilities show CAP-0042
  capabilities stats --json`);
}

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h') || argv[0] === 'help') {
  usage();
  process.exit(0);
}
const flags = parseArgs(argv);
const command = flags._.shift();
let code = 1;
switch (command) {
  case 'search': code = cmdSearch(flags); break;
  case 'list': code = cmdList(flags); break;
  case 'show': code = cmdShow(flags); break;
  case 'stats': code = cmdStats(flags); break;
  case 'validate': code = cmdValidate(flags); break;
  case undefined: usage(); code = 1; break;
  default:
    console.error(`capabilities: unknown command "${command}"`);
    usage();
    code = 1;
}
process.exit(code);

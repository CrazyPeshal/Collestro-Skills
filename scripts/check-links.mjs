#!/usr/bin/env node
/**
 * Link checker — CI step (runs on every push/PR, see .github/workflows/validate.yml).
 *
 * Scope: every Markdown file in the repo (root docs, docs/, examples/, .github/).
 *   - Relative link targets (markdown links + img/src attributes) must exist.
 *   - #anchors must match a heading in the target file (GitHub slug rules).
 *   - External http(s) links in README.md, CONTRIBUTING.md, docs/**.md and
 *     assets/BRANDING.md are fetched, best-effort: definitive failures (404/410,
 *     DNS error) fail the run; bot-blocked statuses (403/429/999) and 5xx pass
 *     with a warning.
 *
 * Usage: node scripts/check-links.mjs [--skip-external]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_EXTERNAL = process.argv.includes('--skip-external');
const EXTERNAL_SCOPE = ['README.md', 'CONTRIBUTING.md', 'assets/BRANDING.md'];

const failures = [];
const warnings = [];
let relativeChecked = 0;
let anchorChecked = 0;
const externalChecked = new Set();

function listMarkdown(dir) {
  const out = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) out.push(...listMarkdown(p));
    else if (f.name.endsWith('.md')) out.push(p);
  }
  return out;
}

// everything except skills/ (its links are checked by scripts/validate.mjs)
const files = listMarkdown(ROOT).filter(f => !f.includes(`${path.sep}skills${path.sep}`));

function headingsOf(text) {
  const slugs = new Set();
  for (const m of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const h = m[1].toLowerCase().replace(/`/g, '').replace(/[^\w\- ]/g, '').replace(/\s/g, '-');
    slugs.add(h);
  }
  return slugs;
}

function stripCode(text) {
  return text.replace(/```[\s\S]*?```/g, '');
}

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const raw = fs.readFileSync(file, 'utf8');
  const text = stripCode(raw);
  const headDir = path.dirname(file);
  const ownHeadings = headingsOf(raw);

  const targets = [];
  // ](target) — matches nested badge syntax [![img](src)](link) too
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) targets.push(m[1]);
  for (const m of text.matchAll(/(?:src|srcset)=["']([^"']+)["']/g)) targets.push(m[1]);

  for (const target of targets) {
    if (/^mailto:/i.test(target) || target.startsWith('<')) continue;

    if (target.startsWith('#')) {
      anchorChecked++;
      const slug = target.slice(1).toLowerCase();
      if (!ownHeadings.has(slug)) failures.push(`${rel}: anchor ${target} matches no heading`);
      continue;
    }

    if (/^https?:\/\//i.test(target)) {
      const inScope = EXTERNAL_SCOPE.some(f => rel === f || rel.startsWith('docs/'));
      if (inScope && !SKIP_EXTERNAL && !externalChecked.has(target)) externalChecked.add(target);
      continue;
    }

    relativeChecked++;
    const [p, anchor] = target.split('#');
    const resolved = path.resolve(headDir, p);
    if (!fs.existsSync(resolved)) {
      failures.push(`${rel}: broken link -> ${target}`);
      continue;
    }
    if (anchor && resolved.endsWith('.md')) {
      anchorChecked++;
      const slug = anchor.toLowerCase();
      if (!headingsOf(fs.readFileSync(resolved, 'utf8')).has(slug)) {
        failures.push(`${rel}: anchor #${anchor} matches no heading in ${p}`);
      }
    }
  }
}

// external fetches, best effort
async function checkExternal(url) {
  const headers = { 'User-Agent': 'Collestro-Skills link checker (+https://github.com/CrazyPeshal/Collestro-Skills)' };
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (res.ok) return { status: 'ok' };
      if ([403, 429, 999].includes(res.status)) return { status: 'warn', detail: `HTTP ${res.status} (bot-blocked, treated as pass)` };
      if (res.status === 404 || res.status === 410) return { status: 'fail', detail: `HTTP ${res.status}` };
      if (res.status >= 500 && attempt === 1) continue;
      return { status: 'warn', detail: `HTTP ${res.status}` };
    } catch (e) {
      if (attempt === 2) {
        const msg = String(e && e.cause ? e.cause : e.message);
        if (/ENOTFOUND|EAI_AGAIN|ECONNREFUSED/i.test(msg)) return { status: 'fail', detail: msg };
        return { status: 'warn', detail: msg.slice(0, 60) };
      }
    }
  }
}

async function runExternals() {
  const urls = [...externalChecked];
  const results = new Map();
  const queue = [...urls];
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      results.set(url, await checkExternal(url));
    }
  }
  await Promise.all(Array.from({ length: 10 }, worker));
  for (const [url, r] of results) {
    if (r.status === 'fail') failures.push(`external: ${url} -> ${r.detail}`);
    if (r.status === 'warn') warnings.push(`external: ${url} -> ${r.detail}`);
  }
  return urls.length;
}

const externalCount = SKIP_EXTERNAL ? 0 : await runExternals();

console.log(`LINK CHECKER: ${files.length} files, ${relativeChecked} relative links, ${anchorChecked} anchors${externalCount ? `, ${externalCount} external links` : ''}`);
for (const w of warnings) console.log(`  ⚠ ${w}`);
if (failures.length) {
  console.error(`  ${failures.length} broken:`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log('LINK CHECKER: OK');

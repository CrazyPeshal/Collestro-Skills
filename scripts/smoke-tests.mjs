#!/usr/bin/env node
/**
 * Installer smoke tests — prove the three registries (bin/collestro.js,
 * install.sh, install.ps1) agree with each other and with
 * docs/COMPATIBILITY.md, and that a real install lands in the documented
 * paths. No network, no API keys; everything runs in a temp directory.
 *
 * Run: node scripts/smoke-tests.mjs
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(REPO, 'bin', 'collestro.js');

let passed = 0;
const failures = [];
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'collestro-smoke-'));

function check(label, fn) {
  try { fn(); passed++; console.log(`  ok  ${label}`); }
  catch (e) { failures.push(`${label}: ${e.message}`); console.log(`  FAIL ${label}: ${e.message}`); }
}
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };
const exists = (...p) => fs.existsSync(path.join(tmpRoot, ...p));
const read = (...p) => fs.readFileSync(path.join(tmpRoot, ...p), 'utf8');
const mkdir = (...p) => fs.mkdirSync(path.join(tmpRoot, ...p), { recursive: true });
const listing = (...p) => fs.readdirSync(path.join(tmpRoot, ...p));

function nodeRun(args) {
  const r = spawnSync(process.execPath, [BIN, ...args], { encoding: 'utf8', cwd: tmpRoot });
  assert(r.status === 0, `bin/collestro.js ${args.join(' ')} exited ${r.status}\n${(r.stderr || '') + (r.stdout || '').slice(0, 400)}`);
  return r;
}
function shRun(args) {
  const r = spawnSync('bash', [path.join(REPO, args[0]), ...args.slice(1)], { encoding: 'utf8', cwd: tmpRoot });
  assert(r.status === 0, `${args.join(' ')} exited ${r.status}\n${(r.stderr || '') + (r.stdout || '').slice(0, 400)}`);
  return r;
}
function pwshRun(args) {
  const r = spawnSync('pwsh', ['-NoProfile', '-File', path.join(REPO, args[0]), ...args.slice(1)], { encoding: 'utf8', cwd: tmpRoot });
  if (r.error && r.error.code === 'ENOENT') return null; // pwsh not installed — skip
  assert(r.status === 0, `${args.join(' ')} exited ${r.status}\n${(r.stderr || '') + (r.stdout || '').slice(0, 400)}`);
  return r;
}

// ---- 1. --tool all: every --tool all tool lands where COMPATIBILITY.md says
console.log('case: add --tool all (project scope)');
nodeRun(['add', '--tool', 'all', '--dir', tmpRoot]);
check('.claude/skills/collestro-skills/SKILL.md exists (Claude Code)', () =>
  assert(exists('.claude', 'skills', 'collestro-skills', 'SKILL.md'), 'missing'));
check('.agents/skills/collestro-plan/SKILL.md exists (universal)', () =>
  assert(exists('.agents', 'skills', 'collestro-plan', 'SKILL.md'), 'missing'));
check('.github/skills/collestro-ship/SKILL.md exists (Copilot)', () =>
  assert(exists('.github', 'skills', 'collestro-ship', 'SKILL.md'), 'missing'));
check('.gemini/skills/collestro-web/SKILL.md exists (Gemini CLI)', () =>
  assert(exists('.gemini', 'skills', 'collestro-web', 'SKILL.md'), 'missing'));
check('AGENTS.md got a marked router block', () => {
  const t = read('AGENTS.md');
  assert(t.includes('<!-- collestro:begin') && t.includes('<!-- collestro:end -->'), 'markers missing');
  assert(t.includes('collestro-plan'), 'skill index missing');
});
check('.github/copilot-instructions.md got the router block', () =>
  assert(read('.github', 'copilot-instructions.md').includes('<!-- collestro:begin'), 'marker missing'));
check('GEMINI.md got the router block', () =>
  assert(read('GEMINI.md').includes('<!-- collestro:begin'), 'marker missing'));
check('CONVENTIONS.md got the router block (Aider)', () =>
  assert(read('CONVENTIONS.md').includes('<!-- collestro:begin'), 'marker missing'));
check('.continue/rules/collestro-plan.md has name: frontmatter (Continue)', () =>
  assert(/---[\s\S]*name:\s*collestro-plan[\s\S]*---/.test(read('.continue', 'rules', 'collestro-plan.md')), 'frontmatter missing'));
check('manifest records the install', () => {
  const t = read('.collestro', 'installed-project.list');
  const headers = t.split('\n').filter(l => l.startsWith('# tool='));
  assert(headers.length === 1, `expected 1 tool header, got ${headers.length}`);
  assert(headers[0].includes('tool=all'), `header is ${headers[0]}`);
  assert(/^[FMC] /m.test(t), 'no F/M/C entries recorded');
});

// ---- 2. subset install honors --skills
console.log('case: subset install (--skills a,b)');
const sub = path.join(tmpRoot, 'subset'); mkdir('subset');
nodeRun(['add', '--tool', 'claude', '--skills', 'collestro-plan,collestro-build', '--dir', sub]);
check('.claude/skills contains exactly the 2 requested skills', () => {
  const got = listing('subset', '.claude', 'skills').sort();
  assert(JSON.stringify(got) === JSON.stringify(['collestro-build', 'collestro-plan']), `got ${got.join(', ')}`);
});

// ---- 3. rules adapters: frontmatter + token substitution
console.log('case: rules-mode adapters');
nodeRun(['add', '--tool', 'cursor', '--mode', 'rules', '--dir', tmpRoot]);
check('cursor .mdc rule: frontmatter + no leftover token', () => {
  const t = read('.cursor', 'rules', 'collestro-plan.mdc');
  assert(t.includes('alwaysApply: false'), 'alwaysApply frontmatter missing');
  assert(t.includes('.agents/skills/collestro-plan/SKILL.md'), '[[SKILLS_ROOT]] not substituted');
  assert(!t.includes('[[SKILLS_ROOT]]'), 'token left in output');
});
nodeRun(['add', '--tool', 'antigravity', '--mode', 'rules', '--dir', tmpRoot]);
check('antigravity rule: trigger: model_decision', () =>
  assert(read('.agents', 'rules', 'collestro-debug.md').includes('trigger: model_decision'), 'trigger missing'));
nodeRun(['add', '--tool', 'windsurf', '--mode', 'rules', '--dir', tmpRoot]);
check('windsurf rule: trigger frontmatter present', () =>
  assert(/trigger:\s*model_decision/.test(read('.windsurf', 'rules', 'collestro-review.md')), 'trigger missing'));

// ---- 4. dry-run writes nothing
console.log('case: --dry-run writes nothing');
nodeRun(['add', '--tool', 'opencode', '--dry-run', '--dir', tmpRoot]);
check('no .opencode directory after dry run', () => assert(!exists('.opencode'), '.opencode was created'));

// ---- 5. native install for OpenCode
console.log('case: add --tool opencode');
nodeRun(['add', '--tool', 'opencode', '--dir', tmpRoot]);
check('.opencode/skills/collestro-plan/SKILL.md exists', () =>
  assert(exists('.opencode', 'skills', 'collestro-plan', 'SKILL.md'), 'missing'));
check('AGENTS.md block updated for the opencode install', () =>
  assert(read('AGENTS.md').includes('collestro:begin'), 'marker missing'));

// ---- 6. uninstall --tool all removes everything it installed
console.log('case: --uninstall --tool all');
nodeRun(['--uninstall', '--tool', 'all', '--dir', tmpRoot]);
check('installed skill trees removed', () => {
  for (const p of [['.claude', 'skills'], ['.agents', 'skills'], ['.github', 'skills'], ['.gemini', 'skills'], ['.opencode', 'skills']])
    assert(!exists(...p), `${p.join('/')} still exists`);
});
check('installer-created AGENTS.md removed, manifest cleaned', () => {
  assert(!exists('AGENTS.md'), 'AGENTS.md still exists');
  assert(!exists('.collestro'), 'manifest directory still exists');
});

// ---- 7. registry agreement: the same 15 tool ids in all three installers
console.log('case: registry agreement across installers');
const EXPECTED = ['claude', 'antigravity', 'kilo', 'opencode', 'cursor', 'windsurf', 'cline', 'roo',
  'copilot', 'gemini', 'codex', 'zed', 'continue', 'aider', 'universal'];
check('bin/collestro.js knows every tool id', () => {
  const src = fs.readFileSync(BIN, 'utf8');
  for (const id of EXPECTED) assert(new RegExp(`\\b${id}:\\s*\\{\\s*label:`).test(src), `${id} missing`);
});
check('install.sh knows every tool id', () => {
  const src = fs.readFileSync(path.join(REPO, 'install.sh'), 'utf8');
  for (const id of EXPECTED) assert(new RegExp(`^ *[a-z|]*\\b${id}\\b[a-z|]*\\)`, 'm').test(src), `${id} missing`);
});
check('install.ps1 knows every tool id', () => {
  const src = fs.readFileSync(path.join(REPO, 'install.ps1'), 'utf8');
  for (const id of EXPECTED) assert(src.includes(`'${id}'`), `${id} missing`);
});

// ---- 8. install.sh end-to-end (POSIX shells only)
if (process.platform !== 'win32') {
  console.log('case: install.sh add + --uninstall (bash)');
  const shDir = path.join(tmpRoot, 'via-bash'); mkdir('via-bash');
  shRun(['install.sh', 'add', '--tool', 'claude', '--dir', shDir]);
  check('bash installer wrote .claude/skills', () =>
    assert(fs.existsSync(path.join(shDir, '.claude', 'skills', 'collestro-skills', 'SKILL.md')), 'missing'));
  shRun(['install.sh', '--uninstall', '--tool', 'claude', '--dir', shDir]);
  check('bash uninstall removed it', () =>
    assert(!fs.existsSync(path.join(shDir, '.claude', 'skills')), 'still exists'));
}

// ---- 9. install.ps1 end-to-end (PowerShell, wherever pwsh exists)
console.log('case: install.ps1 add + --uninstall (pwsh)');
const psDir = path.join(tmpRoot, 'via-pwsh'); mkdir('via-pwsh');
if (pwshRun(['install.ps1', 'add', '--tool', 'claude', '--dir', psDir])) {
  check('pwsh installer wrote .claude/skills', () =>
    assert(fs.existsSync(path.join(psDir, '.claude', 'skills', 'collestro-skills', 'SKILL.md')), 'missing'));
  pwshRun(['install.ps1', '--uninstall', '--tool', 'claude', '--dir', psDir]);
  check('pwsh uninstall removed it', () =>
    assert(!fs.existsSync(path.join(psDir, '.claude', 'skills')), 'still exists'));
} else {
  console.log('  skip  pwsh not found on PATH — install.ps1 not exercised here');
}

// ---- done
fs.rmSync(tmpRoot, { recursive: true, force: true });
console.log(`\nSMOKE: ${passed} check(s) passed, ${failures.length} failed`);
if (failures.length) { for (const f of failures) console.error(`  - ${f}`); process.exit(1); }

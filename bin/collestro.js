#!/usr/bin/env node
/**
 * Collestro installer — canonical implementation (used by `npx github:CrazyPeshal/Collestro-Skills`).
 * install.sh and install.ps1 implement the same operations natively for machines without Node.
 *
 * Usage:
 *   collestro-skills add --tool <id> [options]
 *   collestro-skills --uninstall --tool <id> [options]
 *
 * Options:
 *   --tool <id>        claude | antigravity | kilo | opencode | cursor | windsurf | cline |
 *                      roo | copilot | gemini | codex | zed | continue | aider |
 *                      universal | all            (required unless --uninstall without --tool)
 *   --scope            project (default) | global
 *   --dir <path>       target project directory (project scope only, default: cwd)
 *   --skills a,b,c     install a subset (default: all 11)
 *   --mode             native (default: skill folders where the tool supports them) |
 *                      rules (force rules-file adapters for cursor/windsurf/antigravity/continue)
 *   --dry-run          print what would be written, change nothing
 *   --uninstall        remove previously installed files (manifest-driven)
 *   -h | --help
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = JSON.parse(fs.readFileSync(path.join(REPO, 'manifest.json'), 'utf8')).version;
const BEGIN = '<!-- collestro:begin';
const END = '<!-- collestro:end -->';
const BLOCK_RE = /<!-- collestro:begin[\s\S]*?<!-- collestro:end -->\n?/g;
const TOKEN = '[[SKILLS_ROOT]]';

// Registry of every supported agent. Fields:
//   native  true = copy full skill folders (scripts/relative links keep working);
//           'global' = native folders documented at user level only (Codex)
//           false = no skill discovery; rules/router adapters only
//   project/global  where the skill tree goes (relative to project dir / home)
//   instructions    the always-on instruction file(s) the tool reads, merged as a
//                   marked block (never overwrites user content)
//   rules           adapters/rules/<id>/ files to install in --mode rules (project only)
//   router          generated router template merged as a marked block
const TOOLS = {
  claude:      { label: 'Claude Code', native: true, project: '.claude/skills', global: '.claude/skills', instructions: null,
                 verify: 'run /skills in Claude Code — the 11 collestro skills should be listed' },
  antigravity: { label: 'Google Antigravity', native: true, project: '.agents/skills', global: '.gemini/config/skills',
                 instructions: { file: 'AGENTS.md', global: '.gemini/AGENTS.md' },
                 verify: 'open a project and ask: "Which collestro skills are active?"' },
  kilo:        { label: 'Kilo Code', native: true, project: '.kilo/skills', global: '.config/kilo/skills',
                 instructions: { file: 'AGENTS.md', global: '.config/kilo/AGENTS.md' },
                 verify: 'start Kilo and ask: "Which collestro skills are installed?"' },
  opencode:    { label: 'OpenCode', native: true, project: '.opencode/skills', global: '.config/opencode/skills',
                 instructions: { file: 'AGENTS.md', global: '.config/opencode/AGENTS.md' },
                 verify: 'run `opencode` and ask: "Which collestro skills are available?"' },
  cursor:      { label: 'Cursor', native: true, project: '.cursor/skills', global: '.cursor/skills',
                 instructions: { file: 'AGENTS.md', global: null },
                 verify: 'open Cursor and ask: "Which collestro skills are active?" (or check Settings > Rules & Memories)' },
  windsurf:    { label: 'Windsurf', native: true, project: '.windsurf/skills', global: '.config/devin/skills',
                 instructions: { file: 'AGENTS.md', global: '.config/devin/AGENTS.md' },
                 verify: 'open Windsurf and ask Cascade: "Which collestro skills are installed?"' },
  cline:       { label: 'Cline', native: true, project: '.cline/skills', global: '.cline/skills',
                 instructions: { file: 'AGENTS.md', global: null },
                 verify: 'open Cline and ask: "Which collestro skills do you have?"' },
  roo:         { label: 'Roo Code', native: true, project: '.roo/skills', global: '.roo/skills',
                 instructions: { file: 'AGENTS.md', global: null },
                 verify: 'open Roo Code and ask: "Which collestro skills are loaded?"' },
  copilot:     { label: 'GitHub Copilot', native: true, project: '.github/skills', global: '.copilot/skills',
                 instructions: { file: '.github/copilot-instructions.md', global: '.copilot/copilot-instructions.md', router: 'adapters/router-copilot.md' },
                 verify: 'in VS Code agent mode ask: "Which collestro skills are available?"' },
  gemini:      { label: 'Gemini CLI', native: true, project: '.gemini/skills', global: '.gemini/skills',
                 instructions: { file: 'GEMINI.md', global: '.gemini/GEMINI.md', router: 'adapters/router-gemini.md' },
                 verify: 'run `gemini` then /skills list — the collestro skills should appear' },
  codex:       { label: 'OpenAI Codex CLI', native: 'global', project: '.agents/skills', global: '.codex/skills',
                 instructions: { file: 'AGENTS.md', global: null },
                 verify: 'run `codex` and ask: "Which collestro skills are installed?" (/skills)' },
  zed:         { label: 'Zed', native: true, project: '.agents/skills', global: '.agents/skills',
                 instructions: { file: 'AGENTS.md', global: '.config/zed/AGENTS.md' },
                 verify: 'in Zed\'s agent panel ask: "Which collestro skills are available?"' },
  continue:    { label: 'Continue', native: false, rules: 'continue', project: '.agents/skills', global: null, instructions: null,
                 verify: 'open Continue and check .continue/rules/ — one collestro rule per skill' },
  aider:       { label: 'Aider', native: false, project: '.agents/skills', global: null,
                 instructions: { file: 'CONVENTIONS.md', global: null, router: 'adapters/router-conventions.md' },
                 verify: 'run `aider --read CONVENTIONS.md` and ask: "Which collestro skills are listed?"' },
  universal:   { label: 'Universal (.agents/skills)', native: true, project: '.agents/skills', global: '.agents/skills',
                 instructions: { file: 'AGENTS.md', global: null },
                 verify: 'ask any AGENTS.md-reading agent: "Which collestro skills are installed?"' },
};
const ALL_TOOLS = ['universal', 'claude', 'copilot', 'gemini', 'aider', 'continue'];
const RULES_MODE_TOOLS = ['cursor', 'windsurf', 'antigravity', 'continue'];

// ------------------------------------------------------------------ helpers
const isWin = process.platform === 'win32';
const home = () => os.homedir();
const rel = p => (isWin ? p.split(path.sep).join('/') : p);

function die(msg) { console.error(`collestro: ${msg}`); process.exit(1); }
function log(msg) { console.log(msg); }

function parseArgs(argv) {
  const o = { tool: null, scope: 'project', dir: null, skills: null, mode: 'native', dryRun: false, uninstall: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === 'add') continue;
    else if (a === '--tool') o.tool = argv[++i];
    else if (a === '--scope') o.scope = argv[++i];
    else if (a === '--dir') o.dir = argv[++i];
    else if (a === '--skills') o.skills = argv[++i];
    else if (a === '--mode') o.mode = argv[++i];
    else if (a === '--dry-run') o.dryRun = true;
    else if (a === '--uninstall') o.uninstall = true;
    else if (a === '-h' || a === '--help') { usage(); process.exit(0); }
    else if (a === '--version') { log(VERSION); process.exit(0); }
    else die(`unknown argument: ${a} (try --help)`);
  }
  if (!['project', 'global'].includes(o.scope)) die(`--scope must be project|global, got "${o.scope}"`);
  if (!['native', 'rules'].includes(o.mode)) die(`--mode must be native|rules, got "${o.mode}"`);
  return o;
}

function usage() {
  log(`collestro-skills v${VERSION} — install the Collestro skill pack into AI coding agents

Usage:
  npx github:CrazyPeshal/Collestro-Skills add --tool <id> [options]
  collestro-skills --uninstall --tool <id> [options]

Tools: ${Object.keys(TOOLS).join(' | ')} | all
Options:
  --tool <id>       one tool id or "all"                  (required unless --uninstall)
  --scope           project (default) | global
  --dir <path>      target project directory (default: cwd)
  --skills a,b,c    subset of the 11 skills (default: all)
  --mode            native (default) | rules
  --dry-run         print the plan without writing anything
  --uninstall       remove previously installed files
Docs: https://github.com/CrazyPeshal/Collestro-Skills#works-with`);
}

function listSkillFolders() {
  return fs.readdirSync(path.join(REPO, 'skills'), { withFileTypes: true })
    .filter(e => e.isDirectory() && e.name.startsWith('collestro-'))
    .map(e => e.name).sort();
}

function copyTree(src, dest, actions, label) {
  actions.push({ kind: 'tree', src, dest, label });
}

function mergeBlock(file, block, actions, label) {
  actions.push({ kind: 'block', file, block, label });
}

function writeRouter(file, templateRel, skillsRoot, actions, label) {
  const template = fs.readFileSync(path.join(REPO, templateRel), 'utf8');
  const marked = `<!-- collestro:begin v${VERSION} (installer-owned block) -->\n`
    + filterSkillsInContent(template.replaceAll(TOKEN, skillsRoot)).trim()
    + `\n<!-- collestro:end -->\n`;
  mergeBlock(file, marked, actions, label);
}

function rulesFiles(tool, projectDir, skillsRoot, actions, label) {
  const dir = path.join(REPO, 'adapters', 'rules', tool);
  const destDir = { cursor: '.cursor/rules', windsurf: '.windsurf/rules', antigravity: '.agents/rules', continue: '.continue/rules' }[tool];
  for (const f of fs.readdirSync(dir)) {
    const base = f.replace(/\.(mdc|md)$/, '');
    if (!selectedSkills().includes(base)) continue; // honor --skills subset
    const content = fs.readFileSync(path.join(dir, f), 'utf8').replaceAll(TOKEN, skillsRoot);
    actions.push({ kind: 'file', file: path.join(projectDir, destDir, f), content, label });
  }
}

// ------------------------------------------------------------------ planning
const expandGlobal = p => path.join(home(), p); // registry global paths are home-relative
const displayGlobal = p => '~/' + p.split(path.sep).join('/');

function planInstall(toolIds, opt) {
  const projectDir = path.resolve(opt.dir || process.cwd());
  const actions = [];
  const homeSkillsRoots = new Set();
  let skillsRootValue = null; // resolved canonical root inside the project, for the manifest

  for (const id of toolIds) {
    const t = TOOLS[id];
    if (!t) die(`unknown tool "${id}" (available: ${Object.keys(TOOLS).join(', ')}, all)`);
    const label = `${t.label} (${id})`;

    if (opt.scope === 'global') {
      if (opt.mode === 'rules' && RULES_MODE_TOOLS.includes(id)) {
        log(`note: rules adapters are project-only for ${label}; skipping rules mode`);
      }
      if (!t.global) { log(`note: ${label} has no global install — skipping`); continue; }
      const gRoot = expandGlobal(t.global);
      const skillsRoot = displayGlobal(t.global); // for display in the block
      const native = t.native === true || t.native === 'global';
      if (native) copyTree(path.join(REPO, 'skills'), gRoot, actions, label);
      if (t.instructions?.global) {
        const gFile = expandGlobal(t.instructions.global);
        if (t.instructions.router) writeRouter(gFile, t.instructions.router, skillsRoot, actions, label);
        else mergeBlock(gFile, blockFor(t, skillsRoot), actions, label);
      }
      homeSkillsRoots.add(gRoot);
      continue;
    }

    // ---- project scope
    // --mode rules forces rule-file adapters for the tools that have them; in the
    // default native mode, only tools without skill discovery fall back to rules.
    const useRules = opt.mode === 'rules' ? RULES_MODE_TOOLS.includes(id) : t.native === false && !!t.rules;
    const native = t.native === true && !useRules;
    const destSkills = useRules ? '.agents/skills' : (t.project || '.agents/skills');
    // Copy the tree only where the tool can actually read skill folders:
    // native tools, Codex (user-level documented), and rules-mode installs.
    // Tools with no skill discovery (Aider) get instructions files only.
    if (((t.native === true || t.native === 'global') && !useRules) || useRules) copyTree(path.join(REPO, 'skills'), path.join(projectDir, destSkills), actions, label);
    if (!skillsRootValue) skillsRootValue = destSkills;

    if (t.native === 'global' && !useRules) {
      // Codex: ship the tree into the shared .agents/skills root + AGENTS.md routing
      mergeBlock(path.join(projectDir, 'AGENTS.md'), blockFor(t, destSkills), actions, label);
      continue;
    }
    if (useRules) rulesFiles(id, projectDir, destSkills, actions, label);
    if (t.instructions?.file) {
      const f = path.join(projectDir, t.instructions.file);
      if (t.instructions.router) writeRouter(f, t.instructions.router, destSkills, actions, label);
      else mergeBlock(f, blockFor(t, destSkills), actions, label);
    }
  }
  return { projectDir, actions, homeSkillsRoots, skillsRootValue };
}

function filterSkillsInContent(content) {
  if (!runActions._want) return content; // full set — nothing to filter
  const sel = selectedSkills();
  return content.split('\n').filter(line => {
    const m = /^\| `([^`]+)` \|/.exec(line); // skill-index table rows
    if (m) return sel.includes(m[1]);
    if (!sel.includes('collestro-skills') && line.includes('(the router)')) return false; // router not installed
    return true;
  }).join('\n');
}

function blockFor(tool, skillsRoot) {
  const block = fs.readFileSync(path.join(REPO, 'adapters/AGENTS-block.md'), 'utf8');
  return filterSkillsInContent(block.replaceAll(TOKEN, skillsRoot));
}

// ------------------------------------------------------------------ execution
// Manifest line kinds: F = file/folder we wrote (removed on uninstall),
// M = file we merged a marked block into (block stripped, file kept),
// C = file we created (deleted when nothing of value remains).
function runActions(plan, opt) {
  const { projectDir, actions } = plan;
  const written = [];

  if (opt.dryRun) {
    log(`dry run — nothing was written. Plan (${actions.length} action(s), scope=${opt.scope}):`);
    for (const a of actions) {
      if (a.kind === 'tree') log(`  copy tree  ${rel(a.src)}  ->  ${rel(a.dest)}`);
      else if (a.kind === 'file') log(`  write      ${rel(a.file)}`);
      else log(`  merge into ${rel(a.file)} (marked collestro block)`);
    }
    return;
  }

  for (const a of actions) {
    if (a.kind === 'tree') {
      fs.mkdirSync(a.dest, { recursive: true });
      for (const name of selectedSkills()) {
        fs.cpSync(path.join(a.src, name), path.join(a.dest, name), { recursive: true });
        written.push(`F ${rel(path.join(a.dest, name))}`);
      }
    } else if (a.kind === 'file') {
      fs.mkdirSync(path.dirname(a.file), { recursive: true });
      fs.writeFileSync(a.file, a.content);
      written.push(`F ${rel(a.file)}`);
    } else if (a.kind === 'block') {
      const existed = fs.existsSync(a.file) && fs.readFileSync(a.file, 'utf8').trim() !== '';
      let text = existed ? fs.readFileSync(a.file, 'utf8') : '# AGENTS.md\n\n';
      const before = text.replace(BLOCK_RE, '').replace(/\n{3,}/g, '\n\n');
      const merged = (before.endsWith('\n') || before === '' ? before : before + '\n') + '\n' + a.block;
      fs.mkdirSync(path.dirname(a.file), { recursive: true });
      fs.writeFileSync(a.file, merged);
      written.push(`${existed ? 'M' : 'C'} ${rel(a.file)}`);
    }
  }

  // Unified plain-text manifest (shared with install.sh / install.ps1):
  // blocks of kind-prefixed lines under a "# tool=..." header.
  const manifestPath = manifestFor(opt);
  const blocks = fs.existsSync(manifestPath)
    ? manifestEntries(fs.readFileSync(manifestPath, 'utf8'))
    : [];
  const kept = blocks.filter(b => !entryMatches(b, opt.tool, opt.scope));
  const header = `# tool=${opt.tool} scope=${opt.scope} skills=${selectedSkills().join(',')} version=${VERSION} date=${new Date().toISOString().slice(0, 10)}`;
  const body = [...new Set(written)].join('\n');
  const content = [...kept.map(b => `${b.header}\n${b.lines.join('\n')}`), `${header}\n${body}`].join('\n\n') + '\n';
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, content.replace(/\n{3,}/g, '\n\n'));

  log(`\nInstalled Collestro v${VERSION} (${opt.tool}, scope=${opt.scope}, ${selectedSkills().length} skills):`);
  for (const w of [...new Set(written)]) log(`  + ${w.slice(2)}`);
  log(`\nVerify it works: ${TOOLS[opt.tool]?.verify || 'ask your agent: "Which collestro skills are installed?"'}`);
  log(`Uninstall anytime: collestro-skills --uninstall --tool ${opt.tool}${opt.scope === 'global' ? ' --scope global' : ''}`);
}

function manifestFor(opt) {
  const projectDir = path.resolve(opt.dir || process.cwd());
  return opt.scope === 'global'
    ? path.join(home(), '.collestro', 'installed-global.list')
    : path.join(projectDir, '.collestro', 'installed-project.list');
}

function manifestEntries(text) {
  const blocks = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (line.startsWith('# tool=')) { cur = { header: line, lines: [] }; blocks.push(cur); }
    else if (cur && /^[FMC] /.test(line)) cur.lines.push(line);
  }
  return blocks;
}

function entryMatches(block, tool, scope) {
  return tool === 'all' ||
    (block.header.includes(`tool=${tool} `) && block.header.includes(`scope=${scope} `));
}

function pruneEmptyParents(p, projectDir) {
  let parent = path.dirname(p);
  while (parent.startsWith(projectDir + path.sep) && parent !== projectDir) {
    try { fs.rmdirSync(parent); } catch { break; } // stops at the first non-empty folder
    parent = path.dirname(parent);
  }
}

// ------------------------------------------------------------------ uninstall
function runUninstall(opt) {
  const projectDir = path.resolve(opt.dir || process.cwd());
  const manifestPath = manifestFor(opt);
  if (!fs.existsSync(manifestPath)) die(`no install manifest at ${rel(manifestPath)} — nothing to uninstall`);

  if (opt.dryRun) {
    const blocks = manifestEntries(fs.readFileSync(manifestPath, 'utf8'))
      .filter(b => opt.tool ? entryMatches(b, opt.tool, opt.scope) : true);
    if (!blocks.length) die(`no manifest entries for tool=${opt.tool || '(any)'} scope=${opt.scope}`);
    log(`dry run — nothing was removed. Would remove:`);
    for (const b of blocks) for (const l of b.lines) log(`  - ${l.slice(2)}`);
    return;
  }
  const removed = new Set();
  const pruneRoot = opt.scope === 'global' ? home() : projectDir;
  const all = manifestEntries(fs.readFileSync(manifestPath, 'utf8'));
  const selected = all.filter(b => opt.tool ? entryMatches(b, opt.tool, opt.scope) : true);
  if (!selected.length) die(`no manifest entries for tool=${opt.tool || '(any)'} scope=${opt.scope}`);
  for (const b of selected) {
    for (const line of b.lines) {
      const [kind, target] = [line.slice(0, 1), line.slice(2)];
      const p = path.resolve(projectDir, target);
      if (!fs.existsSync(p)) continue;
      if (kind === 'F') {
        if (fs.statSync(p).isDirectory()) { fs.rmSync(p, { recursive: true }); removed.add(target + '/'); }
        else { fs.rmSync(p); removed.add(target); }
        pruneEmptyParents(p, pruneRoot); // remove now-empty folders we created (e.g. .opencode/skills)
      } else { // M or C: strip our block; keep the file unless it carries nothing of value
        const text = fs.readFileSync(p, 'utf8').replace(BLOCK_RE, '').replace(/\n{3,}/g, '\n\n').trim();
        if (text === '' || text === '# AGENTS.md') { fs.rmSync(p); removed.add(target + ' (created by collestro, empty after block removal)'); pruneEmptyParents(p, pruneRoot); }
        else { fs.writeFileSync(p, text + '\n'); removed.add(target + ' (block removed, file kept)'); }
      }
    }
  }
  const kept = all.filter(b => !selected.includes(b));
  if (kept.length) {
    fs.writeFileSync(manifestPath, kept.map(b => `${b.header}\n${b.lines.join('\n')}`).join('\n\n') + '\n');
  } else {
    fs.rmSync(path.dirname(manifestPath), { recursive: true, force: true });
  }
  log(`\nUninstalled:`);
  for (const r of [...removed].sort()) log(`  - ${r}`);
}

// ------------------------------------------------------------------ main
function selectedSkills() {
  if (!runActions._skills) {
    const all = listSkillFolders();
    const want = runActions._want;
    runActions._skills = want ? want.map(s => all.includes(s) ? s : die(`unknown skill "${s}" (available: ${all.join(', ')})`)) : all;
  }
  return runActions._skills;
}

const opt = parseArgs(process.argv.slice(2));
let toolIds;
if (opt.tool === 'all') toolIds = ALL_TOOLS;
else if (opt.tool) toolIds = [opt.tool];
else if (opt.uninstall) toolIds = null;
else die('--tool is required (one of: ' + Object.keys(TOOLS).join(', ') + ', all) — try --help');

runActions._want = opt.skills ? opt.skills.split(',').map(s => s.trim()).filter(Boolean) : null;

if (opt.uninstall) { runUninstall(opt); }
else {
  const plan = planInstall(toolIds, opt);
  runActions(plan, opt);
}

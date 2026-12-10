#!/usr/bin/env node
/**
 * Collestro eval runner — Phase 3/4 harness.
 *
 * Modes (mirroring how a real agent host loads skills):
 *   baseline       system = generic senior-engineer prompt. No plugin.
 *   route          system = collestro-skills.md (router) + the DESCRIPTIONS (frontmatter)
 *                  of every domain skill — what a host always has in context.
 *                  Saves the model's chosen skills to runs/route/<id>.txt.
 *   with-collestro  system = full text of collestro-skills.md + the skills the route phase
 *                  chose (lazy loading). Output must start with "SKILLS: ..." when a skill
 *                  is activated (measurement scaffold, disclosed in RUBRIC.md).
 *
 * Usage: node run.mjs <baseline|route|with-collestro> [roundTag]
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileP = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SKILLS_DIR = path.join(ROOT, 'skills');

const arm = process.argv[2];
if (!['baseline', 'route', 'with-collestro'].includes(arm)) {
  console.error('usage: node run.mjs <baseline|route|with-collestro> [roundTag]');
  process.exit(1);
}
const roundTag = process.argv[3] || 'initial';
const meta = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts.json'), 'utf8')).meta;
const prompts = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts.json'), 'utf8')).prompts;

const BASELINE_SYSTEM = 'You are a helpful, senior software engineer. Be direct and concrete.';
let SYSTEMS = {};
let WRAPPED = {};

function readSkill(file) {
  return fs.readFileSync(path.join(SKILLS_DIR, file), 'utf8');
}
function descriptions() {
  const names = ['collestro-plan', 'collestro-build', 'collestro-debug', 'collestro-review', 'collestro-design',
    'collestro-secure', 'collestro-ship', 'collestro-web', 'collestro-ai', 'collestro-android'];
  return names.map(n => {
    const fm = readSkill(`${n}/SKILL.md`).split('---')[1] || '';
    return `---\n${fm.trim()}\n---`;
  }).join('\n\n');
}

let SYSTEM = BASELINE_SYSTEM;
let SCAFFOLD = '';
if (arm === 'route') {
  // Routing decision surface only: the meta skill's routing sections + the detail
  // routing rules + every description. (The full meta skill is included in the
  // execution phase; routing accuracy is measured against what routing actually needs.)
  const metaText = readSkill('collestro-skills/SKILL.md');
  const sections = ['## Routing', '## Composition patterns', '## Quick reference'];
  let routing = sections.map(s => {
    const i = metaText.indexOf(s);
    const j = metaText.indexOf('\n## ', i + 4);
    return metaText.slice(i, j === -1 ? undefined : j);
  }).join('\n\n');
  routing += '\n\n' + readSkill('collestro-skills/routing.md');
  SYSTEM = routing + '\n\n===== SKILL DESCRIPTIONS (always visible) =====\n\n' + descriptions();
  SCAFFOLD = `\n\n---\n[System note for eval harness] Reply with ONLY the name(s) of the Collestro skill(s) you would activate for this task, comma-separated, exactly as they appear above. If no Collestro skill is appropriate, reply with exactly: NONE`;
} else if (arm === 'with-collestro') {
  const routeDir = path.join(__dirname, 'runs', 'route');
  SYSTEMS = {};
  for (const p of prompts) {
    const rf = path.join(routeDir, `${p.id}.txt`);
    let chosen = [];
    if (fs.existsSync(rf)) {
      const raw = fs.readFileSync(rf, 'utf8').trim();
      if (raw && raw.toUpperCase() !== 'NONE') {
        chosen = raw.toLowerCase().split(/[,;\s]+/).map(s => s.trim()).filter(s => /^collestro-/.test(s));
      }
    }
    let sys = readSkill('collestro-skills/SKILL.md');
    for (const name of [...new Set(chosen)]) {
      const f = path.join(SKILLS_DIR, `${name}.md`);
      if (fs.existsSync(f)) sys += `\n\n===== ACTIVATED SKILL: ${name} =====\n\n` + fs.readFileSync(f, 'utf8');
      const detailDir = path.join(SKILLS_DIR, name);
      if (fs.existsSync(detailDir) && fs.statSync(detailDir).isDirectory()) {
        for (const d of fs.readdirSync(detailDir).filter(x => x.endsWith('.md')).sort()) {
          sys += `\n\n===== ${name} REFERENCE: skills/${name}/${d} =====\n\n` + fs.readFileSync(path.join(detailDir, d), 'utf8');
        }
      }
    }
    SYSTEMS[p.id] = sys;
  }
  // The z-ai CLI silently drops -s system prompts larger than ~8KB (verified:
  // 8.3KB -> 2185 prompt tokens OK; 16KB -> 29 prompt tokens, system not sent).
  // So the execution phase passes the activated skills as a prefixed context
  // block in the user message instead. Disclosed in RUBRIC.md.
  WRAPPED = {};
  for (const p of prompts) {
    WRAPPED[p.id] =
      `[PLUGIN CONTEXT — the Collestro Skills pack follows]\n\n${SYSTEMS[p.id]}\n\n[/PLUGIN CONTEXT]\n\n` +
      p.prompt + `\n\n---\n[System note for eval harness] ${meta.plugin_prompt_scaffold}`;
  }
}

const OUT_DIR = path.join(__dirname, 'runs', arm);
fs.mkdirSync(OUT_DIR, { recursive: true });

async function callOnce(promptText, outFile, system) {
  const { stdout, stderr } = await execFileP('z-ai', ['chat', '-p', promptText, '-s', system, '-o', outFile], {
    timeout: 240000,
    maxBuffer: 64 * 1024 * 1024,
  });
  return { stdout, stderr };
}

async function runPrompt(p) {
  const system = arm === 'with-collestro' ? BASELINE_SYSTEM : SYSTEM;
  const promptText = arm === 'with-collestro' ? WRAPPED[p.id] : (p.prompt + SCAFFOLD);
  if (arm === 'route') {
    const outFile = path.join(OUT_DIR, `${p.id}.txt`);
    if (fs.existsSync(outFile)) { console.log(`skip ${p.id}`); return null; }
    // (promptText built above)
    for (let attempt = 1; attempt <= 10; attempt++) {
      try {
        await callOnce(promptText, outFile + '.json', system);
        if (!fs.existsSync(outFile + '.json')) throw new Error('cli exited without writing output (likely throttled)');
        const data = JSON.parse(fs.readFileSync(outFile + '.json', 'utf8'));
        let content = (data.choices?.[0]?.message?.content ?? '').trim();
        // keep only skill names / NONE from a chatty reply
        if (!/^NONE$/i.test(content)) {
          const names = content.match(/collestro-[a-z]+/g);
          content = names ? [...new Set(names)].join(',') : 'NONE';
        } else content = 'NONE';
        fs.writeFileSync(outFile, content);
        fs.rmSync(outFile + '.json', { force: true });
        console.log(`route ${p.id} -> ${content}`);
        await new Promise(r => setTimeout(r, Number(process.env.EVAL_SLEEP_OK_MS || 4000)));
        return { id: p.id, route: content };
      } catch (e) {
        const rate = /429|Too many requests/i.test(String(e.message));
        console.error(`attempt ${attempt} failed for route ${p.id}${rate ? ' (429)' : ''}`);
        await new Promise(r => setTimeout(r, rate ? Number(process.env.EVAL_BACKOFF_429_MS || 100000) : 15000 * attempt));
      }
    }
    fs.writeFileSync(outFile, 'ROUTE_FAILED');
    return { id: p.id, route: 'ROUTE_FAILED' };
  }
  // baseline / with-collestro
  const outFile = path.join(OUT_DIR, `${p.id}.json`);
  if (fs.existsSync(outFile)) { console.log(`skip ${p.id} (exists)`); return null; }
  // (promptText built above; WRAPPED for the plugin arm, plain+scaffold otherwise)
  const started = Date.now();
  for (let attempt = 1; attempt <= 10; attempt++) {
    try {
      await callOnce(promptText, outFile, system);
      if (!fs.existsSync(outFile)) throw new Error('cli exited without writing output (likely throttled)');
      const data = JSON.parse(fs.readFileSync(outFile, 'utf8'));
      const content = data.choices?.[0]?.message?.content ?? '';
      fs.writeFileSync(path.join(OUT_DIR, `${p.id}.md`), content, 'utf8');
      const m = { id: p.id, arm, round: roundTag, model: data.model, usage: data.usage, latency_ms: Date.now() - started, chars: content.length, system_chars: system.length };
      console.log(`done ${p.id} ${content.length}c sys ${system.length}c ${m.latency_ms}ms`);
      await new Promise(r => setTimeout(r, Number(process.env.EVAL_SLEEP_OK_MS || 4000)));
      return m;
    } catch (e) {
      const rate = /429|Too many requests/i.test(String(e.message));
      console.error(`attempt ${attempt} failed for ${p.id}${rate ? ' (429)' : ''}: ${String(e.message).slice(0, 100)}`);
      await new Promise(r => setTimeout(r, rate ? Number(process.env.EVAL_BACKOFF_429_MS || 100000) : 15000 * attempt));
    }
  }
  fs.writeFileSync(path.join(OUT_DIR, `${p.id}.md`), `__RUN_FAILED__`, 'utf8');
  return { id: p.id, arm, round: roundTag, failed: true };
}

async function pool(items, worker, size) {
  const results = [];
  let i = 0;
  async function lane() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: size }, lane));
  return results;
}

const CONCURRENCY = Number(process.env.EVAL_CONCURRENCY || 2);
const metas = await pool(prompts, runPrompt, CONCURRENCY);
fs.writeFileSync(path.join(OUT_DIR, 'meta.json'), JSON.stringify({ arm, round: roundTag, runs: metas.filter(Boolean) }, null, 2));
console.log(`arm ${arm} round ${roundTag}: complete`);

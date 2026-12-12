<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme-hero-dark.svg">
  <img src="assets/readme-hero-light.svg" alt="Collestro-Skills — define before building, verify before claiming, gate before shipping. 11 skills, 208 depth files, 1,000 capabilities, 14 AI agents, 0 dependencies, 7 quality gates." width="100%">
</picture>

# Collestro-Skills

**A disciplined, evidence-based skill pack for AI coding agents. Define before building, verify before claiming, gate before shipping.**

[![License: MIT](https://img.shields.io/github/license/CrazyPeshal/Collestro-Skills?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/version-3.0.0-E11D48?style=flat-square)](CHANGELOG.md)
[![CI](https://img.shields.io/github/actions/workflow/status/CrazyPeshal/Collestro-Skills/validate.yml?branch=main&style=flat-square&label=CI)](https://github.com/CrazyPeshal/Collestro-Skills/actions/workflows/validate.yml)
[![Stars](https://img.shields.io/github/stars/CrazyPeshal/Collestro-Skills?style=flat-square)](https://github.com/CrazyPeshal/Collestro-Skills)
[![Last commit](https://img.shields.io/github/last-commit/CrazyPeshal/Collestro-Skills/main?style=flat-square)](https://github.com/CrazyPeshal/Collestro-Skills/commits/main)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-E11D48?style=flat-square)](CONTRIBUTING.md)

Made by [@CrazyPeshal](https://github.com/CrazyPeshal) · MIT · 0 dependencies · 0 network calls · every claim is a file you can open.

**Works with 14 AI coding agents — 12 native, 2 converted.** [Compatibility matrix ↓](#works-with-14-ai-coding-agents)

</div>

> **AI agents fail in predictable ways:** they code before defining the problem, claim "done" without evidence, ship XSS sinks, and produce pages that look like every other AI page. Collestro-Skills is the countermeasure — **define before building, verify before claiming, gate before shipping.**

**On this page:** [Quick start](#quick-start) · [Proof](#proof-not-promises) · [The problem](#the-problem-this-pack-fixes) · [What it is](#what-is-collestro-skills) · [The skills](#the-skills) · [How it works](#how-it-works) · [Compatibility](#works-with-14-ai-coding-agents) · [Evals](#measured-not-claimed) · [Atlas](#capability-atlas) · [FAQ](#faq)

---

## Quick start

Three ways in. All three install the same 11 skills.

**1 · No clone — Node 18+**

```bash
npx github:CrazyPeshal/Collestro-Skills add --tool opencode
```

**2 · From a clone — macOS, Linux, Git Bash**

```bash
git clone https://github.com/CrazyPeshal/Collestro-Skills && cd Collestro-Skills
./install.sh --tool claude        # Windows: .\install.ps1 --tool claude
```

**3 · Claude Code — plugin marketplace**

```text
/plugin marketplace add CrazyPeshal/Collestro-Skills
/plugin install collestro-skills@collestro-skills
```

Swap the tool id for `claude` `antigravity` `kilo` `opencode` `cursor` `windsurf` `cline` `roo` `copilot` `gemini` `codex` `zed` `continue` `aider` — or `all` for every tool at once.

| Flag | What it does |
|---|---|
| `--tool <id>` | Pick the target tool, or `all` for every tool. |
| `--scope global` | Install at user level instead of into the current project. |
| `--skills a,b` | Install a subset, for example `collestro-secure,collestro-review`. |
| `--mode native` or `--mode rules` | Force native `SKILL.md` files or converted rules. |
| `--dry-run` | Print every path without writing anything. |
| `--uninstall` | Restore the state from before the install. |

**Verify in one line.** Ask your agent: *"Which collestro skills are installed, and what routes a vague one-liner?"* It should name the router (`collestro-skills`) and the definition gate. Per-tool paths and every option: [Works with 14 AI coding agents](#works-with-14-ai-coding-agents), [docs/getting-started.md](docs/getting-started.md).

---

## Proof, not promises

<img src="docs/before-after.png" alt="Before: a generic AI landing page with a purple gradient and emoji icons. After: the Collestro design pass, a live ferry departures board with real timetable content and accessible type." width="100%">

The pair above is the same brief twice. Left: what generic output looks like — purple gradient, emoji icons, invented social proof, a testimonial band. Right: the Collestro design pass — subject-world tokens, a live departures board as the hero, real content, Lighthouse accessibility **90 → 100**. Both files and the Lighthouse JSON are in [`examples/1-landing/`](examples/1-landing/) — open them, don't take our word for it.

The repo carries four more pairs just like it, each stating its own measurement method:

| Pair | What to do | The measurable difference |
|---|---|---|
| [1 — Landing page](examples/1-landing/) | Open both HTML files; read `FINDINGS.md` | Lighthouse 13.7.0: accessibility **90 → 100**; 10 design fingerprints fixed; 0px horizontal overflow at 375px on both |
| [2 — Login form](examples/2-login/) | Open both forms; run the greps in `FINDINGS.md` | 11 Security Gate findings on the before form (4 BLOCK: PII in localStorage, an innerHTML sink, account enumeration, paste blocked), all resolved in the after form |
| [3 — Debug workflow](examples/3-debug/) | `node verify.js` | The guess-and-patch version still fails 3 of 4 behavior checks; the workflow version passes 4 of 4 |
| [4 — Vague request](examples/4-slice-plan/) | Read `before.md`, then `after.md` | The generic answer starts with code for the unexamined solution; the Collestro answer records 3 options, a decision, 4 verifiable slices, and an explicit not-verified list |
| [5 — PR review](examples/5-review/) | Read `pr.diff` next to `review.md`; run the CSV demo command | 8 findings (2 BLOCK, 3 WARN, 3 NOTE), each citing a real line; the formula-injection finding is executable |

Nothing in that table is a claim you have to trust — every number is a file you can open.

---

## The problem this pack fixes

Every row below is a documented failure mode with a named countermeasure inside the pack:

| The failure | The countermeasure |
|---|---|
| Starts coding before the problem is defined | Vague requests hit the **Definition gate** first: problem, options, verifiable slices — then it asks which slice to start |
| Declares "done" when the tests never ran | Every delivery ends with an evidence block: what was run, what passed, what was **not** verified |
| Ships XSS sinks and localStorage passwords | The S1–S7 **Security Gate** ends every UI/API handover with a report: pass/fail/N-A, exceptions, and what the server must still enforce |
| Produces output that looks like every other AI result | The design skill ships an **anti-default fingerprint catalog** (gradients, emoji icons, invented testimonials) and a craft layer to remove them |
| Drowns the context window in one giant prompt | A router loads **3–5 specialists** per task; the 208 depth files load only when a skill points at them |
| Over-engineers | **"Smallest sufficient change"** is a non-negotiable; over-process is itself a listed failure mode |

---

## What is Collestro-Skills?

A **skill** is a Markdown instruction file (`skills/<name>/SKILL.md`) with a name, a trigger description, and a workflow your coding agent loads when a task matches. Collestro-Skills is a pack of 11 such skills plus **208 depth files** — 337,716 lines of Markdown — laws, rule catalogs, workflows, checklists, templates, examples, FAQs, and per-repository source notes — that encode the discipline of a good senior engineer as **routes, gates, and checklists**. One rule sits above all others: **every claim must be backed by evidence in the repo.**

| Concept | What it means |
|---|---|
| **Routing** | A meta-skill (`collestro-skills`) reads the task and picks 3–5 specialists — never all of them. Depth libraries load only when a skill points at them. |
| **Gates** | Seven quality gates — Definition, Design, Implementation, Verification, Security, Release, Reflection — each marked pass / fail / N-A. The Security Gate (S1–S7) ends every UI/API delivery with a `SECURITY:` report line stating what passed, what failed, and what the server must still enforce. |
| **Evidence** | Agents must state what was verified, what was not, and show the command or file behind each claim. Unbacked claims are bugs — file them. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/gates-dark.svg">
  <img src="assets/gates-light.svg" alt="The seven quality gates: definition, design, implementation, verification, security, release, reflection. Every gate is marked pass, fail, or N-A." width="100%">
</picture>

*Seven gates, each marked pass / fail / N-A. The Security Gate (S1–S7) ends every UI/API handover with a report line.*

It runs natively in Claude Code, Google Antigravity, Kilo Code, OpenCode, Cursor, Windsurf, Cline, Roo Code, GitHub Copilot, Gemini CLI, Codex, and Zed — with converted adapters for Aider and Continue. Every tool-facing file is generated from the same `skills/` source by one script, so no tool ever sees a forked copy. No build step, no dependencies, no network calls — it's Markdown.

---

## The skills

The router is always loaded; it picks 3–5 specialists per task. Every entry point is self-contained, and depth files load only when a skill points at them.

| Skill | Use it when | Lines |
|---|---|---|
| <img src="assets/icons/router.svg" width="18" alt=""> [`collestro-skills`](skills/collestro-skills/SKILL.md) | Always loaded: routes the task to the right specialist, enforces the 7 gates | 247 |
| <img src="assets/icons/plan.svg" width="18" alt=""> [`collestro-plan`](skills/collestro-plan/SKILL.md) | A vague request, a refactor, or an architecture decision needs to become a defined problem + verifiable slices | 159 |
| <img src="assets/icons/build.svg" width="18" alt=""> [`collestro-build`](skills/collestro-build/SKILL.md) | Implementing anything: small slices, test-first behavior, honest "what I did not verify" reporting | 159 |
| <img src="assets/icons/debug.svg" width="18" alt=""> [`collestro-debug`](skills/collestro-debug/SKILL.md) | A bug that isn't explained by the first hypothesis: reproduce → evidence → ranked hypotheses → root cause + regression test | 145 |
| <img src="assets/icons/review.svg" width="18" alt=""> [`collestro-review`](skills/collestro-review/SKILL.md) | Reviewing a PR or auditing code: BLOCK/WARN/NOTE findings, design before syntax | 148 |
| <img src="assets/icons/design.svg" width="18" alt=""> [`collestro-design`](skills/collestro-design/SKILL.md) | Any interface work, or "make it better/professional/not AI-looking": subject-world tokens, anti-default fingerprint, craft layer | 373 |
| <img src="assets/icons/secure.svg" width="18" alt=""> [`collestro-secure`](skills/collestro-secure/SKILL.md) | Before any handover of UI/API code, or anything touching auth/forms/secrets/third-parties: the S1–S7 Security Gate + S8 report | 225 |
| <img src="assets/icons/ship.svg" width="18" alt=""> [`collestro-ship`](skills/collestro-ship/SKILL.md) | Releases, CI/CD, rollback, incidents: go/no-go criteria, blameless postmortems | 160 |
| <img src="assets/icons/web.svg" width="18" alt=""> [`collestro-web`](skills/collestro-web/SKILL.md) | React / Next.js / TypeScript frontends | 153 |
| <img src="assets/icons/ai.svg" width="18" alt=""> [`collestro-ai`](skills/collestro-ai/SKILL.md) | AI features, RAG, agents, prompts: bounded tasks, grounded answers, eval sets, cost caps | 155 |
| <img src="assets/icons/android.svg" width="18" alt=""> [`collestro-android`](skills/collestro-android/SKILL.md) | Kotlin / Compose Android apps | 161 |

**Depth packs** load only when a skill points at them:

- **Debug playbooks** for flaky tests, memory leaks, races, and slow queries
- **Test-first patterns** per layer
- **STRIDE threat model** with a worked example
- **Frontend security checklist** (CSP, SRI, sanitization)
- **Release mechanics** — rollback, flags, expand/contract migrations, postmortem template
- **Anti-default fingerprint field guide** and six filled token sets for distinct subject worlds
- **Per-skill laws, rule catalogs, workflows, checklists, annotated example libraries, templates, FAQs, and per-repository source notes** for 136 of the 139 source repos — see [SOURCES.md](SOURCES.md)
- Every file is indexed in [INDEX.md](INDEX.md).

---

## Capability Atlas

Beyond the specialist skills, v3.0.0 ships **1,000 sourced capabilities** — one capability per entry, drawn from the 139 repositories already logged in [SOURCES.md](SOURCES.md). Each entry records its source repository, license, category, value / complexity / risk / fit scores, effort, the Collestro file it integrates into, and a concrete verification check. Entries are original adaptations of documented patterns, not copied code.

The atlas is a search tool, not a second prompt. The router loads it only when a specialist's depth files do not cover the concern, then asks for at most five entries and the `CAP-####` ID in the delivery evidence.

```bash
node bin/capabilities.js search "race condition" --limit 5
node bin/capabilities.js list --category security --min-value 4 --sort risk
node bin/capabilities.js show CAP-0042
node bin/capabilities.js stats
```

- **[CATALOG.md](CATALOG.md)** — every capability by category, with its source.
- **[ROADMAP.md](ROADMAP.md)** — scores and effort for all 1,000, ranked for planning.
- **[PROGRESS.md](PROGRESS.md)** — the 40-batch integration record.
- **[License review](capabilities/LICENSE-REVIEW.md)** — all 139 sources reviewed; 121 passed, 89 contribute entries, 18 excluded with reasons (copyleft, source-available, unconfirmed, or unavailable).
- **[Atlas usage guide](skills/collestro-skills/atlas/README.md)** and **[full guide](docs/CAPABILITY-ATLAS.md)** — how an agent should query it without flooding context.

---

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/how-it-works-dark.svg">
  <img src="assets/how-it-works.svg" alt="How Collestro works: a task is routed by the meta-skill to specialists backed by depth libraries, then delivered through quality gates with evidence." width="100%">
</picture>

1. **Task** — you ask for a feature, a fix, a review, or a bug hunt. Vague requests hit the definition gate first.
2. **Route** — the meta-skill picks 3–5 specialists from the routing table; nothing else loads.
3. **Execute** — each specialist follows its workflow, backed by its depth library when it needs depth.
4. **Deliver** — the 7 gates run, the Security Gate appends its report line, and the delivery states its evidence: what was run, what failed, what the server must still enforce.

The red loop matters: when routing gets a case wrong, that failure becomes an eval prompt, the description gets fixed, and the harness re-measures. The pack improves the same way it asks your agents to work.

---

## What a delivery looks like

The fastest way to feel the difference is the handover. A vague request like *"improve my landing page"* hits the definition gate before any code: the agent states the problem, the options, and the verifiable slices, then asks which slice to start.

**Without the pack**

```text
Done! I redesigned the landing page. It looks much better now.
```

**With the pack**

```text
SKILLS: collestro-plan, collestro-build, collestro-secure
...
Verified: npm test (41 passed), tsc --noEmit clean
Not verified: mobile Safari rendering — no device in this environment
SECURITY: ... S1–S7 marked pass/fail/N-A | exceptions: none | server must still: validate, authorize, rate-limit
```

A review, meanwhile, arrives as **BLOCK / WARN / NOTE** findings with file, line, why, and the smallest fix — eight worked findings live in [`examples/5-review/review.md`](examples/5-review/review.md), including a reproducible CSV-injection demo.

---

## Works with 14 AI coding agents

Native skill support (the agent discovers each `SKILL.md` on its own) in 12 tools; converted rules adapters for the other 2. Details, paths, and sources: [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

<div align="center">

[![Claude Code](https://img.shields.io/badge/Claude_Code-E11D48?style=flat-square&logo=claude&logoColor=white)](docs/COMPATIBILITY.md)
[![Antigravity](https://img.shields.io/badge/Antigravity-E11D48?style=flat-square)](docs/COMPATIBILITY.md)
[![Kilo Code](https://img.shields.io/badge/Kilo_Code-E11D48?style=flat-square)](docs/COMPATIBILITY.md)
[![OpenCode](https://img.shields.io/badge/OpenCode-E11D48?style=flat-square&logo=opencode&logoColor=white)](docs/COMPATIBILITY.md)
[![Cursor](https://img.shields.io/badge/Cursor-E11D48?style=flat-square&logo=cursor&logoColor=white)](docs/COMPATIBILITY.md)
[![Windsurf](https://img.shields.io/badge/Windsurf-E11D48?style=flat-square&logo=windsurf&logoColor=white)](docs/COMPATIBILITY.md)
[![Cline](https://img.shields.io/badge/Cline-E11D48?style=flat-square&logo=cline&logoColor=white)](docs/COMPATIBILITY.md)
[![Roo Code](https://img.shields.io/badge/Roo_Code-E11D48?style=flat-square)](docs/COMPATIBILITY.md)
[![Copilot](https://img.shields.io/badge/Copilot-E11D48?style=flat-square&logo=githubcopilot&logoColor=white)](docs/COMPATIBILITY.md)
[![Gemini CLI](https://img.shields.io/badge/Gemini_CLI-E11D48?style=flat-square&logo=googlegemini&logoColor=white)](docs/COMPATIBILITY.md)
[![Codex CLI](https://img.shields.io/badge/Codex_CLI-E11D48?style=flat-square&logo=openai&logoColor=white)](docs/COMPATIBILITY.md)
[![Zed](https://img.shields.io/badge/Zed-E11D48?style=flat-square&logo=zedindustries&logoColor=white)](docs/COMPATIBILITY.md)
[![Aider](https://img.shields.io/badge/Aider-555555?style=flat-square)](docs/COMPATIBILITY.md)
[![Continue](https://img.shields.io/badge/Continue-555555?style=flat-square)](docs/COMPATIBILITY.md)

</div>

**Red:** native `SKILL.md` discovery. **Gray:** converted rules adapter.

<details open>
<summary><b>Project install — one command per tool</b></summary>

```bash
# from a clone of this repository:
./install.sh --tool claude        # Claude Code      -> .claude/skills/
./install.sh --tool antigravity   # Antigravity      -> .agents/skills/ + AGENTS.md
./install.sh --tool kilo          # Kilo Code        -> .kilo/skills/ + AGENTS.md
./install.sh --tool opencode      # OpenCode         -> .opencode/skills/ + AGENTS.md
./install.sh --tool cursor        # Cursor           -> .cursor/skills/ + AGENTS.md
./install.sh --tool windsurf      # Windsurf         -> .windsurf/skills/ + AGENTS.md
./install.sh --tool cline         # Cline            -> .cline/skills/ + AGENTS.md
./install.sh --tool roo           # Roo Code         -> .roo/skills/ + AGENTS.md
./install.sh --tool copilot       # GitHub Copilot   -> .github/skills/ + copilot-instructions.md
./install.sh --tool gemini        # Gemini CLI       -> .gemini/skills/ + GEMINI.md
./install.sh --tool codex         # Codex CLI        -> .agents/skills/ + AGENTS.md
./install.sh --tool zed           # Zed              -> .agents/skills/ + AGENTS.md
./install.sh --tool continue      # Continue         -> .continue/rules/ (converted)
./install.sh --tool aider         # Aider            -> CONVENTIONS.md (converted)
./install.sh --tool all           # every tool at once (shared .agents/skills/ + .claude/skills/)
```

On Windows use `./install.ps1` with the same flags; without a clone, use
`npx github:CrazyPeshal/Collestro-Skills add --tool opencode`. Add
`--scope global` for the tool's user-level directory, `--skills a,b` for a
subset, `--dry-run` to preview, `--uninstall` to restore the prior state.

</details>

<details>
<summary><b>Claude Code via the plugin marketplace</b></summary>

```text
/plugin marketplace add CrazyPeshal/Collestro-Skills
/plugin install collestro-skills@collestro-skills
```

The repository root is the plugin (`.claude-plugin/plugin.json`), so the pack updates with the marketplace.

</details>

<details>
<summary><b>Claude.ai (Projects)</b></summary>

Paste the full text of the `SKILL.md` file(s) you need into Project instructions — or attach the repo and start with `skills/collestro-skills/SKILL.md`, which routes to the others.

</details>

<details>
<summary><b>Global installs</b></summary>

```bash
./install.sh --tool claude   --scope global    # -> ~/.claude/skills/
./install.sh --tool opencode --scope global    # -> ~/.config/opencode/skills/ + global AGENTS.md
./install.sh --tool codex    --scope global    # -> ~/.codex/skills/
./install.sh --tool zed      --scope global    # -> ~/.agents/skills/
```

See [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md) for each tool's global path.

</details>

**Verify it works** (per tool): Claude Code `/skills` should list the 11 collestro skills; Gemini CLI `/skills list` likewise; OpenCode/Cursor/Windsurf/Cline/Roo/Copilot/Zed/Antigravity/Kilo — ask the agent *"Which collestro skills are installed, and what would route a vague one-liner?"* — it should name the router (`collestro-skills`), the routing order, and the definition gate. For Aider: `aider --read CONVENTIONS.md`, then ask the same. If nothing loads, re-run the installer with `--dry-run` and compare the printed paths with your tool's docs.

More detail in [docs/getting-started.md](docs/getting-started.md).

---

## Measured, not claimed

The repo carries its own evaluation: 30 prompts, deterministic assertions, raw outputs committed under `evals/runs/`.

**Status of the maintenance pass's eval (measured 2026-12-05, harness = `evals/`, model `glm-4-plus` via z-ai CLI):**

| Arm | Progress | Result |
|---|---|---|
| Baseline (no pack) | 30/30 complete | frozen in `evals/runs/baseline/` |
| Route phase (descriptions) | 30/30 complete | in `evals/runs/route/` — every clear prompt routes with its expected primary among the chosen skills; 3/5 no-trigger prompts stay silent; **2 over-trigger** (p27 git-rebase question → plan, p29 regex one-liner → build) and 1 ambiguous miss (p22 → design/web instead of plan) |
| Execution phase (routed skills) | 6/30 at cutoff | first 6 outputs in `evals/runs/with-collestro/` all begin with a correct `SKILLS:` line and follow the expected workflow shape |

The execution phase is resumable in one command (see `evals/HANDOFF.md`); the full pass-rate table lands in `evals/runs/REPORT.md` when it finishes. The numbers above are the only ones this README publishes: every count is a file you can open. The route-phase findings already justified the v2.1.0 description fixes (see [CHANGELOG.md](CHANGELOG.md)).

---

## Honest limitations

- **One sample per arm.** The harness runs each prompt once per arm on one model (`glm-4-plus` via the z-ai CLI). Deltas across rounds are measured under the same conditions, but they are not means over many samples.
- **The harness is a simulation.** A single CLI call with routed skill text is not identical to a live agent session with tools and memory. Routing is measured at the description level (what hosts actually see); execution is measured with activated skill bodies.
- **No automated UI verification.** The design skill asks agents to render at 375px/1440px and read the console *if a tool exists* — it cannot force your environment to have one.
- **Gates can still be theater.** A checklist is a checklist; the pack's defense is the pass/fail/N-A + evidence rule and review vocabulary, not wishful thinking. If you find gate-ticking without evidence, that's the most valuable bug report you can file.
- **English only today.** Descriptions are English; localization is on the roadmap, not done.

---

## FAQ

<details>
<summary><b>Is this a prompt library?</b></summary>

It is Markdown, but selective Markdown. One 247-line router picks 3–5 specialists per task; the 208 depth files load only when a skill points at them. Nothing here is a single giant system prompt.

</details>

<details>
<summary><b>Which tools work best?</b></summary>

The 12 tools with native `SKILL.md` discovery (the red badges above) get the full experience — the agent sees names and descriptions first and loads a skill only when a task matches. Aider and Continue run converted rules adapters that carry the same trigger conditions verbatim. Paths, sources, and quirks per tool: [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

</details>

<details>
<summary><b>Will it eat the context window?</b></summary>

Routing exists to prevent exactly that. A typical task loads the router plus 3–5 specialists — Google Antigravity's documented 20,000-token aggregate customization budget fits that comfortably — and the router's context-discipline rules tell the agent to defer what the task does not need.

</details>

<details>
<summary><b>What does it cost?</b></summary>

MIT license, zero dependencies, zero build step, zero network calls. It is files your agent reads.

</details>

<details>
<summary><b>Can I install just part of it?</b></summary>

Yes — `--skills collestro-secure,collestro-review` installs a subset, and every `SKILL.md` is self-contained. `--scope global` installs to your tool's user-level directory instead of one project.

</details>

<details>
<summary><b>What if routing picks the wrong skill?</b></summary>

Quote the prompt and what loaded in a bug report — wrong-routing reports become new eval prompts, the description gets fixed, and the harness re-measures. The pack improves the same way it asks your agents to work.

</details>

---

## Repository map

Start with [`skills/collestro-skills/SKILL.md`](skills/collestro-skills/SKILL.md) — the router — then open [`examples/`](examples/) for the five before/after pairs and [`evals/`](evals/) for the harness.

```text
Collestro-Skills/
├── skills/                 11 skill folders — each with a SKILL.md entry point
│   └── collestro-<name>/   depth libraries: laws/ rules/ workflows/ examples/
│                           checklists/ templates/ references/ faq/ sources/
├── adapters/               generated install assets: AGENTS-block, tool routers,
│   └── rules/              per-skill rules for cursor/windsurf/antigravity/continue
├── .claude-plugin/         plugin.json + marketplace.json (Claude Code /plugin)
├── bin/collestro.js        npx installer (same logic as install.sh / install.ps1)
├── bin/capabilities.js     atlas CLI: search / list / show / stats / validate
├── capabilities/           source license review, per-source budgets, shard data
├── skills/collestro-skills/atlas/   registry.json + generated category pages
├── install.sh / .ps1       installers: --tool --scope --skills --mode --dry-run --uninstall
├── assets/                 hero (light/dark), logo (light/dark), banner, social preview,
│                           favicon, icon, gates (light/dark), how-it-works (light/dark),
│                           skill icons, BRANDING.md
├── evals/                  prompts.json (30), RUBRIC.md, run.mjs, score.mjs, runs/
├── examples/               5 verifiable before/after pairs
├── docs/                   getting-started, COMPATIBILITY, ADDING-A-TOOL,
│                           (+ landing page for GitHub Pages)
├── icons/                  favicon PNGs referenced by manifest.json
├── scripts/                validate.mjs, check-links.mjs, build-adapters.mjs,
│                           build-capabilities.mjs, validate-capabilities.mjs,
│                           test-capabilities.mjs, smoke-tests.mjs (CI runs all)
├── AGENTS.md               generated universal entry point (read by 10+ agents)
├── AUDIT.md                the read-only audit that started the maintenance pass
├── REPORT.md               the knowledge-base expansion report (counts + reasons)
├── SOURCES.md              ingestion log for the 139 source repositories
├── CATALOG.md              the 1,000 capabilities, grouped by category
├── ROADMAP.md              scores and effort for all 1,000 capabilities
├── PROGRESS.md             the 40-batch capability integration record
├── INDEX.md                index of every skill and depth file
├── CHANGELOG.md            semver history (currently v3.0.0)
├── CREDITS.md              every source repository, its license, and its Atlas contribution
└── manifest.json           plugin manifest (icons, version, description)
```

---

## Roadmap

| Item | State |
|---|---|
| v3.0.0 Capability Atlas — 1,000 licensed, scored capabilities with CLI, tests, and router integration ([CATALOG.md](CATALOG.md)) | `shipped` |
| Finish the execution-phase eval — 24 prompts remaining, resumable in one command (`evals/HANDOFF.md`); publish the full pass-rate table | `next up` |
| v2.3.0 depth packs (API design, data/SQL) — added only if eval prompts in those areas fail first ([RELEASE_PLAN.md](RELEASE_PLAN.md)) | `evidence-gated` |
| Eval automation on CI — nightly route-phase run with a diff report on PRs that touch `skills/` | `blocked until the repo has a trusted runner and key` |
| Trigger hardening — wrong-routing reports become new eval prompts, then description fixes | `ongoing` |
| Per-tool quirks worth adopting — Cursor `paths:` frontmatter for file-scoped skills; Gemini CLI `context.fileName` recipe; Codex project-level skills | `researching` |
| Localization | `not started` |

---

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) — the short version: evidence over adjectives, smallest sufficient change, and your PR carries an eval delta (pass rate + routing accuracy before/after). CI validates skill frontmatter, line limits, placeholders, links, adapter sync, and installer smoke tests on every push (Linux, macOS, Windows). New skills start with the [skill proposal template](.github/ISSUE_TEMPLATE/skill_proposal.md); adding support for a new coding agent is documented in [docs/ADDING-A-TOOL.md](docs/ADDING-A-TOOL.md).

Security issues: [SECURITY.md](SECURITY.md) — do not open a public issue. Code of conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) — Copyright (c) 2026 @CrazyPeshal.

## Credits

Built and maintained by [@CrazyPeshal](https://github.com/CrazyPeshal). The depth libraries and the Capability Atlas were informed by documented patterns from 136 open-source repositories — what each one enforces and how — logged per repository in [SOURCES.md](SOURCES.md). Every source repository, its license, and its Atlas contribution is credited in [CREDITS.md](CREDITS.md), including the CC BY sources that require attribution. The pack is itself a product of its own method: it ships with an [audit](AUDIT.md), a [measurement harness](evals/), and an [honest report](REPORT.md) of what did not hit its targets.

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img src="assets/logo-light.svg" alt="Collestro-Skills" width="240">
</picture>

**Define before building. Verify before claiming. Gate before shipping.**

[MIT](LICENSE) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)

</div>

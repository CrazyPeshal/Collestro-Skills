<div align="center">

<a href="https://github.com/CrazyPeshal/Collestro-Skills">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <img src="assets/banner-light.svg" alt="Collestro-Skills — a collection of reusable skills for AI agents" width="100%">
  </picture>
</a>

# Collestro-Skills

### Your AI agent, with a senior engineer's discipline.

**Define before building. Verify before claiming. Gate before shipping.**

[![License: MIT](https://img.shields.io/github/license/CrazyPeshal/Collestro-Skills?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/version-3.2.8-E11D48?style=flat-square)](CHANGELOG.md)
[![CI](https://img.shields.io/github/actions/workflow/status/CrazyPeshal/Collestro-Skills/validate.yml?branch=main&style=flat-square&label=CI)](https://github.com/CrazyPeshal/Collestro-Skills/actions/workflows/validate.yml)
[![Stars](https://img.shields.io/github/stars/CrazyPeshal/Collestro-Skills?style=flat-square)](https://github.com/CrazyPeshal/Collestro-Skills)
[![Last commit](https://img.shields.io/github/last-commit/CrazyPeshal/Collestro-Skills/main?style=flat-square)](https://github.com/CrazyPeshal/Collestro-Skills/commits/main)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-E11D48?style=flat-square)](CONTRIBUTING.md)

**🧩 11 skills · 📚 208 depth files · 🗺️ 1,000 capabilities · 🚦 7 quality gates · 🔌 14 agents · 📦 0 dependencies**

[**🌐 Live site**](https://crazypeshal.github.io/Collestro-Skills/) · [**⚡ Quick start**](#-quick-start) · [**🖼️ Before vs after**](#-before-vs-after) · [**🧪 Proof**](#-proof-not-promises) · [**🧰 The skills**](#-the-skills) · [**🔌 Compatibility**](#-works-with-14-ai-coding-agents) · [**❓ FAQ**](#-faq)

</div>

---

## 🖼️ Before vs after

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/before-after-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/before-after-light.svg">
  <img src="assets/before-after-light.svg" alt="Before: a generic AI landing page with a purple gradient, rounded cards, and invented social proof. After: the Collestro design pass, a live ferry departures board with real timetable content and accessible type. Lighthouse accessibility 90 to 100." width="100%">
</picture>

> **Same brief, twice.**
> **Left:** purple gradient, generic rounded cards, invented social proof.
> **Right:** subject-world tokens, a live departures board as the hero, real content, and **Lighthouse accessibility 90 → 100**.

[Open the pair](examples/1-landing/) · [Read the findings](examples/1-landing/FINDINGS.md) · [Inspect the Lighthouse JSON](examples/1-landing/lighthouse/lh-after.json)

---

## 🧭 Why this exists

AI coding agents fail in predictable ways. They code before defining the problem, claim "done" without evidence, ship XSS sinks, and produce pages that look like every other AI page.

**Collestro-Skills is the countermeasure** — a pack of Markdown skills your agent loads on demand. No build step, no dependencies, no network calls. Every claim in this repo is a file you can open.

| | Principle | What it means in practice |
|---|---|---|
| 🧭 | **Define** | Vague requests hit the Definition gate first: problem, options, verifiable slices. |
| 🔬 | **Verify** | Every delivery states what was run, what passed, and what was **not** verified. |
| 🚧 | **Gate** | Seven gates, each marked pass / fail / N-A. Security (S1–S7) closes every UI/API handover. |

---

## 📋 At a glance

| | | |
|---|---|---|
| 🧩 **11 skills**<br>One router + ten specialists, each with its own `SKILL.md` and depth library. | 📚 **208 depth files**<br>337,716 lines of laws, rules, workflows, checklists, templates and examples. | 🗺️ **1,000 capabilities**<br>Sourced, scored Capability Atlas with a zero-dependency CLI. |
| 🚦 **7 quality gates**<br>Definition, Design, Implementation, Verification, Security, Release, Reflection. | 🔌 **14 AI agents**<br>12 native `SKILL.md` hosts + 2 converted-rules adapters. | 📦 **0 dependencies**<br>No build step, no network calls, no lockfile. Markdown your agent reads. |

---

## ⚡ Quick start

Three ways in. All install the same 11 skills.

### 1️⃣ No clone — Node 18+

```bash
npx github:CrazyPeshal/Collestro-Skills add --tool opencode
```

### 2️⃣ From a clone — macOS, Linux, Git Bash

```bash
git clone https://github.com/CrazyPeshal/Collestro-Skills && cd Collestro-Skills
./install.sh --tool claude        # Windows: .\install.ps1 --tool claude
```

### 3️⃣ Claude Code — plugin marketplace

```text
/plugin marketplace add CrazyPeshal/Collestro-Skills
/plugin install collestro-skills@collestro-skills
```

Swap the tool id for `claude` `antigravity` `kilo` `opencode` `cursor` `windsurf` `cline` `roo` `copilot` `gemini` `codex` `zed` `continue` `aider` — or `all` for every tool at once.

> [!TIP]
> **Verify in one line.** Ask your agent: *"Which collestro skills are installed, and what routes a vague one-liner?"* It should name the router (`collestro-skills`) and the definition gate.

<details>
<summary><b>🛠️ Installer flags</b></summary>

| Flag | What it does |
|---|---|
| `--tool <id>` | Pick the target tool, or `all` for every tool. |
| `--scope global` | Install at user level instead of into the current project. |
| `--skills a,b` | Install a subset, for example `collestro-secure,collestro-review`. |
| `--mode native` or `--mode rules` | Force native `SKILL.md` files or converted rules. |
| `--dry-run` | Print every path without writing anything. |
| `--uninstall` | Restore the state from before the install. |

</details>

Per-tool paths and every option: [Compatibility](#-works-with-14-ai-coding-agents) · [docs/getting-started.md](docs/getting-started.md)

---

## 🎬 See the difference

A vague request like *"improve my landing page"* hits the definition gate **before any code**: the agent states the problem, the options, and the verifiable slices, then asks which slice to start.

<table>
<tr>
<th width="50%">❌ Without the pack</th>
<th width="50%">✅ With the pack</th>
</tr>
<tr>
<td>

```text
Done! I redesigned the
landing page. It looks
much better now.
```

</td>
<td>

```text
SKILLS: collestro-plan,
  collestro-build,
  collestro-secure
...
Verified: npm test (41 passed),
  tsc --noEmit clean
Not verified: mobile Safari
  rendering — no device here
SECURITY: S1–S7 pass/fail/N-A
  | exceptions: none
  | server must still: validate,
    authorize, rate-limit
```

</td>
</tr>
</table>

Reviews arrive as **BLOCK / WARN / NOTE** findings with file, line, why, and the smallest fix — eight worked findings live in [`examples/5-review/review.md`](examples/5-review/review.md), including a reproducible CSV-injection demo.

---

## 🧪 Proof, not promises

Five pairs a stranger can verify in about 60 seconds. Every number names its method and every artifact is a file in this repo.

| Pair | What to do | The measurable difference |
|---|---|---|
| [1 — Landing page](examples/1-landing/) | Open both HTML files; read `FINDINGS.md` | Lighthouse 13.7.0: accessibility **90 → 100**; performance 100 → 100 (a tie, stated as a tie); 10 design fingerprints fixed; 0px horizontal overflow at 375px on both |
| [2 — Login form](examples/2-login/) | Open both forms; run the greps in `FINDINGS.md` | 11 Security Gate findings on the before form (4 BLOCK: PII in localStorage, an innerHTML sink, account enumeration, paste blocked), all resolved in the after form |
| [3 — Debug workflow](examples/3-debug/) | `cd examples/3-debug && node verify.js` | Guess-and-patch still fails **3 of 4** behavior checks; the workflow version passes **4 of 4** |
| [4 — Vague request](examples/4-slice-plan/) | Read `before.md`, then `after.md` | Generic answer starts with code for the unexamined solution; Collestro records 3 options, a decision, 4 verifiable slices, and an explicit not-verified list |
| [5 — PR review](examples/5-review/) | Read `pr.diff` next to `review.md`; run the CSV demo command | 8 findings (2 BLOCK, 3 WARN, 3 NOTE), each citing a real line; the formula-injection finding is executable |

> [!NOTE]
> Nothing in that table is a claim you have to trust — every number is a file you can open. Full index: [`examples/README.md`](examples/README.md).

---

## 🩹 The problem, and the fix

Every row is a documented failure mode with a named countermeasure inside the pack:

| The failure | The countermeasure |
|---|---|
| Starts coding before the problem is defined | **Definition gate** — problem, options, verifiable slices, then it asks which slice to start |
| Declares "done" when the tests never ran | **Evidence block** on every delivery: what was run, what passed, what was *not* verified |
| Ships XSS sinks and localStorage passwords | **Security Gate (S1–S7)** ends every UI/API handover: pass/fail/N-A, exceptions, what the server must still enforce |
| Output that looks like every other AI result | **Anti-default fingerprint catalog** (gradients, emoji icons, invented testimonials) plus a craft layer to remove them |
| Drowns the context window in one giant prompt | A **router** loads 3–5 specialists per task; the 208 depth files load only when a skill points at them |
| Over-engineers | **"Smallest sufficient change"** is non-negotiable; over-process is itself a listed failure mode |

---

## 🧠 What is Collestro-Skills?

A **skill** is a Markdown file (`skills/<name>/SKILL.md`) with a name, a trigger description, and a workflow your agent loads when a task matches. This pack is **11 skills plus 208 depth files — 337,716 lines of Markdown** — laws, rule catalogs, workflows, checklists, templates, examples, FAQs, and per-repository source notes. One rule sits above all others: **every claim must be backed by evidence in the repo.**

| Concept | What it means |
|---|---|
| 🧭 **Routing** | The meta-skill (`collestro-skills`) reads the task and picks 3–5 specialists — never all of them. Depth libraries load only on demand. |
| 🚦 **Gates** | Definition, Design, Implementation, Verification, Security, Release, Reflection — each pass / fail / N-A. |
| 🔬 **Evidence** | Agents state what was verified, what was not, and show the command or file behind each claim. Unbacked claims are bugs — file them. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/gates-dark.svg">
  <img src="assets/gates-light.svg" alt="The seven quality gates: definition, design, implementation, verification, security, release, reflection. Every gate is marked pass, fail, or N-A." width="100%">
</picture>

*Seven gates, each marked pass / fail / N-A. The Security Gate ends every UI/API handover with a `SECURITY:` report line.*

Runs natively in Claude Code, Google Antigravity, Kilo Code, OpenCode, Cursor, Windsurf, Cline, Roo Code, GitHub Copilot, Gemini CLI, Codex, and Zed — with converted adapters for Aider and Continue. Every tool-facing file is generated from one `skills/` source by one script, so no tool ever sees a forked copy.

---

## 🧰 The skills

The router is always loaded; it picks 3–5 specialists per task. Every entry point is self-contained.

| Skill | Use it when | Lines |
|---|---|---|
| <img src="assets/icons/router.svg" width="18" alt=""> [`collestro-skills`](skills/collestro-skills/SKILL.md) | Always loaded: routes the task to the right specialist, enforces the 7 gates | 247 |
| <img src="assets/icons/plan.svg" width="18" alt=""> [`collestro-plan`](skills/collestro-plan/SKILL.md) | A vague request, refactor, or architecture decision must become a defined problem + verifiable slices | 159 |
| <img src="assets/icons/build.svg" width="18" alt=""> [`collestro-build`](skills/collestro-build/SKILL.md) | Implementing anything: small slices, test-first behavior, honest "what I did not verify" reporting | 159 |
| <img src="assets/icons/debug.svg" width="18" alt=""> [`collestro-debug`](skills/collestro-debug/SKILL.md) | A bug the first hypothesis doesn't explain: reproduce → evidence → ranked hypotheses → root cause + regression test | 145 |
| <img src="assets/icons/review.svg" width="18" alt=""> [`collestro-review`](skills/collestro-review/SKILL.md) | Reviewing a PR or auditing code: BLOCK/WARN/NOTE findings, design before syntax | 148 |
| <img src="assets/icons/design.svg" width="18" alt=""> [`collestro-design`](skills/collestro-design/SKILL.md) | Any interface work, or "make it better/professional/not AI-looking": subject-world tokens, anti-default fingerprint, craft layer | 373 |
| <img src="assets/icons/secure.svg" width="18" alt=""> [`collestro-secure`](skills/collestro-secure/SKILL.md) | Before any UI/API handover, or anything touching auth/forms/secrets/third-parties: S1–S7 Security Gate + S8 report | 225 |
| <img src="assets/icons/ship.svg" width="18" alt=""> [`collestro-ship`](skills/collestro-ship/SKILL.md) | Releases, CI/CD, rollback, incidents: go/no-go criteria, blameless postmortems | 160 |
| <img src="assets/icons/web.svg" width="18" alt=""> [`collestro-web`](skills/collestro-web/SKILL.md) | React / Next.js / TypeScript frontends | 153 |
| <img src="assets/icons/ai.svg" width="18" alt=""> [`collestro-ai`](skills/collestro-ai/SKILL.md) | AI features, RAG, agents, prompts: bounded tasks, grounded answers, eval sets, cost caps | 155 |
| <img src="assets/icons/android.svg" width="18" alt=""> [`collestro-android`](skills/collestro-android/SKILL.md) | Kotlin / Compose Android apps | 161 |

<details>
<summary><b>📦 Depth packs</b> — load only when a skill points at them</summary>

- **Debug playbooks** for flaky tests, memory leaks, races, and slow queries
- **Test-first patterns** per layer
- **STRIDE threat model** with a worked example
- **Frontend security checklist** (CSP, SRI, sanitization)
- **Release mechanics** — rollback, flags, expand/contract migrations, postmortem template
- **Anti-default fingerprint field guide** and six filled token sets for distinct subject worlds
- **Per-skill laws, rule catalogs, workflows, checklists, annotated example libraries, templates, FAQs, and per-repository source notes** for 136 of the 139 source repos — see [SOURCES.md](SOURCES.md)
- Every file is indexed in [INDEX.md](INDEX.md)

</details>

---

## 🗺️ How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/how-it-works-dark.svg">
  <img src="assets/how-it-works-light.svg" alt="How Collestro works: a task is routed by the meta-skill to specialists backed by depth libraries, then delivered through quality gates with evidence." width="100%">
</picture>

1. **Task** — you ask for a feature, fix, review, or bug hunt. Vague requests hit the definition gate first.
2. **Route** — the meta-skill picks 3–5 specialists from the routing table; nothing else loads.
3. **Execute** — each specialist follows its workflow, backed by depth files when it needs them.
4. **Deliver** — the 7 gates run, the Security Gate appends its report line, and the delivery states its evidence.

🔁 **The red loop:** when routing gets a case wrong, that failure becomes an eval prompt, the description gets fixed, and the harness re-measures. The pack improves the same way it asks your agents to work.

---

## 📚 Capability Atlas

v3.0.3 ships **1,000 sourced capabilities**, drawn from the 139 repositories logged in [SOURCES.md](SOURCES.md). Each entry records its source repo, license, category, value / complexity / risk / fit scores, effort, the Collestro file it integrates into, and a concrete verification check. Entries are original adaptations of documented patterns, not copied code.

The atlas is a **search tool, not a second prompt**: the router loads it only when a specialist's depth files don't cover the concern, then asks for at most five entries and the `CAP-####` ID in the delivery evidence.

```bash
node bin/capabilities.js search "race condition" --limit 5
node bin/capabilities.js list --category security --min-value 4 --sort risk
node bin/capabilities.js show CAP-0042
node bin/capabilities.js stats
```

| Resource | What's inside |
|---|---|
| [CATALOG.md](CATALOG.md) | Every capability by category, with its source |
| [ROADMAP.md](ROADMAP.md) | Scores and effort for all 1,000, ranked for planning |
| [PROGRESS.md](PROGRESS.md) | The 40-batch integration record |
| [License review](capabilities/LICENSE-REVIEW.md) | All 139 sources reviewed; 121 passed, 89 contribute entries, 18 excluded with reasons (copyleft, source-available, unconfirmed, or unavailable) |
| [Atlas usage guide](skills/collestro-skills/atlas/README.md) · [Full guide](docs/CAPABILITY-ATLAS.md) | How an agent should query it without flooding context |

---

## 🔌 Works with 14 AI coding agents

Native skill support (the agent discovers each `SKILL.md` itself) in **12 tools**; converted rules adapters for the other **2**. Details: [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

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

🔴 **Red** = native `SKILL.md` discovery · ⚫ **Gray** = converted rules adapter

</div>

<details open>
<summary><b>📁 Project install — one command per tool</b></summary>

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

On Windows use `./install.ps1` with the same flags; without a clone, use `npx github:CrazyPeshal/Collestro-Skills add --tool opencode`. Add `--scope global` for the tool's user-level directory, `--skills a,b` for a subset, `--dry-run` to preview, `--uninstall` to restore the prior state.

</details>

<details>
<summary><b>🧩 Claude Code via the plugin marketplace</b></summary>

```text
/plugin marketplace add CrazyPeshal/Collestro-Skills
/plugin install collestro-skills@collestro-skills
```

The repository root is the plugin (`.claude-plugin/plugin.json`), so the pack updates with the marketplace.

</details>

<details>
<summary><b>🤖 Claude.ai (Projects)</b></summary>

Paste the full text of the `SKILL.md` file(s) you need into Project instructions — or attach the repo and start with `skills/collestro-skills/SKILL.md`, which routes to the others.

</details>

<details>
<summary><b>🌍 Global installs</b></summary>

```bash
./install.sh --tool claude   --scope global    # -> ~/.claude/skills/
./install.sh --tool opencode --scope global    # -> ~/.config/opencode/skills/ + global AGENTS.md
./install.sh --tool codex    --scope global    # -> ~/.codex/skills/
./install.sh --tool zed      --scope global    # -> ~/.agents/skills/
```

See [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md) for each tool's global path.

</details>

<details>
<summary><b>✅ Verify it works (per tool)</b></summary>

- **Claude Code:** `/skills` should list the 11 collestro skills.
- **Gemini CLI:** `/skills list` likewise.
- **OpenCode / Cursor / Windsurf / Cline / Roo / Copilot / Zed / Antigravity / Kilo:** ask the agent *"Which collestro skills are installed, and what would route a vague one-liner?"* — it should name the router (`collestro-skills`), the routing order, and the definition gate.
- **Aider:** `aider --read CONVENTIONS.md`, then ask the same.

If nothing loads, re-run the installer with `--dry-run` and compare the printed paths with your tool's docs. More in [docs/getting-started.md](docs/getting-started.md).

</details>

---

## 📏 Measured, not claimed

The repo carries its own evaluation: **30 prompts, deterministic assertions, raw outputs committed under `evals/runs/`.**

**Maintenance-pass eval** — measured 2026-12-05, harness = `evals/`, model `glm-4-plus` via z-ai CLI:

| Arm | Progress | Result |
|---|---|---|
| Baseline (no pack) | 30/30 ✅ | Frozen in `evals/runs/baseline/` |
| Route phase (descriptions) | 30/30 ✅ | In `evals/runs/route/` — every clear prompt routes with its expected primary among the chosen skills; 3/5 no-trigger prompts stay silent; **2 over-trigger** (p27 git-rebase question → plan, p29 regex one-liner → build) and 1 ambiguous miss (p22 → design/web instead of plan) |
| Execution phase (routed skills) | 6/30 ⏳ | First 6 outputs in `evals/runs/with-collestro/` all begin with a correct `SKILLS:` line and follow the expected workflow shape |

The execution phase is resumable in one command (see `evals/HANDOFF.md`); the full pass-rate table lands in `evals/runs/REPORT.md` when it finishes. These are the only numbers this README publishes, and every count is a file you can open. The route-phase findings already drove the v2.1.0 description fixes ([CHANGELOG.md](CHANGELOG.md)).

---

## 🪞 Honest limitations

- **One sample per arm.** Each prompt runs once per arm on one model (`glm-4-plus` via the z-ai CLI). Deltas are measured under the same conditions, but they aren't means over many samples.
- **The harness is a simulation.** One CLI call with routed skill text is not a live agent session with tools and memory. Routing is measured at the description level (what hosts actually see); execution is measured with activated skill bodies.
- **No automated UI verification.** The design skill asks agents to render at 375px/1440px and read the console *if a tool exists* — it can't force your environment to have one.
- **Gates can still be theater.** The defense is the pass/fail/N-A + evidence rule and review vocabulary, not wishful thinking. Gate-ticking without evidence is the most valuable bug report you can file.
- **English only today.** Descriptions are English; localization is on the roadmap, not done.

---

## ❓ FAQ

<details>
<summary><b>Is this a prompt library?</b></summary>

It is Markdown, but selective Markdown. One 247-line router picks 3–5 specialists per task; the 208 depth files load only when a skill points at them. Nothing here is a single giant system prompt.

</details>

<details>
<summary><b>Which tools work best?</b></summary>

The 12 tools with native `SKILL.md` discovery (the red badges) get the full experience — the agent sees names and descriptions first and loads a skill only when a task matches. Aider and Continue run converted rules adapters that carry the same trigger conditions verbatim. Paths, sources, and quirks: [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md).

</details>

<details>
<summary><b>Will it eat the context window?</b></summary>

Routing exists to prevent exactly that. A typical task loads the router plus 3–5 specialists — Google Antigravity's documented 20,000-token aggregate customization budget fits that comfortably — and the router's context-discipline rules tell the agent to defer what the task doesn't need.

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

Quote the prompt and what loaded in a bug report. Wrong-routing reports become new eval prompts, the description gets fixed, and the harness re-measures.

</details>

---

## 🗂️ Repository map

Start with [`skills/collestro-skills/SKILL.md`](skills/collestro-skills/SKILL.md) — the router — then open [`examples/`](examples/) for the five before/after pairs and [`evals/`](evals/) for the harness.

<details>
<summary><b>🌳 Full tree</b></summary>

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
├── assets/                 hero + readme banners, logos, before/after proof banners,
│                           gates banner, how-it-works, social preview, favicon, icon,
│                           skill icons, BRANDING.md
├── evals/                  prompts.json (30), RUBRIC.md, run.mjs, score.mjs, runs/
├── examples/               5 verifiable before/after pairs
├── docs/                   getting-started, COMPATIBILITY, ADDING-A-TOOL, the
│                           landing page + its light SVG visual assets (GitHub Pages)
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
├── CHANGELOG.md            semver history (currently v3.2.8)
├── CREDITS.md              every source repository, its license, and its Atlas contribution
└── manifest.json           plugin manifest (icons, version, description)
```

</details>

---

## 🛣️ Roadmap

| Item | State |
|---|---|
| v3.0.0 Capability Atlas — 1,000 licensed, scored capabilities with CLI, tests, and router integration ([CATALOG.md](CATALOG.md)) | ✅ `shipped` |
| Finish the execution-phase eval — 24 prompts remaining, resumable in one command (`evals/HANDOFF.md`); publish the full pass-rate table | 🔜 `next up` |
| v2.3.0 depth packs (API design, data/SQL) — added only if eval prompts in those areas fail first ([RELEASE_PLAN.md](RELEASE_PLAN.md)) | 🧪 `evidence-gated` |
| Eval automation on CI — nightly route-phase run with a diff report on PRs that touch `skills/` | ⏸️ `blocked until the repo has a trusted runner and key` |
| Trigger hardening — wrong-routing reports become new eval prompts, then description fixes | 🔁 `ongoing` |
| Per-tool quirks — Cursor `paths:` frontmatter for file-scoped skills; Gemini CLI `context.fileName` recipe; Codex project-level skills | 🔎 `researching` |
| Localization | ⬜ `not started` |

---

## 🤝 Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). The short version: **evidence over adjectives, smallest sufficient change, and your PR carries an eval delta** (pass rate + routing accuracy before/after).

CI validates skill frontmatter, line limits, placeholders, links, adapter sync, and installer smoke tests on every push (Linux, macOS, Windows). New skills start with the [skill proposal template](.github/ISSUE_TEMPLATE/skill_proposal.md); adding a new coding agent is documented in [docs/ADDING-A-TOOL.md](docs/ADDING-A-TOOL.md).

> [!WARNING]
> 🔒 Security issues: report privately via [SECURITY.md](SECURITY.md) — do not open a public issue. · Code of conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## 📄 License

[MIT](LICENSE) — Copyright (c) 2026 @CrazyPeshal.

## 🙏 Credits

Built and maintained by [@CrazyPeshal](https://github.com/CrazyPeshal). The depth libraries and the Capability Atlas were informed by documented patterns from 136 open-source repositories — what each one enforces and how — logged per repository in [SOURCES.md](SOURCES.md). Every source repository, its license, and its Atlas contribution is credited in [CREDITS.md](CREDITS.md), including the CC BY sources that require attribution. The pack is a product of its own method: it ships with an [audit](AUDIT.md), a [measurement harness](evals/), and an [honest report](REPORT.md) of what did not hit its targets.

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img src="assets/logo-light.svg" alt="Collestro-Skills" width="120">
</picture>

**Define before building. Verify before claiming. Gate before shipping.**

[🧩 Skills](#-the-skills) · [🖼️ Before vs after](#-before-vs-after) · [🧪 Examples](examples/README.md) · [🧭 Contributing](CONTRIBUTING.md) · [🔒 Security](SECURITY.md)

[MIT](LICENSE) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md)

</div>

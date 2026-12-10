<div align="center">

<img src="assets/banner.svg" alt="Collestro-Skills banner — define before building, verify before claiming, gate before shipping" width="100%">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
  <img src="assets/logo-light.svg" alt="Collestro-Skills logo" width="320">
</picture>

# Collestro-Skills

[![License: MIT](https://img.shields.io/github/license/CrazyPeshal/Collestro-Skills?style=flat-square)](LICENSE)
[![Stars](https://img.shields.io/github/stars/CrazyPeshal/Collestro-Skills?style=flat-square)](https://github.com/CrazyPeshal/Collestro-Skills/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/CrazyPeshal/Collestro-Skills/main?style=flat-square)](https://github.com/CrazyPeshal/Collestro-Skills/commits/main)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-E11D48?style=flat-square)](CONTRIBUTING.md)

**A disciplined, evidence-based skill pack for AI coding agents — it makes agents define before building, verify before claiming, and run a Security Gate before handing anything over.**

Made by [@CrazyPeshal](https://github.com/CrazyPeshal) · MIT · v2.1.0 · 11 skills · 193 depth files · no dependencies

</div>

---

![Before/after: generic AI landing vs the Collestro design pass](docs/before-after.png)

The pair above is the same brief twice. Left: what generic output looks like (purple gradient, emoji icons, invented "10,000+ users", a testimonial band). Right: the Collestro design pass (subject-world tokens, a live departures board as the hero, real content, Lighthouse accessibility 90 → 100). Both files and the Lighthouse JSON are in [`examples/1-landing/`](examples/1-landing/) — open them, don't take our word for it.

## What is Collestro-Skills?

A **skill** is a Markdown instruction file (`skills/<name>/SKILL.md`) with a name, a trigger description, and a workflow your coding agent loads when a task matches. Collestro-Skills is a pack of 11 such skills plus **193 depth files** — laws, rule catalogs, workflows, checklists, templates, examples, FAQs, and per-repository source notes — that encode the discipline of a good senior engineer as **routes, gates, and checklists**, with one rule above all: **every claim must be backed by evidence in the repo.**

Three terms explain the design:

- **Routing.** A meta-skill (`collestro-skills`) reads the task and picks 3–5 specialists — never all of them. Depth libraries load only when a skill points at them.
- **Gates.** Seven quality gates with pass/fail/N-A marking. The Security Gate (S1–S7) ends every UI/API delivery with a `SECURITY:` report line stating what passed, what failed, and what the server must still enforce.
- **Evidence.** Agents must state what was verified, what was not, and show the command or file behind each claim. Unbacked claims are bugs — file them.

It runs on Claude Code, Claude.ai, Cursor, Codex, and anything that loads Markdown instructions. No build step, no dependencies, no network calls — it's Markdown.

## Why this pack

AI agents fail in predictable ways: they start coding before defining the problem, declare done when tests pass, ship XSS sinks, and produce output that looks like every other AI result.

- **It routes, it doesn't pile on.** Three to five skills per task, chosen by phase — not a 40,000-line prompt.
- **It gates, not lectures.** Pass/fail/N-A marking with an evidence rule; a 3-line security report on every handover.
- **It knows its own failures.** Each skill lists its anti-patterns, and the pack's evaluator (`evals/`) measures routing accuracy and assertion pass rates against 30 realistic prompts — including 5 deliberately ambiguous ones and 5 that must trigger **no** skill.

## The skills

| Skill | Use it when | Lines |
|---|---|---|
| `collestro-skills` | Always loaded: routes the task to the right specialist, enforces the 7 gates | 245 |
| `collestro-plan` | A vague request, a refactor, or an architecture decision needs to become a defined problem + verifiable slices | 159 |
| `collestro-build` | Implementing anything: small slices, test-first behavior, honest "what I did not verify" reporting | 159 |
| `collestro-debug` | A bug that isn't explained by the first hypothesis: reproduce → evidence → ranked hypotheses → root cause + regression test | 145 |
| `collestro-review` | Reviewing a PR or auditing code: BLOCK/WARN/NOTE findings, design before syntax | 148 |
| `collestro-design` | Any interface work, or "make it better/professional/not AI-looking": subject-world tokens, anti-default fingerprint, craft layer | 373 |
| `collestro-secure` | Before any handover of UI/API code, or anything touching auth/forms/secrets/third-parties: the S1–S7 Security Gate + S8 report | 225 |
| `collestro-ship` | Releases, CI/CD, rollback, incidents: go/no-go criteria, blameless postmortems | 160 |
| `collestro-web` | React / Next.js / TypeScript frontends | 153 |
| `collestro-ai` | AI features, RAG, agents, prompts: bounded tasks, grounded answers, eval sets, cost caps | 155 |
| `collestro-android` | Kotlin / Compose Android apps | 161 |

Depth packs (loaded only when a skill points at them): debug playbooks for flaky tests / memory leaks / races / slow queries · test-first patterns per layer · STRIDE threat model with worked example · frontend security checklist (CSP/SRI/sanitization) · release mechanics (rollback, flags, expand/contract migrations, postmortem template) · anti-default fingerprint field guide · six filled token sets for distinct subject worlds · plus per-skill laws, rule catalogs, workflows, checklists, annotated example libraries, templates, FAQs, and per-repository source notes for 136 of the 139 source repos (see [SOURCES.md](SOURCES.md)). Every file is indexed in [INDEX.md](INDEX.md).

## How it works

![How Collestro works: task, routed by the meta-skill to specialists backed by depth libraries, delivered through quality gates with evidence](assets/how-it-works.svg)

1. **Task** — you ask for a feature, a fix, a review, or a bug hunt. Vague requests hit the definition gate first.
2. **Route** — the meta-skill picks 3–5 specialists from the routing table; nothing else loads.
3. **Execute** — each specialist follows its workflow, backed by its depth library when it needs depth.
4. **Deliver** — the 7 gates run, the Security Gate appends its report line, and the delivery states its evidence: what was run, what failed, what the server must still enforce.

The red loop matters: when routing gets a case wrong, that failure becomes an eval prompt, the description gets fixed, and the harness re-measures. The pack improves the same way it asks your agents to work.

## Quick start

<details open>
<summary><b>Claude Code</b></summary>

```bash
git clone https://github.com/CrazyPeshal/Collestro-Skills.git
cp -R Collestro-Skills/skills/* ~/.claude/skills/   # each folder is one skill (SKILL.md inside)
```
</details>

<details>
<summary><b>Claude.ai</b></summary>

Paste the full text of the `SKILL.md` file(s) you need into Project instructions — or attach the repo and start with `skills/collestro-skills/SKILL.md`, which routes to the others.
</details>

<details>
<summary><b>Cursor / Codex</b></summary>

```bash
# Cursor — one .md rule per skill, named after the skill
mkdir -p .cursor/rules && for d in skills/*/; do cp "$d/SKILL.md" ".cursor/rules/$(basename "$d").md"; done

# Codex — same shape
mkdir -p ~/.codex/instructions && for d in skills/*/; do cp "$d/SKILL.md" "$HOME/.codex/instructions/$(basename "$d").md"; done
```
</details>

**Verify it loaded:** ask your agent *"Which collestro skills are active, and what would route a vague one-liner?"* — the meta-skill should name the routing order and the definition gate. More detail in [docs/getting-started.md](docs/getting-started.md).

## Usage examples

**A vague request** — *"improve my landing page"* triggers the definition gate before any code: the agent states the problem, the options, and the verifiable slices, then asks which slice to start.

**An implementation** — the delivery ends with an evidence block, not vibes:

```
SKILLS: collestro-plan, collestro-build, collestro-secure
...
Verified: npm test (41 passed), tsc --noEmit clean
Not verified: mobile Safari rendering — no device in this environment
SECURITY: ... S1–S7 marked pass/fail/N-A | exceptions: none | server must still: validate, authorize, rate-limit
```

**A review** — findings arrive as BLOCK / WARN / NOTE with file, line, why, and the smallest fix; see [`examples/5-review/review.md`](examples/5-review/review.md) for eight worked findings, including a reproducible CSV-injection demo.

Five complete before/after pairs live in [`examples/`](examples/README.md) — landing page (with Lighthouse JSON and screenshots), login form (11 security findings), debug workflow (runnable regression test), slice plan, and PR review.

## Measured, not claimed

The repo carries its own evaluation: 30 prompts, deterministic assertions, raw outputs committed under `evals/runs/`.

**Status of the maintenance pass's eval (measured 2026-12-05, harness = `evals/`, model `glm-4-plus` via z-ai CLI):**

| Arm | Progress | Result |
|---|---|---|
| Baseline (no pack) | 30/30 complete | frozen in `evals/runs/baseline/` |
| Route phase (descriptions) | 30/30 complete | in `evals/runs/route/` — every clear prompt routes with its expected primary among the chosen skills; 3/5 no-trigger prompts stay silent; **2 over-trigger** (p27 git-rebase question → plan, p29 regex one-liner → build) and 1 ambiguous miss (p22 → design/web instead of plan) |
| Execution phase (routed skills) | 6/30 at cutoff | first 6 outputs in `evals/runs/with-collestro/` all begin with a correct `SKILLS:` line and follow the expected workflow shape |

The execution phase is resumable in one command (see `evals/HANDOFF.md`); the full pass-rate table lands in `evals/runs/REPORT.md` when it finishes. The numbers above are the only ones this README publishes: every count is a file you can open. The route-phase findings already justified the v2.1.0 description fixes (see [CHANGELOG.md](CHANGELOG.md)).

## Honest limitations

- **One sample per arm.** The harness runs each prompt once per arm on one model (`glm-4-plus` via the z-ai CLI). Deltas across rounds are measured under the same conditions, but they are not means over many samples.
- **The harness is a simulation.** A single CLI call with routed skill text is not identical to a live agent session with tools and memory. Routing is measured at the description level (what hosts actually see); execution is measured with activated skill bodies.
- **No automated UI verification.** The design skill asks agents to render at 375px/1440px and read the console *if a tool exists* — it cannot force your environment to have one.
- **Gates can still be theater.** A checklist is a checklist; the pack's defense is the pass/fail/N-A + evidence rule and review vocabulary, not wishful thinking. If you find gate-ticking without evidence, that's the most valuable bug report you can file.
- **English only today.** Descriptions are English; localization is on the roadmap, not done.

## Repository map

```
Collestro-Skills/
├── skills/                 11 skill folders — each with a SKILL.md entry point
│   └── collestro-<name>/   depth libraries: laws/ rules/ workflows/ examples/
│                           checklists/ templates/ references/ faq/ sources/
├── assets/                 logo (light/dark), banner, social preview, favicon,
│                           icon, how-it-works diagram, BRANDING.md
├── evals/                  prompts.json (30), RUBRIC.md, run.mjs, score.mjs, runs/
├── examples/               5 verifiable before/after pairs
├── docs/                   getting-started guide (+ landing page for GitHub Pages)
├── icons/                  favicon PNGs referenced by manifest.json
├── scripts/                validate.mjs + check-links.mjs (CI runs both)
├── AUDIT.md                the read-only audit that started the maintenance pass
├── REPORT.md               the knowledge-base expansion report (counts + reasons)
├── SOURCES.md              ingestion log for the 139 source repositories
├── INDEX.md                index of every skill and depth file
├── CHANGELOG.md            semver history (currently v2.1.0)
└── manifest.json           plugin manifest (icons, version, description)
```

## Roadmap

- **Finish the execution-phase eval** — 24 prompts remaining, resumable in one command (`evals/HANDOFF.md`); publish the full pass-rate table.
- **v2.2.0 depth, evidence-gated** — API design and data/SQL reference packs, only if eval prompts for those areas fail first ([RELEASE_PLAN.md](RELEASE_PLAN.md)).
- **Host-specific packaging** — Claude Code plugin, Cursor rules, and Codex formats generated from the same skill files, not forked.
- **Eval automation on CI** — nightly route-phase run with a diff report on PRs that touch `skills/`; blocked until the repo has a trusted runner and key.
- **Trigger hardening from real usage** — wrong-routing reports via the issue template become new eval prompts, then description fixes.
- **Localization** — the pack is English-only today.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) — the short version: evidence over adjectives, smallest sufficient change, and your PR carries an eval delta (pass rate + routing accuracy before/after). CI validates skill frontmatter, line limits, placeholders, and links on every push. New skills start with the [skill proposal template](.github/ISSUE_TEMPLATE/skill_proposal.md).

Security issues: [SECURITY.md](SECURITY.md) — do not open a public issue. Code of conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) — Copyright (c) 2026 @CrazyPeshal.

## Credits

Built and maintained by [@CrazyPeshal](https://github.com/CrazyPeshal). The depth libraries were informed by documented patterns from 136 open-source repositories — what each one enforces and how — logged per repository in [SOURCES.md](SOURCES.md). The pack is itself a product of its own method: it ships with an [audit](AUDIT.md), a [measurement harness](evals/), and an [honest report](REPORT.md) of what did not hit its targets.

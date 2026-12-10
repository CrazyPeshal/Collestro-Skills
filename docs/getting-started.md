# Getting started with Collestro-Skills

Five minutes from clone to a routed, gated delivery. If anything here disagrees
with what your agent actually does, that is a bug — see
[Reporting problems](#reporting-problems).

## What you need

- A coding agent host that loads Markdown instructions: Claude Code, Claude.ai
  (Projects), Cursor, or Codex. Anything that can paste text into system or
  project instructions works.
- A repository to work on. Collestro reads your repo; it never needs network
  access, API keys, or a build step.

## Install

Pick your host (same content, different loading mechanics):

| Host | Do this |
|---|---|
| Claude Code | `git clone https://github.com/CrazyPeshal/Collestro-Skills.git` then `cp -R Collestro-Skills/skills/* ~/.claude/skills/` — each folder is one skill; the host picks up every `SKILL.md` automatically |
| Claude.ai | Open the `SKILL.md` file(s) you need and paste them into Project instructions. Start with `skills/collestro-skills/SKILL.md` — it routes to the others |
| Cursor | `mkdir -p .cursor/rules && for d in skills/*/; do cp "$d/SKILL.md" ".cursor/rules/$(basename "$d").md"; done` |
| Codex | `mkdir -p ~/.codex/instructions && for d in skills/*/; do cp "$d/SKILL.md" "$HOME/.codex/instructions/$(basename "$d").md"; done` |

You never configure anything. The meta-skill (`collestro-skills`) reads each
task and activates 3–5 specialists; the other 190+ files load only when a
skill points at them.

## Verify it loaded

Ask your agent:

> Which collestro skills are active, and what happens if I send a vague one-liner?

A correct answer names the routing order, the definition gate for vague
requests, and the 7 quality gates. If the agent has never heard of Collestro,
the files did not load — re-check the install path for your host, then open an
issue with the [bug report template](../.github/ISSUE_TEMPLATE/bug_report.md).

## Three tasks to try first

1. **A vague request.** Say *"improve my landing page"* on any project. The
   definition gate should fire: the agent states the problem, options, and
   verifiable slices **before writing code**, then asks which slice to start.
2. **A small feature.** Ask for something concrete. The delivery must end with
   an evidence block — what was run, what failed, what was not verified — and,
   for UI/API work, a `SECURITY:` report line.
3. **A review.** Point the agent at any diff or PR. Findings come back as
   BLOCK / WARN / NOTE with file, line, why, and the smallest fix. A worked
   example with eight findings is in [`examples/5-review/`](../examples/5-review/).

## Reading a delivery

A Collestro delivery always contains three things:

- **`SKILLS:` line** — which skills activated for the task.
- **Evidence** — commands run and their results; claims without evidence are
  bugs, file them.
- **`SECURITY:` line** — the S1–S7 gate marks with pass/fail/N-A, any
  exceptions, and what the server must still enforce. Client-side checks are
  never presented as sufficient.

## When routing feels wrong

The pack measures itself, and you can help:

- Note the prompt you sent and which skill fired (or failed to fire).
- If you can run Node, the harness reproduces routing locally:
  `node evals/run.mjs route` (details in [CONTRIBUTING.md](../CONTRIBUTING.md)).
- File it with the [bug report template](../.github/ISSUE_TEMPLATE/bug_report.md);
  wrong-routing reports become new eval prompts — that is the red loop in the
  how-it-works diagram.

## Reporting problems

Unbacked claims, gate-ticking without evidence, wrong routing, and unsafe
example code are all bugs. File them with the
[bug report template](../.github/ISSUE_TEMPLATE/bug_report.md) and quote the
output you saw — the template asks for the prompt, the host, and the evidence.
Security-sensitive reports (prompt-injection content, secrets, unsafe
instructions) go through [SECURITY.md](../SECURITY.md) instead of a public
issue.

## Updating the pack

```bash
git pull
cp -R skills/* ~/.claude/skills/   # or re-run the copy loop for your host
```

Skill bodies never exceed 500 lines (the router: 250) — the pack stays small on
purpose; depth lives in per-skill libraries. See
[CHANGELOG.md](../CHANGELOG.md) for what changed between versions.

## Where to go next

- [README.md](../README.md) — the full picture: skills table, how it works, roadmap.
- [examples/](../examples/README.md) — five verifiable before/after pairs, including Lighthouse JSON.
- [CONTRIBUTING.md](../CONTRIBUTING.md) — the three rules, the eval delta requirement, and the PR checklist.
- [evals/RUBRIC.md](../evals/RUBRIC.md) — how the pack scores itself, and what that measurement cannot tell you.

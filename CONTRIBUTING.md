# Contributing to Collestro Skills

Thank you for wanting to make this pack better. The rules below exist so the pack stays small, verifiable, and trusted — they are short and enforced by CI.

## The three rules that decide everything

1. **Evidence over adjectives.** Every claim in a description, README, or changelog needs a test result, a before/after pair, or a file in the repo. If you cannot point at it, do not write it.
2. **Smallest sufficient change.** Do not add a skill, rule, or file unless a failing eval case justifies it. Most "improvements" are better as edits to existing rules.
3. **Every change ships with an eval delta.** Run the eval harness (`evals/`, see below) before and after; include the numbers in your PR.

## Local setup

```bash
git clone https://github.com/CrazyPeshal/Collestro-Skills.git && cd Collestro-Skills
node evals/run.mjs baseline        # only needed once; outputs are reused across rounds
node evals/run.mjs route           # phase A: routing under descriptions
EVAL_CONCURRENCY=1 node evals/run.mjs with-collestro   # phase B: execution with routed skills
node evals/score.mjs my-round      # writes evals/runs/report.json + REPORT.md
node scripts/validate.mjs          # structural checks (see below)
```

The eval harness calls the z-ai CLI (`z-ai` on PATH) and is rate-limit aware; `EVAL_CONCURRENCY=1` is the polite default. If you use a different backend, keep the prompts and scorer identical so numbers stay comparable.

## Before you open a PR — the checklist

- [ ] `node scripts/validate.mjs` passes (frontmatter, line limits, placeholders, links).
- [ ] `node scripts/check-links.mjs` passes (README, docs, and anchor links).
- [ ] If you changed a skill's name or description: `node scripts/build-adapters.mjs` was run and the regenerated `adapters/` files + entry-point routers (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`) are committed — CI fails on drift.
- [ ] Every `skills/<name>/SKILL.md` is ≤ 500 lines; `collestro-skills/SKILL.md` ≤ 250.
- [ ] No rule is duplicated across skills — if two files state the same rule, one links to the owner instead.
- [ ] Descriptions state what activates them: concrete phrases and contexts, not vibes.
- [ ] Depth belongs in a skill's `references/` file with a "read this when…" line, not in the skill body.
- [ ] Your PR description includes: the eval delta (pass rate, routing accuracy), the failing case that motivated the change, and what you did **not** verify.
- [ ] No secrets, no real personal data, no unsafe example code.

## Where changes go

| You want to… | Do this |
|---|---|
| Fix a rule that misleads agents | Edit the owning skill; cite the eval prompt that failed |
| Add depth (recipes, checklists, templates) | New `references/` file under the owning skill, wired with a "read this when…" line |
| Add a whole new skill | Open an issue first with the failing eval cases; a new always-loaded skill needs very strong evidence |
| Improve evals | New prompts welcome; keep 5 ambiguous + 5 no-trigger ratio, and add the scorer assertions you used |
| Fix docs/packaging | Normal PR; no eval needed for pure prose outside `skills/` |
| Add or update an agent adapter | Follow [docs/ADDING-A-TOOL.md](docs/ADDING-A-TOOL.md): verify the tool's current official docs, extend the three installer registries, regenerate with `build-adapters.mjs`, and add a smoke check |
| Change branding/assets | `assets/` files are generated (see `assets/BRANDING.md`) — open an issue instead of hand-editing the SVGs |

## Review process

Maintainers review with BLOCK / WARN / NOTE findings (the pack's own vocabulary — we dogfood it). A PR merges when BLOCK items are zero and the eval delta is non-negative (score equal or better, or length dropped with equal score).

## Versioning

Semver: patch = wording fixes that cannot change routing; minor = new rules/references that change behavior; major = routing changes or skill removal. Every behavior change lands in `CHANGELOG.md` under the next release heading.

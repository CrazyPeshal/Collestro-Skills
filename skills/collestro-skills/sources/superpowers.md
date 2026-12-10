# Source note: obra/superpowers

**Link:** https://github.com/obra/superpowers
**Status:** fetched (repository landing page and README, read in this pass). Individual `skills/*/SKILL.md` files were **not** opened; statements below come only from the README.

## Table of contents

1. [What it is](#what-it-is)
2. [Workflow it enforces](#workflow-it-enforces)
3. [Skills it lists](#skills-it-lists)
4. [Philosophy as stated](#philosophy-as-stated)
5. [How it relates to Collestro](#how-it-relates-to-collestro)
6. [Ideas worth adopting, and where](#ideas-worth-adopting-and-where)
7. [What was not verified](#what-was-not-verified)

## What it is

A software-development methodology for coding agents, delivered as a set of composable skills plus bootstrap instructions that make the agent check for relevant skills before any task. MIT licensed. Distributed as a plugin for many agent harnesses (the README lists Claude Code, Codex, Cursor, Gemini CLI, Copilot CLI, OpenCode, and others).

## Workflow it enforces

The README describes a seven-step basic workflow:

1. brainstorming: draw out intent before building; small changes agreed in chat, larger ones get a written design.
2. using-git-worktrees: isolated workspace on a new branch with a clean test baseline.
3. writing-plans: bite-sized tasks (the README says 2–5 minutes each) with exact file paths, code, and verification steps.
4. subagent-driven-development or executing-plans: either a fresh subagent per task with review after each, or inline execution with one review at the end.
5. test-driven-development: RED-GREEN-REFACTOR; the README says code written before tests is deleted.
6. requesting-code-review: review against the plan; issues by severity; critical ones block.
7. finishing-a-development-branch: verify tests; present merge/PR/keep/discard options.

## Skills it lists

Testing: test-driven-development. Debugging: systematic-debugging (four phases, with root-cause tracing, defense-in-depth, condition-based waiting), verification-before-completion, diagnosing-superpowers. Collaboration: brainstorming, writing-plans, executing-plans, dispatching-parallel-agents, requesting-code-review, receiving-code-review, using-git-worktrees, finishing-a-development-branch, subagent-driven-development. Meta: writing-skills, using-superpowers.

## Philosophy as stated

Test-driven development; systematic over ad-hoc; complexity reduction; evidence over claims. The README also invokes YAGNI and DRY for plans.

## How it relates to Collestro

The two share a spine: define before building, verify before claiming, evidence over assertion. Differences:

| Topic | Superpowers (per README) | Collestro |
|---|---|---|
| Granularity of work | Tasks of a few minutes, executed by subagents | Vertical slices sized to one PR or session |
| TDD | Mandatory red-green-refactor | Test-first where behaviour is stable; not for throwaway prototypes |
| Review | Per-task review against plan | `collestro-review` with BLOCK/WARN/NOTE findings |
| Security | Not described in the README | Dedicated Security Gate (S1–S8) |
| Design | Not described in the README | `collestro-design` protocol and craft layer |
| Skill-skill triggering | Bootstrap skill checks for relevant skills before any task | Meta-skill routing table with three-to-five-skill guidance |

## Ideas worth adopting, and where

- **Skill-check-before-task bootstrap** → consider a short bootstrap line in `collestro-skills` description handling (evaluate with the routing evals first).
- **Separate spec-compliance review from code-quality review** → add as an optional two-pass mode in `collestro-review`.
- **A diagnostic skill that reads a session transcript to explain mis-triggering** → candidate for `collestro-skills/evals/`.
- **Telemetry disclosure pattern** (explicit, opt-out, documented) → relevant to any Collestro plugin that ever phones home; today it does not.

These are proposals. None has been implemented or evaluated in this pass.

## What was not verified

- The contents of any individual skill file.
- Whether the numeric claims in the README (task length, autonomy duration) hold in practice.
- Current star/fork counts shown on the page are not reproduced here because they change.

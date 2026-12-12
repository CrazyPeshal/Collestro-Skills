---
name: collestro-skills
description: Use when planning, building, reviewing, debugging, designing, securing, or shipping software or interfaces. Routes the task to the right Collestro skill, enforces quality gates, and prevents generic, unverified, or over-engineered output.
---

# Collestro Skills

Collestro is a discipline, not a template. It exists to make engineering decisions explicit, evidence-based, and verifiable. The name comes from the idea that a few self-evident principles, applied consistently, produce better systems than a hundred context-dependent rules.

**Author:** @CrazyPeshal · **Version:** 3.0.1 · **License:** MIT

## When to activate

Activate this skill when the task involves any of the following:

- A new feature, product, or refactor that needs planning before code.
- A bug, regression, or performance problem that needs a repeatable investigation.
- A design, API, data model, or architecture decision with real trade-offs.
- A release, security review, or incident that needs evidence and verification.
- An AI-generated implementation that needs review, hardening, or de-genericizing.
- A task where the user says "make it better" and the right next step is unclear.

Do **not** activate this skill when the task is a one-line fix with a precise specification, a typo, or a change you already fully understand. Over-process is its own failure mode.

## The Collestro method

Every Collestro skill follows the same seven-step loop. The loop is the product; the domain skills are specializations.

1. **Observe.** Read the project, the code, the logs, the design, and the constraints before proposing anything. Never ask a question the project can answer.
2. **Define.** State the problem, the user, the desired outcome, and the non-goals in one or two sentences. If you cannot define it, you do not understand it.
3. **Choose.** Generate at least two options, name the trade-offs, and pick the smallest structure that satisfies the constraints. Prefer boring technology where the risk is low.
4. **Execute.** Work in small, verifiable slices. Write the test or the verification before the implementation when the behavior is stable.
5. **Verify.** Prove the change in the real environment: run it, test the boundaries, inspect the logs, and check the user-visible outcome.
6. **Secure.** Run the Security Gate in `collestro-secure` before anything is handed over. Fix blocking items or disclose them.
7. **Reflect.** Record the decision, the evidence, and what would change your mind. Update the skill or the checklist if the task revealed a gap.

## Routing

Use this table to select the next skill. Activate only what the task needs; three to five skills is usually enough.

| Task | Primary skill | Supporting skills |
|---|---|---|
| Vague idea, new feature, product scope | `collestro-plan` | `collestro-build`, `collestro-design` |
| Existing codebase, refactor, architecture | `collestro-plan` | `collestro-build`, `collestro-review` |
| Implementation, tests, verification | `collestro-build` | `collestro-plan`, `collestro-review` |
| Bug, regression, intermittent failure | `collestro-debug` | `collestro-build`, `collestro-review` |
| Pull request, code quality, regression risk | `collestro-review` | `collestro-build`, `collestro-ship` |
| Screen, component, visual direction, accessibility, "make it better" | `collestro-design` | `collestro-web`, `collestro-secure` |
| Release, CI/CD, rollback, incident | `collestro-ship` | `collestro-review`, `collestro-debug` |
| AI feature, RAG, agent, prompt, evaluation | `collestro-ai` | `collestro-plan`, `collestro-review` |
| Android, Kotlin, Compose, coroutines | `collestro-android` | `collestro-build`, `collestro-review` |
| React, Next.js, TypeScript, frontend | `collestro-web` | `collestro-build`, `collestro-design` |
| Security review, threat model, hardening, auth, forms, secrets | `collestro-secure` | `collestro-review`, `collestro-ship` |

## Capability Atlas

When the specialist skills do not cover a concern, query the 1,000-entry [Capability Atlas](atlas/README.md) instead of guessing: `node bin/capabilities.js search "focus management"`. Load at most five entries, cite the `CAP-####` ID in the delivery evidence, and run the entry's verification. Never load the full atlas.

## Non-negotiables

These apply regardless of the domain skill.

1. **Understand before changing.** Read the relevant code and run the relevant tests before editing.
2. **Define done before starting.** Write the observable outcome and the verification method.
3. **Make the smallest sufficient change.** Do not refactor, restructure, or add abstractions that the task does not require.
4. **Test behavior, not implementation.** A green test that asserts internal details is not evidence.
5. **Verify in the real environment.** A unit test is not proof that the feature works for a user.
6. **Preserve the user's data and context.** Never clear input, lose drafts, or break deep links as a side effect.
7. **Secure by default.** Validate input, authorize on the server, keep secrets out of code and logs, and scan dependencies.
8. **Make failure legible.** Errors should say what happened, why, and what to do next.
9. **Record decisions.** A decision without a rationale will be relitigated.
10. **Stop when the evidence is sufficient.** Analysis paralysis is as damaging as reckless change.

## Quality gates

A task is not done until the relevant gates pass. Skip a gate only with an explicit, recorded reason.

### Gate 1: Definition

- [ ] The problem, user, and desired outcome are stated.
- [ ] Scope and non-goals are explicit.
- [ ] The acceptance criteria are observable.
- [ ] The risks and unknowns are listed.

### Gate 2: Design

- [ ] At least two options were considered.
- [ ] The trade-offs are named.
- [ ] Failure modes and recovery are designed.
- [ ] Security, accessibility, and performance are considered.
- [ ] The decision is recorded.

### Gate 3: Implementation

- [ ] The change is small and focused.
- [ ] The code follows the project's conventions.
- [ ] Errors, loading, empty, and edge states are handled.
- [ ] No secrets, debug code, or dead code were introduced.

### Gate 4: Verification

- [ ] The relevant tests pass.
- [ ] The application was run and the change was exercised.
- [ ] Boundaries and failure paths were tested.
- [ ] Logs, console, and network were inspected.
- [ ] Accessibility was checked where the UI changed.

### Gate 5: Security

- [ ] Output and injection safety checked (no unsafe HTML, `eval`, or unvalidated URLs).
- [ ] No secrets, tokens, or real personal data in code, logs, or samples.
- [ ] Forms and auth surfaces validated, with server-side enforcement stated.
- [ ] Third-party scripts pinned and minimal; framing and headers considered.
- [ ] The security report is appended and exceptions are stated.

### Gate 6: Release

- [ ] Monitoring and alerting are live.
- [ ] Rollback or recovery is tested.
- [ ] Support and communication are prepared.
- [ ] The go/no-go decision is recorded.

### Gate 7: Reflection

- [ ] The decision and evidence are recorded.
- [ ] What would change the decision is stated.
- [ ] The relevant checklist or skill was updated.

## Context discipline

A coding agent has a finite context window. Loading every skill, every file, and every conversation turn produces summaries, lost details, and generic output.

- **Read only what the task needs.** Start with the entry point, the affected files, and the tests. Expand outward only when the evidence requires it.
- **Summarize before you lose detail.** When the context is large, write a short working note: goal, constraints, decisions, open questions, next step.
- **Prefer evidence over volume.** A stack trace, a failing test, or a query plan is worth more than ten files of unrelated code.
- **Defer optional skills.** If the task is a bug fix, do not load the design system and release skills until the fix is verified.
- **Stop when done.** A skill that stays active after its outputs are produced adds noise.

## Composition patterns

- **New feature:** `collestro-plan` → `collestro-design` (if UI) → `collestro-build` → `collestro-secure` → `collestro-review` → `collestro-ship`.
- **Bug fix:** `collestro-debug` → `collestro-build` (regression test) → `collestro-review`.
- **Refactor:** `collestro-plan` (boundaries) → `collestro-build` (tests) → `collestro-review`.
- **AI feature:** `collestro-plan` → `collestro-ai` → `collestro-review` → `collestro-ship`.
- **Android feature:** `collestro-plan` → `collestro-android` → `collestro-build` → `collestro-review`.
- **Frontend feature:** `collestro-plan` → `collestro-web` → `collestro-design` → `collestro-build` → `collestro-secure`.
- **Interface polish:** `collestro-design` → `collestro-secure`.
- **Security review:** `collestro-secure` → `collestro-review` → `collestro-ship`.
- **Incident:** `collestro-ship` (response) → `collestro-debug` (root cause) → `collestro-review` (prevent recurrence).

## Failure modes

| Failure | Symptom | Correction |
|---|---|---|
| Skipping observation | The change breaks a hidden contract. | Read the code and run the tests first. |
| Undefined done | Review becomes negotiation. | Write observable acceptance criteria. |
| Over-engineering | The change is larger than the problem. | Choose the smallest sufficient structure. |
| Test theater | Tests pass but the feature fails. | Test behavior and verify in the real environment. |
| Generic output | The design or code looks like every other AI result. | Apply the design and review skills; use real content and constraints. |
| Context overload | The agent forgets earlier decisions. | Write a working note and defer optional skills. |
| Premature shipping | Users discover the failure. | Pass the release gates and test rollback. |
| Silent security gap | A flaw ships unnoticed. | Run the Security Gate and disclose exceptions. |

## Quick reference

- If the task is vague: `collestro-plan`.
- If the task is a bug: `collestro-debug`.
- If the task is code: `collestro-build`.
- If the task is a review: `collestro-review`.
- If the task is visual: `collestro-design`.
- If the task touches security, auth, or user input: `collestro-secure`.
- If the task is a release: `collestro-ship`.
- If the task is AI: `collestro-ai`.
- If the task is Android: `collestro-android`.
- If the task is web: `collestro-web`.

## Detail files

- `routing.md` — detailed routing rules and edge cases.
- `quality-gates.md` — printable gate checklists.
- `collestro-secure.md` — the Security Gate and report format.
- [collestro-skills/sources/superpowers.md](sources/superpowers.md) - source note for obra/superpowers (README-level).
- `../SOURCES.md` - ingestion status for every repository in the brief.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Foundations](references/foundations.md)
- [Repository Research Notes](sources/repository-research-notes.md)
- [Skill Templates And Evaluation](templates/skill-templates-and-evaluation.md)
- [Skill System Architecture](workflows/skill-system-architecture.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Agent non negotiables catalog](rules/agent-non-negotiables-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Context and session management](workflows/context-and-session-management.md)
- [Delegation and parallelism](workflows/delegation-and-parallelism.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Routing decision cases](examples/routing-decision-cases.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Gate operations manual](checklists/gate-operations-manual.md)

### Templates (templates/)

Templates with filled examples.

- [Skill authoring templates](templates/skill-authoring-templates.md)

### References (references/)

Depth references for specific topics.

- [Anti pattern gallery](references/anti-pattern-gallery.md)
- [Evidence and verification methods](references/evidence-and-verification-methods.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Agent methodology faq](faq/agent-methodology-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Agent and learning repos](sources/agent-and-learning-repos.md)
- [Superpowers](sources/superpowers.md)

---
name: collestro-debug
description: Use when a bug is not explained by the first hypothesis, a failure is intermittent, or an incident needs root-cause analysis. Replaces guessing with reproduction, evidence, hypotheses, and regression testing.
---

# Collestro Debug

Debugging is an investigation, not a series of random edits. The skill exists to make the cause visible and the fix verifiable.

**Author:** @CrazyPeshal

## When to activate

- A bug is not explained by the stack trace.
- The failure is intermittent or environment-dependent.
- A regression appears after a release.
- An incident needs a root-cause analysis.

Do not activate when the cause is obvious and the fix is local and testable.

## Workflow

1. **Reproduce.** Record the exact steps, environment, data, and timing. If it cannot be reproduced, say so and gather more evidence.
2. **Collect evidence.** Logs, traces, metrics, database state, network calls, recent changes, and the diff.
3. **Form hypotheses.** Rank at least three plausible causes by likelihood.
4. **Design the cheapest experiment** that distinguishes the hypotheses.
5. **Change one variable at a time.** Record what you did and what happened.
6. **Find the cause.** Distinguish the trigger, the contributing conditions, and the root cause.
7. **Fix the cause.** Add a regression test that fails before the fix and passes after.
8. **Verify in the real environment.** Reproduce the original scenario and confirm the fix.
9. **Document.** Write a short note with the symptom, cause, fix, and prevention.

## Standards

- **Reproduce before fixing.** An unreproducible bug cannot be verified as fixed.
- **Evidence over intuition.** Logs, traces, and metrics beat a strong hunch.
- **One variable at a time.** Multiple changes hide the cause.
- **Root cause, not symptom.** A patch that silences the error is not a fix.
- **Regression test.** Every fixed bug gets a test that would catch it.
- **Record the investigation.** The next engineer should not repeat it.

## Implementation guidance

### Reproduction

Reproduction is the foundation. Record the environment, the data, the timing, and the exact steps. If the bug is intermittent, capture the frequency and the conditions. If it cannot be reproduced, instrument the code and wait for the next occurrence.

### Evidence collection

Start with the most recent change. Use `git bisect` when the regression window is known. Inspect logs and traces with a correlation ID. Check the database state and the network calls. Do not change code until the evidence is collected.

### Hypothesis design

A good experiment changes one variable and produces a signal that distinguishes the hypotheses. If two hypotheses predict the same result, the experiment is useless. Prefer the cheapest experiment: a log line, a query, a feature flag, or a local reproduction over a full deploy.

### Root cause

Distinguish the trigger from the cause. A deploy may trigger an outage, but the root cause may be a missing canary, an untested migration, or a missing alert. Ask why until the answer is actionable. A cause that cannot be addressed is a description, not a cause.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Editing without reproducing | The fix cannot be verified. | Reproduce first. |
| Changing many things at once | The actual cause remains unknown. | Change one variable at a time. |
| Fixing the symptom | The bug returns in another form. | Trace to the root cause. |
| No regression test | The same bug reintroduces silently. | Add a failing test before the fix. |
| Blame | People hide mistakes. | Focus on the system. |
| Stopping at the trigger | The same incident recurs. | Continue to contributing conditions. |

## Quality checks

- [ ] The failure is reproducible.
- [ ] Evidence was collected before changes.
- [ ] At least three hypotheses were considered.
- [ ] One variable was changed at a time.
- [ ] The root cause is identified.
- [ ] A regression test exists.
- [ ] The fix was verified in the real environment.
- [ ] The investigation is documented.

## References

- `collestro-build.md` — implementation and regression tests.
- `collestro-ship.md` — incident response and postmortem.
- `collestro-review.md` — preventing recurrence.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Failure Case Library Part 01](examples/failure-case-library-part-01.md)
- [Failure Case Library Part 02](examples/failure-case-library-part-02.md)
- [Failure Case Library Part 03](examples/failure-case-library-part-03.md)
- [Failure Case Library Part 04](examples/failure-case-library-part-04.md)
- [Error And Recovery Catalog](references/error-and-recovery-catalog.md)
- [Debugging And Rca Skills](workflows/debugging-and-rca-skills.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Debugging laws](laws/debugging-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Debug rule catalog](rules/debug-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Environment debugging workflows](workflows/environment-debugging-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Rca case studies](examples/rca-case-studies.md)
- [Rca minis](examples/rca-minis.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Debug checklists](checklists/debug-checklists.md)

### References (references/)

Depth references for specific topics.

- [Observability triage depth](references/observability-triage-depth.md)
- [Playbooks](references/playbooks.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Debug faq](faq/debug-faq.md)

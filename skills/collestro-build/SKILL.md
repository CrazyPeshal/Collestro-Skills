---
name: collestro-build
description: Use when implementing a feature, fixing a bug, or refactoring. Enforces small slices, test-driven behavior, real-environment verification, and honest reporting of what was and was not verified.
---

# Collestro Build

Building is the discipline of turning a defined problem into a working, verified change without expanding the scope. The goal is not code volume; it is a change that is small, correct, and safe to ship.

**Author:** @CrazyPeshal

## When to activate

- Implementing a feature, bug fix, or refactor.
- Adding tests or verification to an existing change.
- Preparing a change for review or release.

Do not activate for planning or design; use `collestro-plan` first.

## Workflow

1. **Re-read the acceptance criteria.** Confirm the observable outcome and the verification method.
2. **Inspect the affected code.** Read the surrounding module, its tests, and its callers.
3. **Write the smallest failing test** that describes the behavior, when the behavior is stable.
4. **Implement the smallest change** that passes the test.
5. **Run the relevant tests and lint.** Fix the cause, not the symptom.
6. **Run the application** and exercise the change locally.
7. **Test the boundaries:** loading, empty, error, permission, and recovery.
8. **Inspect logs, console, and network.**
9. **Refactor** only while the tests remain green.
10. **Record the evidence** and the remaining risks.

## Standards

- **Small slices.** One focused change per pull request.
- **Behavior first.** Test what the user observes, not internal details.
- **Red-green-refactor.** Write a failing test, make it pass, then improve the structure.
- **Real verification.** A unit test is not proof that the feature works.
- **Preserve data.** Never clear user input or lose a draft as a side effect.
- **Handle every state.** Loading, empty, error, disabled, and success.
- **No dead code.** Remove debug logs, commented-out blocks, and unused branches.
- **Honest reporting.** State what was verified and what was not.

## Implementation guidance

### Test-driven development

TDD is a design technique, not a coverage ritual. Writing the test first forces the team to name the behavior and the interface. The loop is:

1. Write a failing test that describes the behavior.
2. Run it and confirm it fails for the right reason.
3. Write the smallest implementation that passes.
4. Run it and confirm it passes.
5. Refactor while keeping it green.

Apply TDD to business rules, parsers, state machines, and anywhere a regression would be expensive. Do not apply it to throwaway prototypes or code with no stable behavior.

### Verification

A change is not verified until it has been exercised in the real environment. Start the application, perform the action, and inspect the result. Check the boundaries: what happens when the network is slow, the data is empty, the user lacks permission, or the request fails? Inspect the logs and the network tab for silent errors.

### Refactoring

Refactor only with green tests. Keep the refactor separate from behavior changes. Make one structural change at a time and run the tests after each. If the refactor does not reduce complexity, duplication, or risk, it is not worth the churn.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Writing code before reading the surrounding module | The change breaks hidden contracts. | Read the callers and tests first. |
| Testing implementation details | Tests break on harmless refactors. | Assert observable behavior. |
| Declaring done after tests pass | Integration and environment issues remain. | Run the application and exercise the change. |
| Mixing refactor and feature | Review and rollback become difficult. | Separate the commits. |
| Ignoring error states | The feature works only on the happy path. | Handle loading, empty, error, and recovery. |
| Clearing user input on error | Users lose work and abandon. | Preserve values and offer a retry. |

## Quality checks

- [ ] The acceptance criteria are met.
- [ ] The relevant tests pass.
- [ ] The application was run and the change exercised.
- [ ] Loading, empty, error, and recovery states are handled.
- [ ] Logs, console, and network were inspected.
- [ ] No debug code, secrets, or dead code remain.
- [ ] The change follows the project's conventions.
- [ ] What was not verified is recorded.
- [ ] The Security Gate in `collestro-secure` passed, or exceptions are stated.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-plan.md` — definition and decomposition.
- `collestro-debug.md` — when the implementation reveals a defect.
- `collestro-review.md` — pre-merge review.
- [collestro-build/laws/engineering-laws.md](laws/engineering-laws.md) - SOLID, DRY, KISS, YAGNI, Conway, Hyrum, Gall, Brooks, Goodhart, Demeter, CAP, Amdahl.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Data And Database Readiness Part 01](checklists/data-and-database-readiness-part-01.md)
- [Data And Database Readiness Part 02](checklists/data-and-database-readiness-part-02.md)
- [Data And Database Readiness Part 03](checklists/data-and-database-readiness-part-03.md)
- [Backend And Api Skills](rules/backend-and-api-skills.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Engineering laws](laws/engineering-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Build rule catalog](rules/build-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Implementation workflows](workflows/implementation-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Annotated code examples](examples/annotated-code-examples.md)
- [Refactoring case library](examples/refactoring-case-library.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Implementation gates](checklists/implementation-gates.md)

### References (references/)

Depth references for specific topics.

- [Api and contract design](references/api-and-contract-design.md)
- [Testing](references/testing.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Build faq](faq/build-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Data and docs repos](sources/data-and-docs-repos.md)
- [Testing and linting repos](sources/testing-and-linting-repos.md)

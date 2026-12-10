---
name: collestro-review
description: Use when reviewing a pull request, auditing code, or checking a change for security, performance, and regressions. Reviews the design before the syntax and separates blocking issues from suggestions.
---

# Collestro Review

A review is not a proofreading pass. Its purpose is to improve the health of the codebase and catch defects before users do. The best reviews are specific, kind, and focused on the change's risk.

**Author:** @CrazyPeshal

## When to activate

- Reviewing a pull request or a diff.
- Auditing code for security, performance, or regressions.
- Checking an AI-generated implementation before merge.

Do not activate for generated, locked, or explicitly excluded code.

## Workflow

1. **Read the description and the linked requirement.** Understand the intended outcome before reading the diff.
2. **Inspect the design.** Check the boundaries, contracts, and data flow before the syntax.
3. **Check correctness.** Trace the happy path and the failure paths.
4. **Check security.** Input validation, authorization, secrets, logging, and dependencies.
5. **Check performance.** Hot paths, queries, rendering, and network calls.
6. **Check accessibility.** Semantics, keyboard, contrast, focus, and labels.
7. **Check tests.** Do they cover the behavior and the failure modes?
8. **Leave comments.** Separate blocking issues from suggestions. Be specific and kind.
9. **Approve only when code health is maintained or improved.**

## Standards

- **Design before syntax.** A well-formatted bad design is still bad.
- **Comment on the code, not the person.**
- **Ask questions before asserting.**
- **Separate blocking from non-blocking.**
- **Keep pull requests small.**
- **Review the tests, not only the code.**
- **Check the failure paths.**

## Implementation guidance

### Design review

Start with the design: the boundaries, the contracts, the data flow, and the failure modes. A change that adds a new endpoint, a new table, or a new dependency deserves more scrutiny than a local refactor. Ask whether the change is the smallest sufficient structure.

### Security review

Assume all input is hostile. Check that authorization is enforced on the server, not only in the UI. Check that secrets are not in code, logs, or client bundles. Check that dependencies are scanned and updated. Check that errors do not leak internals. Use a threat model for significant changes.

### Performance review

Ask where the change sits on the hot path. Check queries, indexes, serialization, rendering, and network calls. Ask whether the change is measured against a budget. A change that looks small but adds a query per row can be catastrophic at scale.

### Regression review

Map the critical user journeys affected by the change. Check that the tests cover them. Exercise the boundaries manually when the automated coverage is thin. Record what was not tested.

### Giving feedback

Lead with the most important issue. Quote the line. Explain why it matters. Suggest a fix. Distinguish "this must change" from "this could be better." Do not nitpick formatting that an automated tool can fix.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Rubber-stamping | Defects reach main. | Require a substantive review. |
| Style nitpicking | Review fatigue and conflict. | Automate formatting; focus on substance. |
| Reviewing the author | Defensiveness. | Comment on the change. |
| Large pull requests | Review quality collapses. | Keep changes small. |
| Ignoring tests | Regressions ship. | Review the tests and the failure paths. |
| Missing security review | A single flaw exposes the product. | Add a security pass for sensitive changes. |

## Quality checks

- [ ] The requirement is understood.
- [ ] The design and contracts are reviewed.
- [ ] Correctness and failure paths are checked.
- [ ] Security, performance, and accessibility are considered.
- [ ] The tests cover the behavior.
- [ ] Comments are specific and kind.
- [ ] Blocking issues are separated from suggestions.
- [ ] Approval reflects code health.
- [ ] The Security Gate in `collestro-secure` passed, or exceptions are stated.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-build.md` — implementation and verification.
- `collestro-ship.md` — release readiness.
- `collestro-design.md` — UI and accessibility review.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Design Review Scenarios Part 01](examples/design-review-scenarios-part-01.md)
- [Design Review Scenarios Part 02](examples/design-review-scenarios-part-02.md)
- [Design Review Scenarios Part 03](examples/design-review-scenarios-part-03.md)
- [Review And Performance Skills](rules/review-and-performance-skills.md)
- [Critique Prompt Library](templates/critique-prompt-library.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Review laws](laws/review-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Review rule catalog](rules/review-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Review workflows](workflows/review-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Review findings library](examples/review-findings-library.md)

### Templates (templates/)

Templates with filled examples.

- [Review communication library](templates/review-communication-library.md)

### References (references/)

Depth references for specific topics.

- [Calibration and consistency](references/calibration-and-consistency.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Review faq](faq/review-faq.md)

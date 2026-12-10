---
name: collestro-plan
description: Use before building or refactoring anything non-trivial. Turns a vague request into a defined problem, inspects the existing project, chooses an architecture, decomposes the work, and records the decision.
---

# Collestro Plan

Planning is not a document; it is the act of making the next change cheap and the current risks visible. This skill is for the phase before code, when the cost of a wrong decision is lowest.

**Author:** @CrazyPeshal

## When to activate

- The request is vague, cross-cutting, or new.
- The change touches multiple modules, services, or data flows.
- The team cannot estimate the work or disagrees about the approach.
- A refactor, migration, or architecture change is being considered.

Do not activate for a one-line fix with a precise specification.

## Workflow

1. **Restate the request.** Write it in your own words and list what is still unknown.
2. **Inspect the project.** Read the README, the entry points, the affected modules, the tests, the CI configuration, and the deployment setup.
3. **Define the problem.** Name the user, the situation, the barrier, and the desired outcome. Write scope and non-goals.
4. **Map the constraints.** List technical, business, legal, accessibility, performance, and operational constraints.
5. **Generate options.** Produce at least two viable approaches, including the smallest sufficient one.
6. **Choose and justify.** Name the trade-offs and record the decision.
7. **Decompose.** Break the work into vertical slices that can be completed and verified independently.
8. **Define verification.** For each slice, state the test, command, or observation that proves it works.
9. **Record risks.** List the unknowns and the cheapest experiment that would resolve each.

## Standards

- **Read before asking.** The project answers many questions; do not ask what the code already says.
- **Problem before solution.** Do not let a feature request masquerade as a problem statement.
- **Two options minimum.** A single option is a decision made by default, not by reasoning.
- **Smallest sufficient structure.** Prefer the design that makes the next change affordable, not the one that looks impressive.
- **Vertical slices.** Cut through the stack so each slice is demonstrable.
- **Observable done.** If you cannot state how the slice will be verified, it is not ready.
- **Record the decision.** Context, options, decision, consequences, review date.

## Implementation guidance

### Requirements

A good problem statement has four parts: the user, the situation, the barrier, and the outcome. "Users cannot find approved content when preparing a proposal under time pressure" is a problem. "Add a search bar" is a solution. Keep the statement solution-free so the team can choose the best intervention.

Write the acceptance criteria as observable behavior. "The user can filter by approval status and see the result count within 300 ms" is testable. "The search is better" is not.

### Project inspection

A repository is a set of decisions. Read the tests and CI configuration first; they encode what the team considers correct. Trace one critical path from entry point to data store. Note conventions that are enforced and conventions that are accidental. Run the test suite and record the baseline before editing.

### Architecture

Start with quality attributes: performance, security, maintainability, accessibility, cost, and operability. Identify the boundaries and the data that crosses them. Sketch at least two options and name the trade-offs. Choose the smallest structure that satisfies the attributes. Design failure modes and recovery, not only the happy path.

### Decomposition

Split by user-visible outcome, not by layer. A slice that includes a thin vertical path through the UI, API, and data store is more valuable than a complete UI with no backend. Each slice should fit in one to two days and have a verification method.

### Decision records

Write a one-page record: context, options, decision, consequences, review date, owner. Link it from the code or the architecture document. A decision without a record will be relitigated.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Starting with a feature request | The team builds the requested feature without testing the problem. | Rewrite as a user problem and a measurable outcome. |
| Asking leading questions | The research confirms the existing plan. | Ask open questions about past behavior and concrete situations. |
| Skipping the existing project | The change breaks a hidden constraint or duplicates a concept. | Read the code, tests, and CI first. |
| Designing for every future | Complexity arrives before the need. | Design for the next one or two changes. |
| Horizontal slicing | Integration happens late and fails. | Slice vertically by outcome. |
| No decision record | The team repeats the debate. | Write a short ADR. |

## Quality checks

- [ ] The problem statement names a user, a situation, a barrier, and an outcome.
- [ ] Scope and non-goals are explicit.
- [ ] At least two options were considered.
- [ ] The trade-offs are named.
- [ ] The decision is recorded with a review date.
- [ ] The work is decomposed into verifiable slices.
- [ ] Each slice has a verification method.
- [ ] Risks and unknowns have owners and experiments.
- [ ] The first slice can start without further planning.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-build.md` — implementation and verification.
- `collestro-review.md` — design and code review.
- `collestro-ship.md` — release readiness.
- `collestro-design.md` — if the change is visual.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [Domain Playbooks](references/domain-playbooks.md)
- [Planning And Architecture Skills](rules/planning-and-architecture-skills.md)
- [Product Process](workflows/product-process.md)
- [Research Methods](workflows/research-methods.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Laws (laws/)

Laws and principles: statement, origin, application, examples, anti-examples, edge cases, conflicts.

- [Planning laws](laws/planning-laws.md)

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Planning rule catalog](rules/planning-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Planning workflows](workflows/planning-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Planning case library](examples/planning-case-library.md)
- [Risk register cases](examples/risk-register-cases.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.

- [Planning gate checklists](checklists/planning-gate-checklists.md)

### Templates (templates/)

Templates with filled examples.

- [Adr and plan templates](templates/adr-and-plan-templates.md)

### References (references/)

Depth references for specific topics.

- [Architecture patterns catalog](references/architecture-patterns-catalog.md)
- [Estimation and uncertainty](references/estimation-and-uncertainty.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Planning faq](faq/planning-faq.md)

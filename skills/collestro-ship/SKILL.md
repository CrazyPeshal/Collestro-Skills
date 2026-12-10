---
name: collestro-ship
description: Use when preparing a release, configuring CI/CD, testing rollback, or responding to an incident. Makes shipping a decision with monitoring, recovery, communication, and a blameless postmortem.
---

# Collestro Ship

Shipping is not the moment code is deployed; it is the moment the organization decides the change is safe enough to expose to users. The skill exists to make that decision explicit and reversible.

**Author:** @CrazyPeshal

## When to activate

- Preparing a production release.
- Setting up or improving CI/CD.
- Testing rollback, backup, or recovery.
- Responding to an incident or writing a postmortem.

Do not activate for a local experiment with no users.

## Workflow

1. **Confirm the scope and acceptance criteria.**
2. **Verify tests, performance, accessibility, and security.**
3. **Confirm monitoring, alerting, and dashboards.**
4. **Test rollback or recovery.**
5. **Brief support and prepare communication.**
6. **Define go/no-go criteria and the decision owner.**
7. **Release gradually and observe.**
8. **Review the result and write a postmortem if needed.**

## Standards

- **No release without monitoring and rollback.**
- **Verify in a production-like environment.**
- **Communicate early and honestly.**
- **Make the go/no-go decision explicit.**
- **Plan the post-release review.**
- **Respond to incidents with roles, evidence, and blameless learning.**

## Implementation guidance

### Release readiness

Gather evidence: test results, performance measurements, accessibility checks, security review, and rollback test. Define the go/no-go criteria before the release window so the decision is not made under pressure. If the criteria are not met, do not release.

### CI/CD

Automate lint, test, build, and deploy. Require passing checks. Deploy the same artifact to staging and production. Add smoke tests and a rollback path. Keep the pipeline fast enough that developers do not bypass it.

### Monitoring

Instrument the critical journeys, not only the infrastructure. Use structured logs, metrics, and traces with a shared request ID. Create alerts tied to user impact and link them to runbooks. Review alert quality regularly.

### Rollback

Keep immutable, versioned artifacts. Ensure database changes are backward-compatible for one release. Test rollback in staging. Define the abort criteria and the decision owner.

### Incident response

Assign an incident commander, a communications lead, and a technical lead. Mitigate before diagnosing. Preserve evidence and keep a timeline. Communicate honestly. After recovery, write a blameless postmortem with concrete actions and owners.

## Anti-patterns

| Anti-pattern | Why it fails | Correction |
|---|---|---|
| Releasing without monitoring | Failures are discovered by users. | Confirm dashboards and alerts. |
| No rollback plan | A bad release becomes an outage. | Test rollback and define abort criteria. |
| Skipping the support briefing | Support is surprised. | Brief support and prepare macros. |
| Deciding by consensus under pressure | The decision is unclear. | Name a decision owner. |
| Diagnosing before mitigating | The outage lasts longer. | Mitigate first. |
| Blame | People hide mistakes. | Use a blameless postmortem. |

## Quality checks

- [ ] Scope and acceptance criteria are confirmed.
- [ ] Tests, performance, accessibility, and security are verified.
- [ ] Monitoring and alerts are live.
- [ ] Rollback is tested.
- [ ] Support is briefed.
- [ ] Go/no-go is recorded.
- [ ] A post-release review is scheduled.
- [ ] Incidents have a timeline and a postmortem.
- [ ] The Security Gate in `collestro-secure` passed, or exceptions are stated.

## References

- `collestro-secure.md` — Security Gate before handover.
- `collestro-build.md` — verification.
- `collestro-review.md` — pre-release review.
- `collestro-debug.md` — root-cause analysis.

## Knowledge base

Deep reference files merged from the Product Operating Manual and uploaded guides:

- [103 Production Readiness Checklist](checklists/103-production-readiness-checklist.md)
- [Analytics Event Catalog](references/analytics-event-catalog.md)
- [Production Readiness Controls Part 01](references/production-readiness-controls-part-01.md)
- [Production Readiness Controls Part 02](references/production-readiness-controls-part-02.md)
- [Production Readiness Controls Part 03](references/production-readiness-controls-part-03.md)
- [Production Readiness Controls Part 04](references/production-readiness-controls-part-04.md)
- [Production Readiness Controls Part 05](references/production-readiness-controls-part-05.md)
- [Production Readiness Controls Part 06](references/production-readiness-controls-part-06.md)
- [Production Readiness Controls Part 07](references/production-readiness-controls-part-07.md)
- [Production Readiness Controls Part 08](references/production-readiness-controls-part-08.md)
- [Reference Appendices Part 01](references/reference-appendices-part-01.md)
- [Reference Appendices Part 02](references/reference-appendices-part-02.md)
- [Reference Appendices Part 03](references/reference-appendices-part-03.md)
- [Reference Appendices Part 04](references/reference-appendices-part-04.md)
- [Reference Appendices Part 05](references/reference-appendices-part-05.md)
- [Devops And Reliability Skills](workflows/devops-and-reliability-skills.md)

## Expansion library

Deep reference files added in the v2.1.0 knowledge-base expansion pass. Loaded only when the task needs them; the entry point above stays lean.

### Rules (rules/)

Numbered rule catalogs (MUST / SHOULD / MUST NOT) with rationale and verification.

- [Release rule catalog](rules/release-rule-catalog.md)

### Workflows (workflows/)

Step-by-step workflows with decision trees and exit criteria.

- [Deployment workflows](workflows/deployment-workflows.md)

### Examples (examples/)

Annotated good/bad examples, case libraries, and worked scenarios.

- [Go no go decision library](examples/go-no-go-decision-library.md)
- [Incident postmortem library](examples/incident-postmortem-library.md)

### Checklists (checklists/)

Printable gate checklists with pass/fail/N-A marking and evidence hints.


### References (references/)

Depth references for specific topics.

- [Ci cd patterns](references/ci-cd-patterns.md)
- [Observability and slo depth](references/observability-and-slo-depth.md)
- [Release](references/release.md)

### FAQ (faq/)

Frequently asked questions and troubleshooting entries.

- [Ship faq](faq/ship-faq.md)

### Sources (sources/)

Per-repository source notes (fetched from the linked repos).

- [Devops repos](sources/devops-repos.md)

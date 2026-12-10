# Code Review, Regression Detection & Performance Review Skills

## SK-08 - Code Review

<a id="sk-08"></a>

| Field | Value |
| --- | --- |
| ID | SK-08 |
| Domain | Engineering workflow |
| Purpose | Improve code health and catch defects before merge without becoming a bottleneck. |
| Order in library | 8 of 76 |

> **Purpose**
>
> Improve code health and catch defects before merge without becoming a bottleneck.

### SK-08.1 Activation rules

<a id="sk-08-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| On every pull request, and especially on changes to critical paths. | When the change is generated, locked, or explicitly excluded from review. | Relevant project context and the stated inputs. |

### SK-08.2 Workflow

<a id="sk-08-2-workflow"></a>

1. Read the description and the linked requirement.

2. Inspect the diff for correctness and design.

3. Check tests, error handling, and edge cases.

4. Check security, accessibility, and performance implications.

5. Leave comments that are specific and actionable.

6. Approve only when the code health is improved or maintained.

### SK-08.3 Standards and best practices

<a id="sk-08-3-standards-and-best-practices"></a>

- Review the design before the syntax.
- Comment on the code, not the person.
- Ask questions before asserting.
- Distinguish blocking issues from suggestions.
- Keep pull requests small.

### SK-08.4 Implementation guidance

<a id="sk-08-4-implementation-guidance"></a>

Code review is a quality and knowledge-sharing practice. The primary goal is not to find every defect; it is to ensure that the overall code health improves. A review that approves a clever but unmaintainable change has failed.

Start with the design and the contracts, then move to correctness, tests, and style. Separate blocking comments from non-blocking suggestions. If a comment requires a discussion, take it to a call or a pair session rather than filling the thread.

### SK-08.5 Anti-patterns

<a id="sk-08-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Rubber-stamping | Defects and design problems reach main. | Require a substantive review with specific comments. |
| Style nitpicking | Review fatigue and conflict. | Automate formatting and focus on substance. |
| Reviewing the author, not the code | Defensiveness and missed defects. | Comment on the change, not the person. |
| Large pull requests | Review quality collapses. | Keep changes small and focused. |

### SK-08.6 Quality checks

<a id="sk-08-6-quality-checks"></a>

- [ ] The requirement is understood.
- [ ] Design and contracts are reviewed.
- [ ] Tests and error paths are checked.
- [ ] Security and accessibility are considered.
- [ ] Comments are specific and kind.
- [ ] Approval reflects code health.

### SK-08.7 Tools and references

<a id="sk-08-7-tools-and-references"></a>

- Pull request template
- Automated lint and tests
- Code owners
- Review checklist

### SK-08.8 Inputs and outputs

<a id="sk-08-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Pull request, requirement, design, test results. |
| Outputs | Review comments, approval or change request. |

### SK-08.9 Related skills

<a id="sk-08-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-09 | Skill | Regression Detection |
| SK-10 | Skill | Security Review |
| SK-11 | Skill | Performance Review |

### SK-08.10 Skill card

<a id="sk-08-10-skill-card"></a>

```yaml
name: Code Review
id: SK-08
domain: Engineering workflow
purpose: Improve code health and catch defects before merge without becoming a bottleneck.
activate_when: >
  On every pull request, and especially on changes to critical paths.
do_not_activate_when: >
  When the change is generated, locked, or explicitly excluded from review.
inputs: Pull request, requirement, design, test results.
outputs: Review comments, approval or change request.
related: SK-09, SK-10, SK-11
review_cadence: quarterly
owner: agent skill system
```

### SK-08.11 Activation prompt

<a id="sk-08-11-activation-prompt"></a>

```text
Use the Code Review skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-09 - Regression Detection

<a id="sk-09"></a>

| Field | Value |
| --- | --- |
| ID | SK-09 |
| Domain | Engineering workflow |
| Purpose | Detect behavior changes that tests miss before users do. |
| Order in library | 9 of 76 |

> **Purpose**
>
> Detect behavior changes that tests miss before users do.

### SK-09.1 Activation rules

<a id="sk-09-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| Before a release, after a refactor, or when changing shared code. | When the change is isolated and fully covered by tests. | Relevant project context and the stated inputs. |

### SK-09.2 Workflow

<a id="sk-09-2-workflow"></a>

1. Identify the critical user journeys affected by the change.

2. Map the existing tests to those journeys.

3. Run the suite and record the baseline.

4. Exercise the journeys manually at the boundaries.

5. Compare behavior, performance, and error states against the baseline.

6. Add or update tests for any gap found.

### SK-09.3 Standards and best practices

<a id="sk-09-3-standards-and-best-practices"></a>

- Test the journeys users actually take.
- Cover the boundaries, not only the happy path.
- Compare against a baseline.
- Record what was not tested.
- Automate the repeated checks.

### SK-09.4 Implementation guidance

<a id="sk-09-4-implementation-guidance"></a>

Regression detection is broader than running the test suite. Automated tests verify what they were written to verify; regressions often appear in journeys that cross components, in error states, or in performance. Map the critical journeys and exercise them at the boundaries.

Keep a regression checklist per release and update it when a new regression escapes. The goal is not to test everything manually; it is to know which behaviors are at risk and to verify them deliberately.

### SK-09.5 Anti-patterns

<a id="sk-09-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Assuming green tests mean no regression | Untested journeys break. | Map and exercise the critical journeys. |
| Testing only the happy path | Error states regress. | Cover loading, empty, error, and recovery. |
| No baseline | Changes are invisible. | Record behavior and performance before the change. |
| Manual checks without a checklist | Steps are forgotten under pressure. | Use a checklist and record results. |

### SK-09.6 Quality checks

<a id="sk-09-6-quality-checks"></a>

- [ ] Critical journeys are mapped.
- [ ] Tests cover the affected paths.
- [ ] A baseline exists.
- [ ] Boundaries and error states were exercised.
- [ ] Gaps have new tests.
- [ ] Results are recorded.

### SK-09.7 Tools and references

<a id="sk-09-7-tools-and-references"></a>

- Test suite
- Playwright or end-to-end tests
- Release checklist
- Analytics and error tracking

### SK-09.8 Inputs and outputs

<a id="sk-09-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Change set, test suite, critical journeys, baseline. |
| Outputs | Regression report, new tests, release sign-off. |

### SK-09.9 Related skills

<a id="sk-09-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-05 | Skill | Test-Driven Development |
| SK-08 | Skill | Code Review |
| SK-13 | Skill | Release Readiness |

### SK-09.10 Skill card

<a id="sk-09-10-skill-card"></a>

```yaml
name: Regression Detection
id: SK-09
domain: Engineering workflow
purpose: Detect behavior changes that tests miss before users do.
activate_when: >
  Before a release, after a refactor, or when changing shared code.
do_not_activate_when: >
  When the change is isolated and fully covered by tests.
inputs: Change set, test suite, critical journeys, baseline.
outputs: Regression report, new tests, release sign-off.
related: SK-05, SK-08, SK-13
review_cadence: quarterly
owner: agent skill system
```

### SK-09.11 Activation prompt

<a id="sk-09-11-activation-prompt"></a>

```text
Use the Regression Detection skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

## SK-11 - Performance Review

<a id="sk-11"></a>

| Field | Value |
| --- | --- |
| ID | SK-11 |
| Domain | Engineering workflow |
| Purpose | Keep latency, throughput, and resource use within budget as the system changes. |
| Order in library | 11 of 76 |

> **Purpose**
>
> Keep latency, throughput, and resource use within budget as the system changes.

### SK-11.1 Activation rules

<a id="sk-11-1-activation-rules"></a>

| Activate when | Do not activate when | Prerequisites |
| --- | --- | --- |
| When changing queries, rendering, serialization, concurrency, or external calls. | When the change is administrative and does not affect a hot path. | Relevant project context and the stated inputs. |

### SK-11.2 Workflow

<a id="sk-11-2-workflow"></a>

1. Define the performance budget for the affected journey.

2. Measure the baseline with representative data.

3. Profile before optimizing.

4. Identify the dominant cost: CPU, memory, I/O, network, or waiting.

5. Make one change and measure again.

6. Add a regression check or budget alert.

### SK-11.3 Standards and best practices

<a id="sk-11-3-standards-and-best-practices"></a>

- Measure before optimizing.
- Profile at production-like scale.
- Optimize the dominant cost.
- Keep a budget and enforce it.
- Do not trade correctness for speed silently.

### SK-11.4 Implementation guidance

<a id="sk-11-4-implementation-guidance"></a>

Performance work fails when it starts with intuition. The dominant cost is often not where the team expects: a rendering bottleneck may be caused by serialization, and a slow query may be caused by a missing index or a lock. Measure with representative data and profile before changing code.

Define a budget so 'fast' is testable. A budget without a baseline is a wish. After optimizing, add a check or alert that prevents the regression from returning.

### SK-11.5 Anti-patterns

<a id="sk-11-5-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Optimizing without measuring | Effort is spent on the wrong cost. | Profile first. |
| Optimizing on toy data | The bottleneck changes at scale. | Use production-like volume and distribution. |
| Micro-optimizing before architecture | The big cost remains. | Fix the dominant cost first. |
| No budget | Performance decays silently. | Set a budget and alert on breach. |

### SK-11.6 Quality checks

<a id="sk-11-6-quality-checks"></a>

- [ ] A budget exists for the journey.
- [ ] A baseline was measured.
- [ ] Profiling identified the dominant cost.
- [ ] One change was measured at a time.
- [ ] The budget is enforced.
- [ ] A regression check exists.

### SK-11.7 Tools and references

<a id="sk-11-7-tools-and-references"></a>

- Profiler
- Load testing
- APM and traces
- Database query plans

### SK-11.8 Inputs and outputs

<a id="sk-11-8-inputs-and-outputs"></a>

| Direction | Description |
| --- | --- |
| Inputs | Change set, performance budget, representative data, baseline. |
| Outputs | Performance report, optimization, regression check. |

### SK-11.9 Related skills

<a id="sk-11-9-related-skills"></a>

| ID | Type | Related skill |
| --- | --- | --- |
| SK-34 | Skill | Frontend Performance |
| SK-45 | Skill | Android Performance |
| SK-54 | Skill | Query Optimization |
| SK-56 | Skill | Caching |

### SK-11.10 Skill card

<a id="sk-11-10-skill-card"></a>

```yaml
name: Performance Review
id: SK-11
domain: Engineering workflow
purpose: Keep latency, throughput, and resource use within budget as the system changes.
activate_when: >
  When changing queries, rendering, serialization, concurrency, or external calls.
do_not_activate_when: >
  When the change is administrative and does not affect a hot path.
inputs: Change set, performance budget, representative data, baseline.
outputs: Performance report, optimization, regression check.
related: SK-34, SK-45, SK-54, SK-56
review_cadence: quarterly
owner: agent skill system
```

### SK-11.11 Activation prompt

<a id="sk-11-11-activation-prompt"></a>

```text
Use the Performance Review skill.

Context:
- Task: [state the task]
- Project: [name the project and relevant files]
- Constraints: [constraints, deadlines, risk tolerance]

Before acting:
1. Confirm the activation conditions.
2. Inspect the relevant context and state what you found.
3. Follow the workflow in order.
4. Produce the stated outputs.
5. Run the quality checks and report which ones passed, failed, or were not verified.
```

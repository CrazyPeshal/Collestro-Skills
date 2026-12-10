# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 1 of 8)

# Production Readiness Controls

## PR-018 - Load Testing

<a id="pr-018"></a>

| Field | Value |
| --- | --- |
| ID | PR-018 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Site reliability engineer |
| Tags | performance, process, reliability |
| Order in volume | 18 of 103 |

> **Control summary**
>
> Simulate heavy user traffic before launch to find where the application slows down or crashes.

### PR-018.1 Why this control exists

<a id="pr-018-1-why-this-control-exists"></a>

Performance problems under load are nonlinear. A system that handles 100 users comfortably may collapse at 1,000 due to connection limits, lock contention, or memory growth.

The absence of this control usually appears first as a symptom: System passes the test but fails in production. The underlying cause is typically: Test environment lacks production data or config. The cost is usually paid by users before it becomes visible to the team.

### PR-018.2 Failure modes

<a id="pr-018-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| System passes the test but fails in production | Test environment lacks production data or config | Mirror production more closely. |
| Test causes a real outage | Load test pointed at production | Use a staging environment with production-like data. |
| Bottleneck is elsewhere | Test only exercises one endpoint | Cover the full critical journey. |

### PR-018.3 Implementation

<a id="pr-018-3-implementation"></a>

1. **Define the expected peak traffic and the critical journeys.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Create a repeatable load-test script.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Run against a production-like environment.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Increase load gradually and record the breaking point.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Fix the bottleneck and re-run.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```bash
k6 run --vus 200 --duration 10m script.js

# script.js
import http from 'k6/http';
export default function () {
  http.get('https://staging.example.com/api/products');
}
```

### PR-018.4 Verification

<a id="pr-018-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the system meets the latency target at expected peak.
- [ ] Identify the first bottleneck and confirm it is fixed.
- [ ] Verify graceful degradation beyond the breaking point.

### PR-018.5 Test matrix

<a id="pr-018-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for load testing | Edge cases covered and deterministic |
| Integration | Load Testing with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of load testing | Critical journey completes without error |
| Failure injection | Dependency or data failure during load testing | Fails gracefully with a clear state |
| Load | Load Testing under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for load testing | No unauthorized access or injection |
| Accessibility | State and messaging affected by load testing | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after load testing fails | Service or data restored within objective |

### PR-018.6 Operational detection

<a id="pr-018-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- System passes the test but fails in production
- Test causes a real outage
- Bottleneck is elsewhere

For load testing, the first signal is usually system passes the test but fails in production. Pair the signal with a threshold, an owner, and a response.

### PR-018.7 Rollout

<a id="pr-018-7-rollout"></a>

**Recommended approach.** Run a baseline test before launch and repeat after major architectural changes.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-018.8 SLO and alerting

<a id="pr-018-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Peak traffic supported | At least 2x expected launch peak | Breach sustained for one window | Site reliability engineer |

Set the measurement window for peak traffic supported and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-018.9 Compliance mapping

<a id="pr-018-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-018.10 Anti-patterns

<a id="pr-018-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-018.11 Related controls

<a id="pr-018-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-030 | Production control | Autoscaling |
| PR-038 | Production control | Health Checks |
| PR-001 | Production control | Indexes |

### PR-018.12 Reviewer questions

<a id="pr-018-12-reviewer-questions"></a>

- What user or business failure does load testing prevent?
- How would we know within one hour that load testing is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does load testing interact with the related controls?
- What evidence would convince you the control is working?

### PR-018.13 Definition of done

<a id="pr-018-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-018.14 Documentation excerpt

<a id="pr-018-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-018
  name: Load Testing
  category: Performance & Infrastructure
  priority: P1
  owner: Site reliability engineer
  effort: M
  slo: Peak traffic supported: At least 2x expected launch peak
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-030, PR-038, PR-001
```

### PR-018.15 Worked failure story

<a id="pr-018-15-worked-failure-story"></a>

A team ships without load testing. For weeks the gap is invisible. Then system passes the test but fails in production, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that load testing was not a first-class requirement with an owner, a test, and a signal.

### PR-018.16 Ownership by role

<a id="pr-018-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-018.17 Platform notes

<a id="pr-018-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-018.18 Audit evidence checklist

<a id="pr-018-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-018.19 Maturity model

<a id="pr-018-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-018.20 Implementation variants

<a id="pr-018-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-018.21 Common questions

<a id="pr-018-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For load testing, that means passing the verification "Confirm the system meets the latency target at expected peak." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** System passes the test but fails in production. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-018.22 Rollback and recovery

<a id="pr-018-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-018.23 Metrics interpretation

<a id="pr-018-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-018.24 Teaching note

<a id="pr-018-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-018.25 Documentation links

<a id="pr-018-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-018.ts
  test: https://github.com/org/repo/blob/main/tests/pr-018.test.ts
  dashboard: https://grafana.example.com/d/pr-018
  runbook: https://runbooks.example.com/pr-018
```

### PR-018.26 Maintenance

<a id="pr-018-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-019 - Cold Starts

<a id="pr-019"></a>

| Field | Value |
| --- | --- |
| ID | PR-019 |
| Category | Performance & Infrastructure |
| Priority | P2 |
| Effort | M |
| Primary owner | Platform engineer |
| Tags | performance, reliability |
| Order in volume | 19 of 103 |

> **Control summary**
>
> Account for startup delays when serverless functions or idle containers wake up after inactivity.

### PR-019.1 Why this control exists

<a id="pr-019-1-why-this-control-exists"></a>

A cold start can add hundreds of milliseconds to seconds of latency, creating inconsistent user experiences and timeouts on the first request after idle periods.

The absence of this control usually appears first as a symptom: First request is slow. The underlying cause is typically: Heavy initialization in the handler. The cost is usually paid by users before it becomes visible to the team.

### PR-019.2 Failure modes

<a id="pr-019-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| First request is slow | Heavy initialization in the handler | Move initialization to module scope or build time. |
| Cold starts increase with traffic | Instances are recycled too aggressively | Configure provisioned concurrency for critical paths. |
| Bundle size grows over time | Unused dependencies | Prune dependencies and use tree shaking. |

### PR-019.3 Implementation

<a id="pr-019-3-implementation"></a>

1. **Measure cold-start latency for each function.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Reduce bundle size and initialization work.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Keep warm instances for latency-critical paths.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Move heavy initialization to build time.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Alert when cold starts exceed the budget.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
// Keep initialization out of the request handler
const client = createClient(); // module scope, reused

export async function handler(event) {
  return client.query(event);
}
```

### PR-019.4 Verification

<a id="pr-019-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Measure p95 cold-start latency for critical functions.
- [ ] Compare cold and warm request latency.
- [ ] Confirm the first request after idle meets the latency budget.

### PR-019.5 Test matrix

<a id="pr-019-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for cold starts | Edge cases covered and deterministic |
| Integration | Cold Starts with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of cold starts | Critical journey completes without error |
| Failure injection | Dependency or data failure during cold starts | Fails gracefully with a clear state |
| Load | Cold Starts under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for cold starts | No unauthorized access or injection |
| Accessibility | State and messaging affected by cold starts | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after cold starts fails | Service or data restored within objective |

### PR-019.6 Operational detection

<a id="pr-019-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- First request is slow
- Cold starts increase with traffic
- Bundle size grows over time

For cold starts, the first signal is usually first request is slow. Pair the signal with a threshold, an owner, and a response.

### PR-019.7 Rollout

<a id="pr-019-7-rollout"></a>

**Recommended approach.** Measure first, then optimize the slowest functions rather than all of them.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-019.8 SLO and alerting

<a id="pr-019-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Cold-start p95 | Under 1 second for user-facing functions | Breach sustained for one window | Platform engineer |

Set the measurement window for cold-start p95 and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-019.9 Compliance mapping

<a id="pr-019-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-019.10 Anti-patterns

<a id="pr-019-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-019.11 Related controls

<a id="pr-019-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-033 | Production control | Bundle Size |
| PR-030 | Production control | Autoscaling |

### PR-019.12 Reviewer questions

<a id="pr-019-12-reviewer-questions"></a>

- What user or business failure does cold starts prevent?
- How would we know within one hour that cold starts is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does cold starts interact with the related controls?
- What evidence would convince you the control is working?

### PR-019.13 Definition of done

<a id="pr-019-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-019.14 Documentation excerpt

<a id="pr-019-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-019
  name: Cold Starts
  category: Performance & Infrastructure
  priority: P2
  owner: Platform engineer
  effort: M
  slo: Cold-start p95: Under 1 second for user-facing functions
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-020, PR-033, PR-030
```

### PR-019.15 Worked failure story

<a id="pr-019-15-worked-failure-story"></a>

A team ships without cold starts. For weeks the gap is invisible. Then first request is slow, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that cold starts was not a first-class requirement with an owner, a test, and a signal.

### PR-019.16 Ownership by role

<a id="pr-019-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-019.17 Platform notes

<a id="pr-019-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-019.18 Audit evidence checklist

<a id="pr-019-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-019.19 Maturity model

<a id="pr-019-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-019.20 Implementation variants

<a id="pr-019-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-019.21 Common questions

<a id="pr-019-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For cold starts, that means passing the verification "Measure p95 cold-start latency for critical functions." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** First request is slow. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-019.22 Rollback and recovery

<a id="pr-019-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-019.23 Metrics interpretation

<a id="pr-019-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-019.24 Teaching note

<a id="pr-019-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-019.25 Documentation links

<a id="pr-019-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-019.ts
  test: https://github.com/org/repo/blob/main/tests/pr-019.test.ts
  dashboard: https://grafana.example.com/d/pr-019
  runbook: https://runbooks.example.com/pr-019
```

### PR-019.26 Maintenance

<a id="pr-019-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-020 - Timeouts

<a id="pr-020"></a>

| Field | Value |
| --- | --- |
| ID | PR-020 |
| Category | Performance & Infrastructure |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | performance, reliability, safety |
| Order in volume | 20 of 103 |

> **Control summary**
>
> Set strict time limits on external API calls so one slow service does not freeze the whole server.

### PR-020.1 Why this control exists

<a id="pr-020-1-why-this-control-exists"></a>

An unbounded external call ties up a worker, connection, and memory. Under load, slow dependencies consume the entire capacity and turn a partial outage into a full outage.

The absence of this control usually appears first as a symptom: Entire service becomes unresponsive. The underlying cause is typically: One slow dependency holds all workers. The cost is usually paid by users before it becomes visible to the team.

### PR-020.2 Failure modes

<a id="pr-020-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Entire service becomes unresponsive | One slow dependency holds all workers | Set timeouts and bulkheads. |
| Users see a generic error | Timeout is not mapped to a user message | Map it to a retryable state. |
| Retry storm | Timeouts trigger immediate retries | Use backoff and jitter. |

### PR-020.3 Implementation

<a id="pr-020-3-implementation"></a>

1. **Inventory all outbound HTTP, database, and queue calls.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Set connect and read timeouts appropriate to each call.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Propagate deadlines through the request chain.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Return a clear error on timeout.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor timeout rates.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const response = await fetch(url, {
  signal: AbortSignal.timeout(5000),
});

// With a retry policy for idempotent requests
const response = await fetchWithRetry(url, { timeout: 5000, retries: 2 });
```

### PR-020.4 Verification

<a id="pr-020-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Simulate a slow dependency and confirm the caller fails within the budget.
- [ ] Confirm the error is distinguishable from a business error.
- [ ] Check that worker capacity is not exhausted during the delay.

### PR-020.5 Test matrix

<a id="pr-020-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for timeouts | Edge cases covered and deterministic |
| Integration | Timeouts with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of timeouts | Critical journey completes without error |
| Failure injection | Dependency or data failure during timeouts | Fails gracefully with a clear state |
| Load | Timeouts under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for timeouts | No unauthorized access or injection |
| Accessibility | State and messaging affected by timeouts | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after timeouts fails | Service or data restored within objective |

### PR-020.6 Operational detection

<a id="pr-020-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Entire service becomes unresponsive
- Users see a generic error
- Retry storm

For timeouts, the first signal is usually entire service becomes unresponsive. Pair the signal with a threshold, an owner, and a response.

### PR-020.7 Rollout

<a id="pr-020-7-rollout"></a>

**Recommended approach.** Start with the most critical dependencies and expand to all calls.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-020.8 SLO and alerting

<a id="pr-020-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| p95 outbound call duration | Within the configured budget | Breach sustained for one window | Backend engineer |

Set the measurement window for p95 outbound call duration and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-020.9 Compliance mapping

<a id="pr-020-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-020.10 Anti-patterns

<a id="pr-020-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-020.11 Related controls

<a id="pr-020-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-021 | Production control | Retries with Backoff |
| PR-045 | Production control | Circuit Breakers |
| PR-018 | Production control | Load Testing |

### PR-020.12 Reviewer questions

<a id="pr-020-12-reviewer-questions"></a>

- What user or business failure does timeouts prevent?
- How would we know within one hour that timeouts is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does timeouts interact with the related controls?
- What evidence would convince you the control is working?

### PR-020.13 Definition of done

<a id="pr-020-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-020.14 Documentation excerpt

<a id="pr-020-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-020
  name: Timeouts
  category: Performance & Infrastructure
  priority: P0
  owner: Backend engineer
  effort: S
  slo: p95 outbound call duration: Within the configured budget
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-021, PR-045, PR-018
```

### PR-020.15 Worked failure story

<a id="pr-020-15-worked-failure-story"></a>

A team ships without timeouts. For weeks the gap is invisible. Then entire service becomes unresponsive, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that timeouts was not a first-class requirement with an owner, a test, and a signal.

### PR-020.16 Ownership by role

<a id="pr-020-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-020.17 Platform notes

<a id="pr-020-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-020.18 Audit evidence checklist

<a id="pr-020-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-020.19 Maturity model

<a id="pr-020-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-020.20 Implementation variants

<a id="pr-020-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-020.21 Common questions

<a id="pr-020-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For timeouts, that means passing the verification "Simulate a slow dependency and confirm the caller fails within the budget." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Entire service becomes unresponsive. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-020.22 Rollback and recovery

<a id="pr-020-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-020.23 Metrics interpretation

<a id="pr-020-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-020.24 Teaching note

<a id="pr-020-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-020.25 Documentation links

<a id="pr-020-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-020.ts
  test: https://github.com/org/repo/blob/main/tests/pr-020.test.ts
  dashboard: https://grafana.example.com/d/pr-020
  runbook: https://runbooks.example.com/pr-020
```

### PR-020.26 Maintenance

<a id="pr-020-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-021 - Retries with Backoff

<a id="pr-021"></a>

| Field | Value |
| --- | --- |
| ID | PR-021 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | reliability, performance |
| Order in volume | 21 of 103 |

> **Control summary**
>
> Retry failed network calls with increasing wait times instead of hammering a struggling server.

### PR-021.1 Why this control exists

<a id="pr-021-1-why-this-control-exists"></a>

Immediate retries amplify failures. During an outage, every client retries at once, creating a storm that prevents recovery and can turn a brief blip into a prolonged outage.

The absence of this control usually appears first as a symptom: Retry storm worsens an outage. The underlying cause is typically: No backoff or jitter. The cost is usually paid by users before it becomes visible to the team.

### PR-021.2 Failure modes

<a id="pr-021-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Retry storm worsens an outage | No backoff or jitter | Add exponential backoff with jitter. |
| Duplicate charge after retry | Non-idempotent operation retried | Use idempotency keys. |
| Infinite retry loop | No cap on attempts | Cap attempts and total time. |

### PR-021.3 Implementation

<a id="pr-021-3-implementation"></a>

1. **Retry only idempotent operations.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use exponential backoff with jitter.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Cap the number of retries and total elapsed time.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Distinguish retryable from permanent errors.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Add a circuit breaker for repeated failures.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= retries || !isRetryable(err)) throw err;
      const delay = Math.min(1000 * 2 ** attempt, 10_000);
      await sleep(delay + Math.random() * 250);
    }
  }
}
```

### PR-021.4 Verification

<a id="pr-021-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Simulate a transient failure and confirm the retry succeeds.
- [ ] Confirm retries do not duplicate side effects.
- [ ] Measure total retry volume during an outage.

### PR-021.5 Test matrix

<a id="pr-021-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for retries with backoff | Edge cases covered and deterministic |
| Integration | Retries with Backoff with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of retries with backoff | Critical journey completes without error |
| Failure injection | Dependency or data failure during retries with backoff | Fails gracefully with a clear state |
| Load | Retries with Backoff under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for retries with backoff | No unauthorized access or injection |
| Accessibility | State and messaging affected by retries with backoff | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after retries with backoff fails | Service or data restored within objective |

### PR-021.6 Operational detection

<a id="pr-021-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Retry storm worsens an outage
- Duplicate charge after retry
- Infinite retry loop

For retries with backoff, the first signal is usually retry storm worsens an outage. Pair the signal with a threshold, an owner, and a response.

### PR-021.7 Rollout

<a id="pr-021-7-rollout"></a>

**Recommended approach.** Apply to outbound calls first, then to internal service calls.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-021.8 SLO and alerting

<a id="pr-021-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Retry success rate | Above 50% for transient errors | Breach sustained for one window | Backend engineer |

Set the measurement window for retry success rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-021.9 Compliance mapping

<a id="pr-021-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-021.10 Anti-patterns

<a id="pr-021-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-021.11 Related controls

<a id="pr-021-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-022 | Production control | Idempotency |

### PR-021.12 Reviewer questions

<a id="pr-021-12-reviewer-questions"></a>

- What user or business failure does retries with backoff prevent?
- How would we know within one hour that retries with backoff is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does retries with backoff interact with the related controls?
- What evidence would convince you the control is working?

### PR-021.13 Definition of done

<a id="pr-021-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-021.14 Documentation excerpt

<a id="pr-021-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-021
  name: Retries with Backoff
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Retry success rate: Above 50% for transient errors
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-020, PR-045, PR-022
```

### PR-021.15 Worked failure story

<a id="pr-021-15-worked-failure-story"></a>

A team ships without retries with backoff. For weeks the gap is invisible. Then retry storm worsens an outage, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that retries with backoff was not a first-class requirement with an owner, a test, and a signal.

### PR-021.16 Ownership by role

<a id="pr-021-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-021.17 Platform notes

<a id="pr-021-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-021.18 Audit evidence checklist

<a id="pr-021-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-021.19 Maturity model

<a id="pr-021-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-021.20 Implementation variants

<a id="pr-021-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-021.21 Common questions

<a id="pr-021-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For retries with backoff, that means passing the verification "Simulate a transient failure and confirm the retry succeeds." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Retry storm worsens an outage. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-021.22 Rollback and recovery

<a id="pr-021-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-021.23 Metrics interpretation

<a id="pr-021-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-021.24 Teaching note

<a id="pr-021-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-021.25 Documentation links

<a id="pr-021-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-021.ts
  test: https://github.com/org/repo/blob/main/tests/pr-021.test.ts
  dashboard: https://grafana.example.com/d/pr-021
  runbook: https://runbooks.example.com/pr-021
```

### PR-021.26 Maintenance

<a id="pr-021-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-022 - Idempotency

<a id="pr-022"></a>

| Field | Value |
| --- | --- |
| ID | PR-022 |
| Category | Performance & Infrastructure |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, safety, reliability |
| Order in volume | 22 of 103 |

> **Control summary**
>
> Ensure repeating the same request, such as a double-clicked payment, produces the same result once.

### PR-022.1 Why this control exists

<a id="pr-022-1-why-this-control-exists"></a>

Networks are unreliable and users double-click. Without idempotency, retries create duplicate charges, duplicate orders, and duplicated side effects that are expensive to reverse.

The absence of this control usually appears first as a symptom: Duplicate payment. The underlying cause is typically: No idempotency key or storage. The cost is usually paid by users before it becomes visible to the team.

### PR-022.2 Failure modes

<a id="pr-022-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Duplicate payment | No idempotency key or storage | Implement key storage and replay. |
| Retry fails because the key expired | Window is too short | Extend the window to cover retry behavior. |
| Key collision | Keys are not unique or scoped | Use UUIDs and scope by account. |

### PR-022.3 Implementation

<a id="pr-022-3-implementation"></a>

1. **Accept an idempotency key on all mutating endpoints.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Store the key with the response for a defined window.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Return the stored response for repeated keys.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Reject keys reused with a different payload.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with concurrent duplicate requests.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.post('/payments', async (req, res) => {
  const key = req.headers['idempotency-key'];
  if (!key) return res.status(400).json({ error: 'Missing idempotency key' });

  const existing = await db.idempotency.find(key);
  if (existing) return res.status(existing.status).json(existing.response);

  const result = await charge(req.body);
  await db.idempotency.save(key, result);
  return res.json(result);
});
```

### PR-022.4 Verification

<a id="pr-022-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send the same request twice with the same key and confirm one charge.
- [ ] Send the same key with a different payload and confirm rejection.
- [ ] Confirm the stored response is returned for retries within the window.

### PR-022.5 Test matrix

<a id="pr-022-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for idempotency | Edge cases covered and deterministic |
| Integration | Idempotency with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of idempotency | Critical journey completes without error |
| Failure injection | Dependency or data failure during idempotency | Fails gracefully with a clear state |
| Load | Idempotency under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for idempotency | No unauthorized access or injection |
| Accessibility | State and messaging affected by idempotency | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after idempotency fails | Service or data restored within objective |

### PR-022.6 Operational detection

<a id="pr-022-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Duplicate payment
- Retry fails because the key expired
- Key collision

For idempotency, the first signal is usually duplicate payment. Pair the signal with a threshold, an owner, and a response.

### PR-022.7 Rollout

<a id="pr-022-7-rollout"></a>

**Recommended approach.** Start with payments and order creation, then extend to all mutations.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-022.8 SLO and alerting

<a id="pr-022-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Duplicate-charge incidents | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for duplicate-charge incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-022.9 Compliance mapping

<a id="pr-022-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-022.10 Anti-patterns

<a id="pr-022-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-022.11 Related controls

<a id="pr-022-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-009 | Production control | Race Conditions |
| PR-021 | Production control | Retries with Backoff |
| PR-077 | Production control | Stripe Webhooks |

### PR-022.12 Reviewer questions

<a id="pr-022-12-reviewer-questions"></a>

- What user or business failure does idempotency prevent?
- How would we know within one hour that idempotency is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does idempotency interact with the related controls?
- What evidence would convince you the control is working?

### PR-022.13 Definition of done

<a id="pr-022-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-022.14 Documentation excerpt

<a id="pr-022-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-022
  name: Idempotency
  category: Performance & Infrastructure
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Duplicate-charge incidents: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-009, PR-021, PR-077
```

### PR-022.15 Worked failure story

<a id="pr-022-15-worked-failure-story"></a>

A team ships without idempotency. For weeks the gap is invisible. Then duplicate payment, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that idempotency was not a first-class requirement with an owner, a test, and a signal.

### PR-022.16 Ownership by role

<a id="pr-022-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-022.17 Platform notes

<a id="pr-022-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-022.18 Audit evidence checklist

<a id="pr-022-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-022.19 Maturity model

<a id="pr-022-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-022.20 Implementation variants

<a id="pr-022-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-022.21 Common questions

<a id="pr-022-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For idempotency, that means passing the verification "Send the same request twice with the same key and confirm one charge." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Duplicate payment. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-022.22 Rollback and recovery

<a id="pr-022-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-022.23 Metrics interpretation

<a id="pr-022-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-022.24 Teaching note

<a id="pr-022-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-022.25 Documentation links

<a id="pr-022-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-022.ts
  test: https://github.com/org/repo/blob/main/tests/pr-022.test.ts
  dashboard: https://grafana.example.com/d/pr-022
  runbook: https://runbooks.example.com/pr-022
```

### PR-022.26 Maintenance

<a id="pr-022-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-023 - Queues

<a id="pr-023"></a>

| Field | Value |
| --- | --- |
| ID | PR-023 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | performance, reliability, ai |
| Order in volume | 23 of 103 |

> **Control summary**
>
> Put heavy tasks into a queue so users get an instant response while work runs behind the scenes.

### PR-023.1 Why this control exists

<a id="pr-023-1-why-this-control-exists"></a>

Synchronous heavy work ties up request workers, increases latency, and makes the system fragile under load. Queues decouple submission from execution and smooth traffic spikes.

The absence of this control usually appears first as a symptom: Request times out while the job runs. The underlying cause is typically: Heavy work is synchronous. The cost is usually paid by users before it becomes visible to the team.

### PR-023.2 Failure modes

<a id="pr-023-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Request times out while the job runs | Heavy work is synchronous | Move it to a queue. |
| Jobs are lost on deploy | Queue is in-memory | Use a durable queue. |
| Users do not know the job finished | No status or notification | Add status and notification. |

### PR-023.3 Implementation

<a id="pr-023-3-implementation"></a>

1. **Identify tasks that take longer than a request budget.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Enqueue the job and return a job identifier.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Process jobs with a bounded worker pool.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Expose job status to the user.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Add dead-letter handling for failures.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const job = await queue.add('export-report', { userId, filters }, { attempts: 3, backoff: { type: 'exponential', delay: 5000 } });
res.status(202).json({ jobId: job.id, status: 'queued' });
```

### PR-023.4 Verification

<a id="pr-023-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the API responds quickly while the job runs.
- [ ] Confirm the job completes and the user can retrieve the result.
- [ ] Test behavior when workers are saturated.

### PR-023.5 Test matrix

<a id="pr-023-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for queues | Edge cases covered and deterministic |
| Integration | Queues with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of queues | Critical journey completes without error |
| Failure injection | Dependency or data failure during queues | Fails gracefully with a clear state |
| Load | Queues under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for queues | No unauthorized access or injection |
| Accessibility | State and messaging affected by queues | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after queues fails | Service or data restored within objective |

### PR-023.6 Operational detection

<a id="pr-023-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Request times out while the job runs
- Jobs are lost on deploy
- Users do not know the job finished

For queues, the first signal is usually request times out while the job runs. Pair the signal with a threshold, an owner, and a response.

### PR-023.7 Rollout

<a id="pr-023-7-rollout"></a>

**Recommended approach.** Queue exports and emails first, then expand to other heavy tasks.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-023.8 SLO and alerting

<a id="pr-023-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Queue wait time | Under 30 seconds at p95 | Breach sustained for one window | Backend engineer |

Set the measurement window for queue wait time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-023.9 Compliance mapping

<a id="pr-023-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-023.10 Anti-patterns

<a id="pr-023-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-023.11 Related controls

<a id="pr-023-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-024 | Production control | Background Jobs |
| PR-025 | Production control | Dead Letter Queues |
| STATE-21 | UI state | Background Processing |

### PR-023.12 Reviewer questions

<a id="pr-023-12-reviewer-questions"></a>

- What user or business failure does queues prevent?
- How would we know within one hour that queues is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does queues interact with the related controls?
- What evidence would convince you the control is working?

### PR-023.13 Definition of done

<a id="pr-023-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-023.14 Documentation excerpt

<a id="pr-023-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-023
  name: Queues
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Queue wait time: Under 30 seconds at p95
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-024, PR-025, STATE-21
```

### PR-023.15 Worked failure story

<a id="pr-023-15-worked-failure-story"></a>

A team ships without queues. For weeks the gap is invisible. Then request times out while the job runs, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that queues was not a first-class requirement with an owner, a test, and a signal.

### PR-023.16 Ownership by role

<a id="pr-023-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-023.17 Platform notes

<a id="pr-023-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-023.18 Audit evidence checklist

<a id="pr-023-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-023.19 Maturity model

<a id="pr-023-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-023.20 Implementation variants

<a id="pr-023-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-023.21 Common questions

<a id="pr-023-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For queues, that means passing the verification "Confirm the API responds quickly while the job runs." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Request times out while the job runs. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-023.22 Rollback and recovery

<a id="pr-023-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-023.23 Metrics interpretation

<a id="pr-023-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-023.24 Teaching note

<a id="pr-023-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-023.25 Documentation links

<a id="pr-023-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-023.ts
  test: https://github.com/org/repo/blob/main/tests/pr-023.test.ts
  dashboard: https://grafana.example.com/d/pr-023
  runbook: https://runbooks.example.com/pr-023
```

### PR-023.26 Maintenance

<a id="pr-023-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-024 - Background Jobs

<a id="pr-024"></a>

| Field | Value |
| --- | --- |
| ID | PR-024 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | performance, reliability |
| Order in volume | 24 of 103 |

> **Control summary**
>
> Move slow actions such as sending emails, generating PDFs, or resizing videos off the main request thread.

### PR-024.1 Why this control exists

<a id="pr-024-1-why-this-control-exists"></a>

Background work does not need to block the user response. Keeping it synchronous increases latency, consumes connections, and makes the user wait for work they do not need immediately.

The absence of this control usually appears first as a symptom: Email never arrives. The underlying cause is typically: Job fails silently. The cost is usually paid by users before it becomes visible to the team.

### PR-024.2 Failure modes

<a id="pr-024-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Email never arrives | Job fails silently | Add retries, dead-letter handling, and monitoring. |
| Duplicate email | Job retried without idempotency | Use an idempotency key. |
| User thinks nothing happened | No confirmation | Show a queued confirmation. |

### PR-024.3 Implementation

<a id="pr-024-3-implementation"></a>

1. **List actions that can be asynchronous.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Enqueue them instead of running inline.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Make the job idempotent and retryable.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Show a subtle progress indicator if relevant.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor job duration and failure rate.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
// Before: blocks the response
await sendEmail(user.email, receipt);
res.json({ ok: true });

// After: responds immediately
await queue.add('send-receipt', { userId, receiptId });
res.status(202).json({ ok: true });
```

### PR-024.4 Verification

<a id="pr-024-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the user response no longer waits for the background task.
- [ ] Confirm the email or file is still produced.
- [ ] Test retry behavior when the job fails.

### PR-024.5 Test matrix

<a id="pr-024-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for background jobs | Edge cases covered and deterministic |
| Integration | Background Jobs with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of background jobs | Critical journey completes without error |
| Failure injection | Dependency or data failure during background jobs | Fails gracefully with a clear state |
| Load | Background Jobs under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for background jobs | No unauthorized access or injection |
| Accessibility | State and messaging affected by background jobs | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after background jobs fails | Service or data restored within objective |

### PR-024.6 Operational detection

<a id="pr-024-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Email never arrives
- Duplicate email
- User thinks nothing happened

For background jobs, the first signal is usually email never arrives. Pair the signal with a threshold, an owner, and a response.

### PR-024.7 Rollout

<a id="pr-024-7-rollout"></a>

**Recommended approach.** Move low-risk jobs first, such as notifications, before revenue-affecting work.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-024.8 SLO and alerting

<a id="pr-024-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Background job success rate | Above 99% | Breach sustained for one window | Backend engineer |

Set the measurement window for background job success rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-024.9 Compliance mapping

<a id="pr-024-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-024.10 Anti-patterns

<a id="pr-024-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-024.11 Related controls

<a id="pr-024-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-025 | Production control | Dead Letter Queues |
| STATE-21 | UI state | Background Processing |

### PR-024.12 Reviewer questions

<a id="pr-024-12-reviewer-questions"></a>

- What user or business failure does background jobs prevent?
- How would we know within one hour that background jobs is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does background jobs interact with the related controls?
- What evidence would convince you the control is working?

### PR-024.13 Definition of done

<a id="pr-024-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-024.14 Documentation excerpt

<a id="pr-024-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-024
  name: Background Jobs
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Background job success rate: Above 99%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-023, PR-025, STATE-21
```

### PR-024.15 Worked failure story

<a id="pr-024-15-worked-failure-story"></a>

A team ships without background jobs. For weeks the gap is invisible. Then email never arrives, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that background jobs was not a first-class requirement with an owner, a test, and a signal.

### PR-024.16 Ownership by role

<a id="pr-024-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-024.17 Platform notes

<a id="pr-024-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-024.18 Audit evidence checklist

<a id="pr-024-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-024.19 Maturity model

<a id="pr-024-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-024.20 Implementation variants

<a id="pr-024-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-024.21 Common questions

<a id="pr-024-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For background jobs, that means passing the verification "Confirm the user response no longer waits for the background task." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Email never arrives. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-024.22 Rollback and recovery

<a id="pr-024-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-024.23 Metrics interpretation

<a id="pr-024-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-024.24 Teaching note

<a id="pr-024-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-024.25 Documentation links

<a id="pr-024-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-024.ts
  test: https://github.com/org/repo/blob/main/tests/pr-024.test.ts
  dashboard: https://grafana.example.com/d/pr-024
  runbook: https://runbooks.example.com/pr-024
```

### PR-024.26 Maintenance

<a id="pr-024-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

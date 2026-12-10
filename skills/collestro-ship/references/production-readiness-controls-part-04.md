# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 4 of 8)

## PR-044 - Kill Switches

<a id="pr-044"></a>

| Field | Value |
| --- | --- |
| ID | PR-044 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | safety, reliability, process |
| Order in volume | 44 of 103 |

> **Control summary**
>
> Keep emergency switches to disable expensive or failing features instantly during an incident.

### PR-044.1 Why this control exists

<a id="pr-044-1-why-this-control-exists"></a>

When a feature causes an outage or runaway cost, the fastest mitigation is often to turn it off. A kill switch limits damage while the root cause is investigated.

The absence of this control usually appears first as a symptom: Cannot disable a runaway feature. The underlying cause is typically: No kill switch. The cost is usually paid by users before it becomes visible to the team.

### PR-044.2 Failure modes

<a id="pr-044-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Cannot disable a runaway feature | No kill switch | Add one before launch. |
| Switch is hard to find during an incident | No documentation | Document and test it. |
| Disabling breaks dependent flows | Dependencies are not mapped | Map dependencies before enabling. |

### PR-044.3 Implementation

<a id="pr-044-3-implementation"></a>

1. **Identify features with high cost or blast radius.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Create a dedicated kill-switch flag.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Make it accessible to on-call engineers.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Document when to use it.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test it regularly.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
if (flags.isEnabled('disable-ai-generation')) {
  return res.status(503).json({ error: 'Temporarily disabled' });
}
```

### PR-044.4 Verification

<a id="pr-044-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Flip the switch and confirm the feature disables immediately.
- [ ] Confirm on-call has access.
- [ ] Check that users see a clear message.

### PR-044.5 Test matrix

<a id="pr-044-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for kill switches | Edge cases covered and deterministic |
| Integration | Kill Switches with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of kill switches | Critical journey completes without error |
| Failure injection | Dependency or data failure during kill switches | Fails gracefully with a clear state |
| Load | Kill Switches under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for kill switches | No unauthorized access or injection |
| Accessibility | State and messaging affected by kill switches | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after kill switches fails | Service or data restored within objective |

### PR-044.6 Operational detection

<a id="pr-044-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Cannot disable a runaway feature
- Switch is hard to find during an incident
- Disabling breaks dependent flows

For kill switches, the first signal is usually cannot disable a runaway feature. Pair the signal with a threshold, an owner, and a response.

### PR-044.7 Rollout

<a id="pr-044-7-rollout"></a>

**Recommended approach.** Add switches to AI, payments, and expensive background jobs first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-044.8 SLO and alerting

<a id="pr-044-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Mitigation time for a critical feature | Under 2 minutes | Breach sustained for one window | Site reliability engineer |

Set the measurement window for mitigation time for a critical feature and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-044.9 Compliance mapping

<a id="pr-044-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-044.10 Anti-patterns

<a id="pr-044-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-044.11 Related controls

<a id="pr-044-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-043 | Production control | Feature Flags |
| PR-045 | Production control | Circuit Breakers |
| PR-037 | Production control | Alerts |

### PR-044.12 Reviewer questions

<a id="pr-044-12-reviewer-questions"></a>

- What user or business failure does kill switches prevent?
- How would we know within one hour that kill switches is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does kill switches interact with the related controls?
- What evidence would convince you the control is working?

### PR-044.13 Definition of done

<a id="pr-044-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-044.14 Documentation excerpt

<a id="pr-044-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-044
  name: Kill Switches
  category: Reliability & System Management
  priority: P1
  owner: Site reliability engineer
  effort: S
  slo: Mitigation time for a critical feature: Under 2 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-043, PR-045, PR-037
```

### PR-044.15 Worked failure story

<a id="pr-044-15-worked-failure-story"></a>

A team ships without kill switches. For weeks the gap is invisible. Then cannot disable a runaway feature, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that kill switches was not a first-class requirement with an owner, a test, and a signal.

### PR-044.16 Ownership by role

<a id="pr-044-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-044.17 Platform notes

<a id="pr-044-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-044.18 Audit evidence checklist

<a id="pr-044-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-044.19 Maturity model

<a id="pr-044-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-044.20 Implementation variants

<a id="pr-044-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-044.21 Common questions

<a id="pr-044-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For kill switches, that means passing the verification "Flip the switch and confirm the feature disables immediately." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Cannot disable a runaway feature. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-044.22 Rollback and recovery

<a id="pr-044-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-044.23 Metrics interpretation

<a id="pr-044-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-044.24 Teaching note

<a id="pr-044-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-044.25 Documentation links

<a id="pr-044-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-044.ts
  test: https://github.com/org/repo/blob/main/tests/pr-044.test.ts
  dashboard: https://grafana.example.com/d/pr-044
  runbook: https://runbooks.example.com/pr-044
```

### PR-044.26 Maintenance

<a id="pr-044-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-045 - Circuit Breakers

<a id="pr-045"></a>

| Field | Value |
| --- | --- |
| ID | PR-045 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | reliability, performance, safety |
| Order in volume | 45 of 103 |

> **Control summary**
>
> Temporarily stop calling a broken third-party service so the application fails fast instead of waiting.

### PR-045.1 Why this control exists

<a id="pr-045-1-why-this-control-exists"></a>

A slow or down dependency consumes connections and workers across the whole application. Circuit breakers contain the failure and allow partial service to continue.

The absence of this control usually appears first as a symptom: Dependency outage takes down the app. The underlying cause is typically: No circuit breaker. The cost is usually paid by users before it becomes visible to the team.

### PR-045.2 Failure modes

<a id="pr-045-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Dependency outage takes down the app | No circuit breaker | Add one. |
| Breaker never closes | Reset timeout is too long | Tune the timeout. |
| Fallback hides the outage | No alerting on breaker state | Alert when the breaker opens. |

### PR-045.3 Implementation

<a id="pr-045-3-implementation"></a>

1. **Identify dependencies whose failure degrades the whole system.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Implement a circuit breaker with failure thresholds.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Provide a fallback response where possible.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test in staging by stopping the dependency.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor breaker state changes.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const breaker = new CircuitBreaker({ failureThreshold: 5, resetTimeout: 30_000 });

async function getPrice(id: string) {
  return breaker.fire(() => pricingApi.get(id), () => getCachedPrice(id));
}
```

### PR-045.4 Verification

<a id="pr-045-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Stop the dependency and confirm the breaker opens.
- [ ] Confirm the fallback is served.
- [ ] Check that the breaker closes after recovery.

### PR-045.5 Test matrix

<a id="pr-045-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for circuit breakers | Edge cases covered and deterministic |
| Integration | Circuit Breakers with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of circuit breakers | Critical journey completes without error |
| Failure injection | Dependency or data failure during circuit breakers | Fails gracefully with a clear state |
| Load | Circuit Breakers under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for circuit breakers | No unauthorized access or injection |
| Accessibility | State and messaging affected by circuit breakers | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after circuit breakers fails | Service or data restored within objective |

### PR-045.6 Operational detection

<a id="pr-045-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Dependency outage takes down the app
- Breaker never closes
- Fallback hides the outage

For circuit breakers, the first signal is usually dependency outage takes down the app. Pair the signal with a threshold, an owner, and a response.

### PR-045.7 Rollout

<a id="pr-045-7-rollout"></a>

**Recommended approach.** Add breakers to payment, auth, and AI providers first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-045.8 SLO and alerting

<a id="pr-045-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Time to open a failing dependency | Under 1 minute | Breach sustained for one window | Backend engineer |

Set the measurement window for time to open a failing dependency and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-045.9 Compliance mapping

<a id="pr-045-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-045.10 Anti-patterns

<a id="pr-045-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-045.11 Related controls

<a id="pr-045-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-044 | Production control | Kill Switches |
| PR-046 | Production control | Fallbacks |

### PR-045.12 Reviewer questions

<a id="pr-045-12-reviewer-questions"></a>

- What user or business failure does circuit breakers prevent?
- How would we know within one hour that circuit breakers is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does circuit breakers interact with the related controls?
- What evidence would convince you the control is working?

### PR-045.13 Definition of done

<a id="pr-045-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-045.14 Documentation excerpt

<a id="pr-045-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-045
  name: Circuit Breakers
  category: Reliability & System Management
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Time to open a failing dependency: Under 1 minute
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-020, PR-044, PR-046
```

### PR-045.15 Worked failure story

<a id="pr-045-15-worked-failure-story"></a>

A team ships without circuit breakers. For weeks the gap is invisible. Then dependency outage takes down the app, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that circuit breakers was not a first-class requirement with an owner, a test, and a signal.

### PR-045.16 Ownership by role

<a id="pr-045-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-045.17 Platform notes

<a id="pr-045-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-045.18 Audit evidence checklist

<a id="pr-045-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-045.19 Maturity model

<a id="pr-045-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-045.20 Implementation variants

<a id="pr-045-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-045.21 Common questions

<a id="pr-045-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For circuit breakers, that means passing the verification "Stop the dependency and confirm the breaker opens." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Dependency outage takes down the app. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-045.22 Rollback and recovery

<a id="pr-045-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-045.23 Metrics interpretation

<a id="pr-045-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-045.24 Teaching note

<a id="pr-045-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-045.25 Documentation links

<a id="pr-045-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-045.ts
  test: https://github.com/org/repo/blob/main/tests/pr-045.test.ts
  dashboard: https://grafana.example.com/d/pr-045
  runbook: https://runbooks.example.com/pr-045
```

### PR-045.26 Maintenance

<a id="pr-045-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-046 - Fallbacks

<a id="pr-046"></a>

| Field | Value |
| --- | --- |
| ID | PR-046 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | reliability, performance, trust |
| Order in volume | 46 of 103 |

> **Control summary**
>
> Serve cached or default data when a live service fails so users can still use core parts of the application.

### PR-046.1 Why this control exists

<a id="pr-046-1-why-this-control-exists"></a>

Graceful degradation preserves the most important functionality during partial failure. A page with stale recommendations is better than a blank page.

The absence of this control usually appears first as a symptom: Blank page during partial outage. The underlying cause is typically: No fallback. The cost is usually paid by users before it becomes visible to the team.

### PR-046.2 Failure modes

<a id="pr-046-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Blank page during partial outage | No fallback | Serve cached or default content. |
| Stale fallback is misleading | No freshness label | Label cached content. |
| Core action depends on a non-critical service | Coupling is too tight | Decouple the critical path. |

### PR-046.3 Implementation

<a id="pr-046-3-implementation"></a>

1. **Identify non-critical features.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Define fallback content or behavior.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Serve cached data with a freshness label.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Hide features that cannot work.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with dependencies disabled.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
try {
  return await recommendations.get(userId);
} catch {
  return cachedRecommendations.get(userId) ?? popularItems;
}
```

### PR-046.4 Verification

<a id="pr-046-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Disable the dependency and confirm the page still renders.
- [ ] Confirm fallback content is labeled if stale.
- [ ] Check that core actions remain available.

### PR-046.5 Test matrix

<a id="pr-046-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for fallbacks | Edge cases covered and deterministic |
| Integration | Fallbacks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of fallbacks | Critical journey completes without error |
| Failure injection | Dependency or data failure during fallbacks | Fails gracefully with a clear state |
| Load | Fallbacks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for fallbacks | No unauthorized access or injection |
| Accessibility | State and messaging affected by fallbacks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after fallbacks fails | Service or data restored within objective |

### PR-046.6 Operational detection

<a id="pr-046-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Blank page during partial outage
- Stale fallback is misleading
- Core action depends on a non-critical service

For fallbacks, the first signal is usually blank page during partial outage. Pair the signal with a threshold, an owner, and a response.

### PR-046.7 Rollout

<a id="pr-046-7-rollout"></a>

**Recommended approach.** Map critical versus non-critical dependencies first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-046.8 SLO and alerting

<a id="pr-046-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Availability during dependency failure | Above 99% for core journeys | Breach sustained for one window | Backend engineer |

Set the measurement window for availability during dependency failure and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-046.9 Compliance mapping

<a id="pr-046-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-046.10 Anti-patterns

<a id="pr-046-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-046.11 Related controls

<a id="pr-046-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-045 | Production control | Circuit Breakers |
| PR-016 | Production control | Caching |
| STATE-31 | UI state | Old Data State |

### PR-046.12 Reviewer questions

<a id="pr-046-12-reviewer-questions"></a>

- What user or business failure does fallbacks prevent?
- How would we know within one hour that fallbacks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does fallbacks interact with the related controls?
- What evidence would convince you the control is working?

### PR-046.13 Definition of done

<a id="pr-046-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-046.14 Documentation excerpt

<a id="pr-046-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-046
  name: Fallbacks
  category: Reliability & System Management
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Availability during dependency failure: Above 99% for core journeys
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-045, PR-016, STATE-31
```

### PR-046.15 Worked failure story

<a id="pr-046-15-worked-failure-story"></a>

A team ships without fallbacks. For weeks the gap is invisible. Then blank page during partial outage, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that fallbacks was not a first-class requirement with an owner, a test, and a signal.

### PR-046.16 Ownership by role

<a id="pr-046-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-046.17 Platform notes

<a id="pr-046-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-046.18 Audit evidence checklist

<a id="pr-046-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-046.19 Maturity model

<a id="pr-046-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-046.20 Implementation variants

<a id="pr-046-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-046.21 Common questions

<a id="pr-046-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For fallbacks, that means passing the verification "Disable the dependency and confirm the page still renders." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Blank page during partial outage. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-046.22 Rollback and recovery

<a id="pr-046-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-046.23 Metrics interpretation

<a id="pr-046-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-046.24 Teaching note

<a id="pr-046-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-046.25 Documentation links

<a id="pr-046-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-046.ts
  test: https://github.com/org/repo/blob/main/tests/pr-046.test.ts
  dashboard: https://grafana.example.com/d/pr-046
  runbook: https://runbooks.example.com/pr-046
```

### PR-046.26 Maintenance

<a id="pr-046-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-047 - Postmortems

<a id="pr-047"></a>

| Field | Value |
| --- | --- |
| ID | PR-047 |
| Category | Reliability & System Management |
| Priority | P2 |
| Effort | M |
| Primary owner | Engineering manager |
| Tags | process, reliability, observability |
| Order in volume | 47 of 103 |

> **Control summary**
>
> Write a blameless summary after every outage explaining what happened and how to prevent it next time.

### PR-047.1 Why this control exists

<a id="pr-047-1-why-this-control-exists"></a>

Without structured learning, incidents repeat. Blameless postmortems surface systemic causes rather than individual mistakes and create an actionable record.

The absence of this control usually appears first as a symptom: Incidents repeat. The underlying cause is typically: No postmortem or no follow-up. The cost is usually paid by users before it becomes visible to the team.

### PR-047.2 Failure modes

<a id="pr-047-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Incidents repeat | No postmortem or no follow-up | Assign and track action items. |
| Blame dominates the review | Culture is punitive | Use blameless language and focus on systems. |
| Action items are vague | No owners or dates | Make them specific and tracked. |

### PR-047.3 Implementation

<a id="pr-047-3-implementation"></a>

1. **Schedule a review within a few days of the incident.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Reconstruct the timeline from logs and alerts.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Identify contributing factors without blame.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Assign concrete preventive actions with owners.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Share the summary broadly.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```markdown
## Incident summary
- **Duration:** 42 minutes
- **Impact:** 12% of checkouts failed
- **Trigger:** expired payment API credential
- **Detection:** external monitor at 14:02
- **Resolution:** credential rotated at 14:31
- **Action items:** automated expiry alerts, runbook update, credential rotation drill
```

### PR-047.4 Verification

<a id="pr-047-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the timeline matches logs.
- [ ] Confirm each action item has an owner and date.
- [ ] Check that the review was shared with the team.

### PR-047.5 Test matrix

<a id="pr-047-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for postmortems | Edge cases covered and deterministic |
| Integration | Postmortems with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of postmortems | Critical journey completes without error |
| Failure injection | Dependency or data failure during postmortems | Fails gracefully with a clear state |
| Load | Postmortems under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for postmortems | No unauthorized access or injection |
| Accessibility | State and messaging affected by postmortems | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after postmortems fails | Service or data restored within objective |

### PR-047.6 Operational detection

<a id="pr-047-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Incidents repeat
- Blame dominates the review
- Action items are vague

For postmortems, the first signal is usually incidents repeat. Pair the signal with a threshold, an owner, and a response.

### PR-047.7 Rollout

<a id="pr-047-7-rollout"></a>

**Recommended approach.** Start with P0 incidents, then expand to significant near-misses.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-047.8 SLO and alerting

<a id="pr-047-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Postmortem completion | 100% of P0 incidents | Breach sustained for one window | Engineering manager |

Set the measurement window for postmortem completion and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-047.9 Compliance mapping

<a id="pr-047-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-047.10 Anti-patterns

<a id="pr-047-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-047.11 Related controls

<a id="pr-047-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-037 | Production control | Alerts |
| PR-047 | Production control | Postmortems |
| PR-103 | Production control | Disaster Recovery Drills |

### PR-047.12 Reviewer questions

<a id="pr-047-12-reviewer-questions"></a>

- What user or business failure does postmortems prevent?
- How would we know within one hour that postmortems is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does postmortems interact with the related controls?
- What evidence would convince you the control is working?

### PR-047.13 Definition of done

<a id="pr-047-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-047.14 Documentation excerpt

<a id="pr-047-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-047
  name: Postmortems
  category: Reliability & System Management
  priority: P2
  owner: Engineering manager
  effort: M
  slo: Postmortem completion: 100% of P0 incidents
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-037, PR-047, PR-103
```

### PR-047.15 Worked failure story

<a id="pr-047-15-worked-failure-story"></a>

A team ships without postmortems. For weeks the gap is invisible. Then incidents repeat, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that postmortems was not a first-class requirement with an owner, a test, and a signal.

### PR-047.16 Ownership by role

<a id="pr-047-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-047.17 Platform notes

<a id="pr-047-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-047.18 Audit evidence checklist

<a id="pr-047-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-047.19 Maturity model

<a id="pr-047-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-047.20 Implementation variants

<a id="pr-047-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-047.21 Common questions

<a id="pr-047-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For postmortems, that means passing the verification "Confirm the timeline matches logs." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Incidents repeat. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-047.22 Rollback and recovery

<a id="pr-047-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-047.23 Metrics interpretation

<a id="pr-047-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-047.24 Teaching note

<a id="pr-047-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-047.25 Documentation links

<a id="pr-047-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-047.ts
  test: https://github.com/org/repo/blob/main/tests/pr-047.test.ts
  dashboard: https://grafana.example.com/d/pr-047
  runbook: https://runbooks.example.com/pr-047
```

### PR-047.26 Maintenance

<a id="pr-047-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-063 - Git Branches

<a id="pr-063"></a>

| Field | Value |
| --- | --- |
| ID | PR-063 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | S |
| Primary owner | Engineering manager |
| Tags | process, security |
| Order in volume | 63 of 103 |

> **Control summary**
>
> Protect the main branch and build features in separate branches to keep production code clean.

### PR-063.1 Why this control exists

<a id="pr-063-1-why-this-control-exists"></a>

Direct commits to main bypass review and can break production. Branch protection creates a predictable, auditable path from change to release.

The absence of this control usually appears first as a symptom: Broken main branch. The underlying cause is typically: Direct pushes allowed. The cost is usually paid by users before it becomes visible to the team.

### PR-063.2 Failure modes

<a id="pr-063-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Broken main branch | Direct pushes allowed | Protect the branch. |
| Review is bypassed | Admins are exempt | Enforce protection for admins where feasible. |
| Long-lived branches diverge | No merge cadence | Use short-lived branches and frequent merges. |

### PR-063.3 Implementation

<a id="pr-063-3-implementation"></a>

1. **Protect main and require pull requests.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Require passing checks before merge.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use short-lived feature branches.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Enforce a branch naming convention.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Clean up stale branches.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
branch_protection:
  branch: main
  required_pull_request_reviews: 1
  required_status_checks: ['lint', 'test', 'build']
  enforce_admins: false
  allow_force_pushes: false
```

### PR-063.4 Verification

<a id="pr-063-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Attempt a direct push to main and confirm rejection.
- [ ] Confirm merges require a review and passing checks.
- [ ] Check that force pushes are blocked.

### PR-063.5 Test matrix

<a id="pr-063-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for git branches | Edge cases covered and deterministic |
| Integration | Git Branches with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of git branches | Critical journey completes without error |
| Failure injection | Dependency or data failure during git branches | Fails gracefully with a clear state |
| Load | Git Branches under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for git branches | No unauthorized access or injection |
| Accessibility | State and messaging affected by git branches | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after git branches fails | Service or data restored within objective |

### PR-063.6 Operational detection

<a id="pr-063-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Broken main branch
- Review is bypassed
- Long-lived branches diverge

For git branches, the first signal is usually broken main branch. Pair the signal with a threshold, an owner, and a response.

### PR-063.7 Rollout

<a id="pr-063-7-rollout"></a>

**Recommended approach.** Protect main first, then extend to release branches.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-063.8 SLO and alerting

<a id="pr-063-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Direct pushes to main | Zero | Breach sustained for one window | Engineering manager |

Set the measurement window for direct pushes to main and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-063.9 Compliance mapping

<a id="pr-063-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-063.10 Anti-patterns

<a id="pr-063-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-063.11 Related controls

<a id="pr-063-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-064 | Production control | Code Review |
| PR-065 | Production control | Tests |
| PR-066 | Production control | CI/CD |

### PR-063.12 Reviewer questions

<a id="pr-063-12-reviewer-questions"></a>

- What user or business failure does git branches prevent?
- How would we know within one hour that git branches is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does git branches interact with the related controls?
- What evidence would convince you the control is working?

### PR-063.13 Definition of done

<a id="pr-063-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-063.14 Documentation excerpt

<a id="pr-063-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-063
  name: Git Branches
  category: Deployment & Development Workflow
  priority: P1
  owner: Engineering manager
  effort: S
  slo: Direct pushes to main: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-064, PR-065, PR-066
```

### PR-063.15 Worked failure story

<a id="pr-063-15-worked-failure-story"></a>

A team ships without git branches. For weeks the gap is invisible. Then broken main branch, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that git branches was not a first-class requirement with an owner, a test, and a signal.

### PR-063.16 Ownership by role

<a id="pr-063-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-063.17 Platform notes

<a id="pr-063-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-063.18 Audit evidence checklist

<a id="pr-063-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-063.19 Maturity model

<a id="pr-063-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-063.20 Implementation variants

<a id="pr-063-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-063.21 Common questions

<a id="pr-063-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For git branches, that means passing the verification "Attempt a direct push to main and confirm rejection." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Broken main branch. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-063.22 Rollback and recovery

<a id="pr-063-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-063.23 Metrics interpretation

<a id="pr-063-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-063.24 Teaching note

<a id="pr-063-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-063.25 Documentation links

<a id="pr-063-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-063.ts
  test: https://github.com/org/repo/blob/main/tests/pr-063.test.ts
  dashboard: https://grafana.example.com/d/pr-063
  runbook: https://runbooks.example.com/pr-063
```

### PR-063.26 Maintenance

<a id="pr-063-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-064 - Code Review

<a id="pr-064"></a>

| Field | Value |
| --- | --- |
| ID | PR-064 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | S |
| Primary owner | Engineering manager |
| Tags | process, security, quality |
| Order in volume | 64 of 103 |

> **Control summary**
>
> Have another developer review pull requests before merging to catch bugs and logic mistakes early.

### PR-064.1 Why this control exists

<a id="pr-064-1-why-this-control-exists"></a>

Review catches defects that automated tests miss, spreads knowledge, and enforces consistency. It also creates a second pair of eyes on security-sensitive changes.

The absence of this control usually appears first as a symptom: Bugs reach production. The underlying cause is typically: Reviews are rubber-stamped. The cost is usually paid by users before it becomes visible to the team.

### PR-064.2 Failure modes

<a id="pr-064-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Bugs reach production | Reviews are rubber-stamped | Set clear criteria and require substantive review. |
| Reviews take days | Large pull requests | Keep changes small. |
| Knowledge silos | Same reviewer always | Rotate reviewers. |

### PR-064.3 Implementation

<a id="pr-064-3-implementation"></a>

1. **Require at least one approval.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Define review criteria and a checklist.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Keep pull requests small.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Review within one business day.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Use automated checks to reduce review burden.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```markdown
## Review checklist
- [ ] Business logic matches the stated requirement
- [ ] Error and edge cases handled
- [ ] No secrets or sensitive data
- [ ] Tests cover the new behavior
- [ ] Accessible markup and labels
- [ ] Logging and metrics added
- [ ] Documentation updated
```

### PR-064.4 Verification

<a id="pr-064-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm merges require approval.
- [ ] Check that review comments are resolved before merge.
- [ ] Measure review turnaround time.

### PR-064.5 Test matrix

<a id="pr-064-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for code review | Edge cases covered and deterministic |
| Integration | Code Review with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of code review | Critical journey completes without error |
| Failure injection | Dependency or data failure during code review | Fails gracefully with a clear state |
| Load | Code Review under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for code review | No unauthorized access or injection |
| Accessibility | State and messaging affected by code review | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after code review fails | Service or data restored within objective |

### PR-064.6 Operational detection

<a id="pr-064-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Bugs reach production
- Reviews take days
- Knowledge silos

For code review, the first signal is usually bugs reach production. Pair the signal with a threshold, an owner, and a response.

### PR-064.7 Rollout

<a id="pr-064-7-rollout"></a>

**Recommended approach.** Start with a lightweight checklist and one required approval.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-064.8 SLO and alerting

<a id="pr-064-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Review turnaround | Under 24 hours | Breach sustained for one window | Engineering manager |

Set the measurement window for review turnaround and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-064.9 Compliance mapping

<a id="pr-064-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-064.10 Anti-patterns

<a id="pr-064-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-064.11 Related controls

<a id="pr-064-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-063 | Production control | Git Branches |
| PR-065 | Production control | Tests |
| PR-065 | Production control | Tests |

### PR-064.12 Reviewer questions

<a id="pr-064-12-reviewer-questions"></a>

- What user or business failure does code review prevent?
- How would we know within one hour that code review is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does code review interact with the related controls?
- What evidence would convince you the control is working?

### PR-064.13 Definition of done

<a id="pr-064-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-064.14 Documentation excerpt

<a id="pr-064-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-064
  name: Code Review
  category: Deployment & Development Workflow
  priority: P1
  owner: Engineering manager
  effort: S
  slo: Review turnaround: Under 24 hours
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-063, PR-065, PR-065
```

### PR-064.15 Worked failure story

<a id="pr-064-15-worked-failure-story"></a>

A team ships without code review. For weeks the gap is invisible. Then bugs reach production, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that code review was not a first-class requirement with an owner, a test, and a signal.

### PR-064.16 Ownership by role

<a id="pr-064-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-064.17 Platform notes

<a id="pr-064-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-064.18 Audit evidence checklist

<a id="pr-064-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-064.19 Maturity model

<a id="pr-064-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-064.20 Implementation variants

<a id="pr-064-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-064.21 Common questions

<a id="pr-064-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For code review, that means passing the verification "Confirm merges require approval." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Bugs reach production. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-064.22 Rollback and recovery

<a id="pr-064-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-064.23 Metrics interpretation

<a id="pr-064-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-064.24 Teaching note

<a id="pr-064-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-064.25 Documentation links

<a id="pr-064-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-064.ts
  test: https://github.com/org/repo/blob/main/tests/pr-064.test.ts
  dashboard: https://grafana.example.com/d/pr-064
  runbook: https://runbooks.example.com/pr-064
```

### PR-064.26 Maintenance

<a id="pr-064-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-065 - Tests

<a id="pr-065"></a>

| Field | Value |
| --- | --- |
| ID | PR-065 |
| Category | Deployment & Development Workflow |
| Priority | P0 |
| Effort | L |
| Primary owner | QA engineer |
| Tags | quality, process, reliability |
| Order in volume | 65 of 103 |

> **Control summary**
>
> Write automated unit and integration tests covering critical flows such as signup, checkout, and authentication.

### PR-065.1 Why this control exists

<a id="pr-065-1-why-this-control-exists"></a>

Critical paths break silently as the codebase changes. Automated tests catch regressions before users do and make refactoring safe.

The absence of this control usually appears first as a symptom: Regression reaches production. The underlying cause is typically: No test for the changed path. The cost is usually paid by users before it becomes visible to the team.

### PR-065.2 Failure modes

<a id="pr-065-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Regression reaches production | No test for the changed path | Add tests before changing critical logic. |
| Tests are flaky | Timing or shared state | Isolate state and avoid sleeps. |
| Coverage is high but shallow | Tests assert implementation details | Test behavior, not internals. |

### PR-065.3 Implementation

<a id="pr-065-3-implementation"></a>

1. **Identify critical user journeys.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Write unit tests for business logic.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Add integration tests for API contracts.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add end-to-end tests for critical flows.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Measure coverage and defect escape rate.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
test('checkout charges the correct total', async () => {
  const cart = await createCart([{ sku: 'A', qty: 2, price: 500 }]);
  const result = await checkout(cart.id, user.id);
  expect(result.total).toBe(1000);
  expect(await payments.findByOrder(result.orderId)).toHaveLength(1);
});
```

### PR-065.4 Verification

<a id="pr-065-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm critical flows fail when behavior changes.
- [ ] Check that tests run in CI on every pull request.
- [ ] Measure defect escape rate.

### PR-065.5 Test matrix

<a id="pr-065-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for tests | Edge cases covered and deterministic |
| Integration | Tests with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of tests | Critical journey completes without error |
| Failure injection | Dependency or data failure during tests | Fails gracefully with a clear state |
| Load | Tests under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for tests | No unauthorized access or injection |
| Accessibility | State and messaging affected by tests | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after tests fails | Service or data restored within objective |

### PR-065.6 Operational detection

<a id="pr-065-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Regression reaches production
- Tests are flaky
- Coverage is high but shallow

For tests, the first signal is usually regression reaches production. Pair the signal with a threshold, an owner, and a response.

### PR-065.7 Rollout

<a id="pr-065-7-rollout"></a>

**Recommended approach.** Start with the highest-risk journey, then expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-065.8 SLO and alerting

<a id="pr-065-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Critical path coverage | 100% of signup, checkout, and auth | Breach sustained for one window | QA engineer |

Set the measurement window for critical path coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-065.9 Compliance mapping

<a id="pr-065-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-065.10 Anti-patterns

<a id="pr-065-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-065.11 Related controls

<a id="pr-065-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-066 | Production control | CI/CD |
| PR-067 | Production control | Staging |
| PR-020 | Production control | Timeouts |

### PR-065.12 Reviewer questions

<a id="pr-065-12-reviewer-questions"></a>

- What user or business failure does tests prevent?
- How would we know within one hour that tests is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does tests interact with the related controls?
- What evidence would convince you the control is working?

### PR-065.13 Definition of done

<a id="pr-065-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-065.14 Documentation excerpt

<a id="pr-065-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-065
  name: Tests
  category: Deployment & Development Workflow
  priority: P0
  owner: QA engineer
  effort: L
  slo: Critical path coverage: 100% of signup, checkout, and auth
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-066, PR-067, PR-020
```

### PR-065.15 Worked failure story

<a id="pr-065-15-worked-failure-story"></a>

A team ships without tests. For weeks the gap is invisible. Then regression reaches production, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that tests was not a first-class requirement with an owner, a test, and a signal.

### PR-065.16 Ownership by role

<a id="pr-065-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-065.17 Platform notes

<a id="pr-065-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-065.18 Audit evidence checklist

<a id="pr-065-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-065.19 Maturity model

<a id="pr-065-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-065.20 Implementation variants

<a id="pr-065-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-065.21 Common questions

<a id="pr-065-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For tests, that means passing the verification "Confirm critical flows fail when behavior changes." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Regression reaches production. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-065.22 Rollback and recovery

<a id="pr-065-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-065.23 Metrics interpretation

<a id="pr-065-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-065.24 Teaching note

<a id="pr-065-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-065.25 Documentation links

<a id="pr-065-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-065.ts
  test: https://github.com/org/repo/blob/main/tests/pr-065.test.ts
  dashboard: https://grafana.example.com/d/pr-065
  runbook: https://runbooks.example.com/pr-065
```

### PR-065.26 Maintenance

<a id="pr-065-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

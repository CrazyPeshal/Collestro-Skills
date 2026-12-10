# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 3 of 8)

## PR-035 - Structured Logs

<a id="pr-035"></a>

| Field | Value |
| --- | --- |
| ID | PR-035 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | observability, reliability |
| Order in volume | 35 of 103 |

> **Control summary**
>
> Write clean JSON logs with user and request IDs so you can search and debug issues fast.

### PR-035.1 Why this control exists

<a id="pr-035-1-why-this-control-exists"></a>

Unstructured text logs are hard to search, correlate, and alert on. Structured logs turn debugging from grep archaeology into queryable investigation.

The absence of this control usually appears first as a symptom: Cannot correlate a failure across services. The underlying cause is typically: No shared request ID. The cost is usually paid by users before it becomes visible to the team.

### PR-035.2 Failure modes

<a id="pr-035-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Cannot correlate a failure across services | No shared request ID | Propagate a request ID. |
| Logs contain passwords | No scrubbing | Scrub sensitive fields. |
| Log volume is unmanageable | No level policy | Set levels and sampling. |

### PR-035.3 Implementation

<a id="pr-035-3-implementation"></a>

1. **Adopt a structured logging library.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Include timestamp, level, service, request ID, and user ID where appropriate.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Scrub secrets and personal data.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Ship logs to a central system.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Create saved queries for common failures.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
logger.info('payment.completed', {
  requestId: ctx.requestId,
  userId: ctx.userId,
  amount: payment.amount,
  durationMs: Date.now() - start,
});
```

### PR-035.4 Verification

<a id="pr-035-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm logs are valid JSON and searchable by request ID.
- [ ] Trace one request across frontend, backend, and database.
- [ ] Confirm no secrets or passwords appear in logs.

### PR-035.5 Test matrix

<a id="pr-035-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for structured logs | Edge cases covered and deterministic |
| Integration | Structured Logs with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of structured logs | Critical journey completes without error |
| Failure injection | Dependency or data failure during structured logs | Fails gracefully with a clear state |
| Load | Structured Logs under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for structured logs | No unauthorized access or injection |
| Accessibility | State and messaging affected by structured logs | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after structured logs fails | Service or data restored within objective |

### PR-035.6 Operational detection

<a id="pr-035-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Cannot correlate a failure across services
- Logs contain passwords
- Log volume is unmanageable

For structured logs, the first signal is usually cannot correlate a failure across services. Pair the signal with a threshold, an owner, and a response.

### PR-035.7 Rollout

<a id="pr-035-7-rollout"></a>

**Recommended approach.** Add request IDs first, then structured fields, then central shipping.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-035.8 SLO and alerting

<a id="pr-035-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Log coverage | 100% of services | Breach sustained for one window | Site reliability engineer |

Set the measurement window for log coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-035.9 Compliance mapping

<a id="pr-035-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-035.10 Anti-patterns

<a id="pr-035-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-035.11 Related controls

<a id="pr-035-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-036 | Production control | Uptime Monitoring |
| PR-037 | Production control | Alerts |

### PR-035.12 Reviewer questions

<a id="pr-035-12-reviewer-questions"></a>

- What user or business failure does structured logs prevent?
- How would we know within one hour that structured logs is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does structured logs interact with the related controls?
- What evidence would convince you the control is working?

### PR-035.13 Definition of done

<a id="pr-035-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-035.14 Documentation excerpt

<a id="pr-035-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-035
  name: Structured Logs
  category: Performance & Infrastructure
  priority: P1
  owner: Site reliability engineer
  effort: S
  slo: Log coverage: 100% of services
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-034, PR-036, PR-037
```

### PR-035.15 Worked failure story

<a id="pr-035-15-worked-failure-story"></a>

A team ships without structured logs. For weeks the gap is invisible. Then cannot correlate a failure across services, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that structured logs was not a first-class requirement with an owner, a test, and a signal.

### PR-035.16 Ownership by role

<a id="pr-035-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-035.17 Platform notes

<a id="pr-035-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-035.18 Audit evidence checklist

<a id="pr-035-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-035.19 Maturity model

<a id="pr-035-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-035.20 Implementation variants

<a id="pr-035-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-035.21 Common questions

<a id="pr-035-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For structured logs, that means passing the verification "Confirm logs are valid JSON and searchable by request ID." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Cannot correlate a failure across services. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-035.22 Rollback and recovery

<a id="pr-035-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-035.23 Metrics interpretation

<a id="pr-035-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-035.24 Teaching note

<a id="pr-035-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-035.25 Documentation links

<a id="pr-035-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-035.ts
  test: https://github.com/org/repo/blob/main/tests/pr-035.test.ts
  dashboard: https://grafana.example.com/d/pr-035
  runbook: https://runbooks.example.com/pr-035
```

### PR-035.26 Maintenance

<a id="pr-035-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-036 - Uptime Monitoring

<a id="pr-036"></a>

| Field | Value |
| --- | --- |
| ID | PR-036 |
| Category | Performance & Infrastructure |
| Priority | P0 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | observability, reliability, process |
| Order in volume | 36 of 103 |

> **Control summary**
>
> Ping the application every minute from outside servers so you know immediately if the site goes offline.

### PR-036.1 Why this control exists

<a id="pr-036-1-why-this-control-exists"></a>

Internal checks can succeed while the site is unreachable to users. External monitoring measures what users experience and catches DNS, certificate, and network failures.

The absence of this control usually appears first as a symptom: Outage discovered by customers. The underlying cause is typically: No external monitoring. The cost is usually paid by users before it becomes visible to the team.

### PR-036.2 Failure modes

<a id="pr-036-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Outage discovered by customers | No external monitoring | Add external checks. |
| Alert fatigue | Too many low-value checks | Reduce to critical journeys. |
| Alerts delivered but ignored | No escalation policy | Configure escalation. |

### PR-036.3 Implementation

<a id="pr-036-3-implementation"></a>

1. **Define the critical endpoints to monitor.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Configure checks from multiple regions.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Set alert thresholds and escalation.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Monitor certificate expiry.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test alert delivery.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
monitors:
  - name: website-home
    url: https://example.com
    interval: 60s
    regions: [us-east, eu-west, ap-south]
    alert_after: 2
    notify: [pagerduty, email]
```

### PR-036.4 Verification

<a id="pr-036-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Stop the service in staging and confirm the alert fires.
- [ ] Confirm the alert reaches the on-call person.
- [ ] Check that certificate expiry alerts are configured.

### PR-036.5 Test matrix

<a id="pr-036-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for uptime monitoring | Edge cases covered and deterministic |
| Integration | Uptime Monitoring with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of uptime monitoring | Critical journey completes without error |
| Failure injection | Dependency or data failure during uptime monitoring | Fails gracefully with a clear state |
| Load | Uptime Monitoring under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for uptime monitoring | No unauthorized access or injection |
| Accessibility | State and messaging affected by uptime monitoring | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after uptime monitoring fails | Service or data restored within objective |

### PR-036.6 Operational detection

<a id="pr-036-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Outage discovered by customers
- Alert fatigue
- Alerts delivered but ignored

For uptime monitoring, the first signal is usually outage discovered by customers. Pair the signal with a threshold, an owner, and a response.

### PR-036.7 Rollout

<a id="pr-036-7-rollout"></a>

**Recommended approach.** Start with the homepage and checkout, then add critical APIs.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-036.8 SLO and alerting

<a id="pr-036-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Detection time for a full outage | Under 5 minutes | Breach sustained for one window | Site reliability engineer |

Set the measurement window for detection time for a full outage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-036.9 Compliance mapping

<a id="pr-036-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-036.10 Anti-patterns

<a id="pr-036-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-036.11 Related controls

<a id="pr-036-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-037 | Production control | Alerts |
| PR-038 | Production control | Health Checks |
| PR-041 | Production control | Status Page |

### PR-036.12 Reviewer questions

<a id="pr-036-12-reviewer-questions"></a>

- What user or business failure does uptime monitoring prevent?
- How would we know within one hour that uptime monitoring is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does uptime monitoring interact with the related controls?
- What evidence would convince you the control is working?

### PR-036.13 Definition of done

<a id="pr-036-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-036.14 Documentation excerpt

<a id="pr-036-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-036
  name: Uptime Monitoring
  category: Performance & Infrastructure
  priority: P0
  owner: Site reliability engineer
  effort: S
  slo: Detection time for a full outage: Under 5 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-037, PR-038, PR-041
```

### PR-036.15 Worked failure story

<a id="pr-036-15-worked-failure-story"></a>

A team ships without uptime monitoring. For weeks the gap is invisible. Then outage discovered by customers, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that uptime monitoring was not a first-class requirement with an owner, a test, and a signal.

### PR-036.16 Ownership by role

<a id="pr-036-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-036.17 Platform notes

<a id="pr-036-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-036.18 Audit evidence checklist

<a id="pr-036-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-036.19 Maturity model

<a id="pr-036-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-036.20 Implementation variants

<a id="pr-036-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-036.21 Common questions

<a id="pr-036-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For uptime monitoring, that means passing the verification "Stop the service in staging and confirm the alert fires." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Outage discovered by customers. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-036.22 Rollback and recovery

<a id="pr-036-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-036.23 Metrics interpretation

<a id="pr-036-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-036.24 Teaching note

<a id="pr-036-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-036.25 Documentation links

<a id="pr-036-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-036.ts
  test: https://github.com/org/repo/blob/main/tests/pr-036.test.ts
  dashboard: https://grafana.example.com/d/pr-036
  runbook: https://runbooks.example.com/pr-036
```

### PR-036.26 Maintenance

<a id="pr-036-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-037 - Alerts

<a id="pr-037"></a>

| Field | Value |
| --- | --- |
| ID | PR-037 |
| Category | Reliability & System Management |
| Priority | P0 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | observability, reliability, process |
| Order in volume | 37 of 103 |

> **Control summary**
>
> Send urgent notifications to Slack, SMS, or email when error rates spike or servers run out of memory.

### PR-037.1 Why this control exists

<a id="pr-037-1-why-this-control-exists"></a>

Monitoring without alerting is passive. A dashboard nobody watches cannot wake the team at 3 a.m., and silent degradation becomes an outage.

The absence of this control usually appears first as a symptom: Team misses an outage. The underlying cause is typically: Alert routed to an unmonitored channel. The cost is usually paid by users before it becomes visible to the team.

### PR-037.2 Failure modes

<a id="pr-037-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Team misses an outage | Alert routed to an unmonitored channel | Use an on-call rotation. |
| Alert storm | Thresholds are too sensitive | Tune thresholds and group alerts. |
| Alerts ignored | No severity differentiation | Separate critical from informational. |

### PR-037.3 Implementation

<a id="pr-037-3-implementation"></a>

1. **Define alert conditions tied to user impact.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Route alerts by severity and ownership.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Set thresholds above normal noise.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Include a runbook link in every alert.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Review alert quality monthly.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
alerts:
  - name: error-rate-high
    expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.05
    severity: critical
    runbook: https://docs.example.com/runbooks/error-rate
    notify: pagerduty
```

### PR-037.4 Verification

<a id="pr-037-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Trigger a test alert and confirm delivery.
- [ ] Confirm the on-call rotation receives it.
- [ ] Check that the alert links to a useful runbook.

### PR-037.5 Test matrix

<a id="pr-037-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for alerts | Edge cases covered and deterministic |
| Integration | Alerts with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of alerts | Critical journey completes without error |
| Failure injection | Dependency or data failure during alerts | Fails gracefully with a clear state |
| Load | Alerts under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for alerts | No unauthorized access or injection |
| Accessibility | State and messaging affected by alerts | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after alerts fails | Service or data restored within objective |

### PR-037.6 Operational detection

<a id="pr-037-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Team misses an outage
- Alert storm
- Alerts ignored

For alerts, the first signal is usually team misses an outage. Pair the signal with a threshold, an owner, and a response.

### PR-037.7 Rollout

<a id="pr-037-7-rollout"></a>

**Recommended approach.** Audit existing alerts, remove noise, and add runbooks.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-037.8 SLO and alerting

<a id="pr-037-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Alert acknowledgement time | Under 5 minutes for critical | Breach sustained for one window | Site reliability engineer |

Set the measurement window for alert acknowledgement time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-037.9 Compliance mapping

<a id="pr-037-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-037.10 Anti-patterns

<a id="pr-037-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-037.11 Related controls

<a id="pr-037-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-036 | Production control | Uptime Monitoring |
| PR-038 | Production control | Health Checks |
| PR-047 | Production control | Postmortems |

### PR-037.12 Reviewer questions

<a id="pr-037-12-reviewer-questions"></a>

- What user or business failure does alerts prevent?
- How would we know within one hour that alerts is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does alerts interact with the related controls?
- What evidence would convince you the control is working?

### PR-037.13 Definition of done

<a id="pr-037-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-037.14 Documentation excerpt

<a id="pr-037-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-037
  name: Alerts
  category: Reliability & System Management
  priority: P0
  owner: Site reliability engineer
  effort: S
  slo: Alert acknowledgement time: Under 5 minutes for critical
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-036, PR-038, PR-047
```

### PR-037.15 Worked failure story

<a id="pr-037-15-worked-failure-story"></a>

A team ships without alerts. For weeks the gap is invisible. Then team misses an outage, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that alerts was not a first-class requirement with an owner, a test, and a signal.

### PR-037.16 Ownership by role

<a id="pr-037-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-037.17 Platform notes

<a id="pr-037-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-037.18 Audit evidence checklist

<a id="pr-037-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-037.19 Maturity model

<a id="pr-037-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-037.20 Implementation variants

<a id="pr-037-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-037.21 Common questions

<a id="pr-037-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For alerts, that means passing the verification "Trigger a test alert and confirm delivery." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Team misses an outage. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-037.22 Rollback and recovery

<a id="pr-037-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-037.23 Metrics interpretation

<a id="pr-037-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-037.24 Teaching note

<a id="pr-037-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-037.25 Documentation links

<a id="pr-037-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-037.ts
  test: https://github.com/org/repo/blob/main/tests/pr-037.test.ts
  dashboard: https://grafana.example.com/d/pr-037
  runbook: https://runbooks.example.com/pr-037
```

### PR-037.26 Maintenance

<a id="pr-037-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-038 - Health Checks

<a id="pr-038"></a>

| Field | Value |
| --- | --- |
| ID | PR-038 |
| Category | Reliability & System Management |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | reliability, observability |
| Order in volume | 38 of 103 |

> **Control summary**
>
> Expose a lightweight endpoint that verifies the application and database are alive and ready for traffic.

### PR-038.1 Why this control exists

<a id="pr-038-1-why-this-control-exists"></a>

Orchestrators and load balancers need an objective signal to route traffic. Without health checks, instances that cannot serve traffic remain in rotation and cause intermittent failures.

The absence of this control usually appears first as a symptom: Traffic routed to a broken instance. The underlying cause is typically: Health check always returns 200. The cost is usually paid by users before it becomes visible to the team.

### PR-038.2 Failure modes

<a id="pr-038-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Traffic routed to a broken instance | Health check always returns 200 | Make readiness reflect dependencies. |
| Instance restarted unnecessarily | Liveness depends on a slow dependency | Keep liveness dependency-free. |
| Health endpoint abused | Publicly accessible and expensive | Restrict access and keep it cheap. |

### PR-038.3 Implementation

<a id="pr-038-3-implementation"></a>

1. **Implement liveness and readiness endpoints.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Keep liveness checks cheap and dependency-free.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Make readiness checks verify required dependencies.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Return appropriate status codes.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Secure the endpoints against public abuse.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.get('/health/live', (req, res) => res.status(200).send('ok'));

app.get('/health/ready', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.status(200).json({ ready: true });
  } catch {
    res.status(503).json({ ready: false, reason: 'database' });
  }
});
```

### PR-038.4 Verification

<a id="pr-038-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Stop the database and confirm readiness fails.
- [ ] Confirm traffic is removed from the unready instance.
- [ ] Check that liveness does not depend on the database.

### PR-038.5 Test matrix

<a id="pr-038-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for health checks | Edge cases covered and deterministic |
| Integration | Health Checks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of health checks | Critical journey completes without error |
| Failure injection | Dependency or data failure during health checks | Fails gracefully with a clear state |
| Load | Health Checks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for health checks | No unauthorized access or injection |
| Accessibility | State and messaging affected by health checks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after health checks fails | Service or data restored within objective |

### PR-038.6 Operational detection

<a id="pr-038-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Traffic routed to a broken instance
- Instance restarted unnecessarily
- Health endpoint abused

For health checks, the first signal is usually traffic routed to a broken instance. Pair the signal with a threshold, an owner, and a response.

### PR-038.7 Rollout

<a id="pr-038-7-rollout"></a>

**Recommended approach.** Add liveness first, then readiness with dependency checks.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-038.8 SLO and alerting

<a id="pr-038-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Health check response time | Under 100 ms | Breach sustained for one window | Backend engineer |

Set the measurement window for health check response time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-038.9 Compliance mapping

<a id="pr-038-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-038.10 Anti-patterns

<a id="pr-038-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-038.11 Related controls

<a id="pr-038-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-036 | Production control | Uptime Monitoring |
| PR-030 | Production control | Autoscaling |
| PR-020 | Production control | Timeouts |

### PR-038.12 Reviewer questions

<a id="pr-038-12-reviewer-questions"></a>

- What user or business failure does health checks prevent?
- How would we know within one hour that health checks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does health checks interact with the related controls?
- What evidence would convince you the control is working?

### PR-038.13 Definition of done

<a id="pr-038-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-038.14 Documentation excerpt

<a id="pr-038-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-038
  name: Health Checks
  category: Reliability & System Management
  priority: P0
  owner: Backend engineer
  effort: S
  slo: Health check response time: Under 100 ms
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-036, PR-030, PR-020
```

### PR-038.15 Worked failure story

<a id="pr-038-15-worked-failure-story"></a>

A team ships without health checks. For weeks the gap is invisible. Then traffic routed to a broken instance, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that health checks was not a first-class requirement with an owner, a test, and a signal.

### PR-038.16 Ownership by role

<a id="pr-038-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-038.17 Platform notes

<a id="pr-038-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-038.18 Audit evidence checklist

<a id="pr-038-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-038.19 Maturity model

<a id="pr-038-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-038.20 Implementation variants

<a id="pr-038-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-038.21 Common questions

<a id="pr-038-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For health checks, that means passing the verification "Stop the database and confirm readiness fails." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Traffic routed to a broken instance. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-038.22 Rollback and recovery

<a id="pr-038-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-038.23 Metrics interpretation

<a id="pr-038-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-038.24 Teaching note

<a id="pr-038-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-038.25 Documentation links

<a id="pr-038-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-038.ts
  test: https://github.com/org/repo/blob/main/tests/pr-038.test.ts
  dashboard: https://grafana.example.com/d/pr-038
  runbook: https://runbooks.example.com/pr-038
```

### PR-038.26 Maintenance

<a id="pr-038-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-041 - Status Page

<a id="pr-041"></a>

| Field | Value |
| --- | --- |
| ID | PR-041 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | M |
| Primary owner | Site reliability engineer |
| Tags | observability, trust, process |
| Order in volume | 41 of 103 |

> **Control summary**
>
> Provide a public page where users can check live system status during outages or maintenance.

### PR-041.1 Why this control exists

<a id="pr-041-1-why-this-control-exists"></a>

During an outage, users search for information. A status page reduces support load, preserves trust, and communicates expected recovery.

The absence of this control usually appears first as a symptom: Status page is down with the app. The underlying cause is typically: Hosted on the same infrastructure. The cost is usually paid by users before it becomes visible to the team.

### PR-041.2 Failure modes

<a id="pr-041-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Status page is down with the app | Hosted on the same infrastructure | Host it independently. |
| Users are not notified | No subscription option | Offer email and RSS. |
| Status is inaccurate | Manual updates lag | Automate checks where possible. |

### PR-041.3 Implementation

<a id="pr-041-3-implementation"></a>

1. **Host the status page independently from the main application.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Define incident and maintenance states.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Publish updates during incidents.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Offer subscriptions for notifications.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Keep historical uptime accurate.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
status_page:
  provider: independent
  url: https://status.example.com
  components:
    - name: Web app
    - name: API
    - name: Database
  notify: [email, rss]
```

### PR-041.4 Verification

<a id="pr-041-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the status page loads when the main app is down.
- [ ] Publish a test incident and confirm the update appears.
- [ ] Check that subscriptions deliver notifications.

### PR-041.5 Test matrix

<a id="pr-041-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for status page | Edge cases covered and deterministic |
| Integration | Status Page with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of status page | Critical journey completes without error |
| Failure injection | Dependency or data failure during status page | Fails gracefully with a clear state |
| Load | Status Page under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for status page | No unauthorized access or injection |
| Accessibility | State and messaging affected by status page | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after status page fails | Service or data restored within objective |

### PR-041.6 Operational detection

<a id="pr-041-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Status page is down with the app
- Users are not notified
- Status is inaccurate

For status page, the first signal is usually status page is down with the app. Pair the signal with a threshold, an owner, and a response.

### PR-041.7 Rollout

<a id="pr-041-7-rollout"></a>

**Recommended approach.** Launch with a simple component list and manual updates, then automate.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-041.8 SLO and alerting

<a id="pr-041-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Status page availability | 99.99% | Breach sustained for one window | Site reliability engineer |

Set the measurement window for status page availability and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-041.9 Compliance mapping

<a id="pr-041-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-041.10 Anti-patterns

<a id="pr-041-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-041.11 Related controls

<a id="pr-041-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-036 | Production control | Uptime Monitoring |
| PR-047 | Production control | Postmortems |
| STATE-23 | UI state | Maintenance State |

### PR-041.12 Reviewer questions

<a id="pr-041-12-reviewer-questions"></a>

- What user or business failure does status page prevent?
- How would we know within one hour that status page is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does status page interact with the related controls?
- What evidence would convince you the control is working?

### PR-041.13 Definition of done

<a id="pr-041-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-041.14 Documentation excerpt

<a id="pr-041-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-041
  name: Status Page
  category: Reliability & System Management
  priority: P1
  owner: Site reliability engineer
  effort: M
  slo: Status page availability: 99.99%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-036, PR-047, STATE-23
```

### PR-041.15 Worked failure story

<a id="pr-041-15-worked-failure-story"></a>

A team ships without status page. For weeks the gap is invisible. Then status page is down with the app, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that status page was not a first-class requirement with an owner, a test, and a signal.

### PR-041.16 Ownership by role

<a id="pr-041-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-041.17 Platform notes

<a id="pr-041-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-041.18 Audit evidence checklist

<a id="pr-041-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-041.19 Maturity model

<a id="pr-041-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-041.20 Implementation variants

<a id="pr-041-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-041.21 Common questions

<a id="pr-041-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For status page, that means passing the verification "Confirm the status page loads when the main app is down." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Status page is down with the app. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-041.22 Rollback and recovery

<a id="pr-041-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-041.23 Metrics interpretation

<a id="pr-041-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-041.24 Teaching note

<a id="pr-041-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-041.25 Documentation links

<a id="pr-041-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-041.ts
  test: https://github.com/org/repo/blob/main/tests/pr-041.test.ts
  dashboard: https://grafana.example.com/d/pr-041
  runbook: https://runbooks.example.com/pr-041
```

### PR-041.26 Maintenance

<a id="pr-041-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-042 - Rollbacks

<a id="pr-042"></a>

| Field | Value |
| --- | --- |
| ID | PR-042 |
| Category | Reliability & System Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Site reliability engineer |
| Tags | reliability, process, safety |
| Order in volume | 42 of 103 |

> **Control summary**
>
> Be able to revert to the previous working version in one click after a bad deploy.

### PR-042.1 Why this control exists

<a id="pr-042-1-why-this-control-exists"></a>

Deployments fail. A fast rollback limits blast radius and restores service while the team investigates. Without it, every release carries the risk of a prolonged outage.

The absence of this control usually appears first as a symptom: Rollback fails due to schema changes. The underlying cause is typically: Migration is not backward-compatible. The cost is usually paid by users before it becomes visible to the team.

### PR-042.2 Failure modes

<a id="pr-042-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Rollback fails due to schema changes | Migration is not backward-compatible | Stage destructive changes across releases. |
| Rollback takes too long | Manual process | Automate and test it. |
| Nobody knows when to roll back | No decision criteria | Define thresholds and owners. |

### PR-042.3 Implementation

<a id="pr-042-3-implementation"></a>

1. **Keep immutable, versioned release artifacts.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Automate rollback in the deployment pipeline.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Ensure database changes are backward-compatible for one release.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test rollback in staging.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Document the rollback decision criteria.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```bash
# Roll back to the previous release
kubectl rollout undo deployment/web
kubectl rollout status deployment/web
```

### PR-042.4 Verification

<a id="pr-042-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Deploy a bad version in staging and confirm rollback restores service.
- [ ] Measure how long the rollback takes.
- [ ] Confirm the previous version works against the current schema.

### PR-042.5 Test matrix

<a id="pr-042-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for rollbacks | Edge cases covered and deterministic |
| Integration | Rollbacks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of rollbacks | Critical journey completes without error |
| Failure injection | Dependency or data failure during rollbacks | Fails gracefully with a clear state |
| Load | Rollbacks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for rollbacks | No unauthorized access or injection |
| Accessibility | State and messaging affected by rollbacks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after rollbacks fails | Service or data restored within objective |

### PR-042.6 Operational detection

<a id="pr-042-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Rollback fails due to schema changes
- Rollback takes too long
- Nobody knows when to roll back

For rollbacks, the first signal is usually rollback fails due to schema changes. Pair the signal with a threshold, an owner, and a response.

### PR-042.7 Rollout

<a id="pr-042-7-rollout"></a>

**Recommended approach.** Test rollback after every deployment pipeline change.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-042.8 SLO and alerting

<a id="pr-042-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Rollback time | Under 5 minutes | Breach sustained for one window | Site reliability engineer |

Set the measurement window for rollback time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-042.9 Compliance mapping

<a id="pr-042-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-042.10 Anti-patterns

<a id="pr-042-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-042.11 Related controls

<a id="pr-042-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-004 | Production control | Migrations |
| PR-005 | Production control | Migration Rollbacks |
| PR-066 | Production control | CI/CD |

### PR-042.12 Reviewer questions

<a id="pr-042-12-reviewer-questions"></a>

- What user or business failure does rollbacks prevent?
- How would we know within one hour that rollbacks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does rollbacks interact with the related controls?
- What evidence would convince you the control is working?

### PR-042.13 Definition of done

<a id="pr-042-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-042.14 Documentation excerpt

<a id="pr-042-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-042
  name: Rollbacks
  category: Reliability & System Management
  priority: P0
  owner: Site reliability engineer
  effort: M
  slo: Rollback time: Under 5 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-004, PR-005, PR-066
```

### PR-042.15 Worked failure story

<a id="pr-042-15-worked-failure-story"></a>

A team ships without rollbacks. For weeks the gap is invisible. Then rollback fails due to schema changes, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that rollbacks was not a first-class requirement with an owner, a test, and a signal.

### PR-042.16 Ownership by role

<a id="pr-042-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-042.17 Platform notes

<a id="pr-042-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-042.18 Audit evidence checklist

<a id="pr-042-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-042.19 Maturity model

<a id="pr-042-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-042.20 Implementation variants

<a id="pr-042-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-042.21 Common questions

<a id="pr-042-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For rollbacks, that means passing the verification "Deploy a bad version in staging and confirm rollback restores service." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Rollback fails due to schema changes. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-042.22 Rollback and recovery

<a id="pr-042-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-042.23 Metrics interpretation

<a id="pr-042-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-042.24 Teaching note

<a id="pr-042-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-042.25 Documentation links

<a id="pr-042-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-042.ts
  test: https://github.com/org/repo/blob/main/tests/pr-042.test.ts
  dashboard: https://grafana.example.com/d/pr-042
  runbook: https://runbooks.example.com/pr-042
```

### PR-042.26 Maintenance

<a id="pr-042-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-043 - Feature Flags

<a id="pr-043"></a>

| Field | Value |
| --- | --- |
| ID | PR-043 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | process, reliability, experiment |
| Order in volume | 43 of 103 |

> **Control summary**
>
> Wrap new features in toggles so you can release them gradually or turn them off without redeploying.

### PR-043.1 Why this control exists

<a id="pr-043-1-why-this-control-exists"></a>

Feature flags decouple deployment from release. They enable canary rollouts, fast kill switches, and A/B testing, reducing the risk of every change.

The absence of this control usually appears first as a symptom: Flags accumulate forever. The underlying cause is typically: No cleanup process. The cost is usually paid by users before it becomes visible to the team.

### PR-043.2 Failure modes

<a id="pr-043-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Flags accumulate forever | No cleanup process | Remove flags after release. |
| Flag service outage breaks the app | No safe default | Fail to the last known or default state. |
| Flag exposes unfinished work | Flag left on accidentally | Audit flag states regularly. |

### PR-043.3 Implementation

<a id="pr-043-3-implementation"></a>

1. **Introduce a flag management system.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Wrap risky or incomplete features in flags.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Default flags to off in production.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Roll out gradually to a small percentage.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Remove flags after the feature is stable.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
if (flags.isEnabled('new-checkout', { userId })) {
  return <NewCheckout />;
}
return <LegacyCheckout />;
```

### PR-043.4 Verification

<a id="pr-043-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Toggle a flag in production and confirm behavior changes without deploy.
- [ ] Confirm the default is safe if the flag service is unavailable.
- [ ] Check that old flags are removed.

### PR-043.5 Test matrix

<a id="pr-043-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for feature flags | Edge cases covered and deterministic |
| Integration | Feature Flags with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of feature flags | Critical journey completes without error |
| Failure injection | Dependency or data failure during feature flags | Fails gracefully with a clear state |
| Load | Feature Flags under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for feature flags | No unauthorized access or injection |
| Accessibility | State and messaging affected by feature flags | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after feature flags fails | Service or data restored within objective |

### PR-043.6 Operational detection

<a id="pr-043-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Flags accumulate forever
- Flag service outage breaks the app
- Flag exposes unfinished work

For feature flags, the first signal is usually flags accumulate forever. Pair the signal with a threshold, an owner, and a response.

### PR-043.7 Rollout

<a id="pr-043-7-rollout"></a>

**Recommended approach.** Start with one high-risk feature and expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-043.8 SLO and alerting

<a id="pr-043-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Flag-driven incidents | Zero per quarter | Breach sustained for one window | Backend engineer |

Set the measurement window for flag-driven incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-043.9 Compliance mapping

<a id="pr-043-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-043.10 Anti-patterns

<a id="pr-043-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-043.11 Related controls

<a id="pr-043-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-042 | Production control | Rollbacks |
| PR-044 | Production control | Kill Switches |
| PR-066 | Production control | CI/CD |

### PR-043.12 Reviewer questions

<a id="pr-043-12-reviewer-questions"></a>

- What user or business failure does feature flags prevent?
- How would we know within one hour that feature flags is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does feature flags interact with the related controls?
- What evidence would convince you the control is working?

### PR-043.13 Definition of done

<a id="pr-043-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-043.14 Documentation excerpt

<a id="pr-043-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-043
  name: Feature Flags
  category: Reliability & System Management
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Flag-driven incidents: Zero per quarter
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-042, PR-044, PR-066
```

### PR-043.15 Worked failure story

<a id="pr-043-15-worked-failure-story"></a>

A team ships without feature flags. For weeks the gap is invisible. Then flags accumulate forever, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that feature flags was not a first-class requirement with an owner, a test, and a signal.

### PR-043.16 Ownership by role

<a id="pr-043-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-043.17 Platform notes

<a id="pr-043-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-043.18 Audit evidence checklist

<a id="pr-043-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-043.19 Maturity model

<a id="pr-043-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-043.20 Implementation variants

<a id="pr-043-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-043.21 Common questions

<a id="pr-043-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For feature flags, that means passing the verification "Toggle a flag in production and confirm behavior changes without deploy." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Flags accumulate forever. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-043.22 Rollback and recovery

<a id="pr-043-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-043.23 Metrics interpretation

<a id="pr-043-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-043.24 Teaching note

<a id="pr-043-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-043.25 Documentation links

<a id="pr-043-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-043.ts
  test: https://github.com/org/repo/blob/main/tests/pr-043.test.ts
  dashboard: https://grafana.example.com/d/pr-043
  runbook: https://runbooks.example.com/pr-043
```

### PR-043.26 Maintenance

<a id="pr-043-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

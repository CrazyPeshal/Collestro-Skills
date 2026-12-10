# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 2 of 8)

## PR-025 - Dead Letter Queues

<a id="pr-025"></a>

| Field | Value |
| --- | --- |
| ID | PR-025 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | reliability, observability, safety |
| Order in volume | 25 of 103 |

> **Control summary**
>
> Capture background jobs that keep failing so you can inspect and replay them later without losing data.

### PR-025.1 Why this control exists

<a id="pr-025-1-why-this-control-exists"></a>

Without a dead-letter path, failed jobs vanish or retry forever. Both outcomes lose work and hide the problem until a customer notices.

The absence of this control usually appears first as a symptom: Failed jobs disappear. The underlying cause is typically: No dead-letter queue configured. The cost is usually paid by users before it becomes visible to the team.

### PR-025.2 Failure modes

<a id="pr-025-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Failed jobs disappear | No dead-letter queue configured | Configure a DLQ and alerts. |
| Poison message loops forever | No retry cap | Cap retries and route to DLQ. |
| Operators cannot replay | Payload is not stored | Store the full payload. |

### PR-025.3 Implementation

<a id="pr-025-3-implementation"></a>

1. **Configure a dead-letter queue for each job type.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Set a maximum retry count.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Store the payload, error, and metadata.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Alert when the dead-letter queue grows.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Build a replay tool for operators.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
queues:
  reports:
    max_retries: 3
    dead_letter_queue: reports-dlq
    retry_backoff: exponential

alerts:
  - name: reports-dlq-depth
    condition: size > 0
    severity: warning
```

### PR-025.4 Verification

<a id="pr-025-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Force a job to fail and confirm it lands in the dead-letter queue.
- [ ] Confirm the payload and error are inspectable.
- [ ] Replay a message and confirm it succeeds.

### PR-025.5 Test matrix

<a id="pr-025-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for dead letter queues | Edge cases covered and deterministic |
| Integration | Dead Letter Queues with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of dead letter queues | Critical journey completes without error |
| Failure injection | Dependency or data failure during dead letter queues | Fails gracefully with a clear state |
| Load | Dead Letter Queues under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for dead letter queues | No unauthorized access or injection |
| Accessibility | State and messaging affected by dead letter queues | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after dead letter queues fails | Service or data restored within objective |

### PR-025.6 Operational detection

<a id="pr-025-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Failed jobs disappear
- Poison message loops forever
- Operators cannot replay

For dead letter queues, the first signal is usually failed jobs disappear. Pair the signal with a threshold, an owner, and a response.

### PR-025.7 Rollout

<a id="pr-025-7-rollout"></a>

**Recommended approach.** Add DLQs to existing queues and backfill monitoring.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-025.8 SLO and alerting

<a id="pr-025-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Dead-letter queue depth | Zero sustained messages | Breach sustained for one window | Site reliability engineer |

Set the measurement window for dead-letter queue depth and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-025.9 Compliance mapping

<a id="pr-025-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-025.10 Anti-patterns

<a id="pr-025-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-025.11 Related controls

<a id="pr-025-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-037 | Production control | Alerts |

### PR-025.12 Reviewer questions

<a id="pr-025-12-reviewer-questions"></a>

- What user or business failure does dead letter queues prevent?
- How would we know within one hour that dead letter queues is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does dead letter queues interact with the related controls?
- What evidence would convince you the control is working?

### PR-025.13 Definition of done

<a id="pr-025-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-025.14 Documentation excerpt

<a id="pr-025-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-025
  name: Dead Letter Queues
  category: Performance & Infrastructure
  priority: P1
  owner: Site reliability engineer
  effort: S
  slo: Dead-letter queue depth: Zero sustained messages
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-023, PR-024, PR-037
```

### PR-025.15 Worked failure story

<a id="pr-025-15-worked-failure-story"></a>

A team ships without dead letter queues. For weeks the gap is invisible. Then failed jobs disappear, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that dead letter queues was not a first-class requirement with an owner, a test, and a signal.

### PR-025.16 Ownership by role

<a id="pr-025-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-025.17 Platform notes

<a id="pr-025-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-025.18 Audit evidence checklist

<a id="pr-025-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-025.19 Maturity model

<a id="pr-025-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-025.20 Implementation variants

<a id="pr-025-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-025.21 Common questions

<a id="pr-025-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For dead letter queues, that means passing the verification "Force a job to fail and confirm it lands in the dead-letter queue." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Failed jobs disappear. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-025.22 Rollback and recovery

<a id="pr-025-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-025.23 Metrics interpretation

<a id="pr-025-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-025.24 Teaching note

<a id="pr-025-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-025.25 Documentation links

<a id="pr-025-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-025.ts
  test: https://github.com/org/repo/blob/main/tests/pr-025.test.ts
  dashboard: https://grafana.example.com/d/pr-025
  runbook: https://runbooks.example.com/pr-025
```

### PR-025.26 Maintenance

<a id="pr-025-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-026 - Cron Jobs

<a id="pr-026"></a>

| Field | Value |
| --- | --- |
| ID | PR-026 |
| Category | Performance & Infrastructure |
| Priority | P2 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | reliability, observability |
| Order in volume | 26 of 103 |

> **Control summary**
>
> Schedule recurring tasks such as daily reports or cleanup scripts and monitor whether they run.

### PR-026.1 Why this control exists

<a id="pr-026-1-why-this-control-exists"></a>

Cron jobs fail silently. A cleanup job that stops running allows storage to grow; a billing job that stops running loses revenue. Without monitoring, the failure is discovered long after it starts.

The absence of this control usually appears first as a symptom: Storage grows without bound. The underlying cause is typically: Cleanup cron stopped. The cost is usually paid by users before it becomes visible to the team.

### PR-026.2 Failure modes

<a id="pr-026-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Storage grows without bound | Cleanup cron stopped | Alert on missed runs. |
| Duplicate invoices | Cron rerun is not idempotent | Make the job idempotent. |
| Job runs during maintenance | No maintenance window | Pause schedules during maintenance. |

### PR-026.3 Implementation

<a id="pr-026-3-implementation"></a>

1. **List every scheduled job and its purpose.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Run them through a managed scheduler with execution history.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Alert on failure and on missed runs.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Make jobs idempotent to allow safe retries.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Record duration and output.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
jobs:
  - name: daily-revenue-report
    schedule: "0 6 * * *"
    command: node dist/jobs/revenue-report.js
    retries: 2
    alert_on_failure: true
```

### PR-026.4 Verification

<a id="pr-026-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the job runs at the scheduled time.
- [ ] Stop it deliberately and confirm an alert fires.
- [ ] Confirm a rerun does not duplicate side effects.

### PR-026.5 Test matrix

<a id="pr-026-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for cron jobs | Edge cases covered and deterministic |
| Integration | Cron Jobs with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of cron jobs | Critical journey completes without error |
| Failure injection | Dependency or data failure during cron jobs | Fails gracefully with a clear state |
| Load | Cron Jobs under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for cron jobs | No unauthorized access or injection |
| Accessibility | State and messaging affected by cron jobs | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after cron jobs fails | Service or data restored within objective |

### PR-026.6 Operational detection

<a id="pr-026-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Storage grows without bound
- Duplicate invoices
- Job runs during maintenance

For cron jobs, the first signal is usually storage grows without bound. Pair the signal with a threshold, an owner, and a response.

### PR-026.7 Rollout

<a id="pr-026-7-rollout"></a>

**Recommended approach.** Inventory existing cron jobs and add monitoring before adding new ones.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-026.8 SLO and alerting

<a id="pr-026-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Scheduled job success rate | 100% | Breach sustained for one window | Site reliability engineer |

Set the measurement window for scheduled job success rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-026.9 Compliance mapping

<a id="pr-026-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-026.10 Anti-patterns

<a id="pr-026-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-026.11 Related controls

<a id="pr-026-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-025 | Production control | Dead Letter Queues |
| PR-037 | Production control | Alerts |
| PR-082 | Production control | Invoices |

### PR-026.12 Reviewer questions

<a id="pr-026-12-reviewer-questions"></a>

- What user or business failure does cron jobs prevent?
- How would we know within one hour that cron jobs is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does cron jobs interact with the related controls?
- What evidence would convince you the control is working?

### PR-026.13 Definition of done

<a id="pr-026-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-026.14 Documentation excerpt

<a id="pr-026-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-026
  name: Cron Jobs
  category: Performance & Infrastructure
  priority: P2
  owner: Site reliability engineer
  effort: S
  slo: Scheduled job success rate: 100%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-025, PR-037, PR-082
```

### PR-026.15 Worked failure story

<a id="pr-026-15-worked-failure-story"></a>

A team ships without cron jobs. For weeks the gap is invisible. Then storage grows without bound, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that cron jobs was not a first-class requirement with an owner, a test, and a signal.

### PR-026.16 Ownership by role

<a id="pr-026-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-026.17 Platform notes

<a id="pr-026-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-026.18 Audit evidence checklist

<a id="pr-026-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-026.19 Maturity model

<a id="pr-026-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-026.20 Implementation variants

<a id="pr-026-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-026.21 Common questions

<a id="pr-026-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For cron jobs, that means passing the verification "Confirm the job runs at the scheduled time." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Storage grows without bound. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-026.22 Rollback and recovery

<a id="pr-026-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-026.23 Metrics interpretation

<a id="pr-026-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-026.24 Teaching note

<a id="pr-026-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-026.25 Documentation links

<a id="pr-026-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-026.ts
  test: https://github.com/org/repo/blob/main/tests/pr-026.test.ts
  dashboard: https://grafana.example.com/d/pr-026
  runbook: https://runbooks.example.com/pr-026
```

### PR-026.26 Maintenance

<a id="pr-026-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-027 - Webhooks

<a id="pr-027"></a>

| Field | Value |
| --- | --- |
| ID | PR-027 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, reliability, security |
| Order in volume | 27 of 103 |

> **Control summary**
>
> Listen for real-time event notifications from third-party services such as payment or auth providers.

### PR-027.1 Why this control exists

<a id="pr-027-1-why-this-control-exists"></a>

Polling for status is slow and wasteful. Webhooks provide near-real-time updates, but they introduce security, ordering, and reliability requirements that must be handled explicitly.

The absence of this control usually appears first as a symptom: Fake payment activates a subscription. The underlying cause is typically: Signature not verified. The cost is usually paid by users before it becomes visible to the team.

### PR-027.2 Failure modes

<a id="pr-027-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Fake payment activates a subscription | Signature not verified | Verify signatures before processing. |
| Duplicate fulfillment | Webhook retried | Make handlers idempotent. |
| Events processed out of order | No ordering protection | Use event timestamps or versioning. |

### PR-027.3 Implementation

<a id="pr-027-3-implementation"></a>

1. **Register webhook endpoints with the provider.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Verify signatures before processing.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Handle duplicate and out-of-order events.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Respond quickly and process asynchronously.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Log and alert on failures.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return res.status(400).send('Invalid signature');
  }
  queue.add('stripe-event', event);
  res.json({ received: true });
});
```

### PR-027.4 Verification

<a id="pr-027-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send a valid signed event and confirm processing.
- [ ] Send an invalid signature and confirm rejection.
- [ ] Send the same event twice and confirm idempotent handling.

### PR-027.5 Test matrix

<a id="pr-027-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for webhooks | Edge cases covered and deterministic |
| Integration | Webhooks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of webhooks | Critical journey completes without error |
| Failure injection | Dependency or data failure during webhooks | Fails gracefully with a clear state |
| Load | Webhooks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for webhooks | No unauthorized access or injection |
| Accessibility | State and messaging affected by webhooks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after webhooks fails | Service or data restored within objective |

### PR-027.6 Operational detection

<a id="pr-027-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Fake payment activates a subscription
- Duplicate fulfillment
- Events processed out of order

For webhooks, the first signal is usually fake payment activates a subscription. Pair the signal with a threshold, an owner, and a response.

### PR-027.7 Rollout

<a id="pr-027-7-rollout"></a>

**Recommended approach.** Start with a sandbox endpoint and test failure cases before production.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-027.8 SLO and alerting

<a id="pr-027-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Webhook processing success rate | Above 99.9% | Breach sustained for one window | Backend engineer |

Set the measurement window for webhook processing success rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-027.9 Compliance mapping

<a id="pr-027-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-027.10 Anti-patterns

<a id="pr-027-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-027.11 Related controls

<a id="pr-027-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-028 | Production control | Webhook Retries |
| PR-059 | Production control | Webhook Signatures |
| PR-077 | Production control | Stripe Webhooks |

### PR-027.12 Reviewer questions

<a id="pr-027-12-reviewer-questions"></a>

- What user or business failure does webhooks prevent?
- How would we know within one hour that webhooks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does webhooks interact with the related controls?
- What evidence would convince you the control is working?

### PR-027.13 Definition of done

<a id="pr-027-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-027.14 Documentation excerpt

<a id="pr-027-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-027
  name: Webhooks
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Webhook processing success rate: Above 99.9%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-028, PR-059, PR-077
```

### PR-027.15 Worked failure story

<a id="pr-027-15-worked-failure-story"></a>

A team ships without webhooks. For weeks the gap is invisible. Then fake payment activates a subscription, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that webhooks was not a first-class requirement with an owner, a test, and a signal.

### PR-027.16 Ownership by role

<a id="pr-027-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-027.17 Platform notes

<a id="pr-027-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-027.18 Audit evidence checklist

<a id="pr-027-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-027.19 Maturity model

<a id="pr-027-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-027.20 Implementation variants

<a id="pr-027-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-027.21 Common questions

<a id="pr-027-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For webhooks, that means passing the verification "Send a valid signed event and confirm processing." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Fake payment activates a subscription. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-027.22 Rollback and recovery

<a id="pr-027-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-027.23 Metrics interpretation

<a id="pr-027-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-027.24 Teaching note

<a id="pr-027-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-027.25 Documentation links

<a id="pr-027-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-027.ts
  test: https://github.com/org/repo/blob/main/tests/pr-027.test.ts
  dashboard: https://grafana.example.com/d/pr-027
  runbook: https://runbooks.example.com/pr-027
```

### PR-027.26 Maintenance

<a id="pr-027-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-028 - Webhook Retries

<a id="pr-028"></a>

| Field | Value |
| --- | --- |
| ID | PR-028 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | reliability, payments |
| Order in volume | 28 of 103 |

> **Control summary**
>
> Handle duplicate or delayed incoming webhooks safely, as providers resend them if your server is busy.

### PR-028.1 Why this control exists

<a id="pr-028-1-why-this-control-exists"></a>

Providers retry when they do not receive a timely 2xx response. If handlers are not idempotent, retries create duplicate orders, charges, or notifications.

The absence of this control usually appears first as a symptom: Duplicate subscription update. The underlying cause is typically: Handler not idempotent. The cost is usually paid by users before it becomes visible to the team.

### PR-028.2 Failure modes

<a id="pr-028-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Duplicate subscription update | Handler not idempotent | Track processed event IDs. |
| Provider retries because processing is slow | Heavy work in the handler | Acknowledge fast and process async. |
| Old events replayed | No event age check | Ignore events outside the window. |

### PR-028.3 Implementation

<a id="pr-028-3-implementation"></a>

1. **Make every webhook handler idempotent by event ID.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Respond quickly with a 2xx and process asynchronously.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Store processed event IDs for the provider's retry window.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Ignore events older than the accepted window.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test duplicate delivery.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const processed = await db.webhookEvents.findUnique({ where: { eventId: event.id } });
if (processed) return res.status(200).send('Already processed');
await db.webhookEvents.create({ data: { eventId: event.id, type: event.type } });
```

### PR-028.4 Verification

<a id="pr-028-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Deliver the same event twice and confirm one effect.
- [ ] Confirm the response is fast enough to avoid retries.
- [ ] Check that event IDs are stored for the retry window.

### PR-028.5 Test matrix

<a id="pr-028-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for webhook retries | Edge cases covered and deterministic |
| Integration | Webhook Retries with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of webhook retries | Critical journey completes without error |
| Failure injection | Dependency or data failure during webhook retries | Fails gracefully with a clear state |
| Load | Webhook Retries under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for webhook retries | No unauthorized access or injection |
| Accessibility | State and messaging affected by webhook retries | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after webhook retries fails | Service or data restored within objective |

### PR-028.6 Operational detection

<a id="pr-028-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Duplicate subscription update
- Provider retries because processing is slow
- Old events replayed

For webhook retries, the first signal is usually duplicate subscription update. Pair the signal with a threshold, an owner, and a response.

### PR-028.7 Rollout

<a id="pr-028-7-rollout"></a>

**Recommended approach.** Add event deduplication to existing handlers and monitor duplicates.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-028.8 SLO and alerting

<a id="pr-028-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Duplicate webhook effects | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for duplicate webhook effects and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-028.9 Compliance mapping

<a id="pr-028-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-028.10 Anti-patterns

<a id="pr-028-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-028.11 Related controls

<a id="pr-028-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-027 | Production control | Webhooks |
| PR-059 | Production control | Webhook Signatures |
| PR-077 | Production control | Stripe Webhooks |

### PR-028.12 Reviewer questions

<a id="pr-028-12-reviewer-questions"></a>

- What user or business failure does webhook retries prevent?
- How would we know within one hour that webhook retries is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does webhook retries interact with the related controls?
- What evidence would convince you the control is working?

### PR-028.13 Definition of done

<a id="pr-028-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-028.14 Documentation excerpt

<a id="pr-028-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-028
  name: Webhook Retries
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Duplicate webhook effects: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-027, PR-059, PR-077
```

### PR-028.15 Worked failure story

<a id="pr-028-15-worked-failure-story"></a>

A team ships without webhook retries. For weeks the gap is invisible. Then duplicate subscription update, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that webhook retries was not a first-class requirement with an owner, a test, and a signal.

### PR-028.16 Ownership by role

<a id="pr-028-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-028.17 Platform notes

<a id="pr-028-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-028.18 Audit evidence checklist

<a id="pr-028-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-028.19 Maturity model

<a id="pr-028-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-028.20 Implementation variants

<a id="pr-028-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-028.21 Common questions

<a id="pr-028-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For webhook retries, that means passing the verification "Deliver the same event twice and confirm one effect." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Duplicate subscription update. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-028.22 Rollback and recovery

<a id="pr-028-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-028.23 Metrics interpretation

<a id="pr-028-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-028.24 Teaching note

<a id="pr-028-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-028.25 Documentation links

<a id="pr-028-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-028.ts
  test: https://github.com/org/repo/blob/main/tests/pr-028.test.ts
  dashboard: https://grafana.example.com/d/pr-028
  runbook: https://runbooks.example.com/pr-028
```

### PR-028.26 Maintenance

<a id="pr-028-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-029 - Debouncing

<a id="pr-029"></a>

| Field | Value |
| --- | --- |
| ID | PR-029 |
| Category | Performance & Infrastructure |
| Priority | P2 |
| Effort | S |
| Primary owner | Frontend engineer |
| Tags | performance, forms, navigation |
| Order in volume | 29 of 103 |

> **Control summary**
>
> Delay firing rapid repeated actions, such as search typing, until the user pauses.

### PR-029.1 Why this control exists

<a id="pr-029-1-why-this-control-exists"></a>

Firing a request on every keystroke wastes bandwidth and database capacity, creates race conditions, and produces outdated results that overwrite newer ones.

The absence of this control usually appears first as a symptom: Results flicker and show old queries. The underlying cause is typically: Stale responses are not cancelled. The cost is usually paid by users before it becomes visible to the team.

### PR-029.2 Failure modes

<a id="pr-029-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Results flicker and show old queries | Stale responses are not cancelled | Abort or ignore stale requests. |
| Too many requests | No debounce | Add a debounce. |
| Search feels laggy | Debounce is too long | Tune the delay to 200-300 ms. |

### PR-029.3 Implementation

<a id="pr-029-3-implementation"></a>

1. **Identify inputs that trigger expensive work.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Apply a debounce of roughly 200-300 ms.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Cancel or ignore stale responses.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add loading feedback for the pending state.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with rapid typing.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const debouncedSearch = useMemo(() => debounce((q: string) => search(q), 250), []);

<input onChange={(e) => debouncedSearch(e.target.value)} />
```

### PR-029.4 Verification

<a id="pr-029-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Type quickly and confirm only one request fires.
- [ ] Confirm the displayed results match the latest query.
- [ ] Check that no stale response overwrites a newer one.

### PR-029.5 Test matrix

<a id="pr-029-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for debouncing | Edge cases covered and deterministic |
| Integration | Debouncing with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of debouncing | Critical journey completes without error |
| Failure injection | Dependency or data failure during debouncing | Fails gracefully with a clear state |
| Load | Debouncing under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for debouncing | No unauthorized access or injection |
| Accessibility | State and messaging affected by debouncing | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after debouncing fails | Service or data restored within objective |

### PR-029.6 Operational detection

<a id="pr-029-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Results flicker and show old queries
- Too many requests
- Search feels laggy

For debouncing, the first signal is usually results flicker and show old queries. Pair the signal with a threshold, an owner, and a response.

### PR-029.7 Rollout

<a id="pr-029-7-rollout"></a>

**Recommended approach.** Apply to search, autosave, and filter inputs first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-029.8 SLO and alerting

<a id="pr-029-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Search requests per keystroke | Under 0.2 on average | Breach sustained for one window | Frontend engineer |

Set the measurement window for search requests per keystroke and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-029.9 Compliance mapping

<a id="pr-029-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-029.10 Anti-patterns

<a id="pr-029-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-029.11 Related controls

<a id="pr-029-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-016 | Production control | Caching |
| PR-020 | Production control | Timeouts |
| STATE-08 | UI state | No Results State |

### PR-029.12 Reviewer questions

<a id="pr-029-12-reviewer-questions"></a>

- What user or business failure does debouncing prevent?
- How would we know within one hour that debouncing is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does debouncing interact with the related controls?
- What evidence would convince you the control is working?

### PR-029.13 Definition of done

<a id="pr-029-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-029.14 Documentation excerpt

<a id="pr-029-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-029
  name: Debouncing
  category: Performance & Infrastructure
  priority: P2
  owner: Frontend engineer
  effort: S
  slo: Search requests per keystroke: Under 0.2 on average
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-016, PR-020, STATE-08
```

### PR-029.15 Worked failure story

<a id="pr-029-15-worked-failure-story"></a>

A team ships without debouncing. For weeks the gap is invisible. Then results flicker and show old queries, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that debouncing was not a first-class requirement with an owner, a test, and a signal.

### PR-029.16 Ownership by role

<a id="pr-029-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-029.17 Platform notes

<a id="pr-029-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-029.18 Audit evidence checklist

<a id="pr-029-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-029.19 Maturity model

<a id="pr-029-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-029.20 Implementation variants

<a id="pr-029-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-029.21 Common questions

<a id="pr-029-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For debouncing, that means passing the verification "Type quickly and confirm only one request fires." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Results flicker and show old queries. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-029.22 Rollback and recovery

<a id="pr-029-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-029.23 Metrics interpretation

<a id="pr-029-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-029.24 Teaching note

<a id="pr-029-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-029.25 Documentation links

<a id="pr-029-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-029.ts
  test: https://github.com/org/repo/blob/main/tests/pr-029.test.ts
  dashboard: https://grafana.example.com/d/pr-029
  runbook: https://runbooks.example.com/pr-029
```

### PR-029.26 Maintenance

<a id="pr-029-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-030 - Autoscaling

<a id="pr-030"></a>

| Field | Value |
| --- | --- |
| ID | PR-030 |
| Category | Performance & Infrastructure |
| Priority | P2 |
| Effort | M |
| Primary owner | Platform engineer |
| Tags | performance, reliability |
| Order in volume | 30 of 103 |

> **Control summary**
>
> Configure servers to automatically add capacity during traffic spikes and scale down when quiet.

### PR-030.1 Why this control exists

<a id="pr-030-1-why-this-control-exists"></a>

Fixed capacity either wastes money at low traffic or fails at high traffic. Autoscaling matches capacity to demand, but only if the application and database can handle the scaling behavior.

The absence of this control usually appears first as a symptom: Scaling does not trigger. The underlying cause is typically: Metric is not a good signal. The cost is usually paid by users before it becomes visible to the team.

### PR-030.2 Failure modes

<a id="pr-030-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Scaling does not trigger | Metric is not a good signal | Use queue depth or latency instead of CPU. |
| Scale-down causes errors | Cooldown is too short | Extend the stabilization window. |
| Database connection limit exhausted | Each replica opens many connections | Use a pooler or reduce pool size. |

### PR-030.3 Implementation

<a id="pr-030-3-implementation"></a>

1. **Define scaling metrics based on queue depth or request latency.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Set minimum and maximum capacity.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Configure scale-up and scale-down cooldowns.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test scaling under load.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Ensure downstream systems scale or degrade gracefully.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
autoscaling:
  minReplicas: 2
  maxReplicas: 20
  targetCPUUtilization: 70
  scaleDown stabilizationWindowSeconds: 300
```

### PR-030.4 Verification

<a id="pr-030-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Run a load test and confirm replicas increase.
- [ ] Reduce load and confirm scale-down after the cooldown.
- [ ] Confirm the database and dependencies handle the increased connections.

### PR-030.5 Test matrix

<a id="pr-030-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for autoscaling | Edge cases covered and deterministic |
| Integration | Autoscaling with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of autoscaling | Critical journey completes without error |
| Failure injection | Dependency or data failure during autoscaling | Fails gracefully with a clear state |
| Load | Autoscaling under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for autoscaling | No unauthorized access or injection |
| Accessibility | State and messaging affected by autoscaling | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after autoscaling fails | Service or data restored within objective |

### PR-030.6 Operational detection

<a id="pr-030-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Scaling does not trigger
- Scale-down causes errors
- Database connection limit exhausted

For autoscaling, the first signal is usually scaling does not trigger. Pair the signal with a threshold, an owner, and a response.

### PR-030.7 Rollout

<a id="pr-030-7-rollout"></a>

**Recommended approach.** Enable autoscaling with conservative limits and increase after observation.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-030.8 SLO and alerting

<a id="pr-030-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Time to scale up | Under 3 minutes | Breach sustained for one window | Platform engineer |

Set the measurement window for time to scale up and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-030.9 Compliance mapping

<a id="pr-030-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-030.10 Anti-patterns

<a id="pr-030-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-030.11 Related controls

<a id="pr-030-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-018 | Production control | Load Testing |
| PR-003 | Production control | Connection Pooling |
| PR-031 | Production control | CDN |

### PR-030.12 Reviewer questions

<a id="pr-030-12-reviewer-questions"></a>

- What user or business failure does autoscaling prevent?
- How would we know within one hour that autoscaling is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does autoscaling interact with the related controls?
- What evidence would convince you the control is working?

### PR-030.13 Definition of done

<a id="pr-030-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-030.14 Documentation excerpt

<a id="pr-030-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-030
  name: Autoscaling
  category: Performance & Infrastructure
  priority: P2
  owner: Platform engineer
  effort: M
  slo: Time to scale up: Under 3 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-018, PR-003, PR-031
```

### PR-030.15 Worked failure story

<a id="pr-030-15-worked-failure-story"></a>

A team ships without autoscaling. For weeks the gap is invisible. Then scaling does not trigger, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that autoscaling was not a first-class requirement with an owner, a test, and a signal.

### PR-030.16 Ownership by role

<a id="pr-030-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-030.17 Platform notes

<a id="pr-030-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-030.18 Audit evidence checklist

<a id="pr-030-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-030.19 Maturity model

<a id="pr-030-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-030.20 Implementation variants

<a id="pr-030-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-030.21 Common questions

<a id="pr-030-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For autoscaling, that means passing the verification "Run a load test and confirm replicas increase." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Scaling does not trigger. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-030.22 Rollback and recovery

<a id="pr-030-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-030.23 Metrics interpretation

<a id="pr-030-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-030.24 Teaching note

<a id="pr-030-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-030.25 Documentation links

<a id="pr-030-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-030.ts
  test: https://github.com/org/repo/blob/main/tests/pr-030.test.ts
  dashboard: https://grafana.example.com/d/pr-030
  runbook: https://runbooks.example.com/pr-030
```

### PR-030.26 Maintenance

<a id="pr-030-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-034 - Error Tracking

<a id="pr-034"></a>

| Field | Value |
| --- | --- |
| ID | PR-034 |
| Category | Performance & Infrastructure |
| Priority | P0 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | observability, reliability, process |
| Order in volume | 34 of 103 |

> **Control summary**
>
> Use tools such as Sentry to capture crashes with full stack traces the moment users hit a bug.

### PR-034.1 Why this control exists

<a id="pr-034-1-why-this-control-exists"></a>

Without error tracking, most failures are invisible. Users abandon silently, and the team learns about bugs from support tickets or app-store reviews.

The absence of this control usually appears first as a symptom: Errors are invisible. The underlying cause is typically: No tracking installed. The cost is usually paid by users before it becomes visible to the team.

### PR-034.2 Failure modes

<a id="pr-034-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Errors are invisible | No tracking installed | Install and verify with a test event. |
| Alert noise is overwhelming | Grouping and thresholds are wrong | Tune grouping and alert thresholds. |
| Sensitive data leaks into events | No scrubbing configured | Scrub PII and secrets. |

### PR-034.3 Implementation

<a id="pr-034-3-implementation"></a>

1. **Install an error-tracking SDK in the frontend and backend.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Capture unhandled exceptions and rejected promises.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Attach release, environment, and user context.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Set up alerts for new error spikes.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Triage and resolve errors weekly.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  release: process.env.APP_VERSION,
  tracesSampleRate: 0.1,
});
```

### PR-034.4 Verification

<a id="pr-034-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Trigger a test error and confirm it appears with a stack trace.
- [ ] Confirm the release and environment are correct.
- [ ] Check that alerts fire for error spikes.

### PR-034.5 Test matrix

<a id="pr-034-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for error tracking | Edge cases covered and deterministic |
| Integration | Error Tracking with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of error tracking | Critical journey completes without error |
| Failure injection | Dependency or data failure during error tracking | Fails gracefully with a clear state |
| Load | Error Tracking under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for error tracking | No unauthorized access or injection |
| Accessibility | State and messaging affected by error tracking | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after error tracking fails | Service or data restored within objective |

### PR-034.6 Operational detection

<a id="pr-034-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Errors are invisible
- Alert noise is overwhelming
- Sensitive data leaks into events

For error tracking, the first signal is usually errors are invisible. Pair the signal with a threshold, an owner, and a response.

### PR-034.7 Rollout

<a id="pr-034-7-rollout"></a>

**Recommended approach.** Install in backend first, then frontend, then mobile.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-034.8 SLO and alerting

<a id="pr-034-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Error visibility | 100% of production services reporting | Breach sustained for one window | Site reliability engineer |

Set the measurement window for error visibility and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-034.9 Compliance mapping

<a id="pr-034-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-034.10 Anti-patterns

<a id="pr-034-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-034.11 Related controls

<a id="pr-034-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-035 | Production control | Structured Logs |
| PR-037 | Production control | Alerts |
| PR-047 | Production control | Postmortems |

### PR-034.12 Reviewer questions

<a id="pr-034-12-reviewer-questions"></a>

- What user or business failure does error tracking prevent?
- How would we know within one hour that error tracking is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does error tracking interact with the related controls?
- What evidence would convince you the control is working?

### PR-034.13 Definition of done

<a id="pr-034-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-034.14 Documentation excerpt

<a id="pr-034-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-034
  name: Error Tracking
  category: Performance & Infrastructure
  priority: P0
  owner: Site reliability engineer
  effort: S
  slo: Error visibility: 100% of production services reporting
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-035, PR-037, PR-047
```

### PR-034.15 Worked failure story

<a id="pr-034-15-worked-failure-story"></a>

A team ships without error tracking. For weeks the gap is invisible. Then errors are invisible, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that error tracking was not a first-class requirement with an owner, a test, and a signal.

### PR-034.16 Ownership by role

<a id="pr-034-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-034.17 Platform notes

<a id="pr-034-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-034.18 Audit evidence checklist

<a id="pr-034-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-034.19 Maturity model

<a id="pr-034-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-034.20 Implementation variants

<a id="pr-034-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-034.21 Common questions

<a id="pr-034-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For error tracking, that means passing the verification "Trigger a test error and confirm it appears with a stack trace." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Errors are invisible. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-034.22 Rollback and recovery

<a id="pr-034-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-034.23 Metrics interpretation

<a id="pr-034-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-034.24 Teaching note

<a id="pr-034-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-034.25 Documentation links

<a id="pr-034-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-034.ts
  test: https://github.com/org/repo/blob/main/tests/pr-034.test.ts
  dashboard: https://grafana.example.com/d/pr-034
  runbook: https://runbooks.example.com/pr-034
```

### PR-034.26 Maintenance

<a id="pr-034-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

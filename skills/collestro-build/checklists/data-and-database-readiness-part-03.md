# Database, Data Management & Caching Production Controls (PR-001 to PR-017) (Part 3 of 3)

## PR-015 - Timezones

<a id="pr-015"></a>

| Field | Value |
| --- | --- |
| ID | PR-015 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, content |
| Order in volume | 15 of 103 |

> **Control summary**
>
> Store all dates and times in UTC on the server and convert to local time only in the UI.

### PR-015.1 Why this control exists

<a id="pr-015-1-why-this-control-exists"></a>

Mixed timezone storage creates ambiguous timestamps, incorrect reporting, and bugs that appear only for users in certain regions or during daylight-saving transitions.

The absence of this control usually appears first as a symptom: Events appear at the wrong hour. The underlying cause is typically: Local time stored without offset. The cost is usually paid by users before it becomes visible to the team.

### PR-015.2 Failure modes

<a id="pr-015-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Events appear at the wrong hour | Local time stored without offset | Store UTC and convert in the UI. |
| Reports double-count a day | Grouping uses server local time | Group in the report's timezone explicitly. |
| Birthdays shift by a day | Date stored as timestamp instead of calendar date | Use a date type for calendar dates. |

### PR-015.3 Implementation

<a id="pr-015-3-implementation"></a>

1. **Store timestamps as timestamptz or UTC epoch values.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Convert to local time in the presentation layer.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use the user's timezone preference where available.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test boundary dates and DST transitions.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Label all exported dates with their timezone.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const createdAt = new Date(); // stored in UTC
const local = createdAt.toLocaleString('en-US', { timeZone: user.timezone });
```

### PR-015.4 Verification

<a id="pr-015-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Insert a timestamp and confirm it round-trips correctly across timezones.
- [ ] Check reports group by the intended timezone.
- [ ] Test a date that crosses a daylight-saving boundary.

### PR-015.5 Test matrix

<a id="pr-015-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for timezones | Edge cases covered and deterministic |
| Integration | Timezones with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of timezones | Critical journey completes without error |
| Failure injection | Dependency or data failure during timezones | Fails gracefully with a clear state |
| Load | Timezones under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for timezones | No unauthorized access or injection |
| Accessibility | State and messaging affected by timezones | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after timezones fails | Service or data restored within objective |

### PR-015.6 Operational detection

<a id="pr-015-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Events appear at the wrong hour
- Reports double-count a day
- Birthdays shift by a day

For timezones, the first signal is usually events appear at the wrong hour. Pair the signal with a threshold, an owner, and a response.

### PR-015.7 Rollout

<a id="pr-015-7-rollout"></a>

**Recommended approach.** Migrate existing data in a tested, reversible script.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-015.8 SLO and alerting

<a id="pr-015-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Timezone-related data errors | Zero per quarter | Breach sustained for one window | Backend engineer |

Set the measurement window for timezone-related data errors and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-015.9 Compliance mapping

<a id="pr-015-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-015.10 Anti-patterns

<a id="pr-015-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-015.11 Related controls

<a id="pr-015-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-004 | Production control | Migrations |
| PR-031 | Production control | CDN |

### PR-015.12 Reviewer questions

<a id="pr-015-12-reviewer-questions"></a>

- What user or business failure does timezones prevent?
- How would we know within one hour that timezones is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does timezones interact with the related controls?
- What evidence would convince you the control is working?

### PR-015.13 Definition of done

<a id="pr-015-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-015.14 Documentation excerpt

<a id="pr-015-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-015
  name: Timezones
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Timezone-related data errors: Zero per quarter
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-004, PR-031
```

### PR-015.15 Worked failure story

<a id="pr-015-15-worked-failure-story"></a>

A team ships without timezones. For weeks the gap is invisible. Then events appear at the wrong hour, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that timezones was not a first-class requirement with an owner, a test, and a signal.

### PR-015.16 Ownership by role

<a id="pr-015-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-015.17 Platform notes

<a id="pr-015-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-015.18 Audit evidence checklist

<a id="pr-015-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-015.19 Maturity model

<a id="pr-015-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-015.20 Implementation variants

<a id="pr-015-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-015.21 Common questions

<a id="pr-015-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For timezones, that means passing the verification "Insert a timestamp and confirm it round-trips correctly across timezones." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Events appear at the wrong hour. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-015.22 Rollback and recovery

<a id="pr-015-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-015.23 Metrics interpretation

<a id="pr-015-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-015.24 Teaching note

<a id="pr-015-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-015.25 Documentation links

<a id="pr-015-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-015.ts
  test: https://github.com/org/repo/blob/main/tests/pr-015.test.ts
  dashboard: https://grafana.example.com/d/pr-015
  runbook: https://runbooks.example.com/pr-015
```

### PR-015.26 Maintenance

<a id="pr-015-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-016 - Caching

<a id="pr-016"></a>

| Field | Value |
| --- | --- |
| ID | PR-016 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | performance, data |
| Order in volume | 16 of 103 |

> **Control summary**
>
> Save frequently requested data in fast memory such as Redis to reduce database load.

### PR-016.1 Why this control exists

<a id="pr-016-1-why-this-control-exists"></a>

Repeated identical queries waste database capacity. Caching shifts read load to memory, reducing latency and protecting the database during traffic spikes.

The absence of this control usually appears first as a symptom: Users see stale data. The underlying cause is typically: TTL is too long or invalidation is missing. The cost is usually paid by users before it becomes visible to the team.

### PR-016.2 Failure modes

<a id="pr-016-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Users see stale data | TTL is too long or invalidation is missing | Shorten the TTL and invalidate on writes. |
| Database overload on cache expiry | No stampede protection | Use locking or early recomputation. |
| Cache serves the wrong user's data | Key omits user or tenant | Include the tenant in the key. |

### PR-016.3 Implementation

<a id="pr-016-3-implementation"></a>

1. **Identify read-heavy endpoints with tolerable staleness.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Choose a cache key that includes all query parameters.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Set a TTL matched to the data's freshness requirement.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add cache stampede protection.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Measure hit rate and latency.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const cacheKey = `product:${id}`;
const cached = await redis.get(cacheKey);
if (cached) return JSON.parse(cached);

const product = await db.products.findById(id);
await redis.set(cacheKey, JSON.stringify(product), 'EX', 300);
return product;
```

### PR-016.4 Verification

<a id="pr-016-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Measure the hit rate before and after caching.
- [ ] Confirm stale data expires within the TTL.
- [ ] Simulate a cache stampede and confirm the database is protected.

### PR-016.5 Test matrix

<a id="pr-016-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for caching | Edge cases covered and deterministic |
| Integration | Caching with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of caching | Critical journey completes without error |
| Failure injection | Dependency or data failure during caching | Fails gracefully with a clear state |
| Load | Caching under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for caching | No unauthorized access or injection |
| Accessibility | State and messaging affected by caching | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after caching fails | Service or data restored within objective |

### PR-016.6 Operational detection

<a id="pr-016-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Users see stale data
- Database overload on cache expiry
- Cache serves the wrong user's data

For caching, the first signal is usually users see stale data. Pair the signal with a threshold, an owner, and a response.

### PR-016.7 Rollout

<a id="pr-016-7-rollout"></a>

**Recommended approach.** Cache one high-traffic endpoint first and measure before expanding.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-016.8 SLO and alerting

<a id="pr-016-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Cache hit rate | Above 80% for hot reads | Breach sustained for one window | Backend engineer |

Set the measurement window for cache hit rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-016.9 Compliance mapping

<a id="pr-016-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-016.10 Anti-patterns

<a id="pr-016-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-016.11 Related controls

<a id="pr-016-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-017 | Production control | Cache Invalidation |
| PR-031 | Production control | CDN |
| PR-046 | Production control | Fallbacks |

### PR-016.12 Reviewer questions

<a id="pr-016-12-reviewer-questions"></a>

- What user or business failure does caching prevent?
- How would we know within one hour that caching is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does caching interact with the related controls?
- What evidence would convince you the control is working?

### PR-016.13 Definition of done

<a id="pr-016-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-016.14 Documentation excerpt

<a id="pr-016-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-016
  name: Caching
  category: Performance & Infrastructure
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Cache hit rate: Above 80% for hot reads
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-017, PR-031, PR-046
```

### PR-016.15 Worked failure story

<a id="pr-016-15-worked-failure-story"></a>

A team ships without caching. For weeks the gap is invisible. Then users see stale data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that caching was not a first-class requirement with an owner, a test, and a signal.

### PR-016.16 Ownership by role

<a id="pr-016-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-016.17 Platform notes

<a id="pr-016-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-016.18 Audit evidence checklist

<a id="pr-016-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-016.19 Maturity model

<a id="pr-016-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-016.20 Implementation variants

<a id="pr-016-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-016.21 Common questions

<a id="pr-016-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For caching, that means passing the verification "Measure the hit rate before and after caching." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Users see stale data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-016.22 Rollback and recovery

<a id="pr-016-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-016.23 Metrics interpretation

<a id="pr-016-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-016.24 Teaching note

<a id="pr-016-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-016.25 Documentation links

<a id="pr-016-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-016.ts
  test: https://github.com/org/repo/blob/main/tests/pr-016.test.ts
  dashboard: https://grafana.example.com/d/pr-016
  runbook: https://runbooks.example.com/pr-016
```

### PR-016.26 Maintenance

<a id="pr-016-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-017 - Cache Invalidation

<a id="pr-017"></a>

| Field | Value |
| --- | --- |
| ID | PR-017 |
| Category | Performance & Infrastructure |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | performance, data, safety |
| Order in volume | 17 of 103 |

> **Control summary**
>
> Clear or update cached data immediately when the underlying value changes.

### PR-017.1 Why this control exists

<a id="pr-017-1-why-this-control-exists"></a>

Stale cache is worse than no cache when it shows wrong prices, outdated permissions, or deleted content. Invalidation is the hard part of caching and the usual source of incidents.

The absence of this control usually appears first as a symptom: Users see old prices. The underlying cause is typically: Write path does not invalidate. The cost is usually paid by users before it becomes visible to the team.

### PR-017.2 Failure modes

<a id="pr-017-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Users see old prices | Write path does not invalidate | Invalidate in the same transaction boundary. |
| Bulk update leaves stale entries | Invalidation covers only one key | Version the namespace or scan and delete. |
| Cache stampede after invalidation | Many requests rebuild simultaneously | Use locking or stale-while-revalidate. |

### PR-017.3 Implementation

<a id="pr-017-3-implementation"></a>

1. **Map every cache entry to its write path.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Invalidate or update synchronously on write.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use versioned keys for large invalidations.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add a manual purge tool for operations.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor staleness metrics.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
async function updatePrice(productId: string, price: number) {
  await db.products.update({ where: { id: productId }, data: { price } });
  await redis.del(`product:${productId}`);
  await publish('price.updated', { productId });
}
```

### PR-017.4 Verification

<a id="pr-017-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Change a value and confirm the cache reflects it immediately.
- [ ] Confirm invalidation happens on every write path, including admin tools.
- [ ] Test a bulk update and confirm all affected keys are cleared.

### PR-017.5 Test matrix

<a id="pr-017-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for cache invalidation | Edge cases covered and deterministic |
| Integration | Cache Invalidation with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of cache invalidation | Critical journey completes without error |
| Failure injection | Dependency or data failure during cache invalidation | Fails gracefully with a clear state |
| Load | Cache Invalidation under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for cache invalidation | No unauthorized access or injection |
| Accessibility | State and messaging affected by cache invalidation | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after cache invalidation fails | Service or data restored within objective |

### PR-017.6 Operational detection

<a id="pr-017-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Users see old prices
- Bulk update leaves stale entries
- Cache stampede after invalidation

For cache invalidation, the first signal is usually users see old prices. Pair the signal with a threshold, an owner, and a response.

### PR-017.7 Rollout

<a id="pr-017-7-rollout"></a>

**Recommended approach.** Instrument cache age before enforcing invalidation, then alert on anomalies.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-017.8 SLO and alerting

<a id="pr-017-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Stale-data incidents | Zero per quarter | Breach sustained for one window | Backend engineer |

Set the measurement window for stale-data incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-017.9 Compliance mapping

<a id="pr-017-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-017.10 Anti-patterns

<a id="pr-017-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-017.11 Related controls

<a id="pr-017-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-016 | Production control | Caching |
| PR-020 | Production control | Timeouts |
| PR-046 | Production control | Fallbacks |

### PR-017.12 Reviewer questions

<a id="pr-017-12-reviewer-questions"></a>

- What user or business failure does cache invalidation prevent?
- How would we know within one hour that cache invalidation is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does cache invalidation interact with the related controls?
- What evidence would convince you the control is working?

### PR-017.13 Definition of done

<a id="pr-017-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-017.14 Documentation excerpt

<a id="pr-017-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-017
  name: Cache Invalidation
  category: Performance & Infrastructure
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Stale-data incidents: Zero per quarter
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-016, PR-020, PR-046
```

### PR-017.15 Worked failure story

<a id="pr-017-15-worked-failure-story"></a>

A team ships without cache invalidation. For weeks the gap is invisible. Then users see old prices, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that cache invalidation was not a first-class requirement with an owner, a test, and a signal.

### PR-017.16 Ownership by role

<a id="pr-017-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-017.17 Platform notes

<a id="pr-017-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-017.18 Audit evidence checklist

<a id="pr-017-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-017.19 Maturity model

<a id="pr-017-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-017.20 Implementation variants

<a id="pr-017-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-017.21 Common questions

<a id="pr-017-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For cache invalidation, that means passing the verification "Change a value and confirm the cache reflects it immediately." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Users see old prices. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-017.22 Rollback and recovery

<a id="pr-017-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-017.23 Metrics interpretation

<a id="pr-017-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-017.24 Teaching note

<a id="pr-017-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-017.25 Documentation links

<a id="pr-017-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-017.ts
  test: https://github.com/org/repo/blob/main/tests/pr-017.test.ts
  dashboard: https://grafana.example.com/d/pr-017
  runbook: https://runbooks.example.com/pr-017
```

### PR-017.26 Maintenance

<a id="pr-017-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

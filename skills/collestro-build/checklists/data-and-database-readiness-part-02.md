# Database, Data Management & Caching Production Controls (PR-001 to PR-017) (Part 2 of 3)

## PR-008 - Transactions

<a id="pr-008"></a>

| Field | Value |
| --- | --- |
| ID | PR-008 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | data, payments, safety |
| Order in volume | 8 of 103 |

> **Control summary**
>
> Group multi-step database writes so either every step succeeds or nothing is saved.

### PR-008.1 Why this control exists

<a id="pr-008-1-why-this-control-exists"></a>

Partial writes create inconsistent state: an order without payment, a user without a profile, an inventory decrement without a shipment. These inconsistencies are expensive to detect and repair.

The absence of this control usually appears first as a symptom: Order exists without payment. The underlying cause is typically: Writes are not atomic. The cost is usually paid by users before it becomes visible to the team.

### PR-008.2 Failure modes

<a id="pr-008-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Order exists without payment | Writes are not atomic | Wrap the flow in a transaction. |
| Inventory oversells | Read and write are not isolated | Use row locking or a serializable transaction. |
| Deadlocks under load | Transactions acquire locks in different orders | Acquire locks in a consistent order. |

### PR-008.3 Implementation

<a id="pr-008-3-implementation"></a>

1. **Identify operations that touch multiple tables or services.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Wrap local multi-step writes in a transaction.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Choose the right isolation level for the use case.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Handle commit failures and retries.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Use sagas or outbox patterns for cross-service workflows.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
await db.transaction(async (tx) => {
  const order = await tx.orders.create({ userId, total });
  await tx.inventory.decrement({ sku, qty });
  await tx.payments.create({ orderId: order.id, amount: total });
});
```

### PR-008.4 Verification

<a id="pr-008-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Force a failure after the first write and confirm no data persists.
- [ ] Check that concurrent transactions do not corrupt balances.
- [ ] Verify that the application surfaces a clear error on rollback.

### PR-008.5 Test matrix

<a id="pr-008-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for transactions | Edge cases covered and deterministic |
| Integration | Transactions with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of transactions | Critical journey completes without error |
| Failure injection | Dependency or data failure during transactions | Fails gracefully with a clear state |
| Load | Transactions under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for transactions | No unauthorized access or injection |
| Accessibility | State and messaging affected by transactions | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after transactions fails | Service or data restored within objective |

### PR-008.6 Operational detection

<a id="pr-008-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Order exists without payment
- Inventory oversells
- Deadlocks under load

For transactions, the first signal is usually order exists without payment. Pair the signal with a threshold, an owner, and a response.

### PR-008.7 Rollout

<a id="pr-008-7-rollout"></a>

**Recommended approach.** Add transaction boundaries incrementally, starting with payments and inventory.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-008.8 SLO and alerting

<a id="pr-008-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Partial-write incidents | Zero per quarter | Breach sustained for one window | Backend engineer |

Set the measurement window for partial-write incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-008.9 Compliance mapping

<a id="pr-008-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-008.10 Anti-patterns

<a id="pr-008-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-008.11 Related controls

<a id="pr-008-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-009 | Production control | Race Conditions |
| PR-010 | Production control | Row Locking |
| PR-022 | Production control | Idempotency |

### PR-008.12 Reviewer questions

<a id="pr-008-12-reviewer-questions"></a>

- What user or business failure does transactions prevent?
- How would we know within one hour that transactions is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does transactions interact with the related controls?
- What evidence would convince you the control is working?

### PR-008.13 Definition of done

<a id="pr-008-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-008.14 Documentation excerpt

<a id="pr-008-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-008
  name: Transactions
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Partial-write incidents: Zero per quarter
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-009, PR-010, PR-022
```

### PR-008.15 Worked failure story

<a id="pr-008-15-worked-failure-story"></a>

A team ships without transactions. For weeks the gap is invisible. Then order exists without payment, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that transactions was not a first-class requirement with an owner, a test, and a signal.

### PR-008.16 Ownership by role

<a id="pr-008-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-008.17 Platform notes

<a id="pr-008-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-008.18 Audit evidence checklist

<a id="pr-008-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-008.19 Maturity model

<a id="pr-008-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-008.20 Implementation variants

<a id="pr-008-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-008.21 Common questions

<a id="pr-008-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For transactions, that means passing the verification "Force a failure after the first write and confirm no data persists." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Order exists without payment. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-008.22 Rollback and recovery

<a id="pr-008-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-008.23 Metrics interpretation

<a id="pr-008-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-008.24 Teaching note

<a id="pr-008-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-008.25 Documentation links

<a id="pr-008-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-008.ts
  test: https://github.com/org/repo/blob/main/tests/pr-008.test.ts
  dashboard: https://grafana.example.com/d/pr-008
  runbook: https://runbooks.example.com/pr-008
```

### PR-008.26 Maintenance

<a id="pr-008-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-009 - Race Conditions

<a id="pr-009"></a>

| Field | Value |
| --- | --- |
| ID | PR-009 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | data, payments, concurrency |
| Order in volume | 9 of 103 |

> **Control summary**
>
> Prevent bugs when two users edit or buy the same item at the same moment.

### PR-009.1 Why this control exists

<a id="pr-009-1-why-this-control-exists"></a>

Two requests can read the same state and both decide they are allowed to proceed. The result is overselling, duplicate charges, or lost updates that appear only under concurrency.

The absence of this control usually appears first as a symptom: Overselling during a flash sale. The underlying cause is typically: Non-atomic check then update. The cost is usually paid by users before it becomes visible to the team.

### PR-009.2 Failure modes

<a id="pr-009-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Overselling during a flash sale | Non-atomic check then update | Use an atomic conditional update. |
| Duplicate payment | Retry after a timeout creates a second charge | Use an idempotency key. |
| Lost update | Two writes overwrite each other | Use version checks or row locks. |

### PR-009.3 Implementation

<a id="pr-009-3-implementation"></a>

1. **Map operations where two users can act on the same record.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use atomic updates, row locks, or optimistic versioning.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Add idempempotency keys to mutation endpoints.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Write a concurrency test that fires parallel requests.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor for duplicate or inconsistent outcomes.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
-- Atomic decrement only if enough stock exists
UPDATE inventory
SET stock = stock - 1
WHERE sku = 'SKU-123' AND stock > 0;

-- Check affected rows: 0 means sold out
```

### PR-009.4 Verification

<a id="pr-009-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Fire 50 parallel purchase requests for 10 units and confirm exactly 10 succeed.
- [ ] Confirm no duplicate payment is created.
- [ ] Check that the user sees a clear sold-out or conflict message.

### PR-009.5 Test matrix

<a id="pr-009-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for race conditions | Edge cases covered and deterministic |
| Integration | Race Conditions with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of race conditions | Critical journey completes without error |
| Failure injection | Dependency or data failure during race conditions | Fails gracefully with a clear state |
| Load | Race Conditions under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for race conditions | No unauthorized access or injection |
| Accessibility | State and messaging affected by race conditions | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after race conditions fails | Service or data restored within objective |

### PR-009.6 Operational detection

<a id="pr-009-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Overselling during a flash sale
- Duplicate payment
- Lost update

For race conditions, the first signal is usually overselling during a flash sale. Pair the signal with a threshold, an owner, and a response.

### PR-009.7 Rollout

<a id="pr-009-7-rollout"></a>

**Recommended approach.** Deploy concurrency tests in CI and run them against production-like data.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-009.8 SLO and alerting

<a id="pr-009-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Oversell and duplicate-charge incidents | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for oversell and duplicate-charge incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-009.9 Compliance mapping

<a id="pr-009-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-009.10 Anti-patterns

<a id="pr-009-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-009.11 Related controls

<a id="pr-009-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-010 | Production control | Row Locking |
| PR-022 | Production control | Idempotency |

### PR-009.12 Reviewer questions

<a id="pr-009-12-reviewer-questions"></a>

- What user or business failure does race conditions prevent?
- How would we know within one hour that race conditions is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does race conditions interact with the related controls?
- What evidence would convince you the control is working?

### PR-009.13 Definition of done

<a id="pr-009-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-009.14 Documentation excerpt

<a id="pr-009-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-009
  name: Race Conditions
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Oversell and duplicate-charge incidents: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-008, PR-010, PR-022
```

### PR-009.15 Worked failure story

<a id="pr-009-15-worked-failure-story"></a>

A team ships without race conditions. For weeks the gap is invisible. Then overselling during a flash sale, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that race conditions was not a first-class requirement with an owner, a test, and a signal.

### PR-009.16 Ownership by role

<a id="pr-009-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-009.17 Platform notes

<a id="pr-009-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-009.18 Audit evidence checklist

<a id="pr-009-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-009.19 Maturity model

<a id="pr-009-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-009.20 Implementation variants

<a id="pr-009-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-009.21 Common questions

<a id="pr-009-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For race conditions, that means passing the verification "Fire 50 parallel purchase requests for 10 units and confirm exactly 10 succeed." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Overselling during a flash sale. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-009.22 Rollback and recovery

<a id="pr-009-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-009.23 Metrics interpretation

<a id="pr-009-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-009.24 Teaching note

<a id="pr-009-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-009.25 Documentation links

<a id="pr-009-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-009.ts
  test: https://github.com/org/repo/blob/main/tests/pr-009.test.ts
  dashboard: https://grafana.example.com/d/pr-009
  runbook: https://runbooks.example.com/pr-009
```

### PR-009.26 Maintenance

<a id="pr-009-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-010 - Row Locking

<a id="pr-010"></a>

| Field | Value |
| --- | --- |
| ID | PR-010 |
| Category | Database & Data Management |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | data, concurrency, payments |
| Order in volume | 10 of 103 |

> **Control summary**
>
> Temporarily lock a database record while updating sensitive balances or inventory counts.

### PR-010.1 Why this control exists

<a id="pr-010-1-why-this-control-exists"></a>

Without a lock, two transactions can read the same balance and both write a stale result. Locking serializes access to the critical section and preserves correctness at the cost of throughput.

The absence of this control usually appears first as a symptom: Incorrect balance after concurrent transfers. The underlying cause is typically: No lock on the account row. The cost is usually paid by users before it becomes visible to the team.

### PR-010.2 Failure modes

<a id="pr-010-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Incorrect balance after concurrent transfers | No lock on the account row | Add SELECT FOR UPDATE. |
| Requests hang under contention | Long transactions holding locks | Shorten the transaction and add a timeout. |
| Deadlocks | Inconsistent lock ordering | Always lock rows in the same order. |

### PR-010.3 Implementation

<a id="pr-010-3-implementation"></a>

1. **Identify rows with high-contention updates.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use SELECT FOR UPDATE inside a transaction.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Keep the lock window as short as possible.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Set a lock timeout to avoid indefinite waits.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor lock waits and deadlocks.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
BEGIN;
SELECT balance FROM accounts WHERE id = 42 FOR UPDATE;
UPDATE accounts SET balance = balance - 100 WHERE id = 42;
COMMIT;
```

### PR-010.4 Verification

<a id="pr-010-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Run parallel transfers and confirm the final balance is correct.
- [ ] Measure lock wait time under load.
- [ ] Confirm lock timeouts surface as a retryable error.

### PR-010.5 Test matrix

<a id="pr-010-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for row locking | Edge cases covered and deterministic |
| Integration | Row Locking with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of row locking | Critical journey completes without error |
| Failure injection | Dependency or data failure during row locking | Fails gracefully with a clear state |
| Load | Row Locking under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for row locking | No unauthorized access or injection |
| Accessibility | State and messaging affected by row locking | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after row locking fails | Service or data restored within objective |

### PR-010.6 Operational detection

<a id="pr-010-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Incorrect balance after concurrent transfers
- Requests hang under contention
- Deadlocks

For row locking, the first signal is usually incorrect balance after concurrent transfers. Pair the signal with a threshold, an owner, and a response.

### PR-010.7 Rollout

<a id="pr-010-7-rollout"></a>

**Recommended approach.** Test with production-level concurrency in a load-testing environment.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-010.8 SLO and alerting

<a id="pr-010-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Lock wait p95 | Under 100 ms | Breach sustained for one window | Backend engineer |

Set the measurement window for lock wait p95 and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-010.9 Compliance mapping

<a id="pr-010-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-010.10 Anti-patterns

<a id="pr-010-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-010.11 Related controls

<a id="pr-010-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-008 | Production control | Transactions |
| PR-009 | Production control | Race Conditions |
| PR-018 | Production control | Load Testing |

### PR-010.12 Reviewer questions

<a id="pr-010-12-reviewer-questions"></a>

- What user or business failure does row locking prevent?
- How would we know within one hour that row locking is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does row locking interact with the related controls?
- What evidence would convince you the control is working?

### PR-010.13 Definition of done

<a id="pr-010-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-010.14 Documentation excerpt

<a id="pr-010-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-010
  name: Row Locking
  category: Database & Data Management
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Lock wait p95: Under 100 ms
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-008, PR-009, PR-018
```

### PR-010.15 Worked failure story

<a id="pr-010-15-worked-failure-story"></a>

A team ships without row locking. For weeks the gap is invisible. Then incorrect balance after concurrent transfers, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that row locking was not a first-class requirement with an owner, a test, and a signal.

### PR-010.16 Ownership by role

<a id="pr-010-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-010.17 Platform notes

<a id="pr-010-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-010.18 Audit evidence checklist

<a id="pr-010-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-010.19 Maturity model

<a id="pr-010-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-010.20 Implementation variants

<a id="pr-010-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-010.21 Common questions

<a id="pr-010-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For row locking, that means passing the verification "Run parallel transfers and confirm the final balance is correct." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Incorrect balance after concurrent transfers. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-010.22 Rollback and recovery

<a id="pr-010-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-010.23 Metrics interpretation

<a id="pr-010-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-010.24 Teaching note

<a id="pr-010-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-010.25 Documentation links

<a id="pr-010-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-010.ts
  test: https://github.com/org/repo/blob/main/tests/pr-010.test.ts
  dashboard: https://grafana.example.com/d/pr-010
  runbook: https://runbooks.example.com/pr-010
```

### PR-010.26 Maintenance

<a id="pr-010-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-011 - Unique Constraints

<a id="pr-011"></a>

| Field | Value |
| --- | --- |
| ID | PR-011 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, auth, safety |
| Order in volume | 11 of 103 |

> **Control summary**
>
> Enforce uniqueness at the database level for emails, usernames, and other natural keys.

### PR-011.1 Why this control exists

<a id="pr-011-1-why-this-control-exists"></a>

Application-level checks are subject to race conditions: two requests can both pass the check and both insert. A database constraint is the only reliable guarantee.

The absence of this control usually appears first as a symptom: Duplicate accounts created. The underlying cause is typically: Uniqueness enforced only in the application. The cost is usually paid by users before it becomes visible to the team.

### PR-011.2 Failure modes

<a id="pr-011-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Duplicate accounts created | Uniqueness enforced only in the application | Add a database constraint. |
| Migration fails on existing duplicates | No deduplication before constraint | Deduplicate first. |
| Case-variant duplicates | Case-sensitive comparison | Use a functional unique index on lower(email). |

### PR-011.3 Implementation

<a id="pr-011-3-implementation"></a>

1. **Identify columns that must be unique.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Add a unique constraint or unique index.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Handle the constraint violation with a user-friendly error.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Backfill or deduplicate existing data before adding the constraint.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Use case-insensitive collation where appropriate.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
CREATE UNIQUE INDEX CONCURRENTLY users_email_unique_idx ON users (lower(email));
```

### PR-011.4 Verification

<a id="pr-011-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Attempt to insert a duplicate and confirm the database rejects it.
- [ ] Confirm the application returns a friendly error.
- [ ] Check that existing duplicate data was resolved before applying.

### PR-011.5 Test matrix

<a id="pr-011-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for unique constraints | Edge cases covered and deterministic |
| Integration | Unique Constraints with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of unique constraints | Critical journey completes without error |
| Failure injection | Dependency or data failure during unique constraints | Fails gracefully with a clear state |
| Load | Unique Constraints under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for unique constraints | No unauthorized access or injection |
| Accessibility | State and messaging affected by unique constraints | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after unique constraints fails | Service or data restored within objective |

### PR-011.6 Operational detection

<a id="pr-011-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Duplicate accounts created
- Migration fails on existing duplicates
- Case-variant duplicates

For unique constraints, the first signal is usually duplicate accounts created. Pair the signal with a threshold, an owner, and a response.

### PR-011.7 Rollout

<a id="pr-011-7-rollout"></a>

**Recommended approach.** Add the constraint concurrently in PostgreSQL and monitor for violations.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-011.8 SLO and alerting

<a id="pr-011-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Duplicate key violations reaching users | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for duplicate key violations reaching users and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-011.9 Compliance mapping

<a id="pr-011-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-011.10 Anti-patterns

<a id="pr-011-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-011.11 Related controls

<a id="pr-011-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-004 | Production control | Migrations |
| PR-009 | Production control | Race Conditions |
| PR-048 | Production control | Input Validation |

### PR-011.12 Reviewer questions

<a id="pr-011-12-reviewer-questions"></a>

- What user or business failure does unique constraints prevent?
- How would we know within one hour that unique constraints is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does unique constraints interact with the related controls?
- What evidence would convince you the control is working?

### PR-011.13 Definition of done

<a id="pr-011-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-011.14 Documentation excerpt

<a id="pr-011-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-011
  name: Unique Constraints
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: S
  slo: Duplicate key violations reaching users: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-004, PR-009, PR-048
```

### PR-011.15 Worked failure story

<a id="pr-011-15-worked-failure-story"></a>

A team ships without unique constraints. For weeks the gap is invisible. Then duplicate accounts created, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that unique constraints was not a first-class requirement with an owner, a test, and a signal.

### PR-011.16 Ownership by role

<a id="pr-011-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-011.17 Platform notes

<a id="pr-011-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-011.18 Audit evidence checklist

<a id="pr-011-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-011.19 Maturity model

<a id="pr-011-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-011.20 Implementation variants

<a id="pr-011-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-011.21 Common questions

<a id="pr-011-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For unique constraints, that means passing the verification "Attempt to insert a duplicate and confirm the database rejects it." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Duplicate accounts created. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-011.22 Rollback and recovery

<a id="pr-011-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-011.23 Metrics interpretation

<a id="pr-011-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-011.24 Teaching note

<a id="pr-011-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-011.25 Documentation links

<a id="pr-011-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-011.ts
  test: https://github.com/org/repo/blob/main/tests/pr-011.test.ts
  dashboard: https://grafana.example.com/d/pr-011
  runbook: https://runbooks.example.com/pr-011
```

### PR-011.26 Maintenance

<a id="pr-011-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-012 - Foreign Keys

<a id="pr-012"></a>

| Field | Value |
| --- | --- |
| ID | PR-012 |
| Category | Database & Data Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, integrity |
| Order in volume | 12 of 103 |

> **Control summary**
>
> Link related tables properly so the database prevents broken or orphaned records.

### PR-012.1 Why this control exists

<a id="pr-012-1-why-this-control-exists"></a>

Orphaned records cause runtime errors, incorrect reports, and manual cleanup. Foreign keys move integrity enforcement from application code into the database, where it cannot be bypassed.

The absence of this control usually appears first as a symptom: Orders reference deleted users. The underlying cause is typically: No foreign key. The cost is usually paid by users before it becomes visible to the team.

### PR-012.2 Failure modes

<a id="pr-012-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Orders reference deleted users | No foreign key | Add a constraint with a deliberate delete policy. |
| Orphaned records block migration | Existing invalid data | Backfill or delete orphans first. |
| Cascade deletes remove too much | ON DELETE CASCADE chosen carelessly | Use RESTRICT or SET NULL where appropriate. |

### PR-012.3 Implementation

<a id="pr-012-3-implementation"></a>

1. **Review every one-to-many relationship.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Add foreign key constraints with an appropriate delete rule.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Backfill or remove orphaned records before adding the constraint.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Handle constraint violations in the application.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Document the delete policy.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
ALTER TABLE orders
  ADD CONSTRAINT orders_customer_fk
  FOREIGN KEY (customer_id) REFERENCES customers (id)
  ON DELETE RESTRICT;
```

### PR-012.4 Verification

<a id="pr-012-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Attempt to insert a child with a missing parent and confirm rejection.
- [ ] Attempt to delete a parent with children and confirm the configured behavior.
- [ ] Check for existing orphans before adding the constraint.

### PR-012.5 Test matrix

<a id="pr-012-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for foreign keys | Edge cases covered and deterministic |
| Integration | Foreign Keys with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of foreign keys | Critical journey completes without error |
| Failure injection | Dependency or data failure during foreign keys | Fails gracefully with a clear state |
| Load | Foreign Keys under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for foreign keys | No unauthorized access or injection |
| Accessibility | State and messaging affected by foreign keys | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after foreign keys fails | Service or data restored within objective |

### PR-012.6 Operational detection

<a id="pr-012-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Orders reference deleted users
- Orphaned records block migration
- Cascade deletes remove too much

For foreign keys, the first signal is usually orders reference deleted users. Pair the signal with a threshold, an owner, and a response.

### PR-012.7 Rollout

<a id="pr-012-7-rollout"></a>

**Recommended approach.** Add constraints in staging first and measure the performance impact.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-012.8 SLO and alerting

<a id="pr-012-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Orphaned record incidents | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for orphaned record incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-012.9 Compliance mapping

<a id="pr-012-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-012.10 Anti-patterns

<a id="pr-012-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-012.11 Related controls

<a id="pr-012-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-004 | Production control | Migrations |
| PR-013 | Production control | Soft Deletes |
| PR-084 | Production control | Account Deletion |

### PR-012.12 Reviewer questions

<a id="pr-012-12-reviewer-questions"></a>

- What user or business failure does foreign keys prevent?
- How would we know within one hour that foreign keys is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does foreign keys interact with the related controls?
- What evidence would convince you the control is working?

### PR-012.13 Definition of done

<a id="pr-012-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-012.14 Documentation excerpt

<a id="pr-012-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-012
  name: Foreign Keys
  category: Database & Data Management
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Orphaned record incidents: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-004, PR-013, PR-084
```

### PR-012.15 Worked failure story

<a id="pr-012-15-worked-failure-story"></a>

A team ships without foreign keys. For weeks the gap is invisible. Then orders reference deleted users, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that foreign keys was not a first-class requirement with an owner, a test, and a signal.

### PR-012.16 Ownership by role

<a id="pr-012-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-012.17 Platform notes

<a id="pr-012-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-012.18 Audit evidence checklist

<a id="pr-012-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-012.19 Maturity model

<a id="pr-012-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-012.20 Implementation variants

<a id="pr-012-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-012.21 Common questions

<a id="pr-012-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For foreign keys, that means passing the verification "Attempt to insert a child with a missing parent and confirm rejection." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Orders reference deleted users. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-012.22 Rollback and recovery

<a id="pr-012-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-012.23 Metrics interpretation

<a id="pr-012-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-012.24 Teaching note

<a id="pr-012-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-012.25 Documentation links

<a id="pr-012-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-012.ts
  test: https://github.com/org/repo/blob/main/tests/pr-012.test.ts
  dashboard: https://grafana.example.com/d/pr-012
  runbook: https://runbooks.example.com/pr-012
```

### PR-012.26 Maintenance

<a id="pr-012-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-013 - Soft Deletes

<a id="pr-013"></a>

| Field | Value |
| --- | --- |
| ID | PR-013 |
| Category | Database & Data Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, recovery, destructive |
| Order in volume | 13 of 103 |

> **Control summary**
>
> Mark records as deleted with a timestamp instead of permanently erasing data you might need later.

### PR-013.1 Why this control exists

<a id="pr-013-1-why-this-control-exists"></a>

Hard deletes destroy audit history, break foreign keys, and eliminate recovery options. Soft deletes preserve evidence and allow undo, at the cost of more complex queries.

The absence of this control usually appears first as a symptom: Deleted records still appear. The underlying cause is typically: Queries do not filter deleted_at. The cost is usually paid by users before it becomes visible to the team.

### PR-013.2 Failure modes

<a id="pr-013-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Deleted records still appear | Queries do not filter deleted_at | Apply a default scope. |
| Unique constraint blocks reuse of a deleted email | Constraint does not account for deleted_at | Use a partial unique index. |
| Storage grows indefinitely | No retention policy | Purge old soft-deleted records on a schedule. |

### PR-013.3 Implementation

<a id="pr-013-3-implementation"></a>

1. **Add a deleted_at column.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Filter deleted rows by default in the data layer.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Add an admin restore path.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Define a retention policy for permanent deletion.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Ensure unique constraints account for deleted rows.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
ALTER TABLE projects ADD COLUMN deleted_at timestamptz NULL;

CREATE INDEX projects_active_idx ON projects (tenant_id) WHERE deleted_at IS NULL;
```

### PR-013.4 Verification

<a id="pr-013-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm deleted records disappear from normal queries.
- [ ] Confirm an administrator can restore a deleted record.
- [ ] Check that unique constraints allow reusing a name after deletion.

### PR-013.5 Test matrix

<a id="pr-013-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for soft deletes | Edge cases covered and deterministic |
| Integration | Soft Deletes with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of soft deletes | Critical journey completes without error |
| Failure injection | Dependency or data failure during soft deletes | Fails gracefully with a clear state |
| Load | Soft Deletes under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for soft deletes | No unauthorized access or injection |
| Accessibility | State and messaging affected by soft deletes | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after soft deletes fails | Service or data restored within objective |

### PR-013.6 Operational detection

<a id="pr-013-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Deleted records still appear
- Unique constraint blocks reuse of a deleted email
- Storage grows indefinitely

For soft deletes, the first signal is usually deleted records still appear. Pair the signal with a threshold, an owner, and a response.

### PR-013.7 Rollout

<a id="pr-013-7-rollout"></a>

**Recommended approach.** Backfill deleted_at as null for existing rows and add the default scope.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-013.8 SLO and alerting

<a id="pr-013-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Accidental deletion recovery rate | Near 100% | Breach sustained for one window | Backend engineer |

Set the measurement window for accidental deletion recovery rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-013.9 Compliance mapping

<a id="pr-013-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| HIPAA | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-013.10 Anti-patterns

<a id="pr-013-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-013.11 Related controls

<a id="pr-013-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-012 | Production control | Foreign Keys |
| PR-084 | Production control | Account Deletion |
| PR-103 | Production control | Disaster Recovery Drills |

### PR-013.12 Reviewer questions

<a id="pr-013-12-reviewer-questions"></a>

- What user or business failure does soft deletes prevent?
- How would we know within one hour that soft deletes is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does soft deletes interact with the related controls?
- What evidence would convince you the control is working?

### PR-013.13 Definition of done

<a id="pr-013-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-013.14 Documentation excerpt

<a id="pr-013-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-013
  name: Soft Deletes
  category: Database & Data Management
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Accidental deletion recovery rate: Near 100%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-012, PR-084, PR-103
```

### PR-013.15 Worked failure story

<a id="pr-013-15-worked-failure-story"></a>

A team ships without soft deletes. For weeks the gap is invisible. Then deleted records still appear, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that soft deletes was not a first-class requirement with an owner, a test, and a signal.

### PR-013.16 Ownership by role

<a id="pr-013-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-013.17 Platform notes

<a id="pr-013-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-013.18 Audit evidence checklist

<a id="pr-013-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-013.19 Maturity model

<a id="pr-013-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-013.20 Implementation variants

<a id="pr-013-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-013.21 Common questions

<a id="pr-013-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For soft deletes, that means passing the verification "Confirm deleted records disappear from normal queries." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Deleted records still appear. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-013.22 Rollback and recovery

<a id="pr-013-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-013.23 Metrics interpretation

<a id="pr-013-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-013.24 Teaching note

<a id="pr-013-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-013.25 Documentation links

<a id="pr-013-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-013.ts
  test: https://github.com/org/repo/blob/main/tests/pr-013.test.ts
  dashboard: https://grafana.example.com/d/pr-013
  runbook: https://runbooks.example.com/pr-013
```

### PR-013.26 Maintenance

<a id="pr-013-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-014 - Pagination

<a id="pr-014"></a>

| Field | Value |
| --- | --- |
| ID | PR-014 |
| Category | Database & Data Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, performance, navigation |
| Order in volume | 14 of 103 |

> **Control summary**
>
> Load data in small pages instead of returning thousands of records in a single API response.

### PR-014.1 Why this control exists

<a id="pr-014-1-why-this-control-exists"></a>

Unbounded responses consume memory, bandwidth, and database time. They also create slow pages on mobile networks and make the interface unresponsive.

The absence of this control usually appears first as a symptom: Response grows with data size. The underlying cause is typically: No server-side limit. The cost is usually paid by users before it becomes visible to the team.

### PR-014.2 Failure modes

<a id="pr-014-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Response grows with data size | No server-side limit | Enforce a maximum page size. |
| Items disappear or duplicate across pages | Offset pagination over changing data | Use cursor pagination. |
| Total count query is slow | Counting every row on each request | Cache or approximate the count. |

### PR-014.3 Implementation

<a id="pr-014-3-implementation"></a>

1. **Add a default page size and a maximum limit.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use cursor pagination for large or changing datasets.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Expose total counts only when needed.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Render lists with virtualization on the client.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with production-sized data.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const limit = Math.min(Number(searchParams.get('limit') ?? 25), 100);
const cursor = searchParams.get('cursor');
const items = await db.orders.findMany({
  take: limit,
  skip: cursor ? 1 : 0,
  cursor: cursor ? { id: cursor } : undefined,
  orderBy: { id: 'desc' },
});
```

### PR-014.4 Verification

<a id="pr-014-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Request a large page and confirm the server enforces the maximum.
- [ ] Confirm cursor pagination does not skip or duplicate rows.
- [ ] Measure response size and latency at the maximum page size.

### PR-014.5 Test matrix

<a id="pr-014-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for pagination | Edge cases covered and deterministic |
| Integration | Pagination with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of pagination | Critical journey completes without error |
| Failure injection | Dependency or data failure during pagination | Fails gracefully with a clear state |
| Load | Pagination under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for pagination | No unauthorized access or injection |
| Accessibility | State and messaging affected by pagination | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after pagination fails | Service or data restored within objective |

### PR-014.6 Operational detection

<a id="pr-014-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Response grows with data size
- Items disappear or duplicate across pages
- Total count query is slow

For pagination, the first signal is usually response grows with data size. Pair the signal with a threshold, an owner, and a response.

### PR-014.7 Rollout

<a id="pr-014-7-rollout"></a>

**Recommended approach.** Add a default limit first, then migrate clients to cursor pagination.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-014.8 SLO and alerting

<a id="pr-014-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Maximum API response size | Under 1 MB for list endpoints | Breach sustained for one window | Backend engineer |

Set the measurement window for maximum api response size and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-014.9 Compliance mapping

<a id="pr-014-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-014.10 Anti-patterns

<a id="pr-014-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-014.11 Related controls

<a id="pr-014-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-001 | Production control | Indexes |
| PR-033 | Production control | Bundle Size |
| STATE-42 | UI state | Infinite Scroll End |

### PR-014.12 Reviewer questions

<a id="pr-014-12-reviewer-questions"></a>

- What user or business failure does pagination prevent?
- How would we know within one hour that pagination is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does pagination interact with the related controls?
- What evidence would convince you the control is working?

### PR-014.13 Definition of done

<a id="pr-014-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-014.14 Documentation excerpt

<a id="pr-014-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-014
  name: Pagination
  category: Database & Data Management
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Maximum API response size: Under 1 MB for list endpoints
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-001, PR-033, STATE-42
```

### PR-014.15 Worked failure story

<a id="pr-014-15-worked-failure-story"></a>

A team ships without pagination. For weeks the gap is invisible. Then response grows with data size, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that pagination was not a first-class requirement with an owner, a test, and a signal.

### PR-014.16 Ownership by role

<a id="pr-014-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-014.17 Platform notes

<a id="pr-014-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-014.18 Audit evidence checklist

<a id="pr-014-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-014.19 Maturity model

<a id="pr-014-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-014.20 Implementation variants

<a id="pr-014-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-014.21 Common questions

<a id="pr-014-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For pagination, that means passing the verification "Request a large page and confirm the server enforces the maximum." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Response grows with data size. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-014.22 Rollback and recovery

<a id="pr-014-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-014.23 Metrics interpretation

<a id="pr-014-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-014.24 Teaching note

<a id="pr-014-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-014.25 Documentation links

<a id="pr-014-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-014.ts
  test: https://github.com/org/repo/blob/main/tests/pr-014.test.ts
  dashboard: https://grafana.example.com/d/pr-014
  runbook: https://runbooks.example.com/pr-014
```

### PR-014.26 Maintenance

<a id="pr-014-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

# Database, Data Management & Caching Production Controls (PR-001 to PR-017) (Part 1 of 3)

# Database, Data Management & Caching Production Controls

## PR-001 - Indexes

<a id="pr-001"></a>

| Field | Value |
| --- | --- |
| ID | PR-001 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, performance |
| Order in volume | 1 of 103 |

> **Control summary**
>
> Add database indexes on columns used for frequent searches, filters, joins, and sorting.

### PR-001.1 Why this control exists

<a id="pr-001-1-why-this-control-exists"></a>

Without indexes the database scans every row for each query. As tables grow, response times degrade linearly or worse, and the slowdown appears suddenly under load rather than gradually.

The absence of this control usually appears first as a symptom: Query latency grows with table size. The underlying cause is typically: Missing index on the filter or sort column. The cost is usually paid by users before it becomes visible to the team.

### PR-001.2 Failure modes

<a id="pr-001-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Query latency grows with table size | Missing index on the filter or sort column | Add the index and re-test the execution plan. |
| Write throughput drops after indexing | Too many indexes on a write-heavy table | Remove unused indexes and consolidate duplicates. |
| Index is never used | Leading column does not match the query | Reorder the composite index to match the predicate. |

### PR-001.3 Implementation

<a id="pr-001-3-implementation"></a>

1. **Identify the queries behind the slowest endpoints and the columns in their WHERE, JOIN, and ORDER BY clauses.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Inspect existing indexes and execution plans before adding new ones.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Create single-column or composite indexes in the order that matches the query predicates.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Measure query latency before and after the change on a production-sized dataset.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Remove unused indexes that add write cost without read benefit.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
-- Inspect the current plan
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC;

-- Add a composite index matching the predicate and sort
CREATE INDEX CONCURRENTLY orders_customer_created_idx ON orders (customer_id, created_at DESC);
```

### PR-001.4 Verification

<a id="pr-001-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the execution plan uses an index scan rather than a sequential scan.
- [ ] Compare p95 query latency before and after on a production-sized copy.
- [ ] Check that write throughput has not regressed materially.

### PR-001.5 Test matrix

<a id="pr-001-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for indexes | Edge cases covered and deterministic |
| Integration | Indexes with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of indexes | Critical journey completes without error |
| Failure injection | Dependency or data failure during indexes | Fails gracefully with a clear state |
| Load | Indexes under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for indexes | No unauthorized access or injection |
| Accessibility | State and messaging affected by indexes | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after indexes fails | Service or data restored within objective |

### PR-001.6 Operational detection

<a id="pr-001-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Query latency grows with table size
- Write throughput drops after indexing
- Index is never used

For indexes, the first signal is usually query latency grows with table size. Pair the signal with a threshold, an owner, and a response.

### PR-001.7 Rollout

<a id="pr-001-7-rollout"></a>

**Recommended approach.** Create indexes concurrently in PostgreSQL to avoid table locks; schedule on large tables during low traffic.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-001.8 SLO and alerting

<a id="pr-001-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| p95 query latency for indexed paths | Under 100 ms at production scale | Breach sustained for one window | Backend engineer |

Set the measurement window for p95 query latency for indexed paths and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-001.9 Compliance mapping

<a id="pr-001-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-001.10 Anti-patterns

<a id="pr-001-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-001.11 Related controls

<a id="pr-001-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-002 | Production control | N+1 Queries |
| PR-014 | Production control | Pagination |
| PR-018 | Production control | Load Testing |

### PR-001.12 Reviewer questions

<a id="pr-001-12-reviewer-questions"></a>

- What user or business failure does indexes prevent?
- How would we know within one hour that indexes is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does indexes interact with the related controls?
- What evidence would convince you the control is working?

### PR-001.13 Definition of done

<a id="pr-001-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-001.14 Documentation excerpt

<a id="pr-001-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-001
  name: Indexes
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: S
  slo: p95 query latency for indexed paths: Under 100 ms at production scale
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-002, PR-014, PR-018
```

### PR-001.15 Worked failure story

<a id="pr-001-15-worked-failure-story"></a>

A team ships without indexes. For weeks the gap is invisible. Then query latency grows with table size, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that indexes was not a first-class requirement with an owner, a test, and a signal.

### PR-001.16 Ownership by role

<a id="pr-001-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-001.17 Platform notes

<a id="pr-001-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-001.18 Audit evidence checklist

<a id="pr-001-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-001.19 Maturity model

<a id="pr-001-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-001.20 Implementation variants

<a id="pr-001-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-001.21 Common questions

<a id="pr-001-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For indexes, that means passing the verification "Confirm the execution plan uses an index scan rather than a sequential scan." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Query latency grows with table size. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-001.22 Rollback and recovery

<a id="pr-001-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-001.23 Metrics interpretation

<a id="pr-001-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-001.24 Teaching note

<a id="pr-001-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-001.25 Documentation links

<a id="pr-001-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-001.ts
  test: https://github.com/org/repo/blob/main/tests/pr-001.test.ts
  dashboard: https://grafana.example.com/d/pr-001
  runbook: https://runbooks.example.com/pr-001
```

### PR-001.26 Maintenance

<a id="pr-001-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-002 - N+1 Queries

<a id="pr-002"></a>

| Field | Value |
| --- | --- |
| ID | PR-002 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | data, performance |
| Order in volume | 2 of 103 |

> **Control summary**
>
> Avoid running a separate database query inside a loop; fetch related data in one or two queries.

### PR-002.1 Why this control exists

<a id="pr-002-1-why-this-control-exists"></a>

A page listing 100 items can trigger 101 queries. Latency multiplies with list size, connection pools exhaust, and the failure appears only when production data is large enough.

The absence of this control usually appears first as a symptom: Page latency scales with row count. The underlying cause is typically: Per-item queries inside a loop. The cost is usually paid by users before it becomes visible to the team.

### PR-002.2 Failure modes

<a id="pr-002-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Page latency scales with row count | Per-item queries inside a loop | Batch related data into one query. |
| Connection pool exhaustion under load | Too many simultaneous queries | Use a data loader and connection pooling. |
| Missing related data after batching | Join condition excludes null relations | Use a left join and handle missing values. |

### PR-002.3 Implementation

<a id="pr-002-3-implementation"></a>

1. **Enable query logging or an ORM debug mode in staging.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Identify loops that issue queries per item.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Replace with a JOIN, batched IN clause, or a data loader.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add a query-count assertion to tests.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor query count per request in production.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
// Before: one query per order
const orders = await db.orders.findAll();
for (const order of orders) {
  order.customer = await db.customers.findById(order.customerId);
}

// After: two queries total
const orders = await db.orders.findAll({ include: db.customers });
```

### PR-002.4 Verification

<a id="pr-002-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Count queries per request before and after the change.
- [ ] Confirm related data is complete for every item.
- [ ] Check that query count stays constant as list size grows.

### PR-002.5 Test matrix

<a id="pr-002-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for n+1 queries | Edge cases covered and deterministic |
| Integration | N+1 Queries with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of n+1 queries | Critical journey completes without error |
| Failure injection | Dependency or data failure during n+1 queries | Fails gracefully with a clear state |
| Load | N+1 Queries under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for n+1 queries | No unauthorized access or injection |
| Accessibility | State and messaging affected by n+1 queries | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after n+1 queries fails | Service or data restored within objective |

### PR-002.6 Operational detection

<a id="pr-002-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Page latency scales with row count
- Connection pool exhaustion under load
- Missing related data after batching

For n+1 queries, the first signal is usually page latency scales with row count. Pair the signal with a threshold, an owner, and a response.

### PR-002.7 Rollout

<a id="pr-002-7-rollout"></a>

**Recommended approach.** Deploy behind a feature flag and compare query counts and latency in production.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-002.8 SLO and alerting

<a id="pr-002-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Queries per page request | Bounded and independent of list size | Breach sustained for one window | Backend engineer |

Set the measurement window for queries per page request and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-002.9 Compliance mapping

<a id="pr-002-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-002.10 Anti-patterns

<a id="pr-002-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-002.11 Related controls

<a id="pr-002-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-003 | Production control | Connection Pooling |
| PR-018 | Production control | Load Testing |
| PR-033 | Production control | Bundle Size |

### PR-002.12 Reviewer questions

<a id="pr-002-12-reviewer-questions"></a>

- What user or business failure does n+1 queries prevent?
- How would we know within one hour that n+1 queries is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does n+1 queries interact with the related controls?
- What evidence would convince you the control is working?

### PR-002.13 Definition of done

<a id="pr-002-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-002.14 Documentation excerpt

<a id="pr-002-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-002
  name: N+1 Queries
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Queries per page request: Bounded and independent of list size
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-003, PR-018, PR-033
```

### PR-002.15 Worked failure story

<a id="pr-002-15-worked-failure-story"></a>

A team ships without n+1 queries. For weeks the gap is invisible. Then page latency scales with row count, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that n+1 queries was not a first-class requirement with an owner, a test, and a signal.

### PR-002.16 Ownership by role

<a id="pr-002-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-002.17 Platform notes

<a id="pr-002-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-002.18 Audit evidence checklist

<a id="pr-002-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-002.19 Maturity model

<a id="pr-002-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-002.20 Implementation variants

<a id="pr-002-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-002.21 Common questions

<a id="pr-002-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For n+1 queries, that means passing the verification "Count queries per request before and after the change." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Page latency scales with row count. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-002.22 Rollback and recovery

<a id="pr-002-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-002.23 Metrics interpretation

<a id="pr-002-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-002.24 Teaching note

<a id="pr-002-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-002.25 Documentation links

<a id="pr-002-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-002.ts
  test: https://github.com/org/repo/blob/main/tests/pr-002.test.ts
  dashboard: https://grafana.example.com/d/pr-002
  runbook: https://runbooks.example.com/pr-002
```

### PR-002.26 Maintenance

<a id="pr-002-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-003 - Connection Pooling

<a id="pr-003"></a>

| Field | Value |
| --- | --- |
| ID | PR-003 |
| Category | Database & Data Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | data, performance, reliability |
| Order in volume | 3 of 103 |

> **Control summary**
>
> Reuse open database connections instead of opening a new connection for every request.

### PR-003.1 Why this control exists

<a id="pr-003-1-why-this-control-exists"></a>

Opening a connection requires a TCP handshake, TLS negotiation, and authentication. Under load this overhead dominates and the database hits its connection limit, causing failures that look like application bugs.

The absence of this control usually appears first as a symptom: Database refuses connections under load. The underlying cause is typically: Pool size times instances exceeds the database limit. The cost is usually paid by users before it becomes visible to the team.

### PR-003.2 Failure modes

<a id="pr-003-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Database refuses connections under load | Pool size times instances exceeds the database limit | Reduce pool size or add a pooler. |
| Requests hang when the pool is exhausted | No connection timeout configured | Set a connection timeout and fail fast. |
| Stale connections after a failover | Connections are not validated or recycled | Set lifetime and validation. |

### PR-003.3 Implementation

<a id="pr-003-3-implementation"></a>

1. **Configure a pool with minimum and maximum connections.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Size the pool to the database's max connections divided by the number of app instances.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Set connection lifetime and idle timeouts.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add pool metrics and alerting.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test behavior when the pool is exhausted.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 5_000,
});
```

### PR-003.4 Verification

<a id="pr-003-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the application reuses connections across requests.
- [ ] Simulate pool exhaustion and verify timeouts fail fast with a clear error.
- [ ] Check that total connections across instances stay below the database limit.

### PR-003.5 Test matrix

<a id="pr-003-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for connection pooling | Edge cases covered and deterministic |
| Integration | Connection Pooling with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of connection pooling | Critical journey completes without error |
| Failure injection | Dependency or data failure during connection pooling | Fails gracefully with a clear state |
| Load | Connection Pooling under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for connection pooling | No unauthorized access or injection |
| Accessibility | State and messaging affected by connection pooling | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after connection pooling fails | Service or data restored within objective |

### PR-003.6 Operational detection

<a id="pr-003-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Database refuses connections under load
- Requests hang when the pool is exhausted
- Stale connections after a failover

For connection pooling, the first signal is usually database refuses connections under load. Pair the signal with a threshold, an owner, and a response.

### PR-003.7 Rollout

<a id="pr-003-7-rollout"></a>

**Recommended approach.** Enable metrics first, then tune pool size based on observed saturation.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-003.8 SLO and alerting

<a id="pr-003-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Pool wait time | Under 50 ms at p95 | Breach sustained for one window | Backend engineer |

Set the measurement window for pool wait time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-003.9 Compliance mapping

<a id="pr-003-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-003.10 Anti-patterns

<a id="pr-003-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-003.11 Related controls

<a id="pr-003-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-001 | Production control | Indexes |
| PR-018 | Production control | Load Testing |
| PR-038 | Production control | Health Checks |

### PR-003.12 Reviewer questions

<a id="pr-003-12-reviewer-questions"></a>

- What user or business failure does connection pooling prevent?
- How would we know within one hour that connection pooling is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does connection pooling interact with the related controls?
- What evidence would convince you the control is working?

### PR-003.13 Definition of done

<a id="pr-003-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-003.14 Documentation excerpt

<a id="pr-003-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-003
  name: Connection Pooling
  category: Database & Data Management
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Pool wait time: Under 50 ms at p95
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-001, PR-018, PR-038
```

### PR-003.15 Worked failure story

<a id="pr-003-15-worked-failure-story"></a>

A team ships without connection pooling. For weeks the gap is invisible. Then database refuses connections under load, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that connection pooling was not a first-class requirement with an owner, a test, and a signal.

### PR-003.16 Ownership by role

<a id="pr-003-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-003.17 Platform notes

<a id="pr-003-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-003.18 Audit evidence checklist

<a id="pr-003-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-003.19 Maturity model

<a id="pr-003-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-003.20 Implementation variants

<a id="pr-003-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-003.21 Common questions

<a id="pr-003-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For connection pooling, that means passing the verification "Confirm the application reuses connections across requests." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Database refuses connections under load. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-003.22 Rollback and recovery

<a id="pr-003-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-003.23 Metrics interpretation

<a id="pr-003-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-003.24 Teaching note

<a id="pr-003-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-003.25 Documentation links

<a id="pr-003-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-003.ts
  test: https://github.com/org/repo/blob/main/tests/pr-003.test.ts
  dashboard: https://grafana.example.com/d/pr-003
  runbook: https://runbooks.example.com/pr-003
```

### PR-003.26 Maintenance

<a id="pr-003-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-004 - Migrations

<a id="pr-004"></a>

| Field | Value |
| --- | --- |
| ID | PR-004 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | data, process, reliability |
| Order in volume | 4 of 103 |

> **Control summary**
>
> Track every table and column change in versioned migration scripts instead of editing live tables manually.

### PR-004.1 Why this control exists

<a id="pr-004-1-why-this-control-exists"></a>

Manual changes are undocumented, unreproducible, and impossible to roll back safely. They also create drift between environments that surfaces as production-only bugs.

The absence of this control usually appears first as a symptom: Production schema drifts from staging. The underlying cause is typically: Manual changes applied only in production. The cost is usually paid by users before it becomes visible to the team.

### PR-004.2 Failure modes

<a id="pr-004-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Production schema drifts from staging | Manual changes applied only in production | Ban manual changes and reconcile schemas. |
| Deployment fails after migration | Application expects a column that does not exist yet | Migrate before deploying the new version. |
| Irreversible migration | Drop column without a backup or staged rollout | Stage destructive changes across releases. |

### PR-004.3 Implementation

<a id="pr-004-3-implementation"></a>

1. **Adopt a migration tool with versioned files.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Generate migrations from schema changes and review the SQL.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Run migrations in CI against a disposable database.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Apply migrations before the new application version starts.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Record the migration version in deployment logs.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
-- 20261204_add_orders_index.sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS orders_customer_idx ON orders (customer_id);

-- 20261205_add_soft_delete.sql
ALTER TABLE projects ADD COLUMN deleted_at timestamptz NULL;
```

### PR-004.4 Verification

<a id="pr-004-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Run the full migration history on an empty database.
- [ ] Confirm a fresh environment matches production schema.
- [ ] Verify that the deployed application expects the migrated schema.

### PR-004.5 Test matrix

<a id="pr-004-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for migrations | Edge cases covered and deterministic |
| Integration | Migrations with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of migrations | Critical journey completes without error |
| Failure injection | Dependency or data failure during migrations | Fails gracefully with a clear state |
| Load | Migrations under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for migrations | No unauthorized access or injection |
| Accessibility | State and messaging affected by migrations | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after migrations fails | Service or data restored within objective |

### PR-004.6 Operational detection

<a id="pr-004-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Production schema drifts from staging
- Deployment fails after migration
- Irreversible migration

For migrations, the first signal is usually production schema drifts from staging. Pair the signal with a threshold, an owner, and a response.

### PR-004.7 Rollout

<a id="pr-004-7-rollout"></a>

**Recommended approach.** Use backward-compatible migrations for one release before removing old columns.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-004.8 SLO and alerting

<a id="pr-004-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Schema drift incidents | Zero per quarter | Breach sustained for one window | Backend engineer |

Set the measurement window for schema drift incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-004.9 Compliance mapping

<a id="pr-004-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-004.10 Anti-patterns

<a id="pr-004-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-004.11 Related controls

<a id="pr-004-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-005 | Production control | Migration Rollbacks |
| PR-067 | Production control | Staging |
| PR-075 | Production control | SSL Renewal |

### PR-004.12 Reviewer questions

<a id="pr-004-12-reviewer-questions"></a>

- What user or business failure does migrations prevent?
- How would we know within one hour that migrations is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does migrations interact with the related controls?
- What evidence would convince you the control is working?

### PR-004.13 Definition of done

<a id="pr-004-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-004.14 Documentation excerpt

<a id="pr-004-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-004
  name: Migrations
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Schema drift incidents: Zero per quarter
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-005, PR-067, PR-075
```

### PR-004.15 Worked failure story

<a id="pr-004-15-worked-failure-story"></a>

A team ships without migrations. For weeks the gap is invisible. Then production schema drifts from staging, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that migrations was not a first-class requirement with an owner, a test, and a signal.

### PR-004.16 Ownership by role

<a id="pr-004-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-004.17 Platform notes

<a id="pr-004-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-004.18 Audit evidence checklist

<a id="pr-004-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-004.19 Maturity model

<a id="pr-004-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-004.20 Implementation variants

<a id="pr-004-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-004.21 Common questions

<a id="pr-004-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For migrations, that means passing the verification "Run the full migration history on an empty database." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Production schema drifts from staging. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-004.22 Rollback and recovery

<a id="pr-004-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-004.23 Metrics interpretation

<a id="pr-004-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-004.24 Teaching note

<a id="pr-004-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-004.25 Documentation links

<a id="pr-004-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-004.ts
  test: https://github.com/org/repo/blob/main/tests/pr-004.test.ts
  dashboard: https://grafana.example.com/d/pr-004
  runbook: https://runbooks.example.com/pr-004
```

### PR-004.26 Maintenance

<a id="pr-004-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-005 - Migration Rollbacks

<a id="pr-005"></a>

| Field | Value |
| --- | --- |
| ID | PR-005 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | data, safety, reliability |
| Order in volume | 5 of 103 |

> **Control summary**
>
> Keep a safe undo plan for every schema change in case a migration breaks the live application.

### PR-005.1 Why this control exists

<a id="pr-005-1-why-this-control-exists"></a>

Downtime during a failed migration is costly and stressful. Rollbacks are impossible if the migration destroyed data or if the application cannot run against the old schema.

The absence of this control usually appears first as a symptom: Cannot roll back after a bad migration. The underlying cause is typically: No down migration or data backup. The cost is usually paid by users before it becomes visible to the team.

### PR-005.2 Failure modes

<a id="pr-005-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Cannot roll back after a bad migration | No down migration or data backup | Create a reversal plan before applying. |
| Rollback loses new data | Down migration drops a populated column | Copy data to a backup table first. |
| Application and schema are incompatible | Deployment order is wrong | Deploy backward-compatible code first. |

### PR-005.3 Implementation

<a id="pr-005-3-implementation"></a>

1. **Classify each migration as reversible, irreversible, or staged.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Write a down migration or a documented manual reversal.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Back up the affected tables before destructive changes.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test the rollback in staging.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Keep the previous application version deployable against the new schema.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```sql
-- Reversible: add nullable column
ALTER TABLE users ADD COLUMN phone text NULL;
-- Down: drop the column
ALTER TABLE users DROP COLUMN phone;

-- Irreversible: drop and recreate a column with data
-- Back up first, then stage the change across two releases.
```

### PR-005.4 Verification

<a id="pr-005-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Test the rollback path in staging with production-like data.
- [ ] Confirm the previous application version still boots.
- [ ] Verify backups exist before irreversible changes.

### PR-005.5 Test matrix

<a id="pr-005-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for migration rollbacks | Edge cases covered and deterministic |
| Integration | Migration Rollbacks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of migration rollbacks | Critical journey completes without error |
| Failure injection | Dependency or data failure during migration rollbacks | Fails gracefully with a clear state |
| Load | Migration Rollbacks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for migration rollbacks | No unauthorized access or injection |
| Accessibility | State and messaging affected by migration rollbacks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after migration rollbacks fails | Service or data restored within objective |

### PR-005.6 Operational detection

<a id="pr-005-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Cannot roll back after a bad migration
- Rollback loses new data
- Application and schema are incompatible

For migration rollbacks, the first signal is usually cannot roll back after a bad migration. Pair the signal with a threshold, an owner, and a response.

### PR-005.7 Rollout

<a id="pr-005-7-rollout"></a>

**Recommended approach.** Practice a rollback in staging before every major migration.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-005.8 SLO and alerting

<a id="pr-005-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Recovery time from a bad migration | Under 15 minutes | Breach sustained for one window | Backend engineer |

Set the measurement window for recovery time from a bad migration and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-005.9 Compliance mapping

<a id="pr-005-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-005.10 Anti-patterns

<a id="pr-005-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-005.11 Related controls

<a id="pr-005-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-004 | Production control | Migrations |
| PR-042 | Production control | Rollbacks |
| PR-103 | Production control | Disaster Recovery Drills |

### PR-005.12 Reviewer questions

<a id="pr-005-12-reviewer-questions"></a>

- What user or business failure does migration rollbacks prevent?
- How would we know within one hour that migration rollbacks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does migration rollbacks interact with the related controls?
- What evidence would convince you the control is working?

### PR-005.13 Definition of done

<a id="pr-005-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-005.14 Documentation excerpt

<a id="pr-005-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-005
  name: Migration Rollbacks
  category: Database & Data Management
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Recovery time from a bad migration: Under 15 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-004, PR-042, PR-103
```

### PR-005.15 Worked failure story

<a id="pr-005-15-worked-failure-story"></a>

A team ships without migration rollbacks. For weeks the gap is invisible. Then cannot roll back after a bad migration, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that migration rollbacks was not a first-class requirement with an owner, a test, and a signal.

### PR-005.16 Ownership by role

<a id="pr-005-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-005.17 Platform notes

<a id="pr-005-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-005.18 Audit evidence checklist

<a id="pr-005-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-005.19 Maturity model

<a id="pr-005-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-005.20 Implementation variants

<a id="pr-005-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-005.21 Common questions

<a id="pr-005-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For migration rollbacks, that means passing the verification "Test the rollback path in staging with production-like data." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Cannot roll back after a bad migration. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-005.22 Rollback and recovery

<a id="pr-005-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-005.23 Metrics interpretation

<a id="pr-005-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-005.24 Teaching note

<a id="pr-005-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-005.25 Documentation links

<a id="pr-005-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-005.ts
  test: https://github.com/org/repo/blob/main/tests/pr-005.test.ts
  dashboard: https://grafana.example.com/d/pr-005
  runbook: https://runbooks.example.com/pr-005
```

### PR-005.26 Maintenance

<a id="pr-005-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-006 - Backups

<a id="pr-006"></a>

| Field | Value |
| --- | --- |
| ID | PR-006 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | S |
| Primary owner | Site reliability engineer |
| Tags | data, reliability, safety |
| Order in volume | 6 of 103 |

> **Control summary**
>
> Schedule automatic daily database backups and store copies in a separate, secure location.

### PR-006.1 Why this control exists

<a id="pr-006-1-why-this-control-exists"></a>

Hardware fails, people delete data, and ransomware encrypts it. A backup in the same region or account can be destroyed by the same incident that damaged the primary.

The absence of this control usually appears first as a symptom: No backup available when needed. The underlying cause is typically: Backup job silently failed. The cost is usually paid by users before it becomes visible to the team.

### PR-006.2 Failure modes

<a id="pr-006-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| No backup available when needed | Backup job silently failed | Add success monitoring and alerting. |
| Backup destroyed with the primary | Same region or account | Replicate to a separate location. |
| Restore fails | Backup is corrupt or incomplete | Test restores regularly. |

### PR-006.3 Implementation

<a id="pr-006-3-implementation"></a>

1. **Enable automated daily backups with point-in-time recovery if available.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Store backups in a separate account, region, or provider.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Encrypt backups at rest and restrict access.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Set retention to meet business and legal needs.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor backup success and alert on failure.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```bash
# Verify the latest restore point
aws rds describe-db-instances --db-instance-identifier prod --query 'DBInstances[0].LatestRestorableTime'

# Export a logical backup to a separate account bucket
pg_dump $DATABASE_URL | gpg --encrypt --recipient ops@example.com | aws s3 cp - s3://company-backups/db/$(date +%F).sql.gz.gpg
```

### PR-006.4 Verification

<a id="pr-006-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm a backup exists for every day in the retention window.
- [ ] Check that the backup bucket is in a separate account or region.
- [ ] Verify backup access requires multi-factor authentication.

### PR-006.5 Test matrix

<a id="pr-006-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for backups | Edge cases covered and deterministic |
| Integration | Backups with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of backups | Critical journey completes without error |
| Failure injection | Dependency or data failure during backups | Fails gracefully with a clear state |
| Load | Backups under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for backups | No unauthorized access or injection |
| Accessibility | State and messaging affected by backups | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after backups fails | Service or data restored within objective |

### PR-006.6 Operational detection

<a id="pr-006-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- No backup available when needed
- Backup destroyed with the primary
- Restore fails

For backups, the first signal is usually no backup available when needed. Pair the signal with a threshold, an owner, and a response.

### PR-006.7 Rollout

<a id="pr-006-7-rollout"></a>

**Recommended approach.** Start with daily logical backups, then add point-in-time recovery.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-006.8 SLO and alerting

<a id="pr-006-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Backup success rate | 100% of scheduled jobs | Breach sustained for one window | Site reliability engineer |

Set the measurement window for backup success rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-006.9 Compliance mapping

<a id="pr-006-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| ISO 27001 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| HIPAA | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-006.10 Anti-patterns

<a id="pr-006-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-006.11 Related controls

<a id="pr-006-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-007 | Production control | Testing a Restore |
| PR-103 | Production control | Disaster Recovery Drills |
| PR-084 | Production control | Account Deletion |

### PR-006.12 Reviewer questions

<a id="pr-006-12-reviewer-questions"></a>

- What user or business failure does backups prevent?
- How would we know within one hour that backups is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does backups interact with the related controls?
- What evidence would convince you the control is working?

### PR-006.13 Definition of done

<a id="pr-006-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-006.14 Documentation excerpt

<a id="pr-006-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-006
  name: Backups
  category: Database & Data Management
  priority: P0
  owner: Site reliability engineer
  effort: S
  slo: Backup success rate: 100% of scheduled jobs
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-007, PR-103, PR-084
```

### PR-006.15 Worked failure story

<a id="pr-006-15-worked-failure-story"></a>

A team ships without backups. For weeks the gap is invisible. Then no backup available when needed, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that backups was not a first-class requirement with an owner, a test, and a signal.

### PR-006.16 Ownership by role

<a id="pr-006-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-006.17 Platform notes

<a id="pr-006-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-006.18 Audit evidence checklist

<a id="pr-006-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-006.19 Maturity model

<a id="pr-006-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-006.20 Implementation variants

<a id="pr-006-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-006.21 Common questions

<a id="pr-006-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For backups, that means passing the verification "Confirm a backup exists for every day in the retention window." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** No backup available when needed. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-006.22 Rollback and recovery

<a id="pr-006-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-006.23 Metrics interpretation

<a id="pr-006-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-006.24 Teaching note

<a id="pr-006-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-006.25 Documentation links

<a id="pr-006-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-006.ts
  test: https://github.com/org/repo/blob/main/tests/pr-006.test.ts
  dashboard: https://grafana.example.com/d/pr-006
  runbook: https://runbooks.example.com/pr-006
```

### PR-006.26 Maintenance

<a id="pr-006-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-007 - Testing a Restore

<a id="pr-007"></a>

| Field | Value |
| --- | --- |
| ID | PR-007 |
| Category | Database & Data Management |
| Priority | P0 |
| Effort | M |
| Primary owner | Site reliability engineer |
| Tags | data, reliability, safety |
| Order in volume | 7 of 103 |

> **Control summary**
>
> Regularly restore backups onto a test server to verify that the files actually work.

### PR-007.1 Why this control exists

<a id="pr-007-1-why-this-control-exists"></a>

A backup that has never been restored is an untested assumption. Corruption, missing dependencies, and incompatible versions are discovered only when the restore is attempted.

The absence of this control usually appears first as a symptom: Restore fails during an incident. The underlying cause is typically: Corrupt or incomplete backup. The cost is usually paid by users before it becomes visible to the team.

### PR-007.2 Failure modes

<a id="pr-007-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Restore fails during an incident | Corrupt or incomplete backup | Test restores monthly and keep multiple generations. |
| Restore takes too long | Backup is too large or restore is single-threaded | Use incremental backups or parallel restore. |
| Restored data is stale | Backup schedule is too infrequent | Increase frequency or add point-in-time recovery. |

### PR-007.3 Implementation

<a id="pr-007-3-implementation"></a>

1. **Schedule a monthly restore drill.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Restore to an isolated environment with no production access.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Validate row counts, checksums, and application queries.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Record the restore duration and gaps.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Automate the drill where possible.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```bash
# Restore the latest dump into an isolated database
createdb restore_test
gpg --decrypt backups/2026-12-03.sql.gz.gpg | psql restore_test

# Validate critical tables
psql restore_test -c "SELECT COUNT(*) FROM users;"
psql restore_test -c "SELECT COUNT(*) FROM orders WHERE created_at > now() - interval '7 days';"
```

### PR-007.4 Verification

<a id="pr-007-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the restore completes without errors.
- [ ] Validate row counts against a known baseline.
- [ ] Measure how long the restore takes and compare with the recovery objective.

### PR-007.5 Test matrix

<a id="pr-007-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for testing a restore | Edge cases covered and deterministic |
| Integration | Testing a Restore with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of testing a restore | Critical journey completes without error |
| Failure injection | Dependency or data failure during testing a restore | Fails gracefully with a clear state |
| Load | Testing a Restore under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for testing a restore | No unauthorized access or injection |
| Accessibility | State and messaging affected by testing a restore | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after testing a restore fails | Service or data restored within objective |

### PR-007.6 Operational detection

<a id="pr-007-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Restore fails during an incident
- Restore takes too long
- Restored data is stale

For testing a restore, the first signal is usually restore fails during an incident. Pair the signal with a threshold, an owner, and a response.

### PR-007.7 Rollout

<a id="pr-007-7-rollout"></a>

**Recommended approach.** Run the first drill on a copy of production data, not production itself.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-007.8 SLO and alerting

<a id="pr-007-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Restore test frequency | Monthly, with documented results | Breach sustained for one window | Site reliability engineer |

Set the measurement window for restore test frequency and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-007.9 Compliance mapping

<a id="pr-007-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| ISO 27001 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-007.10 Anti-patterns

<a id="pr-007-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-007.11 Related controls

<a id="pr-007-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-006 | Production control | Backups |
| PR-103 | Production control | Disaster Recovery Drills |

### PR-007.12 Reviewer questions

<a id="pr-007-12-reviewer-questions"></a>

- What user or business failure does testing a restore prevent?
- How would we know within one hour that testing a restore is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does testing a restore interact with the related controls?
- What evidence would convince you the control is working?

### PR-007.13 Definition of done

<a id="pr-007-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-007.14 Documentation excerpt

<a id="pr-007-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-007
  name: Testing a Restore
  category: Database & Data Management
  priority: P0
  owner: Site reliability engineer
  effort: M
  slo: Restore test frequency: Monthly, with documented results
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-006, PR-103
```

### PR-007.15 Worked failure story

<a id="pr-007-15-worked-failure-story"></a>

A team ships without testing a restore. For weeks the gap is invisible. Then restore fails during an incident, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that testing a restore was not a first-class requirement with an owner, a test, and a signal.

### PR-007.16 Ownership by role

<a id="pr-007-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-007.17 Platform notes

<a id="pr-007-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-007.18 Audit evidence checklist

<a id="pr-007-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-007.19 Maturity model

<a id="pr-007-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-007.20 Implementation variants

<a id="pr-007-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-007.21 Common questions

<a id="pr-007-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For testing a restore, that means passing the verification "Confirm the restore completes without errors." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Restore fails during an incident. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-007.22 Rollback and recovery

<a id="pr-007-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-007.23 Metrics interpretation

<a id="pr-007-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-007.24 Teaching note

<a id="pr-007-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-007.25 Documentation links

<a id="pr-007-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-007.ts
  test: https://github.com/org/repo/blob/main/tests/pr-007.test.ts
  dashboard: https://grafana.example.com/d/pr-007
  runbook: https://runbooks.example.com/pr-007
```

### PR-007.26 Maintenance

<a id="pr-007-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

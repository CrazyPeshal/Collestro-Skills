# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 8 of 8)

## PR-087 - Cookie Consent

<a id="pr-087"></a>

| Field | Value |
| --- | --- |
| ID | PR-087 |
| Category | User Data & Privacy |
| Priority | P1 |
| Effort | M |
| Primary owner | Legal counsel |
| Tags | privacy, compliance, content |
| Order in volume | 87 of 103 |

> **Control summary**
>
> Ask permission before loading non-essential tracking or advertising cookies where required.

### PR-087.1 Why this control exists

<a id="pr-087-1-why-this-control-exists"></a>

Consent is legally required in many jurisdictions. Loading trackers before consent can violate law and erode trust, even when the data is otherwise lawful.

The absence of this control usually appears first as a symptom: Trackers fire before consent. The underlying cause is typically: Scripts load unconditionally. The cost is usually paid by users before it becomes visible to the team.

### PR-087.2 Failure modes

<a id="pr-087-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Trackers fire before consent | Scripts load unconditionally | Gate them. |
| Consent cannot be withdrawn | No preference center | Provide one. |
| Consent record is missing | No audit trail | Persist consent with a version. |

### PR-087.3 Implementation

<a id="pr-087-3-implementation"></a>

1. **Classify cookies as essential or non-essential.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Block non-essential scripts until consent.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Record consent with a timestamp and version.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Provide a way to withdraw consent.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Honor region-specific rules.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
if (consent.has('analytics')) {
  loadAnalytics();
}

consent.on('change', (categories) => {
  persistConsent(categories, { policyVersion: '2026-12-04' });
});
```

### PR-087.4 Verification

<a id="pr-087-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Load the site in a consent-required region and confirm trackers do not fire before consent.
- [ ] Confirm consent is recorded.
- [ ] Test withdrawal.

### PR-087.5 Test matrix

<a id="pr-087-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for cookie consent | Edge cases covered and deterministic |
| Integration | Cookie Consent with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of cookie consent | Critical journey completes without error |
| Failure injection | Dependency or data failure during cookie consent | Fails gracefully with a clear state |
| Load | Cookie Consent under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for cookie consent | No unauthorized access or injection |
| Accessibility | State and messaging affected by cookie consent | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after cookie consent fails | Service or data restored within objective |

### PR-087.6 Operational detection

<a id="pr-087-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Trackers fire before consent
- Consent cannot be withdrawn
- Consent record is missing

For cookie consent, the first signal is usually trackers fire before consent. Pair the signal with a threshold, an owner, and a response.

### PR-087.7 Rollout

<a id="pr-087-7-rollout"></a>

**Recommended approach.** Audit trackers first, then implement a consent platform.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-087.8 SLO and alerting

<a id="pr-087-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Consent compliance | 100% in regulated regions | Breach sustained for one window | Legal counsel |

Set the measurement window for consent compliance and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-087.9 Compliance mapping

<a id="pr-087-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| ePrivacy | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| CCPA | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-087.10 Anti-patterns

<a id="pr-087-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-087.11 Related controls

<a id="pr-087-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-086 | Production control | Privacy Policy |
| PR-088 | Production control | Analytics |
| PR-050 | Production control | XSS |

### PR-087.12 Reviewer questions

<a id="pr-087-12-reviewer-questions"></a>

- What user or business failure does cookie consent prevent?
- How would we know within one hour that cookie consent is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does cookie consent interact with the related controls?
- What evidence would convince you the control is working?

### PR-087.13 Definition of done

<a id="pr-087-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-087.14 Documentation excerpt

<a id="pr-087-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-087
  name: Cookie Consent
  category: User Data & Privacy
  priority: P1
  owner: Legal counsel
  effort: M
  slo: Consent compliance: 100% in regulated regions
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-086, PR-088, PR-050
```

### PR-087.15 Worked failure story

<a id="pr-087-15-worked-failure-story"></a>

A team ships without cookie consent. For weeks the gap is invisible. Then trackers fire before consent, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that cookie consent was not a first-class requirement with an owner, a test, and a signal.

### PR-087.16 Ownership by role

<a id="pr-087-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-087.17 Platform notes

<a id="pr-087-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-087.18 Audit evidence checklist

<a id="pr-087-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-087.19 Maturity model

<a id="pr-087-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-087.20 Implementation variants

<a id="pr-087-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-087.21 Common questions

<a id="pr-087-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For cookie consent, that means passing the verification "Load the site in a consent-required region and confirm trackers do not fire before consent." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Trackers fire before consent. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-087.22 Rollback and recovery

<a id="pr-087-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-087.23 Metrics interpretation

<a id="pr-087-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-087.24 Teaching note

<a id="pr-087-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-087.25 Documentation links

<a id="pr-087-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-087.ts
  test: https://github.com/org/repo/blob/main/tests/pr-087.test.ts
  dashboard: https://grafana.example.com/d/pr-087
  runbook: https://runbooks.example.com/pr-087
```

### PR-087.26 Maintenance

<a id="pr-087-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-088 - Analytics

<a id="pr-088"></a>

| Field | Value |
| --- | --- |
| ID | PR-088 |
| Category | User Data & Privacy |
| Priority | P1 |
| Effort | M |
| Primary owner | Product analyst |
| Tags | analytics, privacy, growth |
| Order in volume | 88 of 103 |

> **Control summary**
>
> Track key user funnels and drop-off points without leaking sensitive personal information.

### PR-088.1 Why this control exists

<a id="pr-088-1-why-this-control-exists"></a>

Without analytics, product decisions are guesswork. But uncontrolled analytics can expose personal data, violate consent, and create security risks.

The absence of this control usually appears first as a symptom: PII leaks into analytics. The underlying cause is typically: Free-text properties. The cost is usually paid by users before it becomes visible to the team.

### PR-088.2 Failure modes

<a id="pr-088-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| PII leaks into analytics | Free-text properties | Use enumerated properties and scrub. |
| Funnels are unreliable | Inconsistent event naming | Use a tracking plan. |
| Analytics loads without consent | No consent gate | Gate analytics. |

### PR-088.3 Implementation

<a id="pr-088-3-implementation"></a>

1. **Define the events that answer product questions.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Avoid collecting sensitive data in event properties.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Respect consent settings.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Use a data pipeline with access controls.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Audit events quarterly.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
analytics.track('checkout_started', {
  step: 'shipping',
  cartValue: cart.total,
  items: cart.items.length,
  // no email, address, or payment details
});
```

### PR-088.4 Verification

<a id="pr-088-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Inspect outgoing analytics payloads for PII.
- [ ] Confirm events respect consent.
- [ ] Check that funnels match product questions.

### PR-088.5 Test matrix

<a id="pr-088-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for analytics | Edge cases covered and deterministic |
| Integration | Analytics with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of analytics | Critical journey completes without error |
| Failure injection | Dependency or data failure during analytics | Fails gracefully with a clear state |
| Load | Analytics under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for analytics | No unauthorized access or injection |
| Accessibility | State and messaging affected by analytics | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after analytics fails | Service or data restored within objective |

### PR-088.6 Operational detection

<a id="pr-088-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- PII leaks into analytics
- Funnels are unreliable
- Analytics loads without consent

For analytics, the first signal is usually pii leaks into analytics. Pair the signal with a threshold, an owner, and a response.

### PR-088.7 Rollout

<a id="pr-088-7-rollout"></a>

**Recommended approach.** Create a tracking plan before adding new events.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-088.8 SLO and alerting

<a id="pr-088-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Analytics PII findings | Zero | Breach sustained for one window | Product analyst |

Set the measurement window for analytics pii findings and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-088.9 Compliance mapping

<a id="pr-088-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| CCPA | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-088.10 Anti-patterns

<a id="pr-088-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-088.11 Related controls

<a id="pr-088-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-087 | Production control | Cookie Consent |
| PR-086 | Production control | Privacy Policy |
| PR-034 | Production control | Error Tracking |

### PR-088.12 Reviewer questions

<a id="pr-088-12-reviewer-questions"></a>

- What user or business failure does analytics prevent?
- How would we know within one hour that analytics is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does analytics interact with the related controls?
- What evidence would convince you the control is working?

### PR-088.13 Definition of done

<a id="pr-088-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-088.14 Documentation excerpt

<a id="pr-088-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-088
  name: Analytics
  category: User Data & Privacy
  priority: P1
  owner: Product analyst
  effort: M
  slo: Analytics PII findings: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-087, PR-086, PR-034
```

### PR-088.15 Worked failure story

<a id="pr-088-15-worked-failure-story"></a>

A team ships without analytics. For weeks the gap is invisible. Then pii leaks into analytics, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that analytics was not a first-class requirement with an owner, a test, and a signal.

### PR-088.16 Ownership by role

<a id="pr-088-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-088.17 Platform notes

<a id="pr-088-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-088.18 Audit evidence checklist

<a id="pr-088-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-088.19 Maturity model

<a id="pr-088-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-088.20 Implementation variants

<a id="pr-088-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-088.21 Common questions

<a id="pr-088-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For analytics, that means passing the verification "Inspect outgoing analytics payloads for PII." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** PII leaks into analytics. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-088.22 Rollback and recovery

<a id="pr-088-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-088.23 Metrics interpretation

<a id="pr-088-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-088.24 Teaching note

<a id="pr-088-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-088.25 Documentation links

<a id="pr-088-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-088.ts
  test: https://github.com/org/repo/blob/main/tests/pr-088.test.ts
  dashboard: https://grafana.example.com/d/pr-088
  runbook: https://runbooks.example.com/pr-088
```

### PR-088.26 Maintenance

<a id="pr-088-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-103 - Disaster Recovery Drills

<a id="pr-103"></a>

| Field | Value |
| --- | --- |
| ID | PR-103 |
| Category | Disaster Recovery |
| Priority | P0 |
| Effort | L |
| Primary owner | Engineering manager |
| Tags | reliability, safety, process |
| Order in volume | 103 of 103 |

> **Control summary**
>
> Practice recovering the application, secrets, DNS, and data under pressure so the team knows the exact steps.

### PR-103.1 Why this control exists

<a id="pr-103-1-why-this-control-exists"></a>

Backups alone are not enough. Recovery involves credentials, DNS, infrastructure, and people. Without rehearsal, the first real disaster becomes the first practice run.

The absence of this control usually appears first as a symptom: Team freezes during a real outage. The underlying cause is typically: No rehearsal. The cost is usually paid by users before it becomes visible to the team.

### PR-103.2 Failure modes

<a id="pr-103-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Team freezes during a real outage | No rehearsal | Run drills. |
| Secrets unavailable during recovery | No offline copy | Store encrypted break-glass credentials. |
| Runbook is outdated | No review after changes | Update quarterly. |

### PR-103.3 Implementation

<a id="pr-103-3-implementation"></a>

1. **Write a recovery runbook covering each failure scenario.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Assign roles and decision authority.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Run a tabletop exercise quarterly.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Run a full restore drill annually.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Update the runbook after every drill.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```markdown
## Disaster recovery runbook

### Scenario: primary region unavailable
1. Declare incident and assign incident commander.
2. Promote the read replica in the secondary region.
3. Update DNS to the secondary region.
4. Verify application health and authentication.
5. Communicate status to customers.

### Scenario: data corruption
1. Stop writes.
2. Restore from the latest clean backup.
3. Replay transaction logs to the recovery point.
4. Validate counts and reconcile payments.
5. Communicate impact and timeline.
```

### PR-103.4 Verification

<a id="pr-103-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Run a tabletop exercise and record gaps.
- [ ] Confirm every role has a named backup.
- [ ] Measure time to recovery in a full drill.

### PR-103.5 Test matrix

<a id="pr-103-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for disaster recovery drills | Edge cases covered and deterministic |
| Integration | Disaster Recovery Drills with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of disaster recovery drills | Critical journey completes without error |
| Failure injection | Dependency or data failure during disaster recovery drills | Fails gracefully with a clear state |
| Load | Disaster Recovery Drills under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for disaster recovery drills | No unauthorized access or injection |
| Accessibility | State and messaging affected by disaster recovery drills | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after disaster recovery drills fails | Service or data restored within objective |

### PR-103.6 Operational detection

<a id="pr-103-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Team freezes during a real outage
- Secrets unavailable during recovery
- Runbook is outdated

For disaster recovery drills, the first signal is usually team freezes during a real outage. Pair the signal with a threshold, an owner, and a response.

### PR-103.7 Rollout

<a id="pr-103-7-rollout"></a>

**Recommended approach.** Start with a tabletop exercise, then progress to a live failover.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-103.8 SLO and alerting

<a id="pr-103-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Recovery time objective | Under 1 hour for a full regional failure | Breach sustained for one window | Engineering manager |

Set the measurement window for recovery time objective and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-103.9 Compliance mapping

<a id="pr-103-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| ISO 27001 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-103.10 Anti-patterns

<a id="pr-103-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-103.11 Related controls

<a id="pr-103-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-006 | Production control | Backups |
| PR-007 | Production control | Testing a Restore |
| PR-047 | Production control | Postmortems |

### PR-103.12 Reviewer questions

<a id="pr-103-12-reviewer-questions"></a>

- What user or business failure does disaster recovery drills prevent?
- How would we know within one hour that disaster recovery drills is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does disaster recovery drills interact with the related controls?
- What evidence would convince you the control is working?

### PR-103.13 Definition of done

<a id="pr-103-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-103.14 Documentation excerpt

<a id="pr-103-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-103
  name: Disaster Recovery Drills
  category: Disaster Recovery
  priority: P0
  owner: Engineering manager
  effort: L
  slo: Recovery time objective: Under 1 hour for a full regional failure
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-006, PR-007, PR-047
```

### PR-103.15 Worked failure story

<a id="pr-103-15-worked-failure-story"></a>

A team ships without disaster recovery drills. For weeks the gap is invisible. Then team freezes during a real outage, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that disaster recovery drills was not a first-class requirement with an owner, a test, and a signal.

### PR-103.16 Ownership by role

<a id="pr-103-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-103.17 Platform notes

<a id="pr-103-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-103.18 Audit evidence checklist

<a id="pr-103-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-103.19 Maturity model

<a id="pr-103-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-103.20 Implementation variants

<a id="pr-103-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-103.21 Common questions

<a id="pr-103-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For disaster recovery drills, that means passing the verification "Run a tabletop exercise and record gaps." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Team freezes during a real outage. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-103.22 Rollback and recovery

<a id="pr-103-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-103.23 Metrics interpretation

<a id="pr-103-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-103.24 Teaching note

<a id="pr-103-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-103.25 Documentation links

<a id="pr-103-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-103.ts
  test: https://github.com/org/repo/blob/main/tests/pr-103.test.ts
  dashboard: https://grafana.example.com/d/pr-103
  runbook: https://runbooks.example.com/pr-103
```

### PR-103.26 Maintenance

<a id="pr-103-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

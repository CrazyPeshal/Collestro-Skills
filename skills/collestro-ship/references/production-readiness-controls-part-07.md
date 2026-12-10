# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 7 of 8)

## PR-080 - Proration

<a id="pr-080"></a>

| Field | Value |
| --- | --- |
| ID | PR-080 |
| Category | Email, Payments & Billing |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, trust |
| Order in volume | 80 of 103 |

> **Control summary**
>
> Calculate fair partial charges or credits when users upgrade or downgrade plans mid-month.

### PR-080.1 Why this control exists

<a id="pr-080-1-why-this-control-exists"></a>

Without proration, upgrades overcharge, downgrades undercharge, and customers dispute invoices. Accurate proration preserves trust and revenue.

The absence of this control usually appears first as a symptom: Customer overcharged on upgrade. The underlying cause is typically: No proration. The cost is usually paid by users before it becomes visible to the team.

### PR-080.2 Failure modes

<a id="pr-080-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Customer overcharged on upgrade | No proration | Enable proration. |
| Customer undercharged on downgrade | Credit not applied | Apply credits. |
| Tax calculated on the wrong amount | Tax applied before proration | Calculate after proration. |

### PR-080.3 Implementation

<a id="pr-080-3-implementation"></a>

1. **Use provider proration or implement a day-based calculation.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Show the prorated amount before confirmation.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Apply credits for downgrades.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Handle tax on the prorated amount.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test across billing boundaries.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const subscription = await stripe.subscriptions.update(subId, {
  items: [{ price: newPriceId }],
  proration_behavior: 'create_prorations',
});

const upcoming = await stripe.invoices.retrieveUpcoming({ subscription: subId });
```

### PR-080.4 Verification

<a id="pr-080-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Upgrade mid-cycle and confirm the prorated charge is correct.
- [ ] Downgrade mid-cycle and confirm the credit.
- [ ] Confirm the customer sees the amount before confirming.

### PR-080.5 Test matrix

<a id="pr-080-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for proration | Edge cases covered and deterministic |
| Integration | Proration with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of proration | Critical journey completes without error |
| Failure injection | Dependency or data failure during proration | Fails gracefully with a clear state |
| Load | Proration under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for proration | No unauthorized access or injection |
| Accessibility | State and messaging affected by proration | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after proration fails | Service or data restored within objective |

### PR-080.6 Operational detection

<a id="pr-080-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Customer overcharged on upgrade
- Customer undercharged on downgrade
- Tax calculated on the wrong amount

For proration, the first signal is usually customer overcharged on upgrade. Pair the signal with a threshold, an owner, and a response.

### PR-080.7 Rollout

<a id="pr-080-7-rollout"></a>

**Recommended approach.** Test upgrade and downgrade paths before enabling self-service changes.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-080.8 SLO and alerting

<a id="pr-080-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Proration-related disputes | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for proration-related disputes and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-080.9 Compliance mapping

<a id="pr-080-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| tax law | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-080.10 Anti-patterns

<a id="pr-080-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-080.11 Related controls

<a id="pr-080-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-077 | Production control | Stripe Webhooks |
| PR-081 | Production control | Sales Tax and VAT |
| PR-083 | Production control | Usage Limits |

### PR-080.12 Reviewer questions

<a id="pr-080-12-reviewer-questions"></a>

- What user or business failure does proration prevent?
- How would we know within one hour that proration is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does proration interact with the related controls?
- What evidence would convince you the control is working?

### PR-080.13 Definition of done

<a id="pr-080-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-080.14 Documentation excerpt

<a id="pr-080-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-080
  name: Proration
  category: Email, Payments & Billing
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Proration-related disputes: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-077, PR-081, PR-083
```

### PR-080.15 Worked failure story

<a id="pr-080-15-worked-failure-story"></a>

A team ships without proration. For weeks the gap is invisible. Then customer overcharged on upgrade, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that proration was not a first-class requirement with an owner, a test, and a signal.

### PR-080.16 Ownership by role

<a id="pr-080-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-080.17 Platform notes

<a id="pr-080-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-080.18 Audit evidence checklist

<a id="pr-080-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-080.19 Maturity model

<a id="pr-080-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-080.20 Implementation variants

<a id="pr-080-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-080.21 Common questions

<a id="pr-080-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For proration, that means passing the verification "Upgrade mid-cycle and confirm the prorated charge is correct." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Customer overcharged on upgrade. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-080.22 Rollback and recovery

<a id="pr-080-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-080.23 Metrics interpretation

<a id="pr-080-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-080.24 Teaching note

<a id="pr-080-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-080.25 Documentation links

<a id="pr-080-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-080.ts
  test: https://github.com/org/repo/blob/main/tests/pr-080.test.ts
  dashboard: https://grafana.example.com/d/pr-080
  runbook: https://runbooks.example.com/pr-080
```

### PR-080.26 Maintenance

<a id="pr-080-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-081 - Sales Tax and VAT

<a id="pr-081"></a>

| Field | Value |
| --- | --- |
| ID | PR-081 |
| Category | Email, Payments & Billing |
| Priority | P1 |
| Effort | M |
| Primary owner | Finance lead |
| Tags | payments, compliance, finance |
| Order in volume | 81 of 103 |

> **Control summary**
>
> Collect and calculate regional taxes such as GST, VAT, and sales tax accurately based on customer location.

### PR-081.1 Why this control exists

<a id="pr-081-1-why-this-control-exists"></a>

Tax errors create legal liability, back-tax assessments, and customer disputes. Rates and thresholds vary by jurisdiction and change frequently.

The absence of this control usually appears first as a symptom: Under-collected tax. The underlying cause is typically: Nexus not identified. The cost is usually paid by users before it becomes visible to the team.

### PR-081.2 Failure modes

<a id="pr-081-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Under-collected tax | Nexus not identified | Review nexus with a tax advisor. |
| Customer charged wrong rate | Location detected incorrectly | Validate billing address. |
| Audit failure | No stored calculation | Store the calculation. |

### PR-081.3 Implementation

<a id="pr-081-3-implementation"></a>

1. **Identify the jurisdictions where you have nexus.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use a tax engine or provider.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Validate customer location and VAT IDs.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Store the tax calculation with the invoice.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **File and remit on schedule.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const tax = await taxEngine.calculate({
  amount: subtotal,
  currency: 'USD',
  from_country: 'US',
  to_country: customer.country,
  to_postal_code: customer.postalCode,
  tax_id: customer.vatId,
});
```

### PR-081.4 Verification

<a id="pr-081-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Calculate tax for several jurisdictions and confirm rates.
- [ ] Validate a VAT ID format.
- [ ] Confirm the invoice stores the breakdown.

### PR-081.5 Test matrix

<a id="pr-081-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for sales tax and vat | Edge cases covered and deterministic |
| Integration | Sales Tax and VAT with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of sales tax and vat | Critical journey completes without error |
| Failure injection | Dependency or data failure during sales tax and vat | Fails gracefully with a clear state |
| Load | Sales Tax and VAT under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for sales tax and vat | No unauthorized access or injection |
| Accessibility | State and messaging affected by sales tax and vat | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after sales tax and vat fails | Service or data restored within objective |

### PR-081.6 Operational detection

<a id="pr-081-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Under-collected tax
- Customer charged wrong rate
- Audit failure

For sales tax and vat, the first signal is usually under-collected tax. Pair the signal with a threshold, an owner, and a response.

### PR-081.7 Rollout

<a id="pr-081-7-rollout"></a>

**Recommended approach.** Start with the home jurisdiction, then expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-081.8 SLO and alerting

<a id="pr-081-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Tax calculation accuracy | 100% for configured jurisdictions | Breach sustained for one window | Finance lead |

Set the measurement window for tax calculation accuracy and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-081.9 Compliance mapping

<a id="pr-081-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| tax law | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-081.10 Anti-patterns

<a id="pr-081-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-081.11 Related controls

<a id="pr-081-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-080 | Production control | Proration |
| PR-082 | Production control | Invoices |
| PR-076 | Production control | Email SPF + DKIM |

### PR-081.12 Reviewer questions

<a id="pr-081-12-reviewer-questions"></a>

- What user or business failure does sales tax and vat prevent?
- How would we know within one hour that sales tax and vat is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does sales tax and vat interact with the related controls?
- What evidence would convince you the control is working?

### PR-081.13 Definition of done

<a id="pr-081-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-081.14 Documentation excerpt

<a id="pr-081-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-081
  name: Sales Tax and VAT
  category: Email, Payments & Billing
  priority: P1
  owner: Finance lead
  effort: M
  slo: Tax calculation accuracy: 100% for configured jurisdictions
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-080, PR-082, PR-076
```

### PR-081.15 Worked failure story

<a id="pr-081-15-worked-failure-story"></a>

A team ships without sales tax and vat. For weeks the gap is invisible. Then under-collected tax, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that sales tax and vat was not a first-class requirement with an owner, a test, and a signal.

### PR-081.16 Ownership by role

<a id="pr-081-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-081.17 Platform notes

<a id="pr-081-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-081.18 Audit evidence checklist

<a id="pr-081-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-081.19 Maturity model

<a id="pr-081-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-081.20 Implementation variants

<a id="pr-081-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-081.21 Common questions

<a id="pr-081-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For sales tax and vat, that means passing the verification "Calculate tax for several jurisdictions and confirm rates." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Under-collected tax. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-081.22 Rollback and recovery

<a id="pr-081-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-081.23 Metrics interpretation

<a id="pr-081-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-081.24 Teaching note

<a id="pr-081-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-081.25 Documentation links

<a id="pr-081-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-081.ts
  test: https://github.com/org/repo/blob/main/tests/pr-081.test.ts
  dashboard: https://grafana.example.com/d/pr-081
  runbook: https://runbooks.example.com/pr-081
```

### PR-081.26 Maintenance

<a id="pr-081-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-082 - Invoices

<a id="pr-082"></a>

| Field | Value |
| --- | --- |
| ID | PR-082 |
| Category | Email, Payments & Billing |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | payments, content, compliance |
| Order in volume | 82 of 103 |

> **Control summary**
>
> Generate downloadable, compliant PDF invoices and receipts automatically for every transaction.

### PR-082.1 Why this control exists

<a id="pr-082-1-why-this-control-exists"></a>

Customers need invoices for accounting and tax. Manual invoice requests create support load and delay, and non-compliant invoices can be rejected.

The absence of this control usually appears first as a symptom: Invoice missing required fields. The underlying cause is typically: Template is outdated. The cost is usually paid by users before it becomes visible to the team.

### PR-082.2 Failure modes

<a id="pr-082-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Invoice missing required fields | Template is outdated | Update for each jurisdiction. |
| Invoice numbers duplicate | No sequence lock | Use a database sequence. |
| Customer cannot download | No account link | Expose in billing history. |

### PR-082.3 Implementation

<a id="pr-082-3-implementation"></a>

1. **Generate invoices from the transaction record.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Include required fields by jurisdiction.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Make them downloadable from the account.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Email a copy automatically.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Store them durably.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const invoice = await invoices.create({
  customerId,
  lines: [{ description: 'Pro plan - monthly', amount: 2900, tax: 261 }],
  number: await invoices.nextNumber(),
  issuedAt: new Date(),
});
await pdf.generate(invoice, { template: 'invoice-standard' });
```

### PR-082.4 Verification

<a id="pr-082-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Generate an invoice for a test transaction and inspect the fields.
- [ ] Download it from the account.
- [ ] Confirm the invoice number is sequential and unique.

### PR-082.5 Test matrix

<a id="pr-082-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for invoices | Edge cases covered and deterministic |
| Integration | Invoices with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of invoices | Critical journey completes without error |
| Failure injection | Dependency or data failure during invoices | Fails gracefully with a clear state |
| Load | Invoices under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for invoices | No unauthorized access or injection |
| Accessibility | State and messaging affected by invoices | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after invoices fails | Service or data restored within objective |

### PR-082.6 Operational detection

<a id="pr-082-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Invoice missing required fields
- Invoice numbers duplicate
- Customer cannot download

For invoices, the first signal is usually invoice missing required fields. Pair the signal with a threshold, an owner, and a response.

### PR-082.7 Rollout

<a id="pr-082-7-rollout"></a>

**Recommended approach.** Start with receipts, then full invoices.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-082.8 SLO and alerting

<a id="pr-082-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Invoice generation success | 100% | Breach sustained for one window | Backend engineer |

Set the measurement window for invoice generation success and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-082.9 Compliance mapping

<a id="pr-082-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| tax law | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-082.10 Anti-patterns

<a id="pr-082-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-082.11 Related controls

<a id="pr-082-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-081 | Production control | Sales Tax and VAT |
| PR-082 | Production control | Invoices |
| PR-079 | Production control | Refunds |

### PR-082.12 Reviewer questions

<a id="pr-082-12-reviewer-questions"></a>

- What user or business failure does invoices prevent?
- How would we know within one hour that invoices is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does invoices interact with the related controls?
- What evidence would convince you the control is working?

### PR-082.13 Definition of done

<a id="pr-082-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-082.14 Documentation excerpt

<a id="pr-082-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-082
  name: Invoices
  category: Email, Payments & Billing
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Invoice generation success: 100%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-081, PR-082, PR-079
```

### PR-082.15 Worked failure story

<a id="pr-082-15-worked-failure-story"></a>

A team ships without invoices. For weeks the gap is invisible. Then invoice missing required fields, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that invoices was not a first-class requirement with an owner, a test, and a signal.

### PR-082.16 Ownership by role

<a id="pr-082-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-082.17 Platform notes

<a id="pr-082-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-082.18 Audit evidence checklist

<a id="pr-082-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-082.19 Maturity model

<a id="pr-082-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-082.20 Implementation variants

<a id="pr-082-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-082.21 Common questions

<a id="pr-082-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For invoices, that means passing the verification "Generate an invoice for a test transaction and inspect the fields." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Invoice missing required fields. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-082.22 Rollback and recovery

<a id="pr-082-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-082.23 Metrics interpretation

<a id="pr-082-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-082.24 Teaching note

<a id="pr-082-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-082.25 Documentation links

<a id="pr-082-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-082.ts
  test: https://github.com/org/repo/blob/main/tests/pr-082.test.ts
  dashboard: https://grafana.example.com/d/pr-082
  runbook: https://runbooks.example.com/pr-082
```

### PR-082.26 Maintenance

<a id="pr-082-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-083 - Usage Limits

<a id="pr-083"></a>

| Field | Value |
| --- | --- |
| ID | PR-083 |
| Category | Email, Payments & Billing |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, ai, data |
| Order in volume | 83 of 103 |

> **Control summary**
>
> Enforce plan quotas such as API calls, seats, and storage accurately so free users cannot exceed paid limits.

### PR-083.1 Why this control exists

<a id="pr-083-1-why-this-control-exists"></a>

Unenforced limits turn paid features into free features, distort revenue forecasts, and create unfair cost burdens. Enforcement must be server-side and accurate.

The absence of this control usually appears first as a symptom: Free users exceed limits. The underlying cause is typically: Enforcement only in the UI. The cost is usually paid by users before it becomes visible to the team.

### PR-083.2 Failure modes

<a id="pr-083-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Free users exceed limits | Enforcement only in the UI | Enforce server-side. |
| Usage count drifts | Non-atomic increments | Use atomic counters. |
| Users are surprised by the cap | No warning | Warn at 80% and 100%. |

### PR-083.3 Implementation

<a id="pr-083-3-implementation"></a>

1. **Define quota metrics per plan.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Count usage atomically.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Enforce at the point of use.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Warn before the limit is reached.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Provide an upgrade path.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const usage = await usageService.increment(userId, 'ai_credits', tokens);
if (usage.used > plan.limit) {
  await usageService.rollback(userId, 'ai_credits', tokens);
  return res.status(402).json({ error: 'limit_reached', used: usage.used, limit: plan.limit });
}
```

### PR-083.4 Verification

<a id="pr-083-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Exceed a test quota and confirm the request is blocked.
- [ ] Confirm usage counts are accurate under concurrent requests.
- [ ] Check that warnings fire before the cap.

### PR-083.5 Test matrix

<a id="pr-083-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for usage limits | Edge cases covered and deterministic |
| Integration | Usage Limits with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of usage limits | Critical journey completes without error |
| Failure injection | Dependency or data failure during usage limits | Fails gracefully with a clear state |
| Load | Usage Limits under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for usage limits | No unauthorized access or injection |
| Accessibility | State and messaging affected by usage limits | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after usage limits fails | Service or data restored within objective |

### PR-083.6 Operational detection

<a id="pr-083-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Free users exceed limits
- Usage count drifts
- Users are surprised by the cap

For usage limits, the first signal is usually free users exceed limits. Pair the signal with a threshold, an owner, and a response.

### PR-083.7 Rollout

<a id="pr-083-7-rollout"></a>

**Recommended approach.** Enforce the most expensive quota first, then expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-083.8 SLO and alerting

<a id="pr-083-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Quota enforcement accuracy | 100% | Breach sustained for one window | Backend engineer |

Set the measurement window for quota enforcement accuracy and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-083.9 Compliance mapping

<a id="pr-083-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-083.10 Anti-patterns

<a id="pr-083-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-083.11 Related controls

<a id="pr-083-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-038 | Production control | Health Checks |
| PR-083 | Production control | Usage Limits |
| STATE-38 | UI state | Quota / Credit Exhausted |

### PR-083.12 Reviewer questions

<a id="pr-083-12-reviewer-questions"></a>

- What user or business failure does usage limits prevent?
- How would we know within one hour that usage limits is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does usage limits interact with the related controls?
- What evidence would convince you the control is working?

### PR-083.13 Definition of done

<a id="pr-083-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-083.14 Documentation excerpt

<a id="pr-083-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-083
  name: Usage Limits
  category: Email, Payments & Billing
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Quota enforcement accuracy: 100%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-038, PR-083, STATE-38
```

### PR-083.15 Worked failure story

<a id="pr-083-15-worked-failure-story"></a>

A team ships without usage limits. For weeks the gap is invisible. Then free users exceed limits, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that usage limits was not a first-class requirement with an owner, a test, and a signal.

### PR-083.16 Ownership by role

<a id="pr-083-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-083.17 Platform notes

<a id="pr-083-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-083.18 Audit evidence checklist

<a id="pr-083-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-083.19 Maturity model

<a id="pr-083-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-083.20 Implementation variants

<a id="pr-083-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-083.21 Common questions

<a id="pr-083-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For usage limits, that means passing the verification "Exceed a test quota and confirm the request is blocked." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Free users exceed limits. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-083.22 Rollback and recovery

<a id="pr-083-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-083.23 Metrics interpretation

<a id="pr-083-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-083.24 Teaching note

<a id="pr-083-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-083.25 Documentation links

<a id="pr-083-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-083.ts
  test: https://github.com/org/repo/blob/main/tests/pr-083.test.ts
  dashboard: https://grafana.example.com/d/pr-083
  runbook: https://runbooks.example.com/pr-083
```

### PR-083.26 Maintenance

<a id="pr-083-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-084 - Account Deletion

<a id="pr-084"></a>

| Field | Value |
| --- | --- |
| ID | PR-084 |
| Category | User Data & Privacy |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | privacy, compliance, destructive |
| Order in volume | 84 of 103 |

> **Control summary**
>
> Let users delete their accounts easily and clean up personal data across systems.

### PR-084.1 Why this control exists

<a id="pr-084-1-why-this-control-exists"></a>

Data protection laws grant deletion rights, and users expect control. Difficult deletion creates legal exposure and reputational harm.

The absence of this control usually appears first as a symptom: Data remains after deletion. The underlying cause is typically: Deletion only affects one table. The cost is usually paid by users before it becomes visible to the team.

### PR-084.2 Failure modes

<a id="pr-084-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Data remains after deletion | Deletion only affects one table | Map all data stores. |
| Legal records deleted | No retention policy | Document and preserve required records. |
| User cannot delete without support | No self-service flow | Provide one. |

### PR-084.3 Implementation

<a id="pr-084-3-implementation"></a>

1. **Provide a self-service deletion flow.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Verify identity before deletion.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Delete or anonymize personal data across systems.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Retain only what is legally required.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Confirm completion to the user.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.delete('/account', requireAuth, async (req, res) => {
  await db.users.anonymize(req.user.id);
  await objectStore.deletePrefix(`users/${req.user.id}/`);
  await analytics.deleteUser(req.user.id);
  await db.deletionRequests.create({ userId: req.user.id, completedAt: new Date() });
  res.status(204).end();
});
```

### PR-084.4 Verification

<a id="pr-084-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Delete a test account and confirm personal data is removed across systems.
- [ ] Confirm legally required records are retained and documented.
- [ ] Check that the user receives confirmation.

### PR-084.5 Test matrix

<a id="pr-084-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for account deletion | Edge cases covered and deterministic |
| Integration | Account Deletion with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of account deletion | Critical journey completes without error |
| Failure injection | Dependency or data failure during account deletion | Fails gracefully with a clear state |
| Load | Account Deletion under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for account deletion | No unauthorized access or injection |
| Accessibility | State and messaging affected by account deletion | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after account deletion fails | Service or data restored within objective |

### PR-084.6 Operational detection

<a id="pr-084-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Data remains after deletion
- Legal records deleted
- User cannot delete without support

For account deletion, the first signal is usually data remains after deletion. Pair the signal with a threshold, an owner, and a response.

### PR-084.7 Rollout

<a id="pr-084-7-rollout"></a>

**Recommended approach.** Map data stores first, then automate deletion.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-084.8 SLO and alerting

<a id="pr-084-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Deletion completion | Within 30 days, immediate where feasible | Breach sustained for one window | Backend engineer |

Set the measurement window for deletion completion and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-084.9 Compliance mapping

<a id="pr-084-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| CCPA | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| DPDP | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-084.10 Anti-patterns

<a id="pr-084-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-084.11 Related controls

<a id="pr-084-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-085 | Production control | Data Export |
| PR-086 | Production control | Privacy Policy |
| PR-013 | Production control | Soft Deletes |

### PR-084.12 Reviewer questions

<a id="pr-084-12-reviewer-questions"></a>

- What user or business failure does account deletion prevent?
- How would we know within one hour that account deletion is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does account deletion interact with the related controls?
- What evidence would convince you the control is working?

### PR-084.13 Definition of done

<a id="pr-084-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-084.14 Documentation excerpt

<a id="pr-084-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-084
  name: Account Deletion
  category: User Data & Privacy
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Deletion completion: Within 30 days, immediate where feasible
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-085, PR-086, PR-013
```

### PR-084.15 Worked failure story

<a id="pr-084-15-worked-failure-story"></a>

A team ships without account deletion. For weeks the gap is invisible. Then data remains after deletion, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that account deletion was not a first-class requirement with an owner, a test, and a signal.

### PR-084.16 Ownership by role

<a id="pr-084-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-084.17 Platform notes

<a id="pr-084-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-084.18 Audit evidence checklist

<a id="pr-084-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-084.19 Maturity model

<a id="pr-084-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-084.20 Implementation variants

<a id="pr-084-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-084.21 Common questions

<a id="pr-084-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For account deletion, that means passing the verification "Delete a test account and confirm personal data is removed across systems." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Data remains after deletion. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-084.22 Rollback and recovery

<a id="pr-084-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-084.23 Metrics interpretation

<a id="pr-084-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-084.24 Teaching note

<a id="pr-084-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-084.25 Documentation links

<a id="pr-084-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-084.ts
  test: https://github.com/org/repo/blob/main/tests/pr-084.test.ts
  dashboard: https://grafana.example.com/d/pr-084
  runbook: https://runbooks.example.com/pr-084
```

### PR-084.26 Maintenance

<a id="pr-084-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-085 - Data Export

<a id="pr-085"></a>

| Field | Value |
| --- | --- |
| ID | PR-085 |
| Category | User Data & Privacy |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | privacy, compliance, data |
| Order in volume | 85 of 103 |

> **Control summary**
>
> Allow users to download a copy of their personal data to comply with privacy regulations.

### PR-085.1 Why this control exists

<a id="pr-085-1-why-this-control-exists"></a>

Portability is a legal right in many jurisdictions and a trust signal everywhere. Users who can leave are more willing to commit.

The absence of this control usually appears first as a symptom: Export misses data. The underlying cause is typically: Stores are not mapped. The cost is usually paid by users before it becomes visible to the team.

### PR-085.2 Failure modes

<a id="pr-085-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Export misses data | Stores are not mapped | Inventory all data. |
| Export contains other users' data | Query not scoped | Scope by user ID. |
| Link remains valid forever | No expiry | Use a signed URL with expiry. |

### PR-085.3 Implementation

<a id="pr-085-3-implementation"></a>

1. **Identify all personal data stores.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Generate a structured export.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Include media and metadata.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Provide a secure download link with expiry.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Verify completeness.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.post('/account/export', requireAuth, async (req, res) => {
  const job = await exportService.create(req.user.id, { format: 'json' });
  res.status(202).json({ jobId: job.id, status: 'queued' });
});

// Worker writes a zip and emails a signed URL expiring in 7 days
```

### PR-085.4 Verification

<a id="pr-085-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Request an export and inspect its contents.
- [ ] Confirm media files are included.
- [ ] Check that the download link expires.

### PR-085.5 Test matrix

<a id="pr-085-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for data export | Edge cases covered and deterministic |
| Integration | Data Export with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of data export | Critical journey completes without error |
| Failure injection | Dependency or data failure during data export | Fails gracefully with a clear state |
| Load | Data Export under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for data export | No unauthorized access or injection |
| Accessibility | State and messaging affected by data export | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after data export fails | Service or data restored within objective |

### PR-085.6 Operational detection

<a id="pr-085-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Export misses data
- Export contains other users' data
- Link remains valid forever

For data export, the first signal is usually export misses data. Pair the signal with a threshold, an owner, and a response.

### PR-085.7 Rollout

<a id="pr-085-7-rollout"></a>

**Recommended approach.** Start with core profile and content data, then expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-085.8 SLO and alerting

<a id="pr-085-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Export completeness | 100% of identified stores | Breach sustained for one window | Backend engineer |

Set the measurement window for export completeness and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-085.9 Compliance mapping

<a id="pr-085-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| CCPA | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-085.10 Anti-patterns

<a id="pr-085-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-085.11 Related controls

<a id="pr-085-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-084 | Production control | Account Deletion |
| PR-086 | Production control | Privacy Policy |
| PR-039 | Production control | Error Boundaries |

### PR-085.12 Reviewer questions

<a id="pr-085-12-reviewer-questions"></a>

- What user or business failure does data export prevent?
- How would we know within one hour that data export is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does data export interact with the related controls?
- What evidence would convince you the control is working?

### PR-085.13 Definition of done

<a id="pr-085-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-085.14 Documentation excerpt

<a id="pr-085-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-085
  name: Data Export
  category: User Data & Privacy
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Export completeness: 100% of identified stores
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-084, PR-086, PR-039
```

### PR-085.15 Worked failure story

<a id="pr-085-15-worked-failure-story"></a>

A team ships without data export. For weeks the gap is invisible. Then export misses data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that data export was not a first-class requirement with an owner, a test, and a signal.

### PR-085.16 Ownership by role

<a id="pr-085-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-085.17 Platform notes

<a id="pr-085-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-085.18 Audit evidence checklist

<a id="pr-085-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-085.19 Maturity model

<a id="pr-085-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-085.20 Implementation variants

<a id="pr-085-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-085.21 Common questions

<a id="pr-085-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For data export, that means passing the verification "Request an export and inspect its contents." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Export misses data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-085.22 Rollback and recovery

<a id="pr-085-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-085.23 Metrics interpretation

<a id="pr-085-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-085.24 Teaching note

<a id="pr-085-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-085.25 Documentation links

<a id="pr-085-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-085.ts
  test: https://github.com/org/repo/blob/main/tests/pr-085.test.ts
  dashboard: https://grafana.example.com/d/pr-085
  runbook: https://runbooks.example.com/pr-085
```

### PR-085.26 Maintenance

<a id="pr-085-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-086 - Privacy Policy

<a id="pr-086"></a>

| Field | Value |
| --- | --- |
| ID | PR-086 |
| Category | User Data & Privacy |
| Priority | P0 |
| Effort | M |
| Primary owner | Legal counsel |
| Tags | privacy, compliance, trust |
| Order in volume | 86 of 103 |

> **Control summary**
>
> Publish clear, honest privacy and terms pages before collecting user information.

### PR-086.1 Why this control exists

<a id="pr-086-1-why-this-control-exists"></a>

Transparency is legally required and builds trust. A vague or missing policy creates compliance risk and undermines consent.

The absence of this control usually appears first as a symptom: Policy omits a data category. The underlying cause is typically: No data map. The cost is usually paid by users before it becomes visible to the team.

### PR-086.2 Failure modes

<a id="pr-086-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Policy omits a data category | No data map | Create a data inventory. |
| Third parties undisclosed | No processor list | Document processors. |
| Policy is outdated | No review cadence | Review quarterly. |

### PR-086.3 Implementation

<a id="pr-086-3-implementation"></a>

1. **Document what data is collected and why.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Describe sharing with third parties.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Explain retention and deletion.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Publish contact and complaint routes.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Review with counsel and keep it current.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```markdown
## Privacy policy

**Last updated:** 2026-12-04

We collect account information, usage data, and device information to provide and improve the service. We share data with payment, analytics, and infrastructure providers listed below. We retain data for as long as your account is active and for the periods required by law. You may request export or deletion at privacy@example.com.
```

### PR-086.4 Verification

<a id="pr-086-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the policy covers every data category collected.
- [ ] Check that third-party processors are listed.
- [ ] Verify the policy is linked at signup and in the footer.

### PR-086.5 Test matrix

<a id="pr-086-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for privacy policy | Edge cases covered and deterministic |
| Integration | Privacy Policy with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of privacy policy | Critical journey completes without error |
| Failure injection | Dependency or data failure during privacy policy | Fails gracefully with a clear state |
| Load | Privacy Policy under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for privacy policy | No unauthorized access or injection |
| Accessibility | State and messaging affected by privacy policy | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after privacy policy fails | Service or data restored within objective |

### PR-086.6 Operational detection

<a id="pr-086-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Policy omits a data category
- Third parties undisclosed
- Policy is outdated

For privacy policy, the first signal is usually policy omits a data category. Pair the signal with a threshold, an owner, and a response.

### PR-086.7 Rollout

<a id="pr-086-7-rollout"></a>

**Recommended approach.** Start with a data inventory and a minimum viable policy.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-086.8 SLO and alerting

<a id="pr-086-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Policy coverage | 100% of data categories | Breach sustained for one window | Legal counsel |

Set the measurement window for policy coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-086.9 Compliance mapping

<a id="pr-086-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| CCPA | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| DPDP | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-086.10 Anti-patterns

<a id="pr-086-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-086.11 Related controls

<a id="pr-086-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-087 | Production control | Cookie Consent |
| PR-084 | Production control | Account Deletion |
| PR-085 | Production control | Data Export |

### PR-086.12 Reviewer questions

<a id="pr-086-12-reviewer-questions"></a>

- What user or business failure does privacy policy prevent?
- How would we know within one hour that privacy policy is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does privacy policy interact with the related controls?
- What evidence would convince you the control is working?

### PR-086.13 Definition of done

<a id="pr-086-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-086.14 Documentation excerpt

<a id="pr-086-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-086
  name: Privacy Policy
  category: User Data & Privacy
  priority: P0
  owner: Legal counsel
  effort: M
  slo: Policy coverage: 100% of data categories
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-087, PR-084, PR-085
```

### PR-086.15 Worked failure story

<a id="pr-086-15-worked-failure-story"></a>

A team ships without privacy policy. For weeks the gap is invisible. Then policy omits a data category, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that privacy policy was not a first-class requirement with an owner, a test, and a signal.

### PR-086.16 Ownership by role

<a id="pr-086-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-086.17 Platform notes

<a id="pr-086-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-086.18 Audit evidence checklist

<a id="pr-086-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-086.19 Maturity model

<a id="pr-086-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-086.20 Implementation variants

<a id="pr-086-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-086.21 Common questions

<a id="pr-086-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For privacy policy, that means passing the verification "Confirm the policy covers every data category collected." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Policy omits a data category. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-086.22 Rollback and recovery

<a id="pr-086-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-086.23 Metrics interpretation

<a id="pr-086-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-086.24 Teaching note

<a id="pr-086-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-086.25 Documentation links

<a id="pr-086-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-086.ts
  test: https://github.com/org/repo/blob/main/tests/pr-086.test.ts
  dashboard: https://grafana.example.com/d/pr-086
  runbook: https://runbooks.example.com/pr-086
```

### PR-086.26 Maintenance

<a id="pr-086-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

# Security Production Controls (PR-048 to PR-062) (Part 3 of 3)

## PR-062 - Least Privilege

<a id="pr-062"></a>

| Field | Value |
| --- | --- |
| ID | PR-062 |
| Category | Deployment & Development Workflow |
| Priority | P0 |
| Effort | M |
| Primary owner | Security engineer |
| Tags | security, process, auth |
| Order in volume | 62 of 103 |

> **Control summary**
>
> Give each service, API key, and team member only the exact permissions required for the job.

### PR-062.1 Why this control exists

<a id="pr-062-1-why-this-control-exists"></a>

Over-privileged credentials amplify every incident. A compromised service with admin access can destroy data across the entire system, while a scoped key limits the blast radius.

The absence of this control usually appears first as a symptom: Compromised service deletes data. The underlying cause is typically: Admin credentials used by a service. The cost is usually paid by users before it becomes visible to the team.

### PR-062.2 Failure modes

<a id="pr-062-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Compromised service deletes data | Admin credentials used by a service | Scope the service account. |
| Developer has production write access | Broad role assignment | Use just-in-time access. |
| Unused keys accumulate | No rotation or review | Audit and revoke quarterly. |

### PR-062.3 Implementation

<a id="pr-062-3-implementation"></a>

1. **Inventory all service accounts and keys.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Map required permissions per service.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Remove wildcard permissions.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Rotate over-privileged keys.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Review access quarterly.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
serviceAccount:
  annotations:
    iam.gke.io/gcp-service-account: api-reader@example.iam.gserviceaccount.com

# Grant only read access to the required bucket
bindings:
  - role: roles/storage.objectViewer
    members:
      - serviceAccount:api-reader@example.iam.gserviceaccount.com
```

### PR-062.4 Verification

<a id="pr-062-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Attempt an operation outside the granted scope and confirm denial.
- [ ] Review all wildcard permissions.
- [ ] Confirm unused keys are revoked.

### PR-062.5 Test matrix

<a id="pr-062-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for least privilege | Edge cases covered and deterministic |
| Integration | Least Privilege with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of least privilege | Critical journey completes without error |
| Failure injection | Dependency or data failure during least privilege | Fails gracefully with a clear state |
| Load | Least Privilege under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for least privilege | No unauthorized access or injection |
| Accessibility | State and messaging affected by least privilege | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after least privilege fails | Service or data restored within objective |

### PR-062.6 Operational detection

<a id="pr-062-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Compromised service deletes data
- Developer has production write access
- Unused keys accumulate

For least privilege, the first signal is usually compromised service deletes data. Pair the signal with a threshold, an owner, and a response.

### PR-062.7 Rollout

<a id="pr-062-7-rollout"></a>

**Recommended approach.** Start with production service accounts and third-party keys.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-062.8 SLO and alerting

<a id="pr-062-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Wildcard permission usage | Zero in production | Breach sustained for one window | Security engineer |

Set the measurement window for wildcard permission usage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-062.9 Compliance mapping

<a id="pr-062-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| ISO 27001 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-062.10 Anti-patterns

<a id="pr-062-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-062.11 Related controls

<a id="pr-062-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-057 | Production control | OAuth Scopes |
| PR-063 | Production control | Git Branches |
| PR-062 | Production control | Least Privilege |

### PR-062.12 Reviewer questions

<a id="pr-062-12-reviewer-questions"></a>

- What user or business failure does least privilege prevent?
- How would we know within one hour that least privilege is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does least privilege interact with the related controls?
- What evidence would convince you the control is working?

### PR-062.13 Definition of done

<a id="pr-062-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-062.14 Documentation excerpt

<a id="pr-062-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-062
  name: Least Privilege
  category: Deployment & Development Workflow
  priority: P0
  owner: Security engineer
  effort: M
  slo: Wildcard permission usage: Zero in production
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-057, PR-063, PR-062
```

### PR-062.15 Worked failure story

<a id="pr-062-15-worked-failure-story"></a>

A team ships without least privilege. For weeks the gap is invisible. Then compromised service deletes data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that least privilege was not a first-class requirement with an owner, a test, and a signal.

### PR-062.16 Ownership by role

<a id="pr-062-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-062.17 Platform notes

<a id="pr-062-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-062.18 Audit evidence checklist

<a id="pr-062-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-062.19 Maturity model

<a id="pr-062-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-062.20 Implementation variants

<a id="pr-062-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-062.21 Common questions

<a id="pr-062-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For least privilege, that means passing the verification "Attempt an operation outside the granted scope and confirm denial." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Compromised service deletes data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-062.22 Rollback and recovery

<a id="pr-062-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-062.23 Metrics interpretation

<a id="pr-062-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-062.24 Teaching note

<a id="pr-062-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-062.25 Documentation links

<a id="pr-062-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-062.ts
  test: https://github.com/org/repo/blob/main/tests/pr-062.test.ts
  dashboard: https://grafana.example.com/d/pr-062
  runbook: https://runbooks.example.com/pr-062
```

### PR-062.26 Maintenance

<a id="pr-062-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

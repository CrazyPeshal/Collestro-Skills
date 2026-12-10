# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 5 of 8)

## PR-066 - CI/CD

<a id="pr-066"></a>

| Field | Value |
| --- | --- |
| ID | PR-066 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | M |
| Primary owner | Platform engineer |
| Tags | process, reliability |
| Order in volume | 66 of 103 |

> **Control summary**
>
> Automate testing and deployments on every push so shipping updates is fast, repeatable, and safe.

### PR-066.1 Why this control exists

<a id="pr-066-1-why-this-control-exists"></a>

Manual deployments are slow, inconsistent, and error-prone. Automation makes every release identical, testable, and reversible.

The absence of this control usually appears first as a symptom: Broken code reaches main. The underlying cause is typically: Checks are optional. The cost is usually paid by users before it becomes visible to the team.

### PR-066.2 Failure modes

<a id="pr-066-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Broken code reaches main | Checks are optional | Make checks required. |
| Pipeline is slow | No caching or parallelization | Cache and parallelize. |
| Deploy succeeds but app fails | No smoke test | Add a post-deploy smoke test. |

### PR-066.3 Implementation

<a id="pr-066-3-implementation"></a>

1. **Define a pipeline with lint, test, build, and deploy stages.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Run it on every pull request.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Deploy to staging automatically and production with approval.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Cache dependencies to speed builds.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Block merges on failed checks.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
name: ci
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

### PR-066.4 Verification

<a id="pr-066-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Push a failing test and confirm the pipeline blocks merge.
- [ ] Confirm a successful build deploys to staging.
- [ ] Measure pipeline duration.

### PR-066.5 Test matrix

<a id="pr-066-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for ci/cd | Edge cases covered and deterministic |
| Integration | CI/CD with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of ci/cd | Critical journey completes without error |
| Failure injection | Dependency or data failure during ci/cd | Fails gracefully with a clear state |
| Load | CI/CD under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for ci/cd | No unauthorized access or injection |
| Accessibility | State and messaging affected by ci/cd | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after ci/cd fails | Service or data restored within objective |

### PR-066.6 Operational detection

<a id="pr-066-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Broken code reaches main
- Pipeline is slow
- Deploy succeeds but app fails

For ci/cd, the first signal is usually broken code reaches main. Pair the signal with a threshold, an owner, and a response.

### PR-066.7 Rollout

<a id="pr-066-7-rollout"></a>

**Recommended approach.** Automate tests first, then deployments, then approvals.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-066.8 SLO and alerting

<a id="pr-066-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Pipeline duration | Under 10 minutes | Breach sustained for one window | Platform engineer |

Set the measurement window for pipeline duration and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-066.9 Compliance mapping

<a id="pr-066-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-066.10 Anti-patterns

<a id="pr-066-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-066.11 Related controls

<a id="pr-066-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-065 | Production control | Tests |
| PR-063 | Production control | Git Branches |
| PR-042 | Production control | Rollbacks |

### PR-066.12 Reviewer questions

<a id="pr-066-12-reviewer-questions"></a>

- What user or business failure does ci/cd prevent?
- How would we know within one hour that ci/cd is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does ci/cd interact with the related controls?
- What evidence would convince you the control is working?

### PR-066.13 Definition of done

<a id="pr-066-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-066.14 Documentation excerpt

<a id="pr-066-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-066
  name: CI/CD
  category: Deployment & Development Workflow
  priority: P1
  owner: Platform engineer
  effort: M
  slo: Pipeline duration: Under 10 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-065, PR-063, PR-042
```

### PR-066.15 Worked failure story

<a id="pr-066-15-worked-failure-story"></a>

A team ships without ci/cd. For weeks the gap is invisible. Then broken code reaches main, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that ci/cd was not a first-class requirement with an owner, a test, and a signal.

### PR-066.16 Ownership by role

<a id="pr-066-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-066.17 Platform notes

<a id="pr-066-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-066.18 Audit evidence checklist

<a id="pr-066-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-066.19 Maturity model

<a id="pr-066-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-066.20 Implementation variants

<a id="pr-066-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-066.21 Common questions

<a id="pr-066-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For ci/cd, that means passing the verification "Push a failing test and confirm the pipeline blocks merge." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Broken code reaches main. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-066.22 Rollback and recovery

<a id="pr-066-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-066.23 Metrics interpretation

<a id="pr-066-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-066.24 Teaching note

<a id="pr-066-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-066.25 Documentation links

<a id="pr-066-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-066.ts
  test: https://github.com/org/repo/blob/main/tests/pr-066.test.ts
  dashboard: https://grafana.example.com/d/pr-066
  runbook: https://runbooks.example.com/pr-066
```

### PR-066.26 Maintenance

<a id="pr-066-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-067 - Staging

<a id="pr-067"></a>

| Field | Value |
| --- | --- |
| ID | PR-067 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | M |
| Primary owner | Platform engineer |
| Tags | process, quality, security |
| Order in volume | 67 of 103 |

> **Control summary**
>
> Test new releases in a staging environment that mirrors production before real users see them.

### PR-067.1 Why this control exists

<a id="pr-067-1-why-this-control-exists"></a>

Development environments differ in data, configuration, and scale. Staging that mirrors production catches integration and performance problems before they reach users.

The absence of this control usually appears first as a symptom: Works in dev, fails in prod. The underlying cause is typically: Staging does not mirror production. The cost is usually paid by users before it becomes visible to the team.

### PR-067.2 Failure modes

<a id="pr-067-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Works in dev, fails in prod | Staging does not mirror production | Increase parity. |
| Staging is publicly accessible | No access control | Restrict access. |
| Staging data contains real PII | Data copied without anonymization | Anonymize. |

### PR-067.3 Implementation

<a id="pr-067-3-implementation"></a>

1. **Provision staging with production-like infrastructure.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use anonymized production data where permitted.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Keep configuration parity.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Deploy every release candidate to staging.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Run smoke and performance tests there.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
environments:
  staging:
    branch: main
    auto_deploy: true
    database: staging
    seed: anonymized
    smoke_test: true
```

### PR-067.4 Verification

<a id="pr-067-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm staging matches production configuration.
- [ ] Deploy a release candidate and run smoke tests.
- [ ] Check that staging data is anonymized.

### PR-067.5 Test matrix

<a id="pr-067-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for staging | Edge cases covered and deterministic |
| Integration | Staging with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of staging | Critical journey completes without error |
| Failure injection | Dependency or data failure during staging | Fails gracefully with a clear state |
| Load | Staging under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for staging | No unauthorized access or injection |
| Accessibility | State and messaging affected by staging | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after staging fails | Service or data restored within objective |

### PR-067.6 Operational detection

<a id="pr-067-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Works in dev, fails in prod
- Staging is publicly accessible
- Staging data contains real PII

For staging, the first signal is usually works in dev, fails in prod. Pair the signal with a threshold, an owner, and a response.

### PR-067.7 Rollout

<a id="pr-067-7-rollout"></a>

**Recommended approach.** Invest in parity incrementally, starting with the database and environment variables.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-067.8 SLO and alerting

<a id="pr-067-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Production parity | Same versions and configuration | Breach sustained for one window | Platform engineer |

Set the measurement window for production parity and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-067.9 Compliance mapping

<a id="pr-067-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-067.10 Anti-patterns

<a id="pr-067-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-067.11 Related controls

<a id="pr-067-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-066 | Production control | CI/CD |
| PR-068 | Production control | Dev vs Prod |
| PR-070 | Production control | Seed Data |

### PR-067.12 Reviewer questions

<a id="pr-067-12-reviewer-questions"></a>

- What user or business failure does staging prevent?
- How would we know within one hour that staging is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does staging interact with the related controls?
- What evidence would convince you the control is working?

### PR-067.13 Definition of done

<a id="pr-067-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-067.14 Documentation excerpt

<a id="pr-067-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-067
  name: Staging
  category: Deployment & Development Workflow
  priority: P1
  owner: Platform engineer
  effort: M
  slo: Production parity: Same versions and configuration
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-066, PR-068, PR-070
```

### PR-067.15 Worked failure story

<a id="pr-067-15-worked-failure-story"></a>

A team ships without staging. For weeks the gap is invisible. Then works in dev, fails in prod, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that staging was not a first-class requirement with an owner, a test, and a signal.

### PR-067.16 Ownership by role

<a id="pr-067-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-067.17 Platform notes

<a id="pr-067-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-067.18 Audit evidence checklist

<a id="pr-067-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-067.19 Maturity model

<a id="pr-067-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-067.20 Implementation variants

<a id="pr-067-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-067.21 Common questions

<a id="pr-067-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For staging, that means passing the verification "Confirm staging matches production configuration." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Works in dev, fails in prod. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-067.22 Rollback and recovery

<a id="pr-067-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-067.23 Metrics interpretation

<a id="pr-067-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-067.24 Teaching note

<a id="pr-067-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-067.25 Documentation links

<a id="pr-067-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-067.ts
  test: https://github.com/org/repo/blob/main/tests/pr-067.test.ts
  dashboard: https://grafana.example.com/d/pr-067
  runbook: https://runbooks.example.com/pr-067
```

### PR-067.26 Maintenance

<a id="pr-067-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-068 - Dev vs Prod

<a id="pr-068"></a>

| Field | Value |
| --- | --- |
| ID | PR-068 |
| Category | Deployment & Development Workflow |
| Priority | P0 |
| Effort | S |
| Primary owner | Platform engineer |
| Tags | security, process, safety |
| Order in volume | 68 of 103 |

> **Control summary**
>
> Keep development and production databases, API keys, and storage buckets completely separate.

### PR-068.1 Why this control exists

<a id="pr-068-1-why-this-control-exists"></a>

Shared credentials and data create accidental data loss, security exposure, and compliance violations. A developer testing a delete operation can destroy production data.

The absence of this control usually appears first as a symptom: Developer deletes production data. The underlying cause is typically: Shared database. The cost is usually paid by users before it becomes visible to the team.

### PR-068.2 Failure modes

<a id="pr-068-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Developer deletes production data | Shared database | Separate environments. |
| Production secrets leaked | Secrets copied to local | Use secret managers. |
| Wrong environment deployed | Ambiguous configuration | Require explicit environment selection. |

### PR-068.3 Implementation

<a id="pr-068-3-implementation"></a>

1. **Use separate projects, accounts, or clusters.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use separate credentials for each environment.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Never copy production secrets to local environments.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Label environments clearly.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Audit for shared resources.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
environments:
  development:
    database: dev_db
    bucket: dev-assets
    secrets: dev-secret-manager
  production:
    database: prod_db
    bucket: prod-assets
    secrets: prod-secret-manager
```

### PR-068.4 Verification

<a id="pr-068-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm no production credentials exist in development.
- [ ] Check that local env files are gitignored.
- [ ] Verify storage buckets are separate.

### PR-068.5 Test matrix

<a id="pr-068-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for dev vs prod | Edge cases covered and deterministic |
| Integration | Dev vs Prod with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of dev vs prod | Critical journey completes without error |
| Failure injection | Dependency or data failure during dev vs prod | Fails gracefully with a clear state |
| Load | Dev vs Prod under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for dev vs prod | No unauthorized access or injection |
| Accessibility | State and messaging affected by dev vs prod | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after dev vs prod fails | Service or data restored within objective |

### PR-068.6 Operational detection

<a id="pr-068-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Developer deletes production data
- Production secrets leaked
- Wrong environment deployed

For dev vs prod, the first signal is usually developer deletes production data. Pair the signal with a threshold, an owner, and a response.

### PR-068.7 Rollout

<a id="pr-068-7-rollout"></a>

**Recommended approach.** Separate databases first, then credentials and storage.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-068.8 SLO and alerting

<a id="pr-068-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Environment separation violations | Zero | Breach sustained for one window | Platform engineer |

Set the measurement window for environment separation violations and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-068.9 Compliance mapping

<a id="pr-068-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-068.10 Anti-patterns

<a id="pr-068-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-068.11 Related controls

<a id="pr-068-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-067 | Production control | Staging |
| PR-062 | Production control | Least Privilege |
| PR-084 | Production control | Account Deletion |

### PR-068.12 Reviewer questions

<a id="pr-068-12-reviewer-questions"></a>

- What user or business failure does dev vs prod prevent?
- How would we know within one hour that dev vs prod is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does dev vs prod interact with the related controls?
- What evidence would convince you the control is working?

### PR-068.13 Definition of done

<a id="pr-068-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-068.14 Documentation excerpt

<a id="pr-068-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-068
  name: Dev vs Prod
  category: Deployment & Development Workflow
  priority: P0
  owner: Platform engineer
  effort: S
  slo: Environment separation violations: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-067, PR-062, PR-084
```

### PR-068.15 Worked failure story

<a id="pr-068-15-worked-failure-story"></a>

A team ships without dev vs prod. For weeks the gap is invisible. Then developer deletes production data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that dev vs prod was not a first-class requirement with an owner, a test, and a signal.

### PR-068.16 Ownership by role

<a id="pr-068-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-068.17 Platform notes

<a id="pr-068-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-068.18 Audit evidence checklist

<a id="pr-068-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-068.19 Maturity model

<a id="pr-068-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-068.20 Implementation variants

<a id="pr-068-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-068.21 Common questions

<a id="pr-068-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For dev vs prod, that means passing the verification "Confirm no production credentials exist in development." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Developer deletes production data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-068.22 Rollback and recovery

<a id="pr-068-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-068.23 Metrics interpretation

<a id="pr-068-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-068.24 Teaching note

<a id="pr-068-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-068.25 Documentation links

<a id="pr-068-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-068.ts
  test: https://github.com/org/repo/blob/main/tests/pr-068.test.ts
  dashboard: https://grafana.example.com/d/pr-068
  runbook: https://runbooks.example.com/pr-068
```

### PR-068.26 Maintenance

<a id="pr-068-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-069 - Preview Deploys

<a id="pr-069"></a>

| Field | Value |
| --- | --- |
| ID | PR-069 |
| Category | Deployment & Development Workflow |
| Priority | P2 |
| Effort | M |
| Primary owner | Platform engineer |
| Tags | process, quality |
| Order in volume | 69 of 103 |

> **Control summary**
>
> Generate temporary live URLs for pull requests so teammates can test UI changes before merging.

### PR-069.1 Why this control exists

<a id="pr-069-1-why-this-control-exists"></a>

Reviewing visual changes in a diff is unreliable. Preview deployments let designers, PMs, and QA verify behavior in a real browser before merge.

The absence of this control usually appears first as a symptom: Preview shows stale data. The underlying cause is typically: No seed step. The cost is usually paid by users before it becomes visible to the team.

### PR-069.2 Failure modes

<a id="pr-069-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Preview shows stale data | No seed step | Seed data on creation. |
| Preview is public | No access control | Protect it. |
| Previews accumulate | No teardown | Delete on merge or close. |

### PR-069.3 Implementation

<a id="pr-069-3-implementation"></a>

1. **Integrate preview deployments with the pull request workflow.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Seed preview data.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Protect previews with access control.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add a link to the pull request.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Tear down previews automatically.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
preview:
  provider: vercel
  on: pull_request
  env: preview
  protect: true
```

### PR-069.4 Verification

<a id="pr-069-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Open a pull request and confirm a preview URL appears.
- [ ] Check that preview data is seeded.
- [ ] Confirm previews are protected and torn down.

### PR-069.5 Test matrix

<a id="pr-069-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for preview deploys | Edge cases covered and deterministic |
| Integration | Preview Deploys with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of preview deploys | Critical journey completes without error |
| Failure injection | Dependency or data failure during preview deploys | Fails gracefully with a clear state |
| Load | Preview Deploys under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for preview deploys | No unauthorized access or injection |
| Accessibility | State and messaging affected by preview deploys | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after preview deploys fails | Service or data restored within objective |

### PR-069.6 Operational detection

<a id="pr-069-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Preview shows stale data
- Preview is public
- Previews accumulate

For preview deploys, the first signal is usually preview shows stale data. Pair the signal with a threshold, an owner, and a response.

### PR-069.7 Rollout

<a id="pr-069-7-rollout"></a>

**Recommended approach.** Enable for frontend repositories first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-069.8 SLO and alerting

<a id="pr-069-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Preview availability | Under 3 minutes after push | Breach sustained for one window | Platform engineer |

Set the measurement window for preview availability and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-069.9 Compliance mapping

<a id="pr-069-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-069.10 Anti-patterns

<a id="pr-069-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-069.11 Related controls

<a id="pr-069-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-066 | Production control | CI/CD |
| PR-067 | Production control | Staging |
| PR-070 | Production control | Seed Data |

### PR-069.12 Reviewer questions

<a id="pr-069-12-reviewer-questions"></a>

- What user or business failure does preview deploys prevent?
- How would we know within one hour that preview deploys is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does preview deploys interact with the related controls?
- What evidence would convince you the control is working?

### PR-069.13 Definition of done

<a id="pr-069-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-069.14 Documentation excerpt

<a id="pr-069-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-069
  name: Preview Deploys
  category: Deployment & Development Workflow
  priority: P2
  owner: Platform engineer
  effort: M
  slo: Preview availability: Under 3 minutes after push
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-066, PR-067, PR-070
```

### PR-069.15 Worked failure story

<a id="pr-069-15-worked-failure-story"></a>

A team ships without preview deploys. For weeks the gap is invisible. Then preview shows stale data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that preview deploys was not a first-class requirement with an owner, a test, and a signal.

### PR-069.16 Ownership by role

<a id="pr-069-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-069.17 Platform notes

<a id="pr-069-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-069.18 Audit evidence checklist

<a id="pr-069-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-069.19 Maturity model

<a id="pr-069-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-069.20 Implementation variants

<a id="pr-069-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-069.21 Common questions

<a id="pr-069-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For preview deploys, that means passing the verification "Open a pull request and confirm a preview URL appears." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Preview shows stale data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-069.22 Rollback and recovery

<a id="pr-069-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-069.23 Metrics interpretation

<a id="pr-069-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-069.24 Teaching note

<a id="pr-069-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-069.25 Documentation links

<a id="pr-069-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-069.ts
  test: https://github.com/org/repo/blob/main/tests/pr-069.test.ts
  dashboard: https://grafana.example.com/d/pr-069
  runbook: https://runbooks.example.com/pr-069
```

### PR-069.26 Maintenance

<a id="pr-069-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-070 - Seed Data

<a id="pr-070"></a>

| Field | Value |
| --- | --- |
| ID | PR-070 |
| Category | Deployment & Development Workflow |
| Priority | P2 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | process, quality |
| Order in volume | 70 of 103 |

> **Control summary**
>
> Prepare clean sample data scripts so new developers and test environments can spin up quickly.

### PR-070.1 Why this control exists

<a id="pr-070-1-why-this-control-exists"></a>

Without seed data, developers cannot reproduce realistic states, QA cannot test edge cases, and onboarding takes days instead of minutes.

The absence of this control usually appears first as a symptom: New developer waits days for data. The underlying cause is typically: No seed scripts. The cost is usually paid by users before it becomes visible to the team.

### PR-070.2 Failure modes

<a id="pr-070-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| New developer waits days for data | No seed scripts | Create them. |
| Seed creates duplicates | Script is not idempotent | Use upserts. |
| Seed data reaches production | Unsafe environment detection | Guard with an environment check. |

### PR-070.3 Implementation

<a id="pr-070-3-implementation"></a>

1. **Define a representative dataset.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Write idempotent seed scripts.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Include edge cases such as empty and large accounts.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Keep seeds out of production.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Document how to run them.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
await db.users.createMany({
  data: [
    { email: 'admin@example.com', role: 'admin', name: 'Ada Admin' },
    { email: 'user@example.com', role: 'member', name: 'Uma User' },
  ],
  skipDuplicates: true,
});
```

### PR-070.4 Verification

<a id="pr-070-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Run the seed on an empty database and confirm the app is usable.
- [ ] Run it twice and confirm no duplicates.
- [ ] Check that seed data is clearly marked and absent in production.

### PR-070.5 Test matrix

<a id="pr-070-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for seed data | Edge cases covered and deterministic |
| Integration | Seed Data with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of seed data | Critical journey completes without error |
| Failure injection | Dependency or data failure during seed data | Fails gracefully with a clear state |
| Load | Seed Data under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for seed data | No unauthorized access or injection |
| Accessibility | State and messaging affected by seed data | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after seed data fails | Service or data restored within objective |

### PR-070.6 Operational detection

<a id="pr-070-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- New developer waits days for data
- Seed creates duplicates
- Seed data reaches production

For seed data, the first signal is usually new developer waits days for data. Pair the signal with a threshold, an owner, and a response.

### PR-070.7 Rollout

<a id="pr-070-7-rollout"></a>

**Recommended approach.** Start with authentication and the core entity, then expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-070.8 SLO and alerting

<a id="pr-070-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Environment setup time | Under 30 minutes | Breach sustained for one window | Backend engineer |

Set the measurement window for environment setup time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-070.9 Compliance mapping

<a id="pr-070-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-070.10 Anti-patterns

<a id="pr-070-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-070.11 Related controls

<a id="pr-070-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-067 | Production control | Staging |
| PR-068 | Production control | Dev vs Prod |
| PR-070 | Production control | Seed Data |

### PR-070.12 Reviewer questions

<a id="pr-070-12-reviewer-questions"></a>

- What user or business failure does seed data prevent?
- How would we know within one hour that seed data is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does seed data interact with the related controls?
- What evidence would convince you the control is working?

### PR-070.13 Definition of done

<a id="pr-070-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-070.14 Documentation excerpt

<a id="pr-070-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-070
  name: Seed Data
  category: Deployment & Development Workflow
  priority: P2
  owner: Backend engineer
  effort: S
  slo: Environment setup time: Under 30 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-067, PR-068, PR-070
```

### PR-070.15 Worked failure story

<a id="pr-070-15-worked-failure-story"></a>

A team ships without seed data. For weeks the gap is invisible. Then new developer waits days for data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that seed data was not a first-class requirement with an owner, a test, and a signal.

### PR-070.16 Ownership by role

<a id="pr-070-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-070.17 Platform notes

<a id="pr-070-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-070.18 Audit evidence checklist

<a id="pr-070-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-070.19 Maturity model

<a id="pr-070-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-070.20 Implementation variants

<a id="pr-070-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-070.21 Common questions

<a id="pr-070-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For seed data, that means passing the verification "Run the seed on an empty database and confirm the app is usable." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** New developer waits days for data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-070.22 Rollback and recovery

<a id="pr-070-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-070.23 Metrics interpretation

<a id="pr-070-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-070.24 Teaching note

<a id="pr-070-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-070.25 Documentation links

<a id="pr-070-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-070.ts
  test: https://github.com/org/repo/blob/main/tests/pr-070.test.ts
  dashboard: https://grafana.example.com/d/pr-070
  runbook: https://runbooks.example.com/pr-070
```

### PR-070.26 Maintenance

<a id="pr-070-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-071 - Versioning

<a id="pr-071"></a>

| Field | Value |
| --- | --- |
| ID | PR-071 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | api, process, trust |
| Order in volume | 71 of 103 |

> **Control summary**
>
> Use clear version numbers such as v1.2.0 for releases and APIs so breaking changes stay predictable.

### PR-071.1 Why this control exists

<a id="pr-071-1-why-this-control-exists"></a>

Version numbers communicate compatibility. Consumers need to know when an update is safe and when it requires migration.

The absence of this control usually appears first as a symptom: Clients break unexpectedly. The underlying cause is typically: Breaking change without a version bump. The cost is usually paid by users before it becomes visible to the team.

### PR-071.2 Failure modes

<a id="pr-071-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Clients break unexpectedly | Breaking change without a version bump | Increment the major version. |
| Version drift | No single source of version truth | Automate versioning from the release pipeline. |
| Old version supported forever | No sunset policy | Publish a deprecation schedule. |

### PR-071.3 Implementation

<a id="pr-071-3-implementation"></a>

1. **Adopt semantic versioning.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Version public APIs in the path or header.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Document breaking changes.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Deprecate old versions with notice.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Keep a changelog.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
api:
  versions:
    - v1
    - v2
  current: v2
  sunset:
    v1: 2026-06-30
```

### PR-071.4 Verification

<a id="pr-071-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the version is visible in the API response and docs.
- [ ] Check that breaking changes increment the major version.
- [ ] Verify old versions have a documented sunset date.

### PR-071.5 Test matrix

<a id="pr-071-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for versioning | Edge cases covered and deterministic |
| Integration | Versioning with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of versioning | Critical journey completes without error |
| Failure injection | Dependency or data failure during versioning | Fails gracefully with a clear state |
| Load | Versioning under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for versioning | No unauthorized access or injection |
| Accessibility | State and messaging affected by versioning | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after versioning fails | Service or data restored within objective |

### PR-071.6 Operational detection

<a id="pr-071-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Clients break unexpectedly
- Version drift
- Old version supported forever

For versioning, the first signal is usually clients break unexpectedly. Pair the signal with a threshold, an owner, and a response.

### PR-071.7 Rollout

<a id="pr-071-7-rollout"></a>

**Recommended approach.** Start with the public API, then internal services.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-071.8 SLO and alerting

<a id="pr-071-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Undocumented breaking changes | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for undocumented breaking changes and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-071.9 Compliance mapping

<a id="pr-071-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-071.10 Anti-patterns

<a id="pr-071-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-071.11 Related controls

<a id="pr-071-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-072 | Production control | Changelogs |
| PR-035 | Production control | Structured Logs |
| PR-075 | Production control | SSL Renewal |

### PR-071.12 Reviewer questions

<a id="pr-071-12-reviewer-questions"></a>

- What user or business failure does versioning prevent?
- How would we know within one hour that versioning is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does versioning interact with the related controls?
- What evidence would convince you the control is working?

### PR-071.13 Definition of done

<a id="pr-071-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-071.14 Documentation excerpt

<a id="pr-071-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-071
  name: Versioning
  category: Deployment & Development Workflow
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Undocumented breaking changes: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-072, PR-035, PR-075
```

### PR-071.15 Worked failure story

<a id="pr-071-15-worked-failure-story"></a>

A team ships without versioning. For weeks the gap is invisible. Then clients break unexpectedly, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that versioning was not a first-class requirement with an owner, a test, and a signal.

### PR-071.16 Ownership by role

<a id="pr-071-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-071.17 Platform notes

<a id="pr-071-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-071.18 Audit evidence checklist

<a id="pr-071-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-071.19 Maturity model

<a id="pr-071-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-071.20 Implementation variants

<a id="pr-071-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-071.21 Common questions

<a id="pr-071-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For versioning, that means passing the verification "Confirm the version is visible in the API response and docs." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Clients break unexpectedly. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-071.22 Rollback and recovery

<a id="pr-071-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-071.23 Metrics interpretation

<a id="pr-071-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-071.24 Teaching note

<a id="pr-071-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-071.25 Documentation links

<a id="pr-071-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-071.ts
  test: https://github.com/org/repo/blob/main/tests/pr-071.test.ts
  dashboard: https://grafana.example.com/d/pr-071
  runbook: https://runbooks.example.com/pr-071
```

### PR-071.26 Maintenance

<a id="pr-071-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-072 - Changelogs

<a id="pr-072"></a>

| Field | Value |
| --- | --- |
| ID | PR-072 |
| Category | Deployment & Development Workflow |
| Priority | P2 |
| Effort | S |
| Primary owner | Product manager |
| Tags | content, process, trust |
| Order in volume | 72 of 103 |

> **Control summary**
>
> Maintain a readable log of new features, fixes, and updates shipped in each release.

### PR-072.1 Why this control exists

<a id="pr-072-1-why-this-control-exists"></a>

Users and teams need to know what changed. Changelogs reduce support load, improve adoption, and create a historical record for debugging.

The absence of this control usually appears first as a symptom: Users do not know about new features. The underlying cause is typically: No changelog. The cost is usually paid by users before it becomes visible to the team.

### PR-072.2 Failure modes

<a id="pr-072-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Users do not know about new features | No changelog | Publish one. |
| Changelog is unreadable | Only commit messages | Write user-facing notes. |
| Security notes leak details | Overly specific disclosure | Summarize and link to the advisory. |

### PR-072.3 Implementation

<a id="pr-072-3-implementation"></a>

1. **Create a changelog file or page.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Update it with every release.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use plain language for users and technical detail for developers.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Group by version and date.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Link to release notes.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```markdown
## v2.4.0 - 2026-12-04
### Added
- Bulk export for project reports.

### Fixed
- Fixed a bug where filters reset after refresh.

### Security
- Updated authentication library to patch CVE-2026-1234.
```

### PR-072.4 Verification

<a id="pr-072-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the changelog is updated with each release.
- [ ] Check that entries are understandable to non-engineers.
- [ ] Verify security notes do not disclose exploitable details.

### PR-072.5 Test matrix

<a id="pr-072-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for changelogs | Edge cases covered and deterministic |
| Integration | Changelogs with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of changelogs | Critical journey completes without error |
| Failure injection | Dependency or data failure during changelogs | Fails gracefully with a clear state |
| Load | Changelogs under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for changelogs | No unauthorized access or injection |
| Accessibility | State and messaging affected by changelogs | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after changelogs fails | Service or data restored within objective |

### PR-072.6 Operational detection

<a id="pr-072-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Users do not know about new features
- Changelog is unreadable
- Security notes leak details

For changelogs, the first signal is usually users do not know about new features. Pair the signal with a threshold, an owner, and a response.

### PR-072.7 Rollout

<a id="pr-072-7-rollout"></a>

**Recommended approach.** Start with a simple Markdown file and backfill recent releases.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-072.8 SLO and alerting

<a id="pr-072-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Changelog coverage | 100% of releases | Breach sustained for one window | Product manager |

Set the measurement window for changelog coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-072.9 Compliance mapping

<a id="pr-072-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-072.10 Anti-patterns

<a id="pr-072-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-072.11 Related controls

<a id="pr-072-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-071 | Production control | Versioning |
| PR-072 | Production control | Changelogs |
| STATE-40 | UI state | Deprecation & Sunset Notice |

### PR-072.12 Reviewer questions

<a id="pr-072-12-reviewer-questions"></a>

- What user or business failure does changelogs prevent?
- How would we know within one hour that changelogs is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does changelogs interact with the related controls?
- What evidence would convince you the control is working?

### PR-072.13 Definition of done

<a id="pr-072-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-072.14 Documentation excerpt

<a id="pr-072-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-072
  name: Changelogs
  category: Deployment & Development Workflow
  priority: P2
  owner: Product manager
  effort: S
  slo: Changelog coverage: 100% of releases
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-071, PR-072, STATE-40
```

### PR-072.15 Worked failure story

<a id="pr-072-15-worked-failure-story"></a>

A team ships without changelogs. For weeks the gap is invisible. Then users do not know about new features, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that changelogs was not a first-class requirement with an owner, a test, and a signal.

### PR-072.16 Ownership by role

<a id="pr-072-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-072.17 Platform notes

<a id="pr-072-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-072.18 Audit evidence checklist

<a id="pr-072-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-072.19 Maturity model

<a id="pr-072-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-072.20 Implementation variants

<a id="pr-072-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-072.21 Common questions

<a id="pr-072-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For changelogs, that means passing the verification "Confirm the changelog is updated with each release." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Users do not know about new features. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-072.22 Rollback and recovery

<a id="pr-072-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-072.23 Metrics interpretation

<a id="pr-072-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-072.24 Teaching note

<a id="pr-072-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-072.25 Documentation links

<a id="pr-072-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-072.ts
  test: https://github.com/org/repo/blob/main/tests/pr-072.test.ts
  dashboard: https://grafana.example.com/d/pr-072
  runbook: https://runbooks.example.com/pr-072
```

### PR-072.26 Maintenance

<a id="pr-072-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

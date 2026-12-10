# Production Readiness Controls (Infrastructure, Reliability, CI/CD, Billing, Privacy, DR) (Part 6 of 8)

## PR-073 - Infrastructure as Code

<a id="pr-073"></a>

| Field | Value |
| --- | --- |
| ID | PR-073 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | L |
| Primary owner | Platform engineer |
| Tags | process, reliability, security |
| Order in volume | 73 of 103 |

> **Control summary**
>
> Define servers, networks, and cloud resources in configuration files instead of clicking around dashboards.

### PR-073.1 Why this control exists

<a id="pr-073-1-why-this-control-exists"></a>

Manual infrastructure is undocumented, unreproducible, and difficult to audit. Infrastructure as code makes environments repeatable, reviewable, and recoverable.

The absence of this control usually appears first as a symptom: Environment cannot be recreated. The underlying cause is typically: Manual dashboard changes. The cost is usually paid by users before it becomes visible to the team.

### PR-073.2 Failure modes

<a id="pr-073-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Environment cannot be recreated | Manual dashboard changes | Move to code. |
| State is corrupted | Local state file | Use remote state with locking. |
| Secrets in code | Hardcoded credentials | Use a secret manager. |

### PR-073.3 Implementation

<a id="pr-073-3-implementation"></a>

1. **Choose an IaC tool.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Define all production resources in code.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Store state remotely and lock it.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Review changes through pull requests.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test changes in staging.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```hcl
resource "aws_s3_bucket" "assets" {
  bucket = "company-assets-prod"

  versioning {
    enabled = true
  }

  server_side_encryption_configuration {
    rule {
      apply_server_side_encryption_by_default {
        sse_algorithm = "AES256"
      }
    }
  }
}
```

### PR-073.4 Verification

<a id="pr-073-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Destroy and recreate a staging environment from code.
- [ ] Confirm the plan matches the intended change.
- [ ] Check that state is stored remotely and locked.

### PR-073.5 Test matrix

<a id="pr-073-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for infrastructure as code | Edge cases covered and deterministic |
| Integration | Infrastructure as Code with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of infrastructure as code | Critical journey completes without error |
| Failure injection | Dependency or data failure during infrastructure as code | Fails gracefully with a clear state |
| Load | Infrastructure as Code under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for infrastructure as code | No unauthorized access or injection |
| Accessibility | State and messaging affected by infrastructure as code | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after infrastructure as code fails | Service or data restored within objective |

### PR-073.6 Operational detection

<a id="pr-073-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Environment cannot be recreated
- State is corrupted
- Secrets in code

For infrastructure as code, the first signal is usually environment cannot be recreated. Pair the signal with a threshold, an owner, and a response.

### PR-073.7 Rollout

<a id="pr-073-7-rollout"></a>

**Recommended approach.** Start with new resources, then backfill existing ones.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-073.8 SLO and alerting

<a id="pr-073-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Infrastructure coverage | 100% of production resources | Breach sustained for one window | Platform engineer |

Set the measurement window for infrastructure coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-073.9 Compliance mapping

<a id="pr-073-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| ISO 27001 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-073.10 Anti-patterns

<a id="pr-073-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-073.11 Related controls

<a id="pr-073-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-068 | Production control | Dev vs Prod |
| PR-073 | Production control | Infrastructure as Code |
| PR-103 | Production control | Disaster Recovery Drills |

### PR-073.12 Reviewer questions

<a id="pr-073-12-reviewer-questions"></a>

- What user or business failure does infrastructure as code prevent?
- How would we know within one hour that infrastructure as code is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does infrastructure as code interact with the related controls?
- What evidence would convince you the control is working?

### PR-073.13 Definition of done

<a id="pr-073-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-073.14 Documentation excerpt

<a id="pr-073-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-073
  name: Infrastructure as Code
  category: Deployment & Development Workflow
  priority: P1
  owner: Platform engineer
  effort: L
  slo: Infrastructure coverage: 100% of production resources
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-068, PR-073, PR-103
```

### PR-073.15 Worked failure story

<a id="pr-073-15-worked-failure-story"></a>

A team ships without infrastructure as code. For weeks the gap is invisible. Then environment cannot be recreated, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that infrastructure as code was not a first-class requirement with an owner, a test, and a signal.

### PR-073.16 Ownership by role

<a id="pr-073-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-073.17 Platform notes

<a id="pr-073-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-073.18 Audit evidence checklist

<a id="pr-073-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-073.19 Maturity model

<a id="pr-073-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-073.20 Implementation variants

<a id="pr-073-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-073.21 Common questions

<a id="pr-073-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For infrastructure as code, that means passing the verification "Destroy and recreate a staging environment from code." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Environment cannot be recreated. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-073.22 Rollback and recovery

<a id="pr-073-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-073.23 Metrics interpretation

<a id="pr-073-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-073.24 Teaching note

<a id="pr-073-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-073.25 Documentation links

<a id="pr-073-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-073.ts
  test: https://github.com/org/repo/blob/main/tests/pr-073.test.ts
  dashboard: https://grafana.example.com/d/pr-073
  runbook: https://runbooks.example.com/pr-073
```

### PR-073.26 Maintenance

<a id="pr-073-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-074 - DNS

<a id="pr-074"></a>

| Field | Value |
| --- | --- |
| ID | PR-074 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | S |
| Primary owner | Platform engineer |
| Tags | process, reliability |
| Order in volume | 74 of 103 |

> **Control summary**
>
> Configure domain records properly and lower TTL values before migrations for smooth traffic switches.

### PR-074.1 Why this control exists

<a id="pr-074-1-why-this-control-exists"></a>

DNS mistakes take entire products offline and are slow to correct due to caching. Low TTLs before a migration allow fast rollback.

The absence of this control usually appears first as a symptom: Site goes down after a change. The underlying cause is typically: Incorrect record. The cost is usually paid by users before it becomes visible to the team.

### PR-074.2 Failure modes

<a id="pr-074-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Site goes down after a change | Incorrect record | Validate and stage changes. |
| Migration cannot be rolled back | TTL is too high | Lower TTL in advance. |
| Email stops working | MX record changed accidentally | Protect critical records. |

### PR-074.3 Implementation

<a id="pr-074-3-implementation"></a>

1. **Document all DNS records.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Lower TTLs before planned changes.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use a reliable DNS provider with health checks.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Monitor resolution from multiple regions.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Have a rollback record set.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
records:
  - type: A
    name: example.com
    value: 203.0.113.10
    ttl: 300
  - type: CNAME
    name: www
    value: example.com
    ttl: 300
```

### PR-074.4 Verification

<a id="pr-074-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the domain resolves from multiple regions.
- [ ] Check TTL values before a migration.
- [ ] Verify DNSSEC or provider security features where used.

### PR-074.5 Test matrix

<a id="pr-074-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for dns | Edge cases covered and deterministic |
| Integration | DNS with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of dns | Critical journey completes without error |
| Failure injection | Dependency or data failure during dns | Fails gracefully with a clear state |
| Load | DNS under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for dns | No unauthorized access or injection |
| Accessibility | State and messaging affected by dns | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after dns fails | Service or data restored within objective |

### PR-074.6 Operational detection

<a id="pr-074-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Site goes down after a change
- Migration cannot be rolled back
- Email stops working

For dns, the first signal is usually site goes down after a change. Pair the signal with a threshold, an owner, and a response.

### PR-074.7 Rollout

<a id="pr-074-7-rollout"></a>

**Recommended approach.** Document records first, then implement change management.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-074.8 SLO and alerting

<a id="pr-074-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| DNS-related outage time | Under 5 minutes | Breach sustained for one window | Platform engineer |

Set the measurement window for dns-related outage time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-074.9 Compliance mapping

<a id="pr-074-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-074.10 Anti-patterns

<a id="pr-074-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-074.11 Related controls

<a id="pr-074-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-075 | Production control | SSL Renewal |
| PR-073 | Production control | Infrastructure as Code |
| PR-036 | Production control | Uptime Monitoring |

### PR-074.12 Reviewer questions

<a id="pr-074-12-reviewer-questions"></a>

- What user or business failure does dns prevent?
- How would we know within one hour that dns is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does dns interact with the related controls?
- What evidence would convince you the control is working?

### PR-074.13 Definition of done

<a id="pr-074-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-074.14 Documentation excerpt

<a id="pr-074-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-074
  name: DNS
  category: Deployment & Development Workflow
  priority: P1
  owner: Platform engineer
  effort: S
  slo: DNS-related outage time: Under 5 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-075, PR-073, PR-036
```

### PR-074.15 Worked failure story

<a id="pr-074-15-worked-failure-story"></a>

A team ships without dns. For weeks the gap is invisible. Then site goes down after a change, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that dns was not a first-class requirement with an owner, a test, and a signal.

### PR-074.16 Ownership by role

<a id="pr-074-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-074.17 Platform notes

<a id="pr-074-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-074.18 Audit evidence checklist

<a id="pr-074-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-074.19 Maturity model

<a id="pr-074-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-074.20 Implementation variants

<a id="pr-074-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-074.21 Common questions

<a id="pr-074-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For dns, that means passing the verification "Confirm the domain resolves from multiple regions." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Site goes down after a change. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-074.22 Rollback and recovery

<a id="pr-074-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-074.23 Metrics interpretation

<a id="pr-074-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-074.24 Teaching note

<a id="pr-074-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-074.25 Documentation links

<a id="pr-074-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-074.ts
  test: https://github.com/org/repo/blob/main/tests/pr-074.test.ts
  dashboard: https://grafana.example.com/d/pr-074
  runbook: https://runbooks.example.com/pr-074
```

### PR-074.26 Maintenance

<a id="pr-074-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-075 - SSL Renewal

<a id="pr-075"></a>

| Field | Value |
| --- | --- |
| ID | PR-075 |
| Category | Deployment & Development Workflow |
| Priority | P0 |
| Effort | S |
| Primary owner | Platform engineer |
| Tags | security, reliability, process |
| Order in volume | 75 of 103 |

> **Control summary**
>
> Ensure HTTPS certificates renew automatically so the site never greets users with security warnings.

### PR-075.1 Why this control exists

<a id="pr-075-1-why-this-control-exists"></a>

Expired certificates block access entirely and damage trust. Automated renewal prevents a predictable, avoidable outage.

The absence of this control usually appears first as a symptom: Certificate expires. The underlying cause is typically: No automated renewal. The cost is usually paid by users before it becomes visible to the team.

### PR-075.2 Failure modes

<a id="pr-075-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Certificate expires | No automated renewal | Automate renewal. |
| Renewal fails silently | No monitoring | Monitor expiry and alert. |
| Users see warnings | Chain is incomplete | Install the full chain. |

### PR-075.3 Implementation

<a id="pr-075-3-implementation"></a>

1. **Enable automated renewal.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Monitor certificate expiry.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Alert 30, 14, and 7 days before expiry.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test renewal in staging.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Redirect HTTP to HTTPS.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```bash
# Check certificate expiry
echo | openssl s_client -servername example.com -connect example.com:443 2>/dev/null | openssl x509 -noout -dates

# Renew with certbot
certbot renew --deploy-hook "systemctl reload nginx"
```

### PR-075.4 Verification

<a id="pr-075-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm auto-renewal is scheduled.
- [ ] Check that renewal notifications are configured.
- [ ] Verify HTTP redirects to HTTPS and HSTS is enabled.

### PR-075.5 Test matrix

<a id="pr-075-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for ssl renewal | Edge cases covered and deterministic |
| Integration | SSL Renewal with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of ssl renewal | Critical journey completes without error |
| Failure injection | Dependency or data failure during ssl renewal | Fails gracefully with a clear state |
| Load | SSL Renewal under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for ssl renewal | No unauthorized access or injection |
| Accessibility | State and messaging affected by ssl renewal | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after ssl renewal fails | Service or data restored within objective |

### PR-075.6 Operational detection

<a id="pr-075-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Certificate expires
- Renewal fails silently
- Users see warnings

For ssl renewal, the first signal is usually certificate expires. Pair the signal with a threshold, an owner, and a response.

### PR-075.7 Rollout

<a id="pr-075-7-rollout"></a>

**Recommended approach.** Audit all domains and enable monitoring.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-075.8 SLO and alerting

<a id="pr-075-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Certificate-related outage | Zero | Breach sustained for one window | Platform engineer |

Set the measurement window for certificate-related outage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-075.9 Compliance mapping

<a id="pr-075-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-075.10 Anti-patterns

<a id="pr-075-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-075.11 Related controls

<a id="pr-075-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-074 | Production control | DNS |
| PR-052 | Production control | CORS |
| PR-036 | Production control | Uptime Monitoring |

### PR-075.12 Reviewer questions

<a id="pr-075-12-reviewer-questions"></a>

- What user or business failure does ssl renewal prevent?
- How would we know within one hour that ssl renewal is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does ssl renewal interact with the related controls?
- What evidence would convince you the control is working?

### PR-075.13 Definition of done

<a id="pr-075-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-075.14 Documentation excerpt

<a id="pr-075-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-075
  name: SSL Renewal
  category: Deployment & Development Workflow
  priority: P0
  owner: Platform engineer
  effort: S
  slo: Certificate-related outage: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-074, PR-052, PR-036
```

### PR-075.15 Worked failure story

<a id="pr-075-15-worked-failure-story"></a>

A team ships without ssl renewal. For weeks the gap is invisible. Then certificate expires, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that ssl renewal was not a first-class requirement with an owner, a test, and a signal.

### PR-075.16 Ownership by role

<a id="pr-075-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-075.17 Platform notes

<a id="pr-075-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-075.18 Audit evidence checklist

<a id="pr-075-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-075.19 Maturity model

<a id="pr-075-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-075.20 Implementation variants

<a id="pr-075-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-075.21 Common questions

<a id="pr-075-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For ssl renewal, that means passing the verification "Confirm auto-renewal is scheduled." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Certificate expires. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-075.22 Rollback and recovery

<a id="pr-075-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-075.23 Metrics interpretation

<a id="pr-075-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-075.24 Teaching note

<a id="pr-075-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-075.25 Documentation links

<a id="pr-075-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-075.ts
  test: https://github.com/org/repo/blob/main/tests/pr-075.test.ts
  dashboard: https://grafana.example.com/d/pr-075
  runbook: https://runbooks.example.com/pr-075
```

### PR-075.26 Maintenance

<a id="pr-075-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-076 - Email SPF + DKIM

<a id="pr-076"></a>

| Field | Value |
| --- | --- |
| ID | PR-076 |
| Category | Email, Payments & Billing |
| Priority | P1 |
| Effort | S |
| Primary owner | Platform engineer |
| Tags | email, deliverability, trust |
| Order in volume | 76 of 103 |

> **Control summary**
>
> Set up SPF, DKIM, and DMARC DNS records so password resets and receipts do not land in spam.

### PR-076.1 Why this control exists

<a id="pr-076-1-why-this-control-exists"></a>

Without authentication, mailbox providers cannot verify that your mail is legitimate. Transactional email lands in spam or is rejected, breaking password resets and receipts.

The absence of this control usually appears first as a symptom: Password resets land in spam. The underlying cause is typically: No SPF or DKIM. The cost is usually paid by users before it becomes visible to the team.

### PR-076.2 Failure modes

<a id="pr-076-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Password resets land in spam | No SPF or DKIM | Configure authentication. |
| Mail is rejected | SPF too strict or incorrect | Fix the include list. |
| Spoofing damages the brand | No DMARC policy | Publish DMARC. |

### PR-076.3 Implementation

<a id="pr-076-3-implementation"></a>

1. **Publish an SPF record listing authorized senders.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Configure DKIM signing for your provider.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Publish a DMARC policy with a monitoring address.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Verify alignment across from and return-path domains.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor deliverability.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```dns
example.com.  TXT  "v=spf1 include:_spf.google.com include:sendgrid.net -all"
selector1._domainkey.example.com.  TXT  "v=DKIM1; k=rsa; p=MIGfMA0GCS..."
_dmarc.example.com.  TXT  "v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com; adkim=s; aspf=s"
```

### PR-076.4 Verification

<a id="pr-076-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send a test email and confirm SPF, DKIM, and DMARC pass.
- [ ] Check the DMARC report for alignment failures.
- [ ] Confirm the from domain matches the DKIM domain.

### PR-076.5 Test matrix

<a id="pr-076-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for email spf + dkim | Edge cases covered and deterministic |
| Integration | Email SPF + DKIM with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of email spf + dkim | Critical journey completes without error |
| Failure injection | Dependency or data failure during email spf + dkim | Fails gracefully with a clear state |
| Load | Email SPF + DKIM under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for email spf + dkim | No unauthorized access or injection |
| Accessibility | State and messaging affected by email spf + dkim | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after email spf + dkim fails | Service or data restored within objective |

### PR-076.6 Operational detection

<a id="pr-076-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Password resets land in spam
- Mail is rejected
- Spoofing damages the brand

For email spf + dkim, the first signal is usually password resets land in spam. Pair the signal with a threshold, an owner, and a response.

### PR-076.7 Rollout

<a id="pr-076-7-rollout"></a>

**Recommended approach.** Start with transactional email, then marketing.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-076.8 SLO and alerting

<a id="pr-076-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Inbox placement rate | Above 95% | Breach sustained for one window | Platform engineer |

Set the measurement window for inbox placement rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-076.9 Compliance mapping

<a id="pr-076-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| CAN-SPAM | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-076.10 Anti-patterns

<a id="pr-076-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-076.11 Related controls

<a id="pr-076-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-077 | Production control | Stripe Webhooks |
| PR-024 | Production control | Background Jobs |
| PR-086 | Production control | Privacy Policy |

### PR-076.12 Reviewer questions

<a id="pr-076-12-reviewer-questions"></a>

- What user or business failure does email spf + dkim prevent?
- How would we know within one hour that email spf + dkim is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does email spf + dkim interact with the related controls?
- What evidence would convince you the control is working?

### PR-076.13 Definition of done

<a id="pr-076-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-076.14 Documentation excerpt

<a id="pr-076-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-076
  name: Email SPF + DKIM
  category: Email, Payments & Billing
  priority: P1
  owner: Platform engineer
  effort: S
  slo: Inbox placement rate: Above 95%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-077, PR-024, PR-086
```

### PR-076.15 Worked failure story

<a id="pr-076-15-worked-failure-story"></a>

A team ships without email spf + dkim. For weeks the gap is invisible. Then password resets land in spam, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that email spf + dkim was not a first-class requirement with an owner, a test, and a signal.

### PR-076.16 Ownership by role

<a id="pr-076-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-076.17 Platform notes

<a id="pr-076-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-076.18 Audit evidence checklist

<a id="pr-076-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-076.19 Maturity model

<a id="pr-076-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-076.20 Implementation variants

<a id="pr-076-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-076.21 Common questions

<a id="pr-076-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For email spf + dkim, that means passing the verification "Send a test email and confirm SPF, DKIM, and DMARC pass." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Password resets land in spam. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-076.22 Rollback and recovery

<a id="pr-076-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-076.23 Metrics interpretation

<a id="pr-076-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-076.24 Teaching note

<a id="pr-076-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-076.25 Documentation links

<a id="pr-076-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-076.ts
  test: https://github.com/org/repo/blob/main/tests/pr-076.test.ts
  dashboard: https://grafana.example.com/d/pr-076
  runbook: https://runbooks.example.com/pr-076
```

### PR-076.26 Maintenance

<a id="pr-076-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-077 - Stripe Webhooks

<a id="pr-077"></a>

| Field | Value |
| --- | --- |
| ID | PR-077 |
| Category | Email, Payments & Billing |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, security, reliability |
| Order in volume | 77 of 103 |

> **Control summary**
>
> Update subscription status using verified payment webhooks, not just frontend redirect callbacks.

### PR-077.1 Why this control exists

<a id="pr-077-1-why-this-control-exists"></a>

A success redirect can be faked, closed, or never reached. Only a server-verified webhook proves that payment succeeded. Trusting the client creates free access and reconciliation errors.

The absence of this control usually appears first as a symptom: User gets free access. The underlying cause is typically: Redirect trusted instead of webhook. The cost is usually paid by users before it becomes visible to the team.

### PR-077.2 Failure modes

<a id="pr-077-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| User gets free access | Redirect trusted instead of webhook | Activate only from verified webhooks. |
| Subscription does not renew | Invoice webhook not handled | Handle invoice events. |
| Duplicate extension | Webhook retried | Make handlers idempotent. |

### PR-077.3 Implementation

<a id="pr-077-3-implementation"></a>

1. **Verify webhook signatures.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Handle checkout.session.completed and invoice events.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Update entitlements server-side.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Handle duplicate and out-of-order events.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Reconcile against provider reports.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
case 'checkout.session.completed':
  const session = event.data.object;
  await grants.activate(session.metadata.userId, session.metadata.plan);
  break;

case 'invoice.paid':
  await subscriptions.extend(event.data.object.subscription);
  break;
```

### PR-077.4 Verification

<a id="pr-077-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Complete a test payment and confirm the entitlement activates without relying on the redirect.
- [ ] Send a fake event and confirm rejection.
- [ ] Confirm duplicate events do not double-extend a subscription.

### PR-077.5 Test matrix

<a id="pr-077-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for stripe webhooks | Edge cases covered and deterministic |
| Integration | Stripe Webhooks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of stripe webhooks | Critical journey completes without error |
| Failure injection | Dependency or data failure during stripe webhooks | Fails gracefully with a clear state |
| Load | Stripe Webhooks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for stripe webhooks | No unauthorized access or injection |
| Accessibility | State and messaging affected by stripe webhooks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after stripe webhooks fails | Service or data restored within objective |

### PR-077.6 Operational detection

<a id="pr-077-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- User gets free access
- Subscription does not renew
- Duplicate extension

For stripe webhooks, the first signal is usually user gets free access. Pair the signal with a threshold, an owner, and a response.

### PR-077.7 Rollout

<a id="pr-077-7-rollout"></a>

**Recommended approach.** Use provider test clocks and sandbox webhooks before production.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-077.8 SLO and alerting

<a id="pr-077-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Payment reconciliation mismatch | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for payment reconciliation mismatch and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-077.9 Compliance mapping

<a id="pr-077-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-077.10 Anti-patterns

<a id="pr-077-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-077.11 Related controls

<a id="pr-077-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-059 | Production control | Webhook Signatures |
| PR-027 | Production control | Webhooks |
| PR-078 | Production control | Failed Payments |

### PR-077.12 Reviewer questions

<a id="pr-077-12-reviewer-questions"></a>

- What user or business failure does stripe webhooks prevent?
- How would we know within one hour that stripe webhooks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does stripe webhooks interact with the related controls?
- What evidence would convince you the control is working?

### PR-077.13 Definition of done

<a id="pr-077-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-077.14 Documentation excerpt

<a id="pr-077-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-077
  name: Stripe Webhooks
  category: Email, Payments & Billing
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Payment reconciliation mismatch: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-059, PR-027, PR-078
```

### PR-077.15 Worked failure story

<a id="pr-077-15-worked-failure-story"></a>

A team ships without stripe webhooks. For weeks the gap is invisible. Then user gets free access, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that stripe webhooks was not a first-class requirement with an owner, a test, and a signal.

### PR-077.16 Ownership by role

<a id="pr-077-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-077.17 Platform notes

<a id="pr-077-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-077.18 Audit evidence checklist

<a id="pr-077-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-077.19 Maturity model

<a id="pr-077-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-077.20 Implementation variants

<a id="pr-077-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-077.21 Common questions

<a id="pr-077-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For stripe webhooks, that means passing the verification "Complete a test payment and confirm the entitlement activates without relying on the redirect." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** User gets free access. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-077.22 Rollback and recovery

<a id="pr-077-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-077.23 Metrics interpretation

<a id="pr-077-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-077.24 Teaching note

<a id="pr-077-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-077.25 Documentation links

<a id="pr-077-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-077.ts
  test: https://github.com/org/repo/blob/main/tests/pr-077.test.ts
  dashboard: https://grafana.example.com/d/pr-077
  runbook: https://runbooks.example.com/pr-077
```

### PR-077.26 Maintenance

<a id="pr-077-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-078 - Failed Payments

<a id="pr-078"></a>

| Field | Value |
| --- | --- |
| ID | PR-078 |
| Category | Email, Payments & Billing |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, recovery, growth |
| Order in volume | 78 of 103 |

> **Control summary**
>
> Handle declined cards gracefully with automatic retries, user alerts, and clear grace periods.

### PR-078.1 Why this control exists

<a id="pr-078-1-why-this-control-exists"></a>

Cards expire, get cancelled, and hit limits. Without dunning, involuntary churn silently removes paying customers who intended to stay.

The absence of this control usually appears first as a symptom: Paying customer silently loses access. The underlying cause is typically: No dunning. The cost is usually paid by users before it becomes visible to the team.

### PR-078.2 Failure modes

<a id="pr-078-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Paying customer silently loses access | No dunning | Retry and notify. |
| Customer never updates the card | No secure update link | Send a link. |
| Data deleted on failure | No retention policy | Preserve data and offer export. |

### PR-078.3 Implementation

<a id="pr-078-3-implementation"></a>

1. **Detect failed payments from webhooks.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Retry with a spaced schedule.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Email the customer with a secure update link.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Apply a grace period before restricting access.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Preserve data after cancellation.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
async function handleFailedPayment(invoice: Invoice) {
  await retries.schedule(invoice.id, [3, 5, 7]); // days
  await email.send(invoice.customerId, 'payment-failed', { updateUrl });
  await accounts.setGracePeriod(invoice.customerId, 14);
}
```

### PR-078.4 Verification

<a id="pr-078-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Simulate a declined card and confirm retries and emails fire.
- [ ] Confirm access remains during the grace period.
- [ ] Check that data is preserved after cancellation.

### PR-078.5 Test matrix

<a id="pr-078-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for failed payments | Edge cases covered and deterministic |
| Integration | Failed Payments with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of failed payments | Critical journey completes without error |
| Failure injection | Dependency or data failure during failed payments | Fails gracefully with a clear state |
| Load | Failed Payments under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for failed payments | No unauthorized access or injection |
| Accessibility | State and messaging affected by failed payments | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after failed payments fails | Service or data restored within objective |

### PR-078.6 Operational detection

<a id="pr-078-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Paying customer silently loses access
- Customer never updates the card
- Data deleted on failure

For failed payments, the first signal is usually paying customer silently loses access. Pair the signal with a threshold, an owner, and a response.

### PR-078.7 Rollout

<a id="pr-078-7-rollout"></a>

**Recommended approach.** Start with retries and emails, then add a grace period.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-078.8 SLO and alerting

<a id="pr-078-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Involuntary churn rate | Under 1% per month | Breach sustained for one window | Backend engineer |

Set the measurement window for involuntary churn rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-078.9 Compliance mapping

<a id="pr-078-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-078.10 Anti-patterns

<a id="pr-078-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-078.11 Related controls

<a id="pr-078-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-077 | Production control | Stripe Webhooks |
| PR-079 | Production control | Refunds |
| PR-032 | Production control | Image Optimization |

### PR-078.12 Reviewer questions

<a id="pr-078-12-reviewer-questions"></a>

- What user or business failure does failed payments prevent?
- How would we know within one hour that failed payments is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does failed payments interact with the related controls?
- What evidence would convince you the control is working?

### PR-078.13 Definition of done

<a id="pr-078-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-078.14 Documentation excerpt

<a id="pr-078-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-078
  name: Failed Payments
  category: Email, Payments & Billing
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Involuntary churn rate: Under 1% per month
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-077, PR-079, PR-032
```

### PR-078.15 Worked failure story

<a id="pr-078-15-worked-failure-story"></a>

A team ships without failed payments. For weeks the gap is invisible. Then paying customer silently loses access, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that failed payments was not a first-class requirement with an owner, a test, and a signal.

### PR-078.16 Ownership by role

<a id="pr-078-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-078.17 Platform notes

<a id="pr-078-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-078.18 Audit evidence checklist

<a id="pr-078-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-078.19 Maturity model

<a id="pr-078-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-078.20 Implementation variants

<a id="pr-078-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-078.21 Common questions

<a id="pr-078-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For failed payments, that means passing the verification "Simulate a declined card and confirm retries and emails fire." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Paying customer silently loses access. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-078.22 Rollback and recovery

<a id="pr-078-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-078.23 Metrics interpretation

<a id="pr-078-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-078.24 Teaching note

<a id="pr-078-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-078.25 Documentation links

<a id="pr-078-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-078.ts
  test: https://github.com/org/repo/blob/main/tests/pr-078.test.ts
  dashboard: https://grafana.example.com/d/pr-078
  runbook: https://runbooks.example.com/pr-078
```

### PR-078.26 Maintenance

<a id="pr-078-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-079 - Refunds

<a id="pr-079"></a>

| Field | Value |
| --- | --- |
| ID | PR-079 |
| Category | Email, Payments & Billing |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | payments, trust, recovery |
| Order in volume | 79 of 103 |

> **Control summary**
>
> Support full and partial refunds cleanly while automatically revoking paid access when needed.

### PR-079.1 Why this control exists

<a id="pr-079-1-why-this-control-exists"></a>

Refunds are a trust moment and a legal obligation in many jurisdictions. Mishandled refunds create disputes, chargebacks, and reputational damage.

The absence of this control usually appears first as a symptom: Refund issued but access remains. The underlying cause is typically: Entitlement not revoked. The cost is usually paid by users before it becomes visible to the team.

### PR-079.2 Failure modes

<a id="pr-079-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Refund issued but access remains | Entitlement not revoked | Revoke on refund. |
| Partial refund miscalculated | Tax and fees ignored | Calculate from the net amount. |
| Customer not notified | No email | Send confirmation. |

### PR-079.3 Implementation

<a id="pr-079-3-implementation"></a>

1. **Expose a refund flow in the admin interface.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Calculate partial refund amounts correctly.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Revoke entitlements when appropriate.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Notify the customer.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Reconcile refunds in reporting.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const refund = await stripe.refunds.create({
  payment_intent: paymentIntentId,
  amount: partialAmount ?? undefined,
  reason: 'requested_by_customer',
});

await entitlements.revoke(orderId, { effectiveAt: new Date() });
await email.send(customerId, 'refund-issued', { amount: refund.amount });
```

### PR-079.4 Verification

<a id="pr-079-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Process a full and a partial refund in test mode.
- [ ] Confirm entitlement is revoked or preserved according to policy.
- [ ] Check that reporting reflects the refund.

### PR-079.5 Test matrix

<a id="pr-079-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for refunds | Edge cases covered and deterministic |
| Integration | Refunds with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of refunds | Critical journey completes without error |
| Failure injection | Dependency or data failure during refunds | Fails gracefully with a clear state |
| Load | Refunds under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for refunds | No unauthorized access or injection |
| Accessibility | State and messaging affected by refunds | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after refunds fails | Service or data restored within objective |

### PR-079.6 Operational detection

<a id="pr-079-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Refund issued but access remains
- Partial refund miscalculated
- Customer not notified

For refunds, the first signal is usually refund issued but access remains. Pair the signal with a threshold, an owner, and a response.

### PR-079.7 Rollout

<a id="pr-079-7-rollout"></a>

**Recommended approach.** Define a written refund policy before launching the flow.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-079.8 SLO and alerting

<a id="pr-079-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Refund processing time | Under 24 hours | Breach sustained for one window | Backend engineer |

Set the measurement window for refund processing time and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-079.9 Compliance mapping

<a id="pr-079-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| consumer law | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-079.10 Anti-patterns

<a id="pr-079-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-079.11 Related controls

<a id="pr-079-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-078 | Production control | Failed Payments |
| PR-080 | Production control | Proration |
| PR-082 | Production control | Invoices |

### PR-079.12 Reviewer questions

<a id="pr-079-12-reviewer-questions"></a>

- What user or business failure does refunds prevent?
- How would we know within one hour that refunds is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does refunds interact with the related controls?
- What evidence would convince you the control is working?

### PR-079.13 Definition of done

<a id="pr-079-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-079.14 Documentation excerpt

<a id="pr-079-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-079
  name: Refunds
  category: Email, Payments & Billing
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Refund processing time: Under 24 hours
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-078, PR-080, PR-082
```

### PR-079.15 Worked failure story

<a id="pr-079-15-worked-failure-story"></a>

A team ships without refunds. For weeks the gap is invisible. Then refund issued but access remains, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that refunds was not a first-class requirement with an owner, a test, and a signal.

### PR-079.16 Ownership by role

<a id="pr-079-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-079.17 Platform notes

<a id="pr-079-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-079.18 Audit evidence checklist

<a id="pr-079-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-079.19 Maturity model

<a id="pr-079-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-079.20 Implementation variants

<a id="pr-079-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-079.21 Common questions

<a id="pr-079-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For refunds, that means passing the verification "Process a full and a partial refund in test mode." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Refund issued but access remains. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-079.22 Rollback and recovery

<a id="pr-079-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-079.23 Metrics interpretation

<a id="pr-079-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-079.24 Teaching note

<a id="pr-079-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-079.25 Documentation links

<a id="pr-079-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-079.ts
  test: https://github.com/org/repo/blob/main/tests/pr-079.test.ts
  dashboard: https://grafana.example.com/d/pr-079
  runbook: https://runbooks.example.com/pr-079
```

### PR-079.26 Maintenance

<a id="pr-079-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

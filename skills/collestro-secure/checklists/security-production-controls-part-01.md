# Security Production Controls (PR-048 to PR-062) (Part 1 of 3)

# Security Production Controls

## PR-048 - Input Validation

<a id="pr-048"></a>

| Field | Value |
| --- | --- |
| ID | PR-048 |
| Category | Security |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | security, validation, forms |
| Order in volume | 48 of 103 |

> **Control summary**
>
> Validate and sanitize all user input on the backend, never trusting data from the browser or app.

### PR-048.1 Why this control exists

<a id="pr-048-1-why-this-control-exists"></a>

Client-side validation can be bypassed. Unvalidated input reaches the database, filesystem, or shell and becomes an injection, corruption, or escalation vector.

The absence of this control usually appears first as a symptom: Malformed data stored. The underlying cause is typically: Validation only on the client. The cost is usually paid by users before it becomes visible to the team.

### PR-048.2 Failure modes

<a id="pr-048-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Malformed data stored | Validation only on the client | Validate server-side. |
| Mass assignment changes role | Unknown fields accepted | Whitelist allowed fields. |
| Huge payload exhausts memory | No size limit | Enforce payload limits. |

### PR-048.3 Implementation

<a id="pr-048-3-implementation"></a>

1. **Define a schema for every input.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Validate type, length, format, and range.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Reject unknown fields where appropriate.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Normalize before storing.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Return clear errors without leaking internals.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const schema = z.object({
  email: z.string().email().max(254),
  age: z.number().int().min(18).max(120),
  role: z.enum(['member', 'admin']).default('member'),
});

const parsed = schema.safeParse(req.body);
if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
```

### PR-048.4 Verification

<a id="pr-048-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send invalid types and oversized payloads and confirm rejection.
- [ ] Send unexpected fields and confirm they are ignored or rejected.
- [ ] Confirm error messages do not leak stack traces.

### PR-048.5 Test matrix

<a id="pr-048-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for input validation | Edge cases covered and deterministic |
| Integration | Input Validation with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of input validation | Critical journey completes without error |
| Failure injection | Dependency or data failure during input validation | Fails gracefully with a clear state |
| Load | Input Validation under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for input validation | No unauthorized access or injection |
| Accessibility | State and messaging affected by input validation | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after input validation fails | Service or data restored within objective |

### PR-048.6 Operational detection

<a id="pr-048-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Malformed data stored
- Mass assignment changes role
- Huge payload exhausts memory

For input validation, the first signal is usually malformed data stored. Pair the signal with a threshold, an owner, and a response.

### PR-048.7 Rollout

<a id="pr-048-7-rollout"></a>

**Recommended approach.** Add schemas to public and authentication endpoints first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-048.8 SLO and alerting

<a id="pr-048-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Invalid input reaching the database | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for invalid input reaching the database and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-048.9 Compliance mapping

<a id="pr-048-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP ASVS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-048.10 Anti-patterns

<a id="pr-048-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-048.11 Related controls

<a id="pr-048-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-049 | Production control | SQL Injection |
| PR-050 | Production control | XSS |
| PR-060 | Production control | Upload Limits |

### PR-048.12 Reviewer questions

<a id="pr-048-12-reviewer-questions"></a>

- What user or business failure does input validation prevent?
- How would we know within one hour that input validation is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does input validation interact with the related controls?
- What evidence would convince you the control is working?

### PR-048.13 Definition of done

<a id="pr-048-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-048.14 Documentation excerpt

<a id="pr-048-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-048
  name: Input Validation
  category: Security
  priority: P0
  owner: Backend engineer
  effort: M
  slo: Invalid input reaching the database: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-049, PR-050, PR-060
```

### PR-048.15 Worked failure story

<a id="pr-048-15-worked-failure-story"></a>

A team ships without input validation. For weeks the gap is invisible. Then malformed data stored, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that input validation was not a first-class requirement with an owner, a test, and a signal.

### PR-048.16 Ownership by role

<a id="pr-048-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-048.17 Platform notes

<a id="pr-048-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-048.18 Audit evidence checklist

<a id="pr-048-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-048.19 Maturity model

<a id="pr-048-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-048.20 Implementation variants

<a id="pr-048-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-048.21 Common questions

<a id="pr-048-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For input validation, that means passing the verification "Send invalid types and oversized payloads and confirm rejection." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Malformed data stored. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-048.22 Rollback and recovery

<a id="pr-048-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-048.23 Metrics interpretation

<a id="pr-048-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-048.24 Teaching note

<a id="pr-048-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-048.25 Documentation links

<a id="pr-048-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-048.ts
  test: https://github.com/org/repo/blob/main/tests/pr-048.test.ts
  dashboard: https://grafana.example.com/d/pr-048
  runbook: https://runbooks.example.com/pr-048
```

### PR-048.26 Maintenance

<a id="pr-048-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-049 - SQL Injection

<a id="pr-049"></a>

| Field | Value |
| --- | --- |
| ID | PR-049 |
| Category | Security |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, data |
| Order in volume | 49 of 103 |

> **Control summary**
>
> Always use parameterized queries or an ORM so attackers cannot run malicious database commands.

### PR-049.1 Why this control exists

<a id="pr-049-1-why-this-control-exists"></a>

String-concatenated SQL lets an attacker alter the query, read other users' data, or destroy records. It remains one of the most damaging and common vulnerabilities.

The absence of this control usually appears first as a symptom: Attacker reads all users. The underlying cause is typically: Concatenated query. The cost is usually paid by users before it becomes visible to the team.

### PR-049.2 Failure modes

<a id="pr-049-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Attacker reads all users | Concatenated query | Use parameters. |
| ORM raw query bypass | Raw SQL fragments | Avoid raw fragments or parameterize them. |
| Second-order injection | Stored input used in later queries | Parameterize every query. |

### PR-049.3 Implementation

<a id="pr-049-3-implementation"></a>

1. **Audit every raw SQL query.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Replace concatenation with parameters.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use an ORM query builder where appropriate.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Apply least-privilege database permissions.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with injection payloads.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
// Unsafe: string concatenation
const sql = `SELECT * FROM users WHERE email = '${email}'`;

// Safe: parameterized
const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
```

### PR-049.4 Verification

<a id="pr-049-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send a payload with quotes and SQL keywords and confirm it is treated as data.
- [ ] Confirm no raw concatenation remains in the codebase.
- [ ] Check database permissions are minimal.

### PR-049.5 Test matrix

<a id="pr-049-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for sql injection | Edge cases covered and deterministic |
| Integration | SQL Injection with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of sql injection | Critical journey completes without error |
| Failure injection | Dependency or data failure during sql injection | Fails gracefully with a clear state |
| Load | SQL Injection under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for sql injection | No unauthorized access or injection |
| Accessibility | State and messaging affected by sql injection | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after sql injection fails | Service or data restored within objective |

### PR-049.6 Operational detection

<a id="pr-049-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Attacker reads all users
- ORM raw query bypass
- Second-order injection

For sql injection, the first signal is usually attacker reads all users. Pair the signal with a threshold, an owner, and a response.

### PR-049.7 Rollout

<a id="pr-049-7-rollout"></a>

**Recommended approach.** Fix public endpoints first, then audit internal tools.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-049.8 SLO and alerting

<a id="pr-049-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| SQL injection findings | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for sql injection findings and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-049.9 Compliance mapping

<a id="pr-049-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP Top 10 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-049.10 Anti-patterns

<a id="pr-049-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-049.11 Related controls

<a id="pr-049-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-050 | Production control | XSS |
| PR-062 | Production control | Least Privilege |

### PR-049.12 Reviewer questions

<a id="pr-049-12-reviewer-questions"></a>

- What user or business failure does sql injection prevent?
- How would we know within one hour that sql injection is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does sql injection interact with the related controls?
- What evidence would convince you the control is working?

### PR-049.13 Definition of done

<a id="pr-049-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-049.14 Documentation excerpt

<a id="pr-049-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-049
  name: SQL Injection
  category: Security
  priority: P0
  owner: Backend engineer
  effort: S
  slo: SQL injection findings: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-048, PR-050, PR-062
```

### PR-049.15 Worked failure story

<a id="pr-049-15-worked-failure-story"></a>

A team ships without sql injection. For weeks the gap is invisible. Then attacker reads all users, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that sql injection was not a first-class requirement with an owner, a test, and a signal.

### PR-049.16 Ownership by role

<a id="pr-049-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-049.17 Platform notes

<a id="pr-049-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-049.18 Audit evidence checklist

<a id="pr-049-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-049.19 Maturity model

<a id="pr-049-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-049.20 Implementation variants

<a id="pr-049-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-049.21 Common questions

<a id="pr-049-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For sql injection, that means passing the verification "Send a payload with quotes and SQL keywords and confirm it is treated as data." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Attacker reads all users. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-049.22 Rollback and recovery

<a id="pr-049-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-049.23 Metrics interpretation

<a id="pr-049-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-049.24 Teaching note

<a id="pr-049-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-049.25 Documentation links

<a id="pr-049-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-049.ts
  test: https://github.com/org/repo/blob/main/tests/pr-049.test.ts
  dashboard: https://grafana.example.com/d/pr-049
  runbook: https://runbooks.example.com/pr-049
```

### PR-049.26 Maintenance

<a id="pr-049-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-050 - XSS

<a id="pr-050"></a>

| Field | Value |
| --- | --- |
| ID | PR-050 |
| Category | Security |
| Priority | P0 |
| Effort | M |
| Primary owner | Frontend engineer |
| Tags | security, content |
| Order in volume | 50 of 103 |

> **Control summary**
>
> Escape user-generated text before rendering HTML so attackers cannot inject malicious scripts.

### PR-050.1 Why this control exists

<a id="pr-050-1-why-this-control-exists"></a>

Cross-site scripting steals sessions, redirects users, and defaces the product. It spreads through any field that renders untrusted content without escaping.

The absence of this control usually appears first as a symptom: Stored script executes for other users. The underlying cause is typically: Unescaped user content. The cost is usually paid by users before it becomes visible to the team.

### PR-050.2 Failure modes

<a id="pr-050-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Stored script executes for other users | Unescaped user content | Escape or sanitize. |
| Rich text editor introduces XSS | Raw HTML is trusted | Sanitize with an allowlist. |
| CSP is absent | No defense in depth | Deploy a CSP. |

### PR-050.3 Implementation

<a id="pr-050-3-implementation"></a>

1. **Use a framework that escapes by default.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Avoid dangerouslySetInnerHTML and raw HTML injection.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Sanitize any HTML that must be rendered.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Set a Content Security Policy.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test stored and reflected payloads.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```tsx
// Unsafe
<div dangerouslySetInnerHTML={{ __html: comment }} />

// Safe
<div>{comment}</div>

// If HTML is required, sanitize first
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment) }} />
```

### PR-050.4 Verification

<a id="pr-050-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Submit a script payload and confirm it renders as text.
- [ ] Check that no raw HTML sinks exist without sanitization.
- [ ] Confirm the CSP blocks inline scripts.

### PR-050.5 Test matrix

<a id="pr-050-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for xss | Edge cases covered and deterministic |
| Integration | XSS with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of xss | Critical journey completes without error |
| Failure injection | Dependency or data failure during xss | Fails gracefully with a clear state |
| Load | XSS under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for xss | No unauthorized access or injection |
| Accessibility | State and messaging affected by xss | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after xss fails | Service or data restored within objective |

### PR-050.6 Operational detection

<a id="pr-050-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Stored script executes for other users
- Rich text editor introduces XSS
- CSP is absent

For xss, the first signal is usually stored script executes for other users. Pair the signal with a threshold, an owner, and a response.

### PR-050.7 Rollout

<a id="pr-050-7-rollout"></a>

**Recommended approach.** Fix comment, profile, and messaging fields first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-050.8 SLO and alerting

<a id="pr-050-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| XSS findings | Zero | Breach sustained for one window | Frontend engineer |

Set the measurement window for xss findings and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-050.9 Compliance mapping

<a id="pr-050-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP Top 10 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-050.10 Anti-patterns

<a id="pr-050-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-050.11 Related controls

<a id="pr-050-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-051 | Production control | CSRF |
| PR-052 | Production control | CORS |

### PR-050.12 Reviewer questions

<a id="pr-050-12-reviewer-questions"></a>

- What user or business failure does xss prevent?
- How would we know within one hour that xss is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does xss interact with the related controls?
- What evidence would convince you the control is working?

### PR-050.13 Definition of done

<a id="pr-050-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-050.14 Documentation excerpt

<a id="pr-050-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-050
  name: XSS
  category: Security
  priority: P0
  owner: Frontend engineer
  effort: M
  slo: XSS findings: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-048, PR-051, PR-052
```

### PR-050.15 Worked failure story

<a id="pr-050-15-worked-failure-story"></a>

A team ships without xss. For weeks the gap is invisible. Then stored script executes for other users, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that xss was not a first-class requirement with an owner, a test, and a signal.

### PR-050.16 Ownership by role

<a id="pr-050-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-050.17 Platform notes

<a id="pr-050-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-050.18 Audit evidence checklist

<a id="pr-050-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-050.19 Maturity model

<a id="pr-050-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-050.20 Implementation variants

<a id="pr-050-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-050.21 Common questions

<a id="pr-050-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For xss, that means passing the verification "Submit a script payload and confirm it renders as text." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Stored script executes for other users. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-050.22 Rollback and recovery

<a id="pr-050-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-050.23 Metrics interpretation

<a id="pr-050-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-050.24 Teaching note

<a id="pr-050-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-050.25 Documentation links

<a id="pr-050-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-050.ts
  test: https://github.com/org/repo/blob/main/tests/pr-050.test.ts
  dashboard: https://grafana.example.com/d/pr-050
  runbook: https://runbooks.example.com/pr-050
```

### PR-050.26 Maintenance

<a id="pr-050-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-051 - CSRF

<a id="pr-051"></a>

| Field | Value |
| --- | --- |
| ID | PR-051 |
| Category | Security |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | security, auth, payments |
| Order in volume | 51 of 103 |

> **Control summary**
>
> Protect state-changing actions with CSRF tokens and SameSite cookies against forged requests.

### PR-051.1 Why this control exists

<a id="pr-051-1-why-this-control-exists"></a>

A malicious site can make a logged-in user's browser send requests to your application. Without protection, an attacker can change settings or transfer funds without knowing the session token.

The absence of this control usually appears first as a symptom: Forged transfer succeeds. The underlying cause is typically: No CSRF protection. The cost is usually paid by users before it becomes visible to the team.

### PR-051.2 Failure modes

<a id="pr-051-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Forged transfer succeeds | No CSRF protection | Add tokens and SameSite cookies. |
| Legitimate requests break | Token missing on a form | Include tokens on all state-changing forms. |
| CORS misconfiguration bypasses protection | Credentials allowed from any origin | Restrict CORS. |

### PR-051.3 Implementation

<a id="pr-051-3-implementation"></a>

1. **Use SameSite=Lax or Strict on session cookies.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Add anti-CSRF tokens to state-changing forms.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Verify the Origin or Referer header.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Require re-authentication for sensitive actions.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test cross-origin requests.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.use(csrf({ cookie: true }));

app.post('/transfer', (req, res) => {
  // Token is validated by middleware before this handler
  res.json({ ok: true });
});
```

### PR-051.4 Verification

<a id="pr-051-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send a cross-origin request without a token and confirm rejection.
- [ ] Confirm cookies are SameSite.
- [ ] Test that legitimate form submissions still work.

### PR-051.5 Test matrix

<a id="pr-051-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for csrf | Edge cases covered and deterministic |
| Integration | CSRF with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of csrf | Critical journey completes without error |
| Failure injection | Dependency or data failure during csrf | Fails gracefully with a clear state |
| Load | CSRF under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for csrf | No unauthorized access or injection |
| Accessibility | State and messaging affected by csrf | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after csrf fails | Service or data restored within objective |

### PR-051.6 Operational detection

<a id="pr-051-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Forged transfer succeeds
- Legitimate requests break
- CORS misconfiguration bypasses protection

For csrf, the first signal is usually forged transfer succeeds. Pair the signal with a threshold, an owner, and a response.

### PR-051.7 Rollout

<a id="pr-051-7-rollout"></a>

**Recommended approach.** Audit authentication, settings, and payment endpoints first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-051.8 SLO and alerting

<a id="pr-051-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| CSRF findings | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for csrf findings and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-051.9 Compliance mapping

<a id="pr-051-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP Top 10 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-051.10 Anti-patterns

<a id="pr-051-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-051.11 Related controls

<a id="pr-051-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-050 | Production control | XSS |
| PR-052 | Production control | CORS |
| PR-055 | Production control | Session Expiry |

### PR-051.12 Reviewer questions

<a id="pr-051-12-reviewer-questions"></a>

- What user or business failure does csrf prevent?
- How would we know within one hour that csrf is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does csrf interact with the related controls?
- What evidence would convince you the control is working?

### PR-051.13 Definition of done

<a id="pr-051-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-051.14 Documentation excerpt

<a id="pr-051-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-051
  name: CSRF
  category: Security
  priority: P0
  owner: Backend engineer
  effort: M
  slo: CSRF findings: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-050, PR-052, PR-055
```

### PR-051.15 Worked failure story

<a id="pr-051-15-worked-failure-story"></a>

A team ships without csrf. For weeks the gap is invisible. Then forged transfer succeeds, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that csrf was not a first-class requirement with an owner, a test, and a signal.

### PR-051.16 Ownership by role

<a id="pr-051-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-051.17 Platform notes

<a id="pr-051-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-051.18 Audit evidence checklist

<a id="pr-051-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-051.19 Maturity model

<a id="pr-051-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-051.20 Implementation variants

<a id="pr-051-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-051.21 Common questions

<a id="pr-051-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For csrf, that means passing the verification "Send a cross-origin request without a token and confirm rejection." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Forged transfer succeeds. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-051.22 Rollback and recovery

<a id="pr-051-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-051.23 Metrics interpretation

<a id="pr-051-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-051.24 Teaching note

<a id="pr-051-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-051.25 Documentation links

<a id="pr-051-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-051.ts
  test: https://github.com/org/repo/blob/main/tests/pr-051.test.ts
  dashboard: https://grafana.example.com/d/pr-051
  runbook: https://runbooks.example.com/pr-051
```

### PR-051.26 Maintenance

<a id="pr-051-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-052 - CORS

<a id="pr-052"></a>

| Field | Value |
| --- | --- |
| ID | PR-052 |
| Category | Security |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, auth |
| Order in volume | 52 of 103 |

> **Control summary**
>
> Restrict which domains can call your API instead of leaving cross-origin access open to everyone.

### PR-052.1 Why this control exists

<a id="pr-052-1-why-this-control-exists"></a>

An overly permissive CORS policy lets any website read authenticated responses using the user's cookies. It converts a harmless cross-origin request into a data leak.

The absence of this control usually appears first as a symptom: Any site can read user data. The underlying cause is typically: Wildcard origin with credentials. The cost is usually paid by users before it becomes visible to the team.

### PR-052.2 Failure modes

<a id="pr-052-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Any site can read user data | Wildcard origin with credentials | Use an explicit allowlist. |
| Legitimate partner blocked | Origin omitted | Add the exact origin. |
| Preflight fails | Methods or headers not allowed | Configure allowed methods and headers. |

### PR-052.3 Implementation

<a id="pr-052-3-implementation"></a>

1. **List the origins that legitimately need access.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Configure the allowlist explicitly.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Avoid reflecting arbitrary Origins.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Do not allow credentials with a wildcard.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test preflight requests.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
app.use(cors({
  origin: ['https://app.example.com', 'https://admin.example.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
}));
```

### PR-052.4 Verification

<a id="pr-052-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send a request from an unlisted origin and confirm it is blocked.
- [ ] Confirm legitimate origins still work.
- [ ] Check that credentials are not allowed with a wildcard.

### PR-052.5 Test matrix

<a id="pr-052-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for cors | Edge cases covered and deterministic |
| Integration | CORS with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of cors | Critical journey completes without error |
| Failure injection | Dependency or data failure during cors | Fails gracefully with a clear state |
| Load | CORS under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for cors | No unauthorized access or injection |
| Accessibility | State and messaging affected by cors | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after cors fails | Service or data restored within objective |

### PR-052.6 Operational detection

<a id="pr-052-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Any site can read user data
- Legitimate partner blocked
- Preflight fails

For cors, the first signal is usually any site can read user data. Pair the signal with a threshold, an owner, and a response.

### PR-052.7 Rollout

<a id="pr-052-7-rollout"></a>

**Recommended approach.** Audit public APIs and authentication endpoints first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-052.8 SLO and alerting

<a id="pr-052-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| CORS misconfiguration findings | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for cors misconfiguration findings and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-052.9 Compliance mapping

<a id="pr-052-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP Top 10 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-052.10 Anti-patterns

<a id="pr-052-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-052.11 Related controls

<a id="pr-052-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-051 | Production control | CSRF |
| PR-055 | Production control | Session Expiry |
| PR-048 | Production control | Input Validation |

### PR-052.12 Reviewer questions

<a id="pr-052-12-reviewer-questions"></a>

- What user or business failure does cors prevent?
- How would we know within one hour that cors is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does cors interact with the related controls?
- What evidence would convince you the control is working?

### PR-052.13 Definition of done

<a id="pr-052-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-052.14 Documentation excerpt

<a id="pr-052-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-052
  name: CORS
  category: Security
  priority: P0
  owner: Backend engineer
  effort: S
  slo: CORS misconfiguration findings: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-051, PR-055, PR-048
```

### PR-052.15 Worked failure story

<a id="pr-052-15-worked-failure-story"></a>

A team ships without cors. For weeks the gap is invisible. Then any site can read user data, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that cors was not a first-class requirement with an owner, a test, and a signal.

### PR-052.16 Ownership by role

<a id="pr-052-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-052.17 Platform notes

<a id="pr-052-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-052.18 Audit evidence checklist

<a id="pr-052-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-052.19 Maturity model

<a id="pr-052-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-052.20 Implementation variants

<a id="pr-052-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-052.21 Common questions

<a id="pr-052-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For cors, that means passing the verification "Send a request from an unlisted origin and confirm it is blocked." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Any site can read user data. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-052.22 Rollback and recovery

<a id="pr-052-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-052.23 Metrics interpretation

<a id="pr-052-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-052.24 Teaching note

<a id="pr-052-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-052.25 Documentation links

<a id="pr-052-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-052.ts
  test: https://github.com/org/repo/blob/main/tests/pr-052.test.ts
  dashboard: https://grafana.example.com/d/pr-052
  runbook: https://runbooks.example.com/pr-052
```

### PR-052.26 Maintenance

<a id="pr-052-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-053 - SSRF

<a id="pr-053"></a>

| Field | Value |
| --- | --- |
| ID | PR-053 |
| Category | Security |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | security, api |
| Order in volume | 53 of 103 |

> **Control summary**
>
> Block user-supplied URLs from accessing internal cloud metadata or private network addresses.

### PR-053.1 Why this control exists

<a id="pr-053-1-why-this-control-exists"></a>

A feature that fetches a user-provided URL can be pointed at internal services, cloud metadata endpoints, or localhost. The response may expose credentials or internal admin interfaces.

The absence of this control usually appears first as a symptom: Metadata credentials leaked. The underlying cause is typically: Internal URL fetch allowed. The cost is usually paid by users before it becomes visible to the team.

### PR-053.2 Failure modes

<a id="pr-053-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Metadata credentials leaked | Internal URL fetch allowed | Block private ranges and metadata endpoints. |
| Redirect bypass | Redirects are followed blindly | Validate every redirect target. |
| DNS rebinding bypass | Resolution occurs after validation | Resolve and connect to the validated address. |

### PR-053.3 Implementation

<a id="pr-053-3-implementation"></a>

1. **Validate and allowlist URL schemes and hosts.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Resolve DNS and block private IP ranges.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Disable redirects to unapproved hosts.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Use a network policy that blocks metadata access.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with internal addresses.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const parsed = new URL(userUrl);
if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('Unsupported scheme');
const address = await dns.lookup(parsed.hostname);
if (isPrivateIp(address.address)) throw new Error('Blocked address');
```

### PR-053.4 Verification

<a id="pr-053-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Submit http://169.254.169.254 and confirm it is blocked.
- [ ] Submit a URL that redirects to an internal address and confirm the redirect is blocked.
- [ ] Check DNS rebinding behavior.

### PR-053.5 Test matrix

<a id="pr-053-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for ssrf | Edge cases covered and deterministic |
| Integration | SSRF with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of ssrf | Critical journey completes without error |
| Failure injection | Dependency or data failure during ssrf | Fails gracefully with a clear state |
| Load | SSRF under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for ssrf | No unauthorized access or injection |
| Accessibility | State and messaging affected by ssrf | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after ssrf fails | Service or data restored within objective |

### PR-053.6 Operational detection

<a id="pr-053-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Metadata credentials leaked
- Redirect bypass
- DNS rebinding bypass

For ssrf, the first signal is usually metadata credentials leaked. Pair the signal with a threshold, an owner, and a response.

### PR-053.7 Rollout

<a id="pr-053-7-rollout"></a>

**Recommended approach.** Audit URL-import and webhook features first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-053.8 SLO and alerting

<a id="pr-053-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| SSRF findings | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for ssrf findings and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-053.9 Compliance mapping

<a id="pr-053-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP Top 10 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-053.10 Anti-patterns

<a id="pr-053-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-053.11 Related controls

<a id="pr-053-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-052 | Production control | CORS |
| PR-062 | Production control | Least Privilege |

### PR-053.12 Reviewer questions

<a id="pr-053-12-reviewer-questions"></a>

- What user or business failure does ssrf prevent?
- How would we know within one hour that ssrf is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does ssrf interact with the related controls?
- What evidence would convince you the control is working?

### PR-053.13 Definition of done

<a id="pr-053-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-053.14 Documentation excerpt

<a id="pr-053-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-053
  name: SSRF
  category: Security
  priority: P1
  owner: Backend engineer
  effort: M
  slo: SSRF findings: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-048, PR-052, PR-062
```

### PR-053.15 Worked failure story

<a id="pr-053-15-worked-failure-story"></a>

A team ships without ssrf. For weeks the gap is invisible. Then metadata credentials leaked, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that ssrf was not a first-class requirement with an owner, a test, and a signal.

### PR-053.16 Ownership by role

<a id="pr-053-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-053.17 Platform notes

<a id="pr-053-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-053.18 Audit evidence checklist

<a id="pr-053-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-053.19 Maturity model

<a id="pr-053-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-053.20 Implementation variants

<a id="pr-053-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-053.21 Common questions

<a id="pr-053-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For ssrf, that means passing the verification "Submit http://169.254.169.254 and confirm it is blocked." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Metadata credentials leaked. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-053.22 Rollback and recovery

<a id="pr-053-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-053.23 Metrics interpretation

<a id="pr-053-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-053.24 Teaching note

<a id="pr-053-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-053.25 Documentation links

<a id="pr-053-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-053.ts
  test: https://github.com/org/repo/blob/main/tests/pr-053.test.ts
  dashboard: https://grafana.example.com/d/pr-053
  runbook: https://runbooks.example.com/pr-053
```

### PR-053.26 Maintenance

<a id="pr-053-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-054 - Password Hashing

<a id="pr-054"></a>

| Field | Value |
| --- | --- |
| ID | PR-054 |
| Category | Security |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, auth |
| Order in volume | 54 of 103 |

> **Control summary**
>
> Hash passwords with strong adaptive algorithms such as bcrypt or Argon2, never storing plain-text passwords.

### PR-054.1 Why this control exists

<a id="pr-054-1-why-this-control-exists"></a>

A database breach exposes every password if they are stored or weakly hashed. Strong, salted, adaptive hashing makes offline cracking expensive and limits the damage.

The absence of this control usually appears first as a symptom: Plaintext passwords in the database. The underlying cause is typically: No hashing. The cost is usually paid by users before it becomes visible to the team.

### PR-054.2 Failure modes

<a id="pr-054-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Plaintext passwords in the database | No hashing | Hash with Argon2id. |
| Fast hashes enable cracking | Cost factor too low | Raise the cost factor. |
| Password appears in logs | Logging of request bodies | Redact sensitive fields. |

### PR-054.3 Implementation

<a id="pr-054-3-implementation"></a>

1. **Use Argon2id or bcrypt with an appropriate cost factor.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Generate a unique salt per password.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Never log or transmit passwords in plain text.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Rehash when parameters change.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Enforce a reasonable minimum length.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const hash = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 4,
});

const valid = await argon2.verify(hash, suppliedPassword);
```

### PR-054.4 Verification

<a id="pr-054-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm stored values are hashes, not passwords.
- [ ] Measure hash time and set it above 100 ms.
- [ ] Check that no logs contain passwords.

### PR-054.5 Test matrix

<a id="pr-054-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for password hashing | Edge cases covered and deterministic |
| Integration | Password Hashing with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of password hashing | Critical journey completes without error |
| Failure injection | Dependency or data failure during password hashing | Fails gracefully with a clear state |
| Load | Password Hashing under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for password hashing | No unauthorized access or injection |
| Accessibility | State and messaging affected by password hashing | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after password hashing fails | Service or data restored within objective |

### PR-054.6 Operational detection

<a id="pr-054-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Plaintext passwords in the database
- Fast hashes enable cracking
- Password appears in logs

For password hashing, the first signal is usually plaintext passwords in the database. Pair the signal with a threshold, an owner, and a response.

### PR-054.7 Rollout

<a id="pr-054-7-rollout"></a>

**Recommended approach.** Migrate users on next login if changing algorithms.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-054.8 SLO and alerting

<a id="pr-054-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Password hashing coverage | 100% of credentials | Breach sustained for one window | Backend engineer |

Set the measurement window for password hashing coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-054.9 Compliance mapping

<a id="pr-054-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-054.10 Anti-patterns

<a id="pr-054-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-054.11 Related controls

<a id="pr-054-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-056 | Production control | Token Rotation |
| PR-058 | Production control | 2FA |

### PR-054.12 Reviewer questions

<a id="pr-054-12-reviewer-questions"></a>

- What user or business failure does password hashing prevent?
- How would we know within one hour that password hashing is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does password hashing interact with the related controls?
- What evidence would convince you the control is working?

### PR-054.13 Definition of done

<a id="pr-054-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-054.14 Documentation excerpt

<a id="pr-054-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-054
  name: Password Hashing
  category: Security
  priority: P0
  owner: Backend engineer
  effort: S
  slo: Password hashing coverage: 100% of credentials
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-055, PR-056, PR-058
```

### PR-054.15 Worked failure story

<a id="pr-054-15-worked-failure-story"></a>

A team ships without password hashing. For weeks the gap is invisible. Then plaintext passwords in the database, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that password hashing was not a first-class requirement with an owner, a test, and a signal.

### PR-054.16 Ownership by role

<a id="pr-054-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-054.17 Platform notes

<a id="pr-054-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-054.18 Audit evidence checklist

<a id="pr-054-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-054.19 Maturity model

<a id="pr-054-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-054.20 Implementation variants

<a id="pr-054-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-054.21 Common questions

<a id="pr-054-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For password hashing, that means passing the verification "Confirm stored values are hashes, not passwords." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Plaintext passwords in the database. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-054.22 Rollback and recovery

<a id="pr-054-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-054.23 Metrics interpretation

<a id="pr-054-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-054.24 Teaching note

<a id="pr-054-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-054.25 Documentation links

<a id="pr-054-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-054.ts
  test: https://github.com/org/repo/blob/main/tests/pr-054.test.ts
  dashboard: https://grafana.example.com/d/pr-054
  runbook: https://runbooks.example.com/pr-054
```

### PR-054.26 Maintenance

<a id="pr-054-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

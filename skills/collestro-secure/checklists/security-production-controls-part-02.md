# Security Production Controls (PR-048 to PR-062) (Part 2 of 3)

## PR-055 - Session Expiry

<a id="pr-055"></a>

| Field | Value |
| --- | --- |
| ID | PR-055 |
| Category | Security |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, auth, safety |
| Order in volume | 55 of 103 |

> **Control summary**
>
> Set reasonable expiration times on login sessions and allow users to log out from all devices.

### PR-055.1 Why this control exists

<a id="pr-055-1-why-this-control-exists"></a>

Long-lived sessions increase the window for theft. Absolute and idle timeouts limit exposure, and remote logout lets users respond to a lost device.

The absence of this control usually appears first as a symptom: Session never expires. The underlying cause is typically: No absolute timeout. The cost is usually paid by users before it becomes visible to the team.

### PR-055.2 Failure modes

<a id="pr-055-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Session never expires | No absolute timeout | Set one. |
| User cannot log out a lost device | No global revocation | Add logout-all. |
| Session fixation | Identifier not rotated on login | Rotate the session ID. |

### PR-055.3 Implementation

<a id="pr-055-3-implementation"></a>

1. **Set idle and absolute session lifetimes.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Rotate session identifiers on login.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Provide a 'log out everywhere' action.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Revoke sessions on password change.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test expiry behavior.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const session = await createSession(user.id, {
  idleTimeout: 30 * 60 * 1000,
  absoluteTimeout: 12 * 60 * 60 * 1000,
});

app.post('/logout-all', requireAuth, async (req, res) => {
  await revokeAllSessions(req.user.id);
  res.json({ ok: true });
});
```

### PR-055.4 Verification

<a id="pr-055-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm an idle session expires within the configured window.
- [ ] Confirm logout-all revokes every device.
- [ ] Check that password change revokes other sessions.

### PR-055.5 Test matrix

<a id="pr-055-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for session expiry | Edge cases covered and deterministic |
| Integration | Session Expiry with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of session expiry | Critical journey completes without error |
| Failure injection | Dependency or data failure during session expiry | Fails gracefully with a clear state |
| Load | Session Expiry under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for session expiry | No unauthorized access or injection |
| Accessibility | State and messaging affected by session expiry | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after session expiry fails | Service or data restored within objective |

### PR-055.6 Operational detection

<a id="pr-055-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Session never expires
- User cannot log out a lost device
- Session fixation

For session expiry, the first signal is usually session never expires. Pair the signal with a threshold, an owner, and a response.

### PR-055.7 Rollout

<a id="pr-055-7-rollout"></a>

**Recommended approach.** Start with administrative and financial sessions.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-055.8 SLO and alerting

<a id="pr-055-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Session lifetime compliance | 100% of session types | Breach sustained for one window | Backend engineer |

Set the measurement window for session lifetime compliance and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-055.9 Compliance mapping

<a id="pr-055-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP ASVS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-055.10 Anti-patterns

<a id="pr-055-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-055.11 Related controls

<a id="pr-055-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-054 | Production control | Password Hashing |
| PR-056 | Production control | Token Rotation |
| STATE-13 | UI state | Session Expired |
| STATE-43 | UI state | Idle Timeout Warning |

### PR-055.12 Reviewer questions

<a id="pr-055-12-reviewer-questions"></a>

- What user or business failure does session expiry prevent?
- How would we know within one hour that session expiry is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does session expiry interact with the related controls?
- What evidence would convince you the control is working?

### PR-055.13 Definition of done

<a id="pr-055-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-055.14 Documentation excerpt

<a id="pr-055-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-055
  name: Session Expiry
  category: Security
  priority: P0
  owner: Backend engineer
  effort: S
  slo: Session lifetime compliance: 100% of session types
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-054, PR-056, STATE-13, STATE-43
```

### PR-055.15 Worked failure story

<a id="pr-055-15-worked-failure-story"></a>

A team ships without session expiry. For weeks the gap is invisible. Then session never expires, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that session expiry was not a first-class requirement with an owner, a test, and a signal.

### PR-055.16 Ownership by role

<a id="pr-055-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-055.17 Platform notes

<a id="pr-055-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-055.18 Audit evidence checklist

<a id="pr-055-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-055.19 Maturity model

<a id="pr-055-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-055.20 Implementation variants

<a id="pr-055-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-055.21 Common questions

<a id="pr-055-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For session expiry, that means passing the verification "Confirm an idle session expires within the configured window." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Session never expires. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-055.22 Rollback and recovery

<a id="pr-055-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-055.23 Metrics interpretation

<a id="pr-055-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-055.24 Teaching note

<a id="pr-055-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-055.25 Documentation links

<a id="pr-055-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-055.ts
  test: https://github.com/org/repo/blob/main/tests/pr-055.test.ts
  dashboard: https://grafana.example.com/d/pr-055
  runbook: https://runbooks.example.com/pr-055
```

### PR-055.26 Maintenance

<a id="pr-055-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-056 - Token Rotation

<a id="pr-056"></a>

| Field | Value |
| --- | --- |
| ID | PR-056 |
| Category | Security |
| Priority | P1 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | security, auth |
| Order in volume | 56 of 103 |

> **Control summary**
>
> Refresh authentication tokens regularly and revoke compromised tokens immediately.

### PR-056.1 Why this control exists

<a id="pr-056-1-why-this-control-exists"></a>

Long-lived tokens are valuable theft targets. Rotation limits the useful life of a stolen token, and revocation lets you respond to a breach.

The absence of this control usually appears first as a symptom: Stolen token remains valid. The underlying cause is typically: Long-lived non-rotating token. The cost is usually paid by users before it becomes visible to the team.

### PR-056.2 Failure modes

<a id="pr-056-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Stolen token remains valid | Long-lived non-rotating token | Rotate and shorten lifetimes. |
| Refresh token reuse undetected | No family tracking | Track token families. |
| User is logged out unexpectedly | Rotation race condition | Allow a short grace window. |

### PR-056.3 Implementation

<a id="pr-056-3-implementation"></a>

1. **Issue short-lived access tokens.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use refresh token rotation with reuse detection.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Revoke tokens on logout and password change.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Provide an admin revocation tool.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor anomalous token use.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const { accessToken, refreshToken } = await rotateRefreshToken(oldRefreshToken);
if (!accessToken) {
  // Reuse detected: revoke the whole family
  await revokeTokenFamily(oldRefreshToken);
}
```

### PR-056.4 Verification

<a id="pr-056-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Refresh a token and confirm the old one is invalidated.
- [ ] Reuse an old refresh token and confirm the family is revoked.
- [ ] Confirm revocation is immediate.

### PR-056.5 Test matrix

<a id="pr-056-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for token rotation | Edge cases covered and deterministic |
| Integration | Token Rotation with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of token rotation | Critical journey completes without error |
| Failure injection | Dependency or data failure during token rotation | Fails gracefully with a clear state |
| Load | Token Rotation under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for token rotation | No unauthorized access or injection |
| Accessibility | State and messaging affected by token rotation | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after token rotation fails | Service or data restored within objective |

### PR-056.6 Operational detection

<a id="pr-056-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Stolen token remains valid
- Refresh token reuse undetected
- User is logged out unexpectedly

For token rotation, the first signal is usually stolen token remains valid. Pair the signal with a threshold, an owner, and a response.

### PR-056.7 Rollout

<a id="pr-056-7-rollout"></a>

**Recommended approach.** Start with high-privilege tokens and admin sessions.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-056.8 SLO and alerting

<a id="pr-056-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Token lifetime | Access tokens under 15 minutes | Breach sustained for one window | Backend engineer |

Set the measurement window for token lifetime and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-056.9 Compliance mapping

<a id="pr-056-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP ASVS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-056.10 Anti-patterns

<a id="pr-056-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-056.11 Related controls

<a id="pr-056-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-054 | Production control | Password Hashing |
| PR-055 | Production control | Session Expiry |
| PR-057 | Production control | OAuth Scopes |

### PR-056.12 Reviewer questions

<a id="pr-056-12-reviewer-questions"></a>

- What user or business failure does token rotation prevent?
- How would we know within one hour that token rotation is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does token rotation interact with the related controls?
- What evidence would convince you the control is working?

### PR-056.13 Definition of done

<a id="pr-056-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-056.14 Documentation excerpt

<a id="pr-056-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-056
  name: Token Rotation
  category: Security
  priority: P1
  owner: Backend engineer
  effort: M
  slo: Token lifetime: Access tokens under 15 minutes
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-054, PR-055, PR-057
```

### PR-056.15 Worked failure story

<a id="pr-056-15-worked-failure-story"></a>

A team ships without token rotation. For weeks the gap is invisible. Then stolen token remains valid, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that token rotation was not a first-class requirement with an owner, a test, and a signal.

### PR-056.16 Ownership by role

<a id="pr-056-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-056.17 Platform notes

<a id="pr-056-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-056.18 Audit evidence checklist

<a id="pr-056-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-056.19 Maturity model

<a id="pr-056-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-056.20 Implementation variants

<a id="pr-056-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-056.21 Common questions

<a id="pr-056-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For token rotation, that means passing the verification "Refresh a token and confirm the old one is invalidated." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Stolen token remains valid. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-056.22 Rollback and recovery

<a id="pr-056-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-056.23 Metrics interpretation

<a id="pr-056-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-056.24 Teaching note

<a id="pr-056-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-056.25 Documentation links

<a id="pr-056-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-056.ts
  test: https://github.com/org/repo/blob/main/tests/pr-056.test.ts
  dashboard: https://grafana.example.com/d/pr-056
  runbook: https://runbooks.example.com/pr-056
```

### PR-056.26 Maintenance

<a id="pr-056-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-057 - OAuth Scopes

<a id="pr-057"></a>

| Field | Value |
| --- | --- |
| ID | PR-057 |
| Category | Security |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, auth, compliance |
| Order in volume | 57 of 103 |

> **Control summary**
>
> Request only the minimum permissions needed when connecting a user's Google, GitHub, or social account.

### PR-057.1 Why this control exists

<a id="pr-057-1-why-this-control-exists"></a>

Broad scopes create unnecessary risk. If the integration is compromised, the attacker gains only the permissions the app actually requested.

The absence of this control usually appears first as a symptom: App requests full account access. The underlying cause is typically: Broad scopes copied from an example. The cost is usually paid by users before it becomes visible to the team.

### PR-057.2 Failure modes

<a id="pr-057-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| App requests full account access | Broad scopes copied from an example | Narrow scopes to the minimum. |
| Integration breaks after scope reduction | Scope was actually needed | Restore only the required scope. |
| Users abandon consent | Permissions look excessive | Explain and minimize. |

### PR-057.3 Implementation

<a id="pr-057-3-implementation"></a>

1. **List the data or actions the integration needs.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Map each to the narrowest scope.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Avoid offline access unless required.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Review scopes during security audits.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Explain permission requests in plain language.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const authUrl = google.createAuthorizationURL({
  scopes: ['openid', 'email', 'profile'], // not full drive access
  access_type: 'online',
});
```

### PR-057.4 Verification

<a id="pr-057-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Review requested scopes against actual usage.
- [ ] Confirm unused scopes are removed.
- [ ] Check that the consent screen explains each permission.

### PR-057.5 Test matrix

<a id="pr-057-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for oauth scopes | Edge cases covered and deterministic |
| Integration | OAuth Scopes with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of oauth scopes | Critical journey completes without error |
| Failure injection | Dependency or data failure during oauth scopes | Fails gracefully with a clear state |
| Load | OAuth Scopes under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for oauth scopes | No unauthorized access or injection |
| Accessibility | State and messaging affected by oauth scopes | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after oauth scopes fails | Service or data restored within objective |

### PR-057.6 Operational detection

<a id="pr-057-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- App requests full account access
- Integration breaks after scope reduction
- Users abandon consent

For oauth scopes, the first signal is usually app requests full account access. Pair the signal with a threshold, an owner, and a response.

### PR-057.7 Rollout

<a id="pr-057-7-rollout"></a>

**Recommended approach.** Audit each OAuth provider separately.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-057.8 SLO and alerting

<a id="pr-057-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Scope minimization coverage | 100% of integrations | Breach sustained for one window | Backend engineer |

Set the measurement window for scope minimization coverage and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-057.9 Compliance mapping

<a id="pr-057-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| OAuth 2.1 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-057.10 Anti-patterns

<a id="pr-057-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-057.11 Related controls

<a id="pr-057-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-056 | Production control | Token Rotation |
| PR-058 | Production control | 2FA |
| STATE-37 | UI state | OS Permission Primer |

### PR-057.12 Reviewer questions

<a id="pr-057-12-reviewer-questions"></a>

- What user or business failure does oauth scopes prevent?
- How would we know within one hour that oauth scopes is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does oauth scopes interact with the related controls?
- What evidence would convince you the control is working?

### PR-057.13 Definition of done

<a id="pr-057-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-057.14 Documentation excerpt

<a id="pr-057-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-057
  name: OAuth Scopes
  category: Security
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Scope minimization coverage: 100% of integrations
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-056, PR-058, STATE-37
```

### PR-057.15 Worked failure story

<a id="pr-057-15-worked-failure-story"></a>

A team ships without oauth scopes. For weeks the gap is invisible. Then app requests full account access, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that oauth scopes was not a first-class requirement with an owner, a test, and a signal.

### PR-057.16 Ownership by role

<a id="pr-057-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-057.17 Platform notes

<a id="pr-057-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-057.18 Audit evidence checklist

<a id="pr-057-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-057.19 Maturity model

<a id="pr-057-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-057.20 Implementation variants

<a id="pr-057-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-057.21 Common questions

<a id="pr-057-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For oauth scopes, that means passing the verification "Review requested scopes against actual usage." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** App requests full account access. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-057.22 Rollback and recovery

<a id="pr-057-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-057.23 Metrics interpretation

<a id="pr-057-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-057.24 Teaching note

<a id="pr-057-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-057.25 Documentation links

<a id="pr-057-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-057.ts
  test: https://github.com/org/repo/blob/main/tests/pr-057.test.ts
  dashboard: https://grafana.example.com/d/pr-057
  runbook: https://runbooks.example.com/pr-057
```

### PR-057.26 Maintenance

<a id="pr-057-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-058 - 2FA

<a id="pr-058"></a>

| Field | Value |
| --- | --- |
| ID | PR-058 |
| Category | Security |
| Priority | P0 |
| Effort | M |
| Primary owner | Backend engineer |
| Tags | security, auth |
| Order in volume | 58 of 103 |

> **Control summary**
>
> Support two-factor authentication with authenticator apps or one-time codes to protect user and admin accounts.

### PR-058.1 Why this control exists

<a id="pr-058-1-why-this-control-exists"></a>

Passwords are reused, phished, and leaked. A second factor prevents unauthorized access even when the password is compromised.

The absence of this control usually appears first as a symptom: Account takeover after password leak. The underlying cause is typically: 2FA not enabled. The cost is usually paid by users before it becomes visible to the team.

### PR-058.2 Failure modes

<a id="pr-058-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Account takeover after password leak | 2FA not enabled | Require it for admins and offer it to all users. |
| User locked out after losing device | No backup codes or recovery | Provide backup codes and a recovery flow. |
| SMS interception | SMS is the only factor | Prefer authenticator apps. |

### PR-058.3 Implementation

<a id="pr-058-3-implementation"></a>

1. **Support TOTP authenticator apps.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Provide backup codes.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Require 2FA for administrators.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Offer SMS as a fallback where appropriate.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Handle device loss with a recovery flow.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const secret = authenticator.generateSecret();
const otpauth = authenticator.keyuri(user.email, 'ExampleApp', secret);

const valid = authenticator.verify({ token, secret: user.totpSecret });
```

### PR-058.4 Verification

<a id="pr-058-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Enroll a test account and confirm codes are accepted.
- [ ] Confirm backup codes work once.
- [ ] Check that admin accounts cannot disable 2FA.

### PR-058.5 Test matrix

<a id="pr-058-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for 2fa | Edge cases covered and deterministic |
| Integration | 2FA with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of 2fa | Critical journey completes without error |
| Failure injection | Dependency or data failure during 2fa | Fails gracefully with a clear state |
| Load | 2FA under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for 2fa | No unauthorized access or injection |
| Accessibility | State and messaging affected by 2fa | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after 2fa fails | Service or data restored within objective |

### PR-058.6 Operational detection

<a id="pr-058-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Account takeover after password leak
- User locked out after losing device
- SMS interception

For 2fa, the first signal is usually account takeover after password leak. Pair the signal with a threshold, an owner, and a response.

### PR-058.7 Rollout

<a id="pr-058-7-rollout"></a>

**Recommended approach.** Require for admins, then incentivize for users.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-058.8 SLO and alerting

<a id="pr-058-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| 2FA adoption | 100% of admin accounts | Breach sustained for one window | Backend engineer |

Set the measurement window for 2fa adoption and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-058.9 Compliance mapping

<a id="pr-058-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-058.10 Anti-patterns

<a id="pr-058-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-058.11 Related controls

<a id="pr-058-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-055 | Production control | Session Expiry |
| PR-056 | Production control | Token Rotation |
| STATE-29 | UI state | Too Many Requests |

### PR-058.12 Reviewer questions

<a id="pr-058-12-reviewer-questions"></a>

- What user or business failure does 2fa prevent?
- How would we know within one hour that 2fa is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does 2fa interact with the related controls?
- What evidence would convince you the control is working?

### PR-058.13 Definition of done

<a id="pr-058-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-058.14 Documentation excerpt

<a id="pr-058-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-058
  name: 2FA
  category: Security
  priority: P0
  owner: Backend engineer
  effort: M
  slo: 2FA adoption: 100% of admin accounts
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-055, PR-056, STATE-29
```

### PR-058.15 Worked failure story

<a id="pr-058-15-worked-failure-story"></a>

A team ships without 2fa. For weeks the gap is invisible. Then account takeover after password leak, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that 2fa was not a first-class requirement with an owner, a test, and a signal.

### PR-058.16 Ownership by role

<a id="pr-058-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-058.17 Platform notes

<a id="pr-058-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-058.18 Audit evidence checklist

<a id="pr-058-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-058.19 Maturity model

<a id="pr-058-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-058.20 Implementation variants

<a id="pr-058-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-058.21 Common questions

<a id="pr-058-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For 2fa, that means passing the verification "Enroll a test account and confirm codes are accepted." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Account takeover after password leak. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-058.22 Rollback and recovery

<a id="pr-058-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-058.23 Metrics interpretation

<a id="pr-058-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-058.24 Teaching note

<a id="pr-058-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-058.25 Documentation links

<a id="pr-058-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-058.ts
  test: https://github.com/org/repo/blob/main/tests/pr-058.test.ts
  dashboard: https://grafana.example.com/d/pr-058
  runbook: https://runbooks.example.com/pr-058
```

### PR-058.26 Maintenance

<a id="pr-058-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-059 - Webhook Signatures

<a id="pr-059"></a>

| Field | Value |
| --- | --- |
| ID | PR-059 |
| Category | Deployment & Development Workflow |
| Priority | P0 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, payments, api |
| Order in volume | 59 of 103 |

> **Control summary**
>
> Verify cryptographic signatures on incoming webhooks so attackers cannot send fake payment events.

### PR-059.1 Why this control exists

<a id="pr-059-1-why-this-control-exists"></a>

Anyone who discovers the endpoint can POST a fake event. Without signature verification, an attacker can unlock subscriptions, mark orders paid, or inject malicious data.

The absence of this control usually appears first as a symptom: Fake payment activates a plan. The underlying cause is typically: Signature not verified. The cost is usually paid by users before it becomes visible to the team.

### PR-059.2 Failure modes

<a id="pr-059-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Fake payment activates a plan | Signature not verified | Verify signatures. |
| Verification fails after body parsing | Body modified before verification | Use the raw body. |
| Secret leak | Secret stored in code or logs | Use environment variables and rotate. |

### PR-059.3 Implementation

<a id="pr-059-3-implementation"></a>

1. **Use the provider's signing secret.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Verify the signature over the raw body.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Reject requests with missing or invalid signatures.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Rotate secrets periodically.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test with the provider's CLI.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const signature = req.headers['stripe-signature'];
try {
  const event = stripe.webhooks.constructEvent(req.rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET);
  handle(event);
} catch {
  return res.status(400).send('Invalid signature');
}
```

### PR-059.4 Verification

<a id="pr-059-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Send a request with an invalid signature and confirm rejection.
- [ ] Send a valid signed event and confirm processing.
- [ ] Confirm the raw body is used, not a parsed object.

### PR-059.5 Test matrix

<a id="pr-059-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for webhook signatures | Edge cases covered and deterministic |
| Integration | Webhook Signatures with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of webhook signatures | Critical journey completes without error |
| Failure injection | Dependency or data failure during webhook signatures | Fails gracefully with a clear state |
| Load | Webhook Signatures under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for webhook signatures | No unauthorized access or injection |
| Accessibility | State and messaging affected by webhook signatures | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after webhook signatures fails | Service or data restored within objective |

### PR-059.6 Operational detection

<a id="pr-059-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Fake payment activates a plan
- Verification fails after body parsing
- Secret leak

For webhook signatures, the first signal is usually fake payment activates a plan. Pair the signal with a threshold, an owner, and a response.

### PR-059.7 Rollout

<a id="pr-059-7-rollout"></a>

**Recommended approach.** Audit payment and auth webhooks first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-059.8 SLO and alerting

<a id="pr-059-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Unsigned webhook acceptance | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for unsigned webhook acceptance and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-059.9 Compliance mapping

<a id="pr-059-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-059.10 Anti-patterns

<a id="pr-059-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-059.11 Related controls

<a id="pr-059-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-027 | Production control | Webhooks |
| PR-028 | Production control | Webhook Retries |
| PR-077 | Production control | Stripe Webhooks |

### PR-059.12 Reviewer questions

<a id="pr-059-12-reviewer-questions"></a>

- What user or business failure does webhook signatures prevent?
- How would we know within one hour that webhook signatures is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does webhook signatures interact with the related controls?
- What evidence would convince you the control is working?

### PR-059.13 Definition of done

<a id="pr-059-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-059.14 Documentation excerpt

<a id="pr-059-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-059
  name: Webhook Signatures
  category: Deployment & Development Workflow
  priority: P0
  owner: Backend engineer
  effort: S
  slo: Unsigned webhook acceptance: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-027, PR-028, PR-077
```

### PR-059.15 Worked failure story

<a id="pr-059-15-worked-failure-story"></a>

A team ships without webhook signatures. For weeks the gap is invisible. Then fake payment activates a plan, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that webhook signatures was not a first-class requirement with an owner, a test, and a signal.

### PR-059.16 Ownership by role

<a id="pr-059-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-059.17 Platform notes

<a id="pr-059-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-059.18 Audit evidence checklist

<a id="pr-059-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-059.19 Maturity model

<a id="pr-059-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-059.20 Implementation variants

<a id="pr-059-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-059.21 Common questions

<a id="pr-059-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For webhook signatures, that means passing the verification "Send a request with an invalid signature and confirm rejection." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Fake payment activates a plan. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-059.22 Rollback and recovery

<a id="pr-059-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-059.23 Metrics interpretation

<a id="pr-059-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-059.24 Teaching note

<a id="pr-059-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-059.25 Documentation links

<a id="pr-059-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-059.ts
  test: https://github.com/org/repo/blob/main/tests/pr-059.test.ts
  dashboard: https://grafana.example.com/d/pr-059
  runbook: https://runbooks.example.com/pr-059
```

### PR-059.26 Maintenance

<a id="pr-059-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-060 - Upload Limits

<a id="pr-060"></a>

| Field | Value |
| --- | --- |
| ID | PR-060 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, data, performance |
| Order in volume | 60 of 103 |

> **Control summary**
>
> Restrict maximum file upload sizes and allowed file types to prevent storage abuse and server crashes.

### PR-060.1 Why this control exists

<a id="pr-060-1-why-this-control-exists"></a>

Unbounded uploads can fill disk, exhaust memory, or crash parsers. Executable files can lead to remote code execution if served incorrectly.

The absence of this control usually appears first as a symptom: Disk fills up. The underlying cause is typically: No size limit. The cost is usually paid by users before it becomes visible to the team.

### PR-060.2 Failure modes

<a id="pr-060-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Disk fills up | No size limit | Enforce a maximum. |
| Malicious file executes | Executable stored in web root | Store outside and serve with a safe content type. |
| Large upload crashes parser | No streaming | Stream uploads. |

### PR-060.3 Implementation

<a id="pr-060-3-implementation"></a>

1. **Set a maximum file size at the proxy and application layer.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Validate MIME type by content, not only extension.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Allowlist permitted types.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Store files outside the web root.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Scan uploads where relevant.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const upload = multer({
  limits: { fileSize: 10 * 1024 * 1024 },
  storage: multer.diskStorage({ destination: 'uploads/' }),
  fileFilter: (req, file, cb) => {
    if (!['image/png', 'image/jpeg', 'application/pdf'].includes(file.mimetype)) {
      return cb(new Error('File type not allowed'));
    }
    cb(null, true);
  },
});
```

### PR-060.4 Verification

<a id="pr-060-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Upload an oversized file and confirm rejection.
- [ ] Upload a disallowed type and confirm rejection.
- [ ] Rename an executable to .jpg and confirm content validation rejects it.

### PR-060.5 Test matrix

<a id="pr-060-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for upload limits | Edge cases covered and deterministic |
| Integration | Upload Limits with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of upload limits | Critical journey completes without error |
| Failure injection | Dependency or data failure during upload limits | Fails gracefully with a clear state |
| Load | Upload Limits under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for upload limits | No unauthorized access or injection |
| Accessibility | State and messaging affected by upload limits | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after upload limits fails | Service or data restored within objective |

### PR-060.6 Operational detection

<a id="pr-060-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Disk fills up
- Malicious file executes
- Large upload crashes parser

For upload limits, the first signal is usually disk fills up. Pair the signal with a threshold, an owner, and a response.

### PR-060.7 Rollout

<a id="pr-060-7-rollout"></a>

**Recommended approach.** Apply limits at the proxy first, then the application.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-060.8 SLO and alerting

<a id="pr-060-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Oversized upload incidents | Zero | Breach sustained for one window | Backend engineer |

Set the measurement window for oversized upload incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-060.9 Compliance mapping

<a id="pr-060-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| OWASP ASVS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-060.10 Anti-patterns

<a id="pr-060-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-060.11 Related controls

<a id="pr-060-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-048 | Production control | Input Validation |
| PR-020 | Production control | Timeouts |
| PR-060 | Production control | Upload Limits |

### PR-060.12 Reviewer questions

<a id="pr-060-12-reviewer-questions"></a>

- What user or business failure does upload limits prevent?
- How would we know within one hour that upload limits is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does upload limits interact with the related controls?
- What evidence would convince you the control is working?

### PR-060.13 Definition of done

<a id="pr-060-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-060.14 Documentation excerpt

<a id="pr-060-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-060
  name: Upload Limits
  category: Deployment & Development Workflow
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Oversized upload incidents: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-048, PR-020, PR-060
```

### PR-060.15 Worked failure story

<a id="pr-060-15-worked-failure-story"></a>

A team ships without upload limits. For weeks the gap is invisible. Then disk fills up, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that upload limits was not a first-class requirement with an owner, a test, and a signal.

### PR-060.16 Ownership by role

<a id="pr-060-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-060.17 Platform notes

<a id="pr-060-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-060.18 Audit evidence checklist

<a id="pr-060-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-060.19 Maturity model

<a id="pr-060-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-060.20 Implementation variants

<a id="pr-060-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-060.21 Common questions

<a id="pr-060-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For upload limits, that means passing the verification "Upload an oversized file and confirm rejection." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Disk fills up. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-060.22 Rollback and recovery

<a id="pr-060-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-060.23 Metrics interpretation

<a id="pr-060-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-060.24 Teaching note

<a id="pr-060-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-060.25 Documentation links

<a id="pr-060-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-060.ts
  test: https://github.com/org/repo/blob/main/tests/pr-060.test.ts
  dashboard: https://grafana.example.com/d/pr-060
  runbook: https://runbooks.example.com/pr-060
```

### PR-060.26 Maintenance

<a id="pr-060-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-061 - Dependency Updates

<a id="pr-061"></a>

| Field | Value |
| --- | --- |
| ID | PR-061 |
| Category | Deployment & Development Workflow |
| Priority | P1 |
| Effort | S |
| Primary owner | Backend engineer |
| Tags | security, process |
| Order in volume | 61 of 103 |

> **Control summary**
>
> Keep packages and frameworks updated to patch known security vulnerabilities promptly.

### PR-061.1 Why this control exists

<a id="pr-061-1-why-this-control-exists"></a>

Most applications run dozens to hundreds of dependencies. A single vulnerable package can expose the entire product, even if the application code is secure.

The absence of this control usually appears first as a symptom: Known vulnerability remains for months. The underlying cause is typically: No scanning or ownership. The cost is usually paid by users before it becomes visible to the team.

### PR-061.2 Failure modes

<a id="pr-061-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Known vulnerability remains for months | No scanning or ownership | Automate scanning and assign owners. |
| Upgrade breaks the app | No test coverage | Expand tests before major upgrades. |
| Transitive dependency vulnerability | Lock file is stale | Regenerate lock files regularly. |

### PR-061.3 Implementation

<a id="pr-061-3-implementation"></a>

1. **Enable automated dependency scanning.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Review vulnerabilities weekly.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Prioritize critical and high severity fixes.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test upgrades in staging.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Remove unused dependencies.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```bash
npm audit --audit-level=high
npm audit fix

# Check for outdated packages
npm outdated
```

### PR-061.4 Verification

<a id="pr-061-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm a known vulnerable test dependency is flagged.
- [ ] Check that critical findings are remediated within the policy window.
- [ ] Verify no unused dependencies remain.

### PR-061.5 Test matrix

<a id="pr-061-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for dependency updates | Edge cases covered and deterministic |
| Integration | Dependency Updates with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of dependency updates | Critical journey completes without error |
| Failure injection | Dependency or data failure during dependency updates | Fails gracefully with a clear state |
| Load | Dependency Updates under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for dependency updates | No unauthorized access or injection |
| Accessibility | State and messaging affected by dependency updates | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after dependency updates fails | Service or data restored within objective |

### PR-061.6 Operational detection

<a id="pr-061-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Known vulnerability remains for months
- Upgrade breaks the app
- Transitive dependency vulnerability

For dependency updates, the first signal is usually known vulnerability remains for months. Pair the signal with a threshold, an owner, and a response.

### PR-061.7 Rollout

<a id="pr-061-7-rollout"></a>

**Recommended approach.** Enable scanning and alerts first, then establish a remediation cadence.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-061.8 SLO and alerting

<a id="pr-061-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Critical vulnerability remediation | Within 7 days | Breach sustained for one window | Backend engineer |

Set the measurement window for critical vulnerability remediation and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-061.9 Compliance mapping

<a id="pr-061-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| PCI DSS | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-061.10 Anti-patterns

<a id="pr-061-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-061.11 Related controls

<a id="pr-061-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-061 | Production control | Dependency Updates |
| PR-065 | Production control | Tests |
| PR-066 | Production control | CI/CD |

### PR-061.12 Reviewer questions

<a id="pr-061-12-reviewer-questions"></a>

- What user or business failure does dependency updates prevent?
- How would we know within one hour that dependency updates is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does dependency updates interact with the related controls?
- What evidence would convince you the control is working?

### PR-061.13 Definition of done

<a id="pr-061-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-061.14 Documentation excerpt

<a id="pr-061-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-061
  name: Dependency Updates
  category: Deployment & Development Workflow
  priority: P1
  owner: Backend engineer
  effort: S
  slo: Critical vulnerability remediation: Within 7 days
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-061, PR-065, PR-066
```

### PR-061.15 Worked failure story

<a id="pr-061-15-worked-failure-story"></a>

A team ships without dependency updates. For weeks the gap is invisible. Then known vulnerability remains for months, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that dependency updates was not a first-class requirement with an owner, a test, and a signal.

### PR-061.16 Ownership by role

<a id="pr-061-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-061.17 Platform notes

<a id="pr-061-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-061.18 Audit evidence checklist

<a id="pr-061-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-061.19 Maturity model

<a id="pr-061-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-061.20 Implementation variants

<a id="pr-061-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-061.21 Common questions

<a id="pr-061-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For dependency updates, that means passing the verification "Confirm a known vulnerable test dependency is flagged." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Known vulnerability remains for months. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-061.22 Rollback and recovery

<a id="pr-061-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-061.23 Metrics interpretation

<a id="pr-061-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-061.24 Teaching note

<a id="pr-061-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-061.25 Documentation links

<a id="pr-061-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-061.ts
  test: https://github.com/org/repo/blob/main/tests/pr-061.test.ts
  dashboard: https://grafana.example.com/d/pr-061
  runbook: https://runbooks.example.com/pr-061
```

### PR-061.26 Maintenance

<a id="pr-061-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

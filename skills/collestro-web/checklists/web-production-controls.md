# Web Performance, Accessibility & SEO Controls

## PR-031 - CDN

<a id="pr-031"></a>

| Field | Value |
| --- | --- |
| ID | PR-031 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Platform engineer |
| Tags | performance, reliability |
| Order in volume | 31 of 103 |

> **Control summary**
>
> Serve images, CSS, and JavaScript from edge servers close to users around the world.

### PR-031.1 Why this control exists

<a id="pr-031-1-why-this-control-exists"></a>

Latency grows with distance. A CDN reduces round-trip time, offloads traffic from the origin, and absorbs traffic spikes that would otherwise overwhelm the application.

The absence of this control usually appears first as a symptom: Old assets served after deploy. The underlying cause is typically: Filenames are not content-hashed. The cost is usually paid by users before it becomes visible to the team.

### PR-031.2 Failure modes

<a id="pr-031-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Old assets served after deploy | Filenames are not content-hashed | Use content hashes. |
| Origin overloaded during traffic | HTML is not cached | Cache static assets and use a CDN for HTML where possible. |
| Cache poisoning | Unkeyed headers vary responses | Configure the cache key carefully. |

### PR-031.3 Implementation

<a id="pr-031-3-implementation"></a>

1. **Put static assets behind a CDN.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Set long cache lifetimes for immutable assets.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Use content hashes in filenames.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Configure cache invalidation for mutable assets.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Measure global latency.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```nginx
location /assets/ {
  expires 1y;
  add_header Cache-Control "public, immutable";
  try_files $uri =404;
}
```

### PR-031.4 Verification

<a id="pr-031-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm assets are served from edge locations.
- [ ] Check cache hit ratios.
- [ ] Deploy a new asset version and confirm it is served correctly.

### PR-031.5 Test matrix

<a id="pr-031-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for cdn | Edge cases covered and deterministic |
| Integration | CDN with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of cdn | Critical journey completes without error |
| Failure injection | Dependency or data failure during cdn | Fails gracefully with a clear state |
| Load | CDN under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for cdn | No unauthorized access or injection |
| Accessibility | State and messaging affected by cdn | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after cdn fails | Service or data restored within objective |

### PR-031.6 Operational detection

<a id="pr-031-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Old assets served after deploy
- Origin overloaded during traffic
- Cache poisoning

For cdn, the first signal is usually old assets served after deploy. Pair the signal with a threshold, an owner, and a response.

### PR-031.7 Rollout

<a id="pr-031-7-rollout"></a>

**Recommended approach.** Start with static assets, then consider HTML caching for public pages.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-031.8 SLO and alerting

<a id="pr-031-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Cache hit ratio | Above 90% for static assets | Breach sustained for one window | Platform engineer |

Set the measurement window for cache hit ratio and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-031.9 Compliance mapping

<a id="pr-031-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-031.10 Anti-patterns

<a id="pr-031-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-031.11 Related controls

<a id="pr-031-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-016 | Production control | Caching |
| PR-032 | Production control | Image Optimization |
| PR-023 | Production control | Queues |

### PR-031.12 Reviewer questions

<a id="pr-031-12-reviewer-questions"></a>

- What user or business failure does cdn prevent?
- How would we know within one hour that cdn is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does cdn interact with the related controls?
- What evidence would convince you the control is working?

### PR-031.13 Definition of done

<a id="pr-031-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-031.14 Documentation excerpt

<a id="pr-031-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-031
  name: CDN
  category: Performance & Infrastructure
  priority: P1
  owner: Platform engineer
  effort: M
  slo: Cache hit ratio: Above 90% for static assets
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-016, PR-032, PR-023
```

### PR-031.15 Worked failure story

<a id="pr-031-15-worked-failure-story"></a>

A team ships without cdn. For weeks the gap is invisible. Then old assets served after deploy, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that cdn was not a first-class requirement with an owner, a test, and a signal.

### PR-031.16 Ownership by role

<a id="pr-031-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-031.17 Platform notes

<a id="pr-031-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-031.18 Audit evidence checklist

<a id="pr-031-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-031.19 Maturity model

<a id="pr-031-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-031.20 Implementation variants

<a id="pr-031-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-031.21 Common questions

<a id="pr-031-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For cdn, that means passing the verification "Confirm assets are served from edge locations." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Old assets served after deploy. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-031.22 Rollback and recovery

<a id="pr-031-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-031.23 Metrics interpretation

<a id="pr-031-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-031.24 Teaching note

<a id="pr-031-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-031.25 Documentation links

<a id="pr-031-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-031.ts
  test: https://github.com/org/repo/blob/main/tests/pr-031.test.ts
  dashboard: https://grafana.example.com/d/pr-031
  runbook: https://runbooks.example.com/pr-031
```

### PR-031.26 Maintenance

<a id="pr-031-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-032 - Image Optimization

<a id="pr-032"></a>

| Field | Value |
| --- | --- |
| ID | PR-032 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Frontend engineer |
| Tags | performance, mobile, content |
| Order in volume | 32 of 103 |

> **Control summary**
>
> Compress images and use modern formats such as WebP so pages load quickly on mobile networks.

### PR-032.1 Why this control exists

<a id="pr-032-1-why-this-control-exists"></a>

Images are usually the largest payload on a page. Oversized images slow first paint, consume user data, and hurt conversion on slow connections.

The absence of this control usually appears first as a symptom: Page weight exceeds 3 MB. The underlying cause is typically: Oversized originals. The cost is usually paid by users before it becomes visible to the team.

### PR-032.2 Failure modes

<a id="pr-032-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Page weight exceeds 3 MB | Oversized originals | Generate responsive variants. |
| Layout shift on load | No width and height attributes | Reserve space with aspect ratio. |
| Old browsers show broken images | No fallback format | Use picture with a JPEG fallback. |

### PR-032.3 Implementation

<a id="pr-032-3-implementation"></a>

1. **Measure image weight on key pages.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Generate responsive sizes with srcset.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Serve modern formats with fallbacks.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Lazy-load below-the-fold images.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Compress without visible quality loss.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```html
<img
  src="/images/hero-1600.avif"
  srcset="/images/hero-800.avif 800w, /images/hero-1600.avif 1600w"
  sizes="(max-width: 768px) 100vw, 50vw"
  loading="lazy"
  alt="Team collaborating around a laptop"
>
```

### PR-032.4 Verification

<a id="pr-032-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Measure the total image weight per page.
- [ ] Confirm the correct size is served for the viewport.
- [ ] Check that lazy-loaded images do not cause layout shift.

### PR-032.5 Test matrix

<a id="pr-032-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for image optimization | Edge cases covered and deterministic |
| Integration | Image Optimization with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of image optimization | Critical journey completes without error |
| Failure injection | Dependency or data failure during image optimization | Fails gracefully with a clear state |
| Load | Image Optimization under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for image optimization | No unauthorized access or injection |
| Accessibility | State and messaging affected by image optimization | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after image optimization fails | Service or data restored within objective |

### PR-032.6 Operational detection

<a id="pr-032-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Page weight exceeds 3 MB
- Layout shift on load
- Old browsers show broken images

For image optimization, the first signal is usually page weight exceeds 3 mb. Pair the signal with a threshold, an owner, and a response.

### PR-032.7 Rollout

<a id="pr-032-7-rollout"></a>

**Recommended approach.** Optimize the highest-traffic pages first and measure the impact.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-032.8 SLO and alerting

<a id="pr-032-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Largest Contentful Paint | Under 2.5 seconds on mobile | Breach sustained for one window | Frontend engineer |

Set the measurement window for largest contentful paint and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-032.9 Compliance mapping

<a id="pr-032-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-032.10 Anti-patterns

<a id="pr-032-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-032.11 Related controls

<a id="pr-032-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-018 | Production control | Load Testing |

### PR-032.12 Reviewer questions

<a id="pr-032-12-reviewer-questions"></a>

- What user or business failure does image optimization prevent?
- How would we know within one hour that image optimization is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does image optimization interact with the related controls?
- What evidence would convince you the control is working?

### PR-032.13 Definition of done

<a id="pr-032-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-032.14 Documentation excerpt

<a id="pr-032-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-032
  name: Image Optimization
  category: Performance & Infrastructure
  priority: P1
  owner: Frontend engineer
  effort: M
  slo: Largest Contentful Paint: Under 2.5 seconds on mobile
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-031, PR-033, PR-018
```

### PR-032.15 Worked failure story

<a id="pr-032-15-worked-failure-story"></a>

A team ships without image optimization. For weeks the gap is invisible. Then page weight exceeds 3 mb, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that image optimization was not a first-class requirement with an owner, a test, and a signal.

### PR-032.16 Ownership by role

<a id="pr-032-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-032.17 Platform notes

<a id="pr-032-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-032.18 Audit evidence checklist

<a id="pr-032-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-032.19 Maturity model

<a id="pr-032-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-032.20 Implementation variants

<a id="pr-032-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-032.21 Common questions

<a id="pr-032-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For image optimization, that means passing the verification "Measure the total image weight per page." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Page weight exceeds 3 MB. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-032.22 Rollback and recovery

<a id="pr-032-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-032.23 Metrics interpretation

<a id="pr-032-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-032.24 Teaching note

<a id="pr-032-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-032.25 Documentation links

<a id="pr-032-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-032.ts
  test: https://github.com/org/repo/blob/main/tests/pr-032.test.ts
  dashboard: https://grafana.example.com/d/pr-032
  runbook: https://runbooks.example.com/pr-032
```

### PR-032.26 Maintenance

<a id="pr-032-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-033 - Bundle Size

<a id="pr-033"></a>

| Field | Value |
| --- | --- |
| ID | PR-033 |
| Category | Performance & Infrastructure |
| Priority | P1 |
| Effort | M |
| Primary owner | Frontend engineer |
| Tags | performance, mobile, process |
| Order in volume | 33 of 103 |

> **Control summary**
>
> Keep frontend JavaScript bundles small by removing unused libraries and lazy-loading heavy pages.

### PR-033.1 Why this control exists

<a id="pr-033-1-why-this-control-exists"></a>

Every kilobyte of JavaScript must be downloaded, parsed, and executed. Large bundles delay interactivity, especially on low-end mobile devices.

The absence of this control usually appears first as a symptom: Time to interactive exceeds 5 seconds. The underlying cause is typically: Large initial bundle. The cost is usually paid by users before it becomes visible to the team.

### PR-033.2 Failure modes

<a id="pr-033-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Time to interactive exceeds 5 seconds | Large initial bundle | Code-split and remove unused code. |
| Waterfall of requests | Nested lazy loading | Prefetch likely next routes. |
| Bundle grows silently | No size budget | Add a CI check. |

### PR-033.3 Implementation

<a id="pr-033-3-implementation"></a>

1. **Measure the initial bundle size.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Analyze the bundle for large dependencies.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Remove or replace heavy libraries.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Lazy-load routes and heavy components.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Set a bundle size budget in CI.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```js
const HeavyChart = dynamic(() => import('../components/HeavyChart'), {
  loading: () => <ChartSkeleton />,
  ssr: false,
});
```

### PR-033.4 Verification

<a id="pr-033-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Confirm the initial bundle is within budget.
- [ ] Check that heavy routes load only when visited.
- [ ] Measure time to interactive on a mid-range device.

### PR-033.5 Test matrix

<a id="pr-033-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for bundle size | Edge cases covered and deterministic |
| Integration | Bundle Size with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of bundle size | Critical journey completes without error |
| Failure injection | Dependency or data failure during bundle size | Fails gracefully with a clear state |
| Load | Bundle Size under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for bundle size | No unauthorized access or injection |
| Accessibility | State and messaging affected by bundle size | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after bundle size fails | Service or data restored within objective |

### PR-033.6 Operational detection

<a id="pr-033-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Time to interactive exceeds 5 seconds
- Waterfall of requests
- Bundle grows silently

For bundle size, the first signal is usually time to interactive exceeds 5 seconds. Pair the signal with a threshold, an owner, and a response.

### PR-033.7 Rollout

<a id="pr-033-7-rollout"></a>

**Recommended approach.** Add a bundle budget first, then optimize the largest offenders.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-033.8 SLO and alerting

<a id="pr-033-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Initial JavaScript size | Under 200 KB gzipped | Breach sustained for one window | Frontend engineer |

Set the measurement window for initial javascript size and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-033.9 Compliance mapping

<a id="pr-033-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-033.10 Anti-patterns

<a id="pr-033-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-033.11 Related controls

<a id="pr-033-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-019 | Production control | Cold Starts |
| PR-031 | Production control | CDN |

### PR-033.12 Reviewer questions

<a id="pr-033-12-reviewer-questions"></a>

- What user or business failure does bundle size prevent?
- How would we know within one hour that bundle size is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does bundle size interact with the related controls?
- What evidence would convince you the control is working?

### PR-033.13 Definition of done

<a id="pr-033-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-033.14 Documentation excerpt

<a id="pr-033-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-033
  name: Bundle Size
  category: Performance & Infrastructure
  priority: P1
  owner: Frontend engineer
  effort: M
  slo: Initial JavaScript size: Under 200 KB gzipped
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-032, PR-019, PR-031
```

### PR-033.15 Worked failure story

<a id="pr-033-15-worked-failure-story"></a>

A team ships without bundle size. For weeks the gap is invisible. Then time to interactive exceeds 5 seconds, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that bundle size was not a first-class requirement with an owner, a test, and a signal.

### PR-033.16 Ownership by role

<a id="pr-033-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-033.17 Platform notes

<a id="pr-033-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-033.18 Audit evidence checklist

<a id="pr-033-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-033.19 Maturity model

<a id="pr-033-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-033.20 Implementation variants

<a id="pr-033-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-033.21 Common questions

<a id="pr-033-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For bundle size, that means passing the verification "Confirm the initial bundle is within budget." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Time to interactive exceeds 5 seconds. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-033.22 Rollback and recovery

<a id="pr-033-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-033.23 Metrics interpretation

<a id="pr-033-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-033.24 Teaching note

<a id="pr-033-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-033.25 Documentation links

<a id="pr-033-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-033.ts
  test: https://github.com/org/repo/blob/main/tests/pr-033.test.ts
  dashboard: https://grafana.example.com/d/pr-033
  runbook: https://runbooks.example.com/pr-033
```

### PR-033.26 Maintenance

<a id="pr-033-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-039 - Error Boundaries

<a id="pr-039"></a>

| Field | Value |
| --- | --- |
| ID | PR-039 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Frontend engineer |
| Tags | reliability, error, frontend |
| Order in volume | 39 of 103 |

> **Control summary**
>
> Catch UI component crashes gracefully so one broken widget does not turn the whole screen white.

### PR-039.1 Why this control exists

<a id="pr-039-1-why-this-control-exists"></a>

A single runtime error in a component can unmount the entire application. Error boundaries contain the failure, preserve the rest of the interface, and provide a recovery path.

The absence of this control usually appears first as a symptom: Entire screen goes white. The underlying cause is typically: No error boundary. The cost is usually paid by users before it becomes visible to the team.

### PR-039.2 Failure modes

<a id="pr-039-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Entire screen goes white | No error boundary | Add boundaries around major regions. |
| Fallback has no recovery | No retry action | Provide retry and navigation. |
| Errors are swallowed | No logging | Log every caught error. |

### PR-039.3 Implementation

<a id="pr-039-3-implementation"></a>

1. **Wrap major layout regions in error boundaries.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Display a fallback with a retry action.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Log the error with component context.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Preserve navigation so users can leave the broken area.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Test by throwing in a child component.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```tsx
class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('ui.crash', { error, info });
  }
  render() {
    if (this.state.error) return <ErrorFallback onRetry={() => this.setState({ error: null })} />;
    return this.props.children;
  }
}
```

### PR-039.4 Verification

<a id="pr-039-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Throw an error in a widget and confirm the rest of the page remains usable.
- [ ] Confirm the fallback offers a retry.
- [ ] Check that the error is logged with context.

### PR-039.5 Test matrix

<a id="pr-039-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for error boundaries | Edge cases covered and deterministic |
| Integration | Error Boundaries with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of error boundaries | Critical journey completes without error |
| Failure injection | Dependency or data failure during error boundaries | Fails gracefully with a clear state |
| Load | Error Boundaries under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for error boundaries | No unauthorized access or injection |
| Accessibility | State and messaging affected by error boundaries | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after error boundaries fails | Service or data restored within objective |

### PR-039.6 Operational detection

<a id="pr-039-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Entire screen goes white
- Fallback has no recovery
- Errors are swallowed

For error boundaries, the first signal is usually entire screen goes white. Pair the signal with a threshold, an owner, and a response.

### PR-039.7 Rollout

<a id="pr-039-7-rollout"></a>

**Recommended approach.** Add boundaries at the route level first, then around risky widgets.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-039.8 SLO and alerting

<a id="pr-039-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| UI crash rate | Under 0.1% of sessions | Breach sustained for one window | Frontend engineer |

Set the measurement window for ui crash rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-039.9 Compliance mapping

<a id="pr-039-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-039.10 Anti-patterns

<a id="pr-039-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-039.11 Related controls

<a id="pr-039-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-040 | Production control | Friendly Error Pages |
| STATE-05 | UI state | Error State |

### PR-039.12 Reviewer questions

<a id="pr-039-12-reviewer-questions"></a>

- What user or business failure does error boundaries prevent?
- How would we know within one hour that error boundaries is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does error boundaries interact with the related controls?
- What evidence would convince you the control is working?

### PR-039.13 Definition of done

<a id="pr-039-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-039.14 Documentation excerpt

<a id="pr-039-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-039
  name: Error Boundaries
  category: Reliability & System Management
  priority: P1
  owner: Frontend engineer
  effort: S
  slo: UI crash rate: Under 0.1% of sessions
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-034, PR-040, STATE-05
```

### PR-039.15 Worked failure story

<a id="pr-039-15-worked-failure-story"></a>

A team ships without error boundaries. For weeks the gap is invisible. Then entire screen goes white, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that error boundaries was not a first-class requirement with an owner, a test, and a signal.

### PR-039.16 Ownership by role

<a id="pr-039-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-039.17 Platform notes

<a id="pr-039-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-039.18 Audit evidence checklist

<a id="pr-039-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-039.19 Maturity model

<a id="pr-039-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-039.20 Implementation variants

<a id="pr-039-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-039.21 Common questions

<a id="pr-039-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For error boundaries, that means passing the verification "Throw an error in a widget and confirm the rest of the page remains usable." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Entire screen goes white. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-039.22 Rollback and recovery

<a id="pr-039-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-039.23 Metrics interpretation

<a id="pr-039-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-039.24 Teaching note

<a id="pr-039-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-039.25 Documentation links

<a id="pr-039-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-039.ts
  test: https://github.com/org/repo/blob/main/tests/pr-039.test.ts
  dashboard: https://grafana.example.com/d/pr-039
  runbook: https://runbooks.example.com/pr-039
```

### PR-039.26 Maintenance

<a id="pr-039-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-040 - Friendly Error Pages

<a id="pr-040"></a>

| Field | Value |
| --- | --- |
| ID | PR-040 |
| Category | Reliability & System Management |
| Priority | P1 |
| Effort | S |
| Primary owner | Frontend engineer |
| Tags | error, recovery, trust |
| Order in volume | 40 of 103 |

> **Control summary**
>
> Show clear, helpful 404 and 500 pages instead of raw code stack traces.

### PR-040.1 Why this control exists

<a id="pr-040-1-why-this-control-exists"></a>

Raw stack traces confuse users, leak implementation details, and create a security risk. A friendly page preserves trust and offers a path forward.

The absence of this control usually appears first as a symptom: Stack trace exposed to users. The underlying cause is typically: Debug mode enabled in production. The cost is usually paid by users before it becomes visible to the team.

### PR-040.2 Failure modes

<a id="pr-040-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Stack trace exposed to users | Debug mode enabled in production | Disable stack traces and use custom pages. |
| Dead-end 404 | No navigation or search | Add recovery links. |
| Error page is not styled | Fallback is the framework default | Design branded error pages. |

### PR-040.3 Implementation

<a id="pr-040-3-implementation"></a>

1. **Create custom 404 and 500 pages.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Explain what happened in plain language.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Provide a search, home link, or support route.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Suppress stack traces in production.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Monitor error page hits.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```tsx
export default function NotFound() {
  return (
    <ErrorPage
      code="404"
      title="We could not find that page"
      body="The link may be old or the page may have moved."
      primary={{ label: "Go home", href: "/" }}
      secondary={{ label: "Search", href: "/search" }}
    />
  );
}
```

### PR-040.4 Verification

<a id="pr-040-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Visit an invalid URL and confirm the 404 page renders.
- [ ] Trigger a server error and confirm no stack trace is shown.
- [ ] Check that both pages offer a way forward.

### PR-040.5 Test matrix

<a id="pr-040-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for friendly error pages | Edge cases covered and deterministic |
| Integration | Friendly Error Pages with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of friendly error pages | Critical journey completes without error |
| Failure injection | Dependency or data failure during friendly error pages | Fails gracefully with a clear state |
| Load | Friendly Error Pages under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for friendly error pages | No unauthorized access or injection |
| Accessibility | State and messaging affected by friendly error pages | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after friendly error pages fails | Service or data restored within objective |

### PR-040.6 Operational detection

<a id="pr-040-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Stack trace exposed to users
- Dead-end 404
- Error page is not styled

For friendly error pages, the first signal is usually stack trace exposed to users. Pair the signal with a threshold, an owner, and a response.

### PR-040.7 Rollout

<a id="pr-040-7-rollout"></a>

**Recommended approach.** Replace default error pages first, then monitor which URLs trigger them.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-040.8 SLO and alerting

<a id="pr-040-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Error page recovery rate | Above 50% navigate to a valid page | Breach sustained for one window | Frontend engineer |

Set the measurement window for error page recovery rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-040.9 Compliance mapping

<a id="pr-040-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-040.10 Anti-patterns

<a id="pr-040-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-040.11 Related controls

<a id="pr-040-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-039 | Production control | Error Boundaries |
| PR-041 | Production control | Status Page |
| STATE-05 | UI state | Error State |

### PR-040.12 Reviewer questions

<a id="pr-040-12-reviewer-questions"></a>

- What user or business failure does friendly error pages prevent?
- How would we know within one hour that friendly error pages is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does friendly error pages interact with the related controls?
- What evidence would convince you the control is working?

### PR-040.13 Definition of done

<a id="pr-040-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-040.14 Documentation excerpt

<a id="pr-040-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-040
  name: Friendly Error Pages
  category: Reliability & System Management
  priority: P1
  owner: Frontend engineer
  effort: S
  slo: Error page recovery rate: Above 50% navigate to a valid page
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-039, PR-041, STATE-05
```

### PR-040.15 Worked failure story

<a id="pr-040-15-worked-failure-story"></a>

A team ships without friendly error pages. For weeks the gap is invisible. Then stack trace exposed to users, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that friendly error pages was not a first-class requirement with an owner, a test, and a signal.

### PR-040.16 Ownership by role

<a id="pr-040-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-040.17 Platform notes

<a id="pr-040-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-040.18 Audit evidence checklist

<a id="pr-040-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-040.19 Maturity model

<a id="pr-040-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-040.20 Implementation variants

<a id="pr-040-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-040.21 Common questions

<a id="pr-040-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For friendly error pages, that means passing the verification "Visit an invalid URL and confirm the 404 page renders." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Stack trace exposed to users. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-040.22 Rollback and recovery

<a id="pr-040-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-040.23 Metrics interpretation

<a id="pr-040-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-040.24 Teaching note

<a id="pr-040-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-040.25 Documentation links

<a id="pr-040-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-040.ts
  test: https://github.com/org/repo/blob/main/tests/pr-040.test.ts
  dashboard: https://grafana.example.com/d/pr-040
  runbook: https://runbooks.example.com/pr-040
```

### PR-040.26 Maintenance

<a id="pr-040-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-089 - Accessibility

<a id="pr-089"></a>

| Field | Value |
| --- | --- |
| ID | PR-089 |
| Category | User Data & Privacy |
| Priority | P0 |
| Effort | L |
| Primary owner | Product designer |
| Tags | accessibility, content, compliance |
| Order in volume | 89 of 103 |

> **Control summary**
>
> Support keyboard navigation, readable contrast, and screen-reader labels for all users.

### PR-089.1 Why this control exists

<a id="pr-089-1-why-this-control-exists"></a>

Accessibility is a legal requirement in many jurisdictions and a moral obligation. It also improves usability for everyone and expands the addressable market.

The absence of this control usually appears first as a symptom: Keyboard users cannot operate a modal. The underlying cause is typically: No focus trap. The cost is usually paid by users before it becomes visible to the team.

### PR-089.2 Failure modes

<a id="pr-089-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Keyboard users cannot operate a modal | No focus trap | Implement a focus trap. |
| Screen reader announces nothing useful | Icon buttons lack labels | Add accessible names. |
| Text is unreadable | Low contrast | Meet 4.5:1. |

### PR-089.3 Implementation

<a id="pr-089-3-implementation"></a>

1. **Audit against WCAG 2.2 AA.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Use semantic HTML and native controls.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Ensure 4.5:1 contrast.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Test with keyboard and screen readers.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Fix issues before release and continuously.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```tsx
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/projects">Projects</a></li>
    <li><a href="/settings">Settings</a></li>
  </ul>
</nav>
```

### PR-089.4 Verification

<a id="pr-089-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Navigate the entire product with a keyboard only.
- [ ] Test key flows with a screen reader.
- [ ] Run automated contrast and structure checks.

### PR-089.5 Test matrix

<a id="pr-089-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for accessibility | Edge cases covered and deterministic |
| Integration | Accessibility with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of accessibility | Critical journey completes without error |
| Failure injection | Dependency or data failure during accessibility | Fails gracefully with a clear state |
| Load | Accessibility under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for accessibility | No unauthorized access or injection |
| Accessibility | State and messaging affected by accessibility | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after accessibility fails | Service or data restored within objective |

### PR-089.6 Operational detection

<a id="pr-089-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Keyboard users cannot operate a modal
- Screen reader announces nothing useful
- Text is unreadable

For accessibility, the first signal is usually keyboard users cannot operate a modal. Pair the signal with a threshold, an owner, and a response.

### PR-089.7 Rollout

<a id="pr-089-7-rollout"></a>

**Recommended approach.** Start with signup, checkout, and core tasks.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-089.8 SLO and alerting

<a id="pr-089-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| WCAG AA conformance | 100% of public flows | Breach sustained for one window | Product designer |

Set the measurement window for wcag aa conformance and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-089.9 Compliance mapping

<a id="pr-089-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| ADA | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| WCAG 2.2 AA | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| European Accessibility Act | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-089.10 Anti-patterns

<a id="pr-089-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-089.11 Related controls

<a id="pr-089-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-089 | Production control | Accessibility |
| STATE-34 | UI state | Accessibility State |
| STATE-26 | UI state | Hover / Focus / Pressed |

### PR-089.12 Reviewer questions

<a id="pr-089-12-reviewer-questions"></a>

- What user or business failure does accessibility prevent?
- How would we know within one hour that accessibility is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does accessibility interact with the related controls?
- What evidence would convince you the control is working?

### PR-089.13 Definition of done

<a id="pr-089-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-089.14 Documentation excerpt

<a id="pr-089-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-089
  name: Accessibility
  category: User Data & Privacy
  priority: P0
  owner: Product designer
  effort: L
  slo: WCAG AA conformance: 100% of public flows
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-089, STATE-34, STATE-26
```

### PR-089.15 Worked failure story

<a id="pr-089-15-worked-failure-story"></a>

A team ships without accessibility. For weeks the gap is invisible. Then keyboard users cannot operate a modal, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that accessibility was not a first-class requirement with an owner, a test, and a signal.

### PR-089.16 Ownership by role

<a id="pr-089-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-089.17 Platform notes

<a id="pr-089-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-089.18 Audit evidence checklist

<a id="pr-089-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-089.19 Maturity model

<a id="pr-089-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-089.20 Implementation variants

<a id="pr-089-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-089.21 Common questions

<a id="pr-089-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For accessibility, that means passing the verification "Navigate the entire product with a keyboard only." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Keyboard users cannot operate a modal. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-089.22 Rollback and recovery

<a id="pr-089-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-089.23 Metrics interpretation

<a id="pr-089-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-089.24 Teaching note

<a id="pr-089-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-089.25 Documentation links

<a id="pr-089-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-089.ts
  test: https://github.com/org/repo/blob/main/tests/pr-089.test.ts
  dashboard: https://grafana.example.com/d/pr-089
  runbook: https://runbooks.example.com/pr-089
```

### PR-089.26 Maintenance

<a id="pr-089-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-090 - SEO Basics

<a id="pr-090"></a>

| Field | Value |
| --- | --- |
| ID | PR-090 |
| Category | User Data & Privacy |
| Priority | P2 |
| Effort | S |
| Primary owner | Frontend engineer |
| Tags | content, growth |
| Order in volume | 90 of 103 |

> **Control summary**
>
> Add proper page titles, meta descriptions, Open Graph tags, and sitemaps for public pages.

### PR-090.1 Why this control exists

<a id="pr-090-1-why-this-control-exists"></a>

Search and social platforms rely on structured metadata. Missing titles and descriptions reduce click-through and discoverability.

The absence of this control usually appears first as a symptom: Pages have duplicate titles. The underlying cause is typically: Template missing dynamic values. The cost is usually paid by users before it becomes visible to the team.

### PR-090.2 Failure modes

<a id="pr-090-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Pages have duplicate titles | Template missing dynamic values | Use dynamic metadata. |
| Sitemap missing | No generation | Generate it. |
| Preview image missing | No OG image | Create one. |

### PR-090.3 Implementation

<a id="pr-090-3-implementation"></a>

1. **Write unique titles and descriptions per page.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Add Open Graph and Twitter card tags.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Generate a sitemap.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Use canonical URLs.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Validate with testing tools.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```tsx
export const metadata = {
  title: 'Project management for small teams',
  description: 'Plan, track, and ship projects without the overhead.',
  openGraph: {
    title: 'Project management for small teams',
    description: 'Plan, track, and ship projects.',
    images: ['/og/home.png'],
  },
};
```

### PR-090.4 Verification

<a id="pr-090-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Inspect rendered tags for key pages.
- [ ] Validate the sitemap in search console.
- [ ] Check social sharing previews.

### PR-090.5 Test matrix

<a id="pr-090-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for seo basics | Edge cases covered and deterministic |
| Integration | SEO Basics with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of seo basics | Critical journey completes without error |
| Failure injection | Dependency or data failure during seo basics | Fails gracefully with a clear state |
| Load | SEO Basics under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for seo basics | No unauthorized access or injection |
| Accessibility | State and messaging affected by seo basics | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after seo basics fails | Service or data restored within objective |

### PR-090.6 Operational detection

<a id="pr-090-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Pages have duplicate titles
- Sitemap missing
- Preview image missing

For seo basics, the first signal is usually pages have duplicate titles. Pair the signal with a threshold, an owner, and a response.

### PR-090.7 Rollout

<a id="pr-090-7-rollout"></a>

**Recommended approach.** Start with the homepage and highest-traffic landing pages.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-090.8 SLO and alerting

<a id="pr-090-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Indexable pages with unique metadata | 100% | Breach sustained for one window | Frontend engineer |

Set the measurement window for indexable pages with unique metadata and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-090.9 Compliance mapping

<a id="pr-090-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-090.10 Anti-patterns

<a id="pr-090-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-090.11 Related controls

<a id="pr-090-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-090 | Production control | SEO Basics |
| PR-031 | Production control | CDN |
| PR-072 | Production control | Changelogs |

### PR-090.12 Reviewer questions

<a id="pr-090-12-reviewer-questions"></a>

- What user or business failure does seo basics prevent?
- How would we know within one hour that seo basics is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does seo basics interact with the related controls?
- What evidence would convince you the control is working?

### PR-090.13 Definition of done

<a id="pr-090-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-090.14 Documentation excerpt

<a id="pr-090-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-090
  name: SEO Basics
  category: User Data & Privacy
  priority: P2
  owner: Frontend engineer
  effort: S
  slo: Indexable pages with unique metadata: 100%
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-090, PR-031, PR-072
```

### PR-090.15 Worked failure story

<a id="pr-090-15-worked-failure-story"></a>

A team ships without seo basics. For weeks the gap is invisible. Then pages have duplicate titles, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that seo basics was not a first-class requirement with an owner, a test, and a signal.

### PR-090.16 Ownership by role

<a id="pr-090-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-090.17 Platform notes

<a id="pr-090-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-090.18 Audit evidence checklist

<a id="pr-090-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-090.19 Maturity model

<a id="pr-090-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-090.20 Implementation variants

<a id="pr-090-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-090.21 Common questions

<a id="pr-090-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For seo basics, that means passing the verification "Inspect rendered tags for key pages." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Pages have duplicate titles. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-090.22 Rollback and recovery

<a id="pr-090-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-090.23 Metrics interpretation

<a id="pr-090-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-090.24 Teaching note

<a id="pr-090-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-090.25 Documentation links

<a id="pr-090-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-090.ts
  test: https://github.com/org/repo/blob/main/tests/pr-090.test.ts
  dashboard: https://grafana.example.com/d/pr-090
  runbook: https://runbooks.example.com/pr-090
```

### PR-090.26 Maintenance

<a id="pr-090-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

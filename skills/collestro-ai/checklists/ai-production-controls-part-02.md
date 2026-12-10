# AI Application Production Readiness Controls (PR-091 to PR-102) (Part 2 of 2)

## PR-098 - Evals

<a id="pr-098"></a>

| Field | Value |
| --- | --- |
| ID | PR-098 |
| Category | AI Application Development |
| Priority | P0 |
| Effort | L |
| Primary owner | AI engineer |
| Tags | ai, quality, experiment |
| Order in volume | 98 of 103 |

> **Control summary**
>
> Test prompt and model updates against a fixed set of real examples to ensure quality does not drop.

### PR-098.1 Why this control exists

<a id="pr-098-1-why-this-control-exists"></a>

Model and prompt changes can silently regress quality. Without a repeatable evaluation set, teams discover degradation through user complaints after release.

The absence of this control usually appears first as a symptom: Quality regresses silently. The underlying cause is typically: No eval suite. The cost is usually paid by users before it becomes visible to the team.

### PR-098.2 Failure modes

<a id="pr-098-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Quality regresses silently | No eval suite | Build one. |
| Evals are too easy | Cases lack real examples | Use production samples. |
| Judge is unreliable | Single LLM grader | Use multiple graders and human spot checks. |

### PR-098.3 Implementation

<a id="pr-098-3-implementation"></a>

1. **Collect a representative evaluation set.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Define quality criteria and graders.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Run evals on every change.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Compare against a baseline.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Track results over time.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```yaml
eval:
  dataset: support-qa-v3
  cases: 120
  graders:
    - name: groundedness
      type: llm-judge
      model: gpt-4o-mini
    - name: format
      type: schema
  pass_threshold: 0.85
```

### PR-098.4 Verification

<a id="pr-098-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Run evals on the current prompt and record a baseline.
- [ ] Change the prompt and confirm the eval detects the difference.
- [ ] Check that failing cases are reviewed.

### PR-098.5 Test matrix

<a id="pr-098-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for evals | Edge cases covered and deterministic |
| Integration | Evals with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of evals | Critical journey completes without error |
| Failure injection | Dependency or data failure during evals | Fails gracefully with a clear state |
| Load | Evals under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for evals | No unauthorized access or injection |
| Accessibility | State and messaging affected by evals | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after evals fails | Service or data restored within objective |

### PR-098.6 Operational detection

<a id="pr-098-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Quality regresses silently
- Evals are too easy
- Judge is unreliable

For evals, the first signal is usually quality regresses silently. Pair the signal with a threshold, an owner, and a response.

### PR-098.7 Rollout

<a id="pr-098-7-rollout"></a>

**Recommended approach.** Start with 50-100 real examples and expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-098.8 SLO and alerting

<a id="pr-098-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Eval pass rate | Above 85% and not declining | Breach sustained for one window | AI engineer |

Set the measurement window for eval pass rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-098.9 Compliance mapping

<a id="pr-098-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-098.10 Anti-patterns

<a id="pr-098-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-098.11 Related controls

<a id="pr-098-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-099 | Production control | Hallucination Checks |
| PR-091 | Production control | Prompt Injection |
| PR-094 | Production control | Context Limits |

### PR-098.12 Reviewer questions

<a id="pr-098-12-reviewer-questions"></a>

- What user or business failure does evals prevent?
- How would we know within one hour that evals is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does evals interact with the related controls?
- What evidence would convince you the control is working?

### PR-098.13 Definition of done

<a id="pr-098-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-098.14 Documentation excerpt

<a id="pr-098-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-098
  name: Evals
  category: AI Application Development
  priority: P0
  owner: AI engineer
  effort: L
  slo: Eval pass rate: Above 85% and not declining
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-099, PR-091, PR-094
```

### PR-098.15 Worked failure story

<a id="pr-098-15-worked-failure-story"></a>

A team ships without evals. For weeks the gap is invisible. Then quality regresses silently, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that evals was not a first-class requirement with an owner, a test, and a signal.

### PR-098.16 Ownership by role

<a id="pr-098-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-098.17 Platform notes

<a id="pr-098-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-098.18 Audit evidence checklist

<a id="pr-098-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-098.19 Maturity model

<a id="pr-098-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-098.20 Implementation variants

<a id="pr-098-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-098.21 Common questions

<a id="pr-098-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For evals, that means passing the verification "Run evals on the current prompt and record a baseline." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Quality regresses silently. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-098.22 Rollback and recovery

<a id="pr-098-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-098.23 Metrics interpretation

<a id="pr-098-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-098.24 Teaching note

<a id="pr-098-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-098.25 Documentation links

<a id="pr-098-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-098.ts
  test: https://github.com/org/repo/blob/main/tests/pr-098.test.ts
  dashboard: https://grafana.example.com/d/pr-098
  runbook: https://runbooks.example.com/pr-098
```

### PR-098.26 Maintenance

<a id="pr-098-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-099 - Hallucination Checks

<a id="pr-099"></a>

| Field | Value |
| --- | --- |
| ID | PR-099 |
| Category | AI Application Development |
| Priority | P0 |
| Effort | L |
| Primary owner | AI engineer |
| Tags | ai, safety, trust |
| Order in volume | 99 of 103 |

> **Control summary**
>
> Ground answers in verified facts or citations and validate structured outputs before showing them.

### PR-099.1 Why this control exists

<a id="pr-099-1-why-this-control-exists"></a>

Models generate plausible but false statements. In domains such as health, finance, and law, an unsupported claim can cause real harm and liability.

The absence of this control usually appears first as a symptom: Confident but wrong answer. The underlying cause is typically: No grounding. The cost is usually paid by users before it becomes visible to the team.

### PR-099.2 Failure modes

<a id="pr-099-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Confident but wrong answer | No grounding | Retrieve and cite. |
| Broken JSON | No schema validation | Validate and retry. |
| Citations are fabricated | No source verification | Only cite retrieved documents. |

### PR-099.3 Implementation

<a id="pr-099-3-implementation"></a>

1. **Retrieve authoritative sources.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Require citations for factual claims.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Validate structured output against a schema.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Add a confidence or uncertainty signal.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Review a sample of outputs.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const answer = await model.generate({ prompt, responseFormat: z.object({
  answer: z.string(),
  citations: z.array(z.string().url()),
  confidence: z.number().min(0).max(1),
}) });

if (answer.confidence < 0.6) {
  return { ...answer, caveat: 'This answer may be incomplete. Verify with a professional.' };
}
```

### PR-099.4 Verification

<a id="pr-099-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Check that factual claims include citations.
- [ ] Validate structured output against the schema.
- [ ] Test with questions that have no reliable source.

### PR-099.5 Test matrix

<a id="pr-099-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for hallucination checks | Edge cases covered and deterministic |
| Integration | Hallucination Checks with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of hallucination checks | Critical journey completes without error |
| Failure injection | Dependency or data failure during hallucination checks | Fails gracefully with a clear state |
| Load | Hallucination Checks under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for hallucination checks | No unauthorized access or injection |
| Accessibility | State and messaging affected by hallucination checks | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after hallucination checks fails | Service or data restored within objective |

### PR-099.6 Operational detection

<a id="pr-099-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Confident but wrong answer
- Broken JSON
- Citations are fabricated

For hallucination checks, the first signal is usually confident but wrong answer. Pair the signal with a threshold, an owner, and a response.

### PR-099.7 Rollout

<a id="pr-099-7-rollout"></a>

**Recommended approach.** Start with high-risk domains and expand.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-099.8 SLO and alerting

<a id="pr-099-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Groundedness score | Above 0.9 on eval set | Breach sustained for one window | AI engineer |

Set the measurement window for groundedness score and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-099.9 Compliance mapping

<a id="pr-099-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| EU AI Act | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-099.10 Anti-patterns

<a id="pr-099-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-099.11 Related controls

<a id="pr-099-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-098 | Production control | Evals |
| PR-101 | Production control | Vector Search |
| PR-091 | Production control | Prompt Injection |

### PR-099.12 Reviewer questions

<a id="pr-099-12-reviewer-questions"></a>

- What user or business failure does hallucination checks prevent?
- How would we know within one hour that hallucination checks is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does hallucination checks interact with the related controls?
- What evidence would convince you the control is working?

### PR-099.13 Definition of done

<a id="pr-099-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-099.14 Documentation excerpt

<a id="pr-099-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-099
  name: Hallucination Checks
  category: AI Application Development
  priority: P0
  owner: AI engineer
  effort: L
  slo: Groundedness score: Above 0.9 on eval set
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-098, PR-101, PR-091
```

### PR-099.15 Worked failure story

<a id="pr-099-15-worked-failure-story"></a>

A team ships without hallucination checks. For weeks the gap is invisible. Then confident but wrong answer, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that hallucination checks was not a first-class requirement with an owner, a test, and a signal.

### PR-099.16 Ownership by role

<a id="pr-099-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-099.17 Platform notes

<a id="pr-099-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-099.18 Audit evidence checklist

<a id="pr-099-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-099.19 Maturity model

<a id="pr-099-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-099.20 Implementation variants

<a id="pr-099-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-099.21 Common questions

<a id="pr-099-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For hallucination checks, that means passing the verification "Check that factual claims include citations." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Confident but wrong answer. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-099.22 Rollback and recovery

<a id="pr-099-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-099.23 Metrics interpretation

<a id="pr-099-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-099.24 Teaching note

<a id="pr-099-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-099.25 Documentation links

<a id="pr-099-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-099.ts
  test: https://github.com/org/repo/blob/main/tests/pr-099.test.ts
  dashboard: https://grafana.example.com/d/pr-099
  runbook: https://runbooks.example.com/pr-099
```

### PR-099.26 Maintenance

<a id="pr-099-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-100 - Embeddings

<a id="pr-100"></a>

| Field | Value |
| --- | --- |
| ID | PR-100 |
| Category | AI Application Development |
| Priority | P1 |
| Effort | M |
| Primary owner | AI engineer |
| Tags | ai, data, performance |
| Order in volume | 100 of 103 |

> **Control summary**
>
> Convert text into numerical vectors to power semantic search and content recommendations.

### PR-100.1 Why this control exists

<a id="pr-100-1-why-this-control-exists"></a>

Keyword search misses synonyms and intent. Embeddings capture meaning and improve retrieval, but they require careful indexing, cost control, and evaluation.

The absence of this control usually appears first as a symptom: Relevant content is not retrieved. The underlying cause is typically: Poor chunking or embedding model. The cost is usually paid by users before it becomes visible to the team.

### PR-100.2 Failure modes

<a id="pr-100-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Relevant content is not retrieved | Poor chunking or embedding model | Tune chunk size and evaluate. |
| Search is slow | No approximate index | Use an ANN index. |
| Costs are high | Embeddings regenerated unnecessarily | Cache and deduplicate. |

### PR-100.3 Implementation

<a id="pr-100-3-implementation"></a>

1. **Choose an embedding model.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Chunk documents appropriately.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Generate and store vectors.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Index them for fast search.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Evaluate retrieval quality.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const chunks = splitIntoChunks(document, { maxTokens: 400, overlap: 50 });
const embeddings = await embed(chunks.map((c) => c.text));
await vectorStore.upsert(embeddings.map((vector, i) => ({ id: `${document.id}-${i}`, vector, metadata: { docId: document.id } })));
```

### PR-100.4 Verification

<a id="pr-100-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Search with a synonym and confirm the relevant chunk is returned.
- [ ] Measure retrieval latency.
- [ ] Check that chunks are not truncated mid-sentence.

### PR-100.5 Test matrix

<a id="pr-100-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for embeddings | Edge cases covered and deterministic |
| Integration | Embeddings with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of embeddings | Critical journey completes without error |
| Failure injection | Dependency or data failure during embeddings | Fails gracefully with a clear state |
| Load | Embeddings under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for embeddings | No unauthorized access or injection |
| Accessibility | State and messaging affected by embeddings | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after embeddings fails | Service or data restored within objective |

### PR-100.6 Operational detection

<a id="pr-100-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Relevant content is not retrieved
- Search is slow
- Costs are high

For embeddings, the first signal is usually relevant content is not retrieved. Pair the signal with a threshold, an owner, and a response.

### PR-100.7 Rollout

<a id="pr-100-7-rollout"></a>

**Recommended approach.** Start with a small corpus and evaluate before scaling.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-100.8 SLO and alerting

<a id="pr-100-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Retrieval recall | Above 0.8 on eval set | Breach sustained for one window | AI engineer |

Set the measurement window for retrieval recall and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-100.9 Compliance mapping

<a id="pr-100-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-100.10 Anti-patterns

<a id="pr-100-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-100.11 Related controls

<a id="pr-100-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-101 | Production control | Vector Search |
| PR-099 | Production control | Hallucination Checks |
| PR-092 | Production control | Token Costs |

### PR-100.12 Reviewer questions

<a id="pr-100-12-reviewer-questions"></a>

- What user or business failure does embeddings prevent?
- How would we know within one hour that embeddings is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does embeddings interact with the related controls?
- What evidence would convince you the control is working?

### PR-100.13 Definition of done

<a id="pr-100-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-100.14 Documentation excerpt

<a id="pr-100-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-100
  name: Embeddings
  category: AI Application Development
  priority: P1
  owner: AI engineer
  effort: M
  slo: Retrieval recall: Above 0.8 on eval set
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-101, PR-099, PR-092
```

### PR-100.15 Worked failure story

<a id="pr-100-15-worked-failure-story"></a>

A team ships without embeddings. For weeks the gap is invisible. Then relevant content is not retrieved, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that embeddings was not a first-class requirement with an owner, a test, and a signal.

### PR-100.16 Ownership by role

<a id="pr-100-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-100.17 Platform notes

<a id="pr-100-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-100.18 Audit evidence checklist

<a id="pr-100-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-100.19 Maturity model

<a id="pr-100-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-100.20 Implementation variants

<a id="pr-100-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-100.21 Common questions

<a id="pr-100-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For embeddings, that means passing the verification "Search with a synonym and confirm the relevant chunk is returned." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Relevant content is not retrieved. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-100.22 Rollback and recovery

<a id="pr-100-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-100.23 Metrics interpretation

<a id="pr-100-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-100.24 Teaching note

<a id="pr-100-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-100.25 Documentation links

<a id="pr-100-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-100.ts
  test: https://github.com/org/repo/blob/main/tests/pr-100.test.ts
  dashboard: https://grafana.example.com/d/pr-100
  runbook: https://runbooks.example.com/pr-100
```

### PR-100.26 Maintenance

<a id="pr-100-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-101 - Vector Search

<a id="pr-101"></a>

| Field | Value |
| --- | --- |
| ID | PR-101 |
| Category | AI Application Development |
| Priority | P1 |
| Effort | M |
| Primary owner | AI engineer |
| Tags | ai, security, data |
| Order in volume | 101 of 103 |

> **Control summary**
>
> Index and filter embeddings accurately so RAG pipelines retrieve only relevant, authorized context.

### PR-101.1 Why this control exists

<a id="pr-101-1-why-this-control-exists"></a>

Vector similarity alone does not respect permissions or intent. Without filtering, a user can retrieve another user's private documents or irrelevant content.

The absence of this control usually appears first as a symptom: Private data leaks into answers. The underlying cause is typically: No authorization filter. The cost is usually paid by users before it becomes visible to the team.

### PR-101.2 Failure modes

<a id="pr-101-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Private data leaks into answers | No authorization filter | Filter by tenant and ACL. |
| Irrelevant chunks retrieved | Threshold too low | Raise the threshold and rerank. |
| Hybrid search missing | Exact IDs not matched | Combine vector and keyword search. |

### PR-101.3 Implementation

<a id="pr-101-3-implementation"></a>

1. **Apply metadata filters before similarity search.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Enforce authorization in the retrieval layer.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Tune top-k and similarity thresholds.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Combine vector and keyword search.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Evaluate end-to-end answer quality.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const results = await vectorStore.search({
  vector: queryEmbedding,
  topK: 5,
  filter: { tenantId: user.tenantId, acl: { $in: user.permissions } },
  minScore: 0.75,
});
```

### PR-101.4 Verification

<a id="pr-101-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Attempt to retrieve another tenant's document and confirm it is filtered out.
- [ ] Check that low-similarity results are excluded.
- [ ] Evaluate answer quality with and without filters.

### PR-101.5 Test matrix

<a id="pr-101-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for vector search | Edge cases covered and deterministic |
| Integration | Vector Search with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of vector search | Critical journey completes without error |
| Failure injection | Dependency or data failure during vector search | Fails gracefully with a clear state |
| Load | Vector Search under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for vector search | No unauthorized access or injection |
| Accessibility | State and messaging affected by vector search | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after vector search fails | Service or data restored within objective |

### PR-101.6 Operational detection

<a id="pr-101-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Private data leaks into answers
- Irrelevant chunks retrieved
- Hybrid search missing

For vector search, the first signal is usually private data leaks into answers. Pair the signal with a threshold, an owner, and a response.

### PR-101.7 Rollout

<a id="pr-101-7-rollout"></a>

**Recommended approach.** Add authorization filters before enabling retrieval over private data.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-101.8 SLO and alerting

<a id="pr-101-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Cross-tenant retrieval incidents | Zero | Breach sustained for one window | AI engineer |

Set the measurement window for cross-tenant retrieval incidents and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-101.9 Compliance mapping

<a id="pr-101-9-compliance-mapping"></a>

| Framework | Relevance |
| --- | --- |
| GDPR | This control supports the organization's obligations under the framework; confirm scope with counsel. |
| SOC 2 | This control supports the organization's obligations under the framework; confirm scope with counsel. |

### PR-101.10 Anti-patterns

<a id="pr-101-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-101.11 Related controls

<a id="pr-101-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-100 | Production control | Embeddings |
| PR-099 | Production control | Hallucination Checks |
| PR-048 | Production control | Input Validation |

### PR-101.12 Reviewer questions

<a id="pr-101-12-reviewer-questions"></a>

- What user or business failure does vector search prevent?
- How would we know within one hour that vector search is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does vector search interact with the related controls?
- What evidence would convince you the control is working?

### PR-101.13 Definition of done

<a id="pr-101-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-101.14 Documentation excerpt

<a id="pr-101-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-101
  name: Vector Search
  category: AI Application Development
  priority: P1
  owner: AI engineer
  effort: M
  slo: Cross-tenant retrieval incidents: Zero
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-100, PR-099, PR-048
```

### PR-101.15 Worked failure story

<a id="pr-101-15-worked-failure-story"></a>

A team ships without vector search. For weeks the gap is invisible. Then private data leaks into answers, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that vector search was not a first-class requirement with an owner, a test, and a signal.

### PR-101.16 Ownership by role

<a id="pr-101-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-101.17 Platform notes

<a id="pr-101-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-101.18 Audit evidence checklist

<a id="pr-101-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-101.19 Maturity model

<a id="pr-101-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-101.20 Implementation variants

<a id="pr-101-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-101.21 Common questions

<a id="pr-101-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For vector search, that means passing the verification "Attempt to retrieve another tenant's document and confirm it is filtered out." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Private data leaks into answers. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-101.22 Rollback and recovery

<a id="pr-101-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-101.23 Metrics interpretation

<a id="pr-101-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-101.24 Teaching note

<a id="pr-101-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-101.25 Documentation links

<a id="pr-101-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-101.ts
  test: https://github.com/org/repo/blob/main/tests/pr-101.test.ts
  dashboard: https://grafana.example.com/d/pr-101
  runbook: https://runbooks.example.com/pr-101
```

### PR-101.26 Maintenance

<a id="pr-101-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

## PR-102 - Caching AI Answers

<a id="pr-102"></a>

| Field | Value |
| --- | --- |
| ID | PR-102 |
| Category | AI Application Development |
| Priority | P2 |
| Effort | M |
| Primary owner | AI engineer |
| Tags | ai, performance, cost |
| Order in volume | 102 of 103 |

> **Control summary**
>
> Cache responses for repeated or similar prompts to cut latency and save API costs.

### PR-102.1 Why this control exists

<a id="pr-102-1-why-this-control-exists"></a>

Many users ask the same questions. Caching avoids repeated model calls, reduces latency, and lowers cost, provided the cache is scoped correctly and invalidated when sources change.

The absence of this control usually appears first as a symptom: Users receive another tenant's answer. The underlying cause is typically: Cache key omits tenant. The cost is usually paid by users before it becomes visible to the team.

### PR-102.2 Failure modes

<a id="pr-102-2-failure-modes"></a>

| Symptom | Likely cause | Remediation |
| --- | --- | --- |
| Users receive another tenant's answer | Cache key omits tenant | Include tenant and permissions. |
| Stale answer after source update | No invalidation | Invalidate on source change. |
| Cache hit rate is low | Queries are too varied | Normalize and use semantic caching cautiously. |

### PR-102.3 Implementation

<a id="pr-102-3-implementation"></a>

1. **Identify repeatable query types.**
   Acceptance: the inputs, scope, and constraints are documented and reviewed before implementation.

2. **Cache by a normalized key including model and prompt version.**
   Acceptance: the current state and its failure modes are inspected and recorded.

3. **Scope caches by tenant and permissions.**
   Acceptance: the change is implemented in the production path and observable to a reviewer.

4. **Set a TTL aligned with source freshness.**
   Acceptance: the result is measured against a baseline and within the defined budget.

5. **Measure hit rate and quality.**
   Acceptance: the change is validated, unnecessary work is removed, and the owner confirms completion.

**Reference implementation.**

```ts
const key = `answer:${tenantId}:${hash(normalize(question))}:${modelVersion}`;
const cached = await redis.get(key);
if (cached) return JSON.parse(cached);

const answer = await generateAnswer(question);
await redis.set(key, JSON.stringify(answer), 'EX', 3600);
return answer;
```

### PR-102.4 Verification

<a id="pr-102-4-verification"></a>

Run each verification in a production-like environment and record the evidence. A verification that has not been run is an assumption, not a control.

- [ ] Ask the same question twice and confirm the cache is used.
- [ ] Confirm different tenants do not share answers.
- [ ] Check that changing the source invalidates the cache.

### PR-102.5 Test matrix

<a id="pr-102-5-test-matrix"></a>

| Test layer | What to test | Pass criterion |
| --- | --- | --- |
| Unit | Pure logic and edge cases for caching ai answers | Edge cases covered and deterministic |
| Integration | Caching AI Answers with a real dependency | Contract holds under normal and failure conditions |
| End to end | User-visible outcome of caching ai answers | Critical journey completes without error |
| Failure injection | Dependency or data failure during caching ai answers | Fails gracefully with a clear state |
| Load | Caching AI Answers under expected peak | Latency and error rate stay within budget |
| Security | Abuse and authorization cases for caching ai answers | No unauthorized access or injection |
| Accessibility | State and messaging affected by caching ai answers | Keyboard, screen reader, contrast pass |
| Recovery | Recovery after caching ai answers fails | Service or data restored within objective |

### PR-102.6 Operational detection

<a id="pr-102-6-operational-detection"></a>

Instrument the signals that would indicate this control is missing or degrading. Detection must be specific enough to act on, and alerts must link to a runbook.

- Users receive another tenant's answer
- Stale answer after source update
- Cache hit rate is low

For caching ai answers, the first signal is usually users receive another tenant's answer. Pair the signal with a threshold, an owner, and a response.

### PR-102.7 Rollout

<a id="pr-102-7-rollout"></a>

**Recommended approach.** Cache high-frequency, low-risk answers first.

| Stage | Audience | Purpose | Abort condition |
| --- | --- | --- | --- |
| 1. Shadow | Internal or synthetic traffic | Validate behavior without user impact | Unexpected errors or data drift |
| 2. Canary | 1-5% of traffic | Measure real impact with limited blast radius | Error rate or latency exceeds threshold |
| 3. Gradual | 25-50% of traffic | Confirm stability at scale | Sustained degradation or support spikes |
| 4. Full | All users | Realize the benefit | Rollback plan is ready and tested |

### PR-102.8 SLO and alerting

<a id="pr-102-8-slo-and-alerting"></a>

| Metric | Target | Alert threshold | Owner |
| --- | --- | --- | --- |
| Cache hit rate | Above 30% for repetitive workloads | Breach sustained for one window | AI engineer |

Set the measurement window for cache hit rate and define the exclusions before launch. Review the target quarterly as the product and its dependencies change.

### PR-102.9 Compliance mapping

<a id="pr-102-9-compliance-mapping"></a>

No direct regulatory mapping is claimed for this control. It still supports general security, reliability, and privacy obligations, and may be relevant to contractual commitments.

### PR-102.10 Anti-patterns

<a id="pr-102-10-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Treating the control as a one-time project | Controls decay as systems, threats, and dependencies change | Assign an owner and a quarterly review cadence |
| Assuming the control exists because it is documented | Documentation is not evidence of behavior | Verify in the production path with a test or command |
| Optimizing the metric instead of the outcome | The control looks green while the risk grows | Pair the metric with qualitative review |
| Skipping verification during a release rush | The risk is transferred to users and support | Make verification a non-negotiable release criterion |
| Owning the control by committee | Nobody has authority to act when the signal fires | Name one accountable owner and one backup |

### PR-102.11 Related controls

<a id="pr-102-11-related-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-092 | Production control | Token Costs |
| PR-016 | Production control | Caching |
| PR-099 | Production control | Hallucination Checks |

### PR-102.12 Reviewer questions

<a id="pr-102-12-reviewer-questions"></a>

- What user or business failure does caching ai answers prevent?
- How would we know within one hour that caching ai answers is missing or broken?
- Which role is accountable, and who is the backup?
- What is the first symptom in production?
- How does caching ai answers interact with the related controls?
- What evidence would convince you the control is working?

### PR-102.13 Definition of done

<a id="pr-102-13-definition-of-done"></a>

- [ ] The control is implemented in the production path, not only in staging.
- [ ] A verification command or test proves the behavior.
- [ ] Monitoring and alerting are live and linked to a runbook.
- [ ] The owner and backup are named.
- [ ] Documentation and compliance mapping are updated.
- [ ] The control has been exercised in a failure drill.

### PR-102.14 Documentation excerpt

<a id="pr-102-14-documentation-excerpt"></a>

```yaml
control:
  id: PR-102
  name: Caching AI Answers
  category: AI Application Development
  priority: P2
  owner: AI engineer
  effort: M
  slo: Cache hit rate: Above 30% for repetitive workloads
  review_cadence: quarterly
  evidence:
    - automated: pending
    - manual: pending
  related: PR-092, PR-016, PR-099
```

### PR-102.15 Worked failure story

<a id="pr-102-15-worked-failure-story"></a>

A team ships without caching ai answers. For weeks the gap is invisible. Then users receive another tenant's answer, and someone spends a day reconstructing what happened. The lesson is not that the team was careless; it is that caching ai answers was not a first-class requirement with an owner, a test, and a signal.

### PR-102.16 Ownership by role

<a id="pr-102-16-ownership-by-role"></a>

| Role | Responsibility for this control |
| --- | --- |
| Product manager | Includes the control in the definition of done and protects time for it. |
| Designer | Designs the user-facing state and copy that the control may trigger. |
| Engineer | Implements the control, tests it, and documents the failure behavior. |
| QA | Adds the control to the regression suite and verifies the failure path. |
| Security or SRE | Reviews the control, monitors its signal, and owns the incident response. |

### PR-102.17 Platform notes

<a id="pr-102-17-platform-notes"></a>

| Platform | Consideration |
| --- | --- |
| Web | Browser caching, service workers, and client-side state can change the control's behavior. |
| Mobile | OS lifecycle, background restrictions, and network variability require explicit handling. |
| AI products | Model behavior, token limits, and provider rate limits introduce additional failure modes. |

### PR-102.18 Audit evidence checklist

<a id="pr-102-18-audit-evidence-checklist"></a>

The following evidence must exist before the control can be considered complete.

- [ ] A written description of the control and the failure it prevents.
- [ ] A reference implementation or configuration snippet in the repository.
- [ ] An automated test or verification command that passes in CI.
- [ ] A test result from a failure-injection exercise.
- [ ] A monitoring dashboard or alert linked to a runbook.
- [ ] A named owner and backup.
- [ ] A record of the most recent review.
- [ ] A documented rollback or recovery path.

### PR-102.19 Maturity model

<a id="pr-102-19-maturity-model"></a>

| Level | Description | Evidence |
| --- | --- | --- |
| 1. Ad hoc | The control is applied inconsistently and depends on individual memory. | No owner, no test, no record. |
| 2. Defined | The control is documented and owned but not automated. | Runbook and owner exist. |
| 3. Managed | The control is automated and measured. | CI check and dashboard exist. |
| 4. Optimized | The control is continuously improved based on evidence. | Regular review and measured outcomes. |

Most controls should reach level 3 before launch. Level 4 is appropriate for controls that carry high risk or high operational cost. Do not claim a level without evidence.

### PR-102.20 Implementation variants

<a id="pr-102-20-implementation-variants"></a>

| Variant | When to use it | Trade-off |
| --- | --- | --- |
| Managed service | The team lacks capacity or the control is not differentiating. | Less control and potential vendor lock-in. |
| In-house implementation | The control is core to the product or must be customized. | Higher maintenance and expertise cost. |
| Hybrid | A managed service handles the base and custom logic handles the edge cases. | Integration complexity and shared responsibility. |
| No-op with risk acceptance | The risk is low and the cost is high. | Documented acceptance with a review date. |

### PR-102.21 Common questions

<a id="pr-102-21-common-questions"></a>

**Does this apply to a small team?** Yes, but the implementation can be lighter. A small team can use managed services and simple checks, but it cannot skip the control entirely if the risk is material.

**What is the cheapest acceptable implementation?** Start with the smallest change that removes the catastrophic failure mode. For caching ai answers, that means passing the verification "Ask the same question twice and confirm the cache is used." and assigning an owner.

**How do we know it is working?** The signal defined in the SLO and alerting section must be observed in normal operation, not only in a test. If the signal never fires, the control may be missing or the instrumentation may be broken.

**What happens if we skip it?** Users receive another tenant's answer. The cost is usually paid later, with interest, and often by users rather than by the team.

### PR-102.22 Rollback and recovery

<a id="pr-102-22-rollback-and-recovery"></a>

Every control must be reversible or have a recovery path. A control that cannot be disabled during an incident becomes a liability. Define how to turn it off, what state is preserved, and how to verify that the system is healthy after the change.

- Identify the feature flag or configuration that disables the control.
- Confirm that disabling it does not create a security or data risk.
- Document the expected user-facing behavior during rollback.
- Test the rollback in staging.
- Define the conditions for re-enabling it.

### PR-102.23 Metrics interpretation

<a id="pr-102-23-metrics-interpretation"></a>

| Signal | Healthy interpretation | Unhealthy interpretation |
| --- | --- | --- |
| Control coverage | The control is present in every environment and path. | The control exists only in one environment or is bypassed by a client. |
| Verification pass rate | Automated verification passes consistently. | Verification is manual, flaky, or skipped. |
| Incident correlation | Failures in this area are rare and understood. | The same failure recurs or is discovered by users. |
| Recovery time | Failures are contained and recovered within the objective. | Recovery requires improvisation and exceeds the objective. |
| Owner engagement | The owner reviews the control and acts on signals. | The owner is unaware or the signal is ignored. |

### PR-102.24 Teaching note

<a id="pr-102-24-teaching-note"></a>

When teaching this control, start with the failure story rather than the implementation. Ask the team to describe the last time they saw the symptom, then work backward to the cause and the control. The lesson is not the snippet; it is the habit of connecting a symptom to a system condition and a verifiable fix.

### PR-102.25 Documentation links

<a id="pr-102-25-documentation-links"></a>

Link the control to its implementation, test, dashboard, and runbook. A control with no links is difficult to audit and easy to lose during reorganization.

```yaml
links:
  implementation: https://github.com/org/repo/blob/main/src/controls/pr-102.ts
  test: https://github.com/org/repo/blob/main/tests/pr-102.test.ts
  dashboard: https://grafana.example.com/d/pr-102
  runbook: https://runbooks.example.com/pr-102
```

### PR-102.26 Maintenance

<a id="pr-102-26-maintenance"></a>

- Review the control quarterly against new threats and architectural changes.
- Re-run the verification after dependency upgrades.
- Update the runbook whenever the failure mode changes.
- Retire alerts that no longer lead to action.
- Re-test the rollback or recovery path after every major migration.

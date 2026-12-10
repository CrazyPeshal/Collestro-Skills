# Volume 2 - UX Laws and Perceptual Principles (Part 6 of 7)

## LAW-31 - Anchoring and Adjustment

<a id="law-31"></a>

| Field | Value |
| --- | --- |
| ID | LAW-31 |
| Also known as | Anchoring effect; focalism |
| Domain | Judgment and bias |
| Origin | Amos Tversky and Daniel Kahneman, judgment under uncertainty (1974) |
| Evidence tier | A |
| Primary tags | choice, trust, payments, content |
| Order in volume | 31 of 40 |

> **At a glance**
>
> People rely heavily on the first piece of information they receive, and subsequent judgments are adjusted insufficiently from that anchor.

### LAW-31.1 Definition and statement

<a id="law-31-1-definition-and-statement"></a>

People rely heavily on the first piece of information they receive, and subsequent judgments are adjusted insufficiently from that anchor.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-31.2 Origin and intellectual lineage

<a id="law-31-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Amos Tversky and Daniel Kahneman, judgment under uncertainty |
| Year introduced | 1974 |
| Field | Judgment and bias |
| Evidence tier | A - Extensively replicated, though some effects are smaller in real-world settings. Strong for numeric estimation and price perception. |

### LAW-31.3 Mechanism

<a id="law-31-3-mechanism"></a>

An anchor provides a starting point for estimation. Even when the anchor is arbitrary or irrelevant, it shifts subsequent judgments because adjustment from it is typically insufficient.

Interfaces create anchors constantly: the first price shown, the first option in a list, the original price before a discount, the suggested tip, and the default plan. These anchors shape perceived value before the user has evaluated the alternatives.

Anchoring is not inherently deceptive. It becomes manipulative when the anchor is fabricated, irrelevant, or designed to make a bad option look reasonable.

### LAW-31.4 Formal model

<a id="law-31-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-31.5 Evidence status and limitations

<a id="law-31-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Extensively replicated, though some effects are smaller in real-world settings. Strong for numeric estimation and price perception.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-31.6 Design rules

<a id="law-31-6-design-rules"></a>

1. **Choose the first number deliberately.**
   The first figure frames every subsequent comparison.

2. **Show a fair reference price, not a fabricated one.**
   Fake anchors are deceptive and often illegal.

3. **Order options so the recommended one is framed sensibly.**
   Position and sequence interact with anchoring.

4. **Present totals, not only monthly equivalents.**
   Monthly framing can obscure annual commitment.

5. **Give users a neutral basis for comparison.**
   Independent benchmarks reduce anchor dependence.

6. **Disclose the basis of any reference price.**
   Transparency preserves trust.

### LAW-31.7 Anti-patterns

<a id="law-31-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Fake crossed-out prices. | Deceptive anchoring damages trust and may violate consumer law. | Use real historical prices or remove the comparison. |
| Leading with the most expensive plan to make others look cheap. | Manipulative framing. | Lead with the recommended plan and explain why. |
| Suggested tip percentages that anchor excessively high. | Users feel pressured. | Offer a neutral default and allow custom amounts. |
| Hiding the annual total until checkout. | Users feel misled. | Show both monthly and total pricing upfront. |

### LAW-31.8 Application by surface

<a id="law-31-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Pricing tables with clear anchors and totals. |
| Mobile | Compact price displays with expandable details. |
| AI assistant | Presenting options without leading the user to a predetermined answer. |
| Enterprise B2B | Contract terms with transparent baselines. |
| Marketing site | Value framing that is honest and verifiable. |

### LAW-31.9 Implementation playbook

<a id="law-31-9-implementation-playbook"></a>

1. List every number a user sees and the order in which they see it.

2. Identify which number is the anchor.

3. Verify that the anchor is real and relevant.

4. Add a neutral comparison where possible.

5. Test whether the anchor changes comprehension or only preference.

6. Review with legal and ethics for pricing claims.

### LAW-31.10 Measurement

<a id="law-31-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-04 | Conversion with different anchor orders. |
| M-09 | Perceived fairness. |
| M-25 | Complaints about pricing clarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-31.11 Validation protocol

<a id="law-31-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Price comprehension test | Users understand the total cost. |
| Anchor order test | Changing order does not create misleading impressions. |
| Fairness test | Users judge the offer as fair. |
| Disclosure test | All reference prices are substantiated. |

### LAW-31.12 Edge cases and failure modes

<a id="law-31-12-edge-cases-and-failure-modes"></a>

- Anchors can help users make sense of unfamiliar domains.

- Expert users may resist anchors.

- Regulated industries constrain pricing framing.

- Cultural norms affect price sensitivity.

### LAW-31.13 Cross-references

<a id="law-31-13-cross-references"></a>

#### Related laws

<a id="related-laws-30"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-03 | Law | Hick's Law |
| LAW-32 | Law | Loss Aversion |
| LAW-33 | Law | Social Proof |

#### Related UI states

<a id="related-ui-states-30"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-07 | UI state | Success State |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-39 | UI state | Read-Only Mode |
| STATE-44 | UI state | Storage Limit Reached |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-18 | UI state | Timeout State |

#### Related production controls

<a id="related-production-controls-30"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-077 | Production control | Stripe Webhooks |
| PR-081 | Production control | Sales Tax and VAT |
| PR-099 | Production control | Hallucination Checks |
| PR-082 | Production control | Invoices |
| PR-079 | Production control | Refunds |
| PR-080 | Production control | Proration |

### LAW-31.14 Facilitation prompts

<a id="law-31-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the first number the user sees?
- Is our reference price real and relevant?
- Does the anchor clarify or distort?
- Do users understand the total cost?

### LAW-31.15 Common misapplications

<a id="law-31-15-common-misapplications"></a>

- Fabricating anchors to inflate perceived value.
- Using monthly framing to hide annual cost.
- Anchoring on irrelevant extremes.

### LAW-31.16 Reviewer checklist

<a id="law-31-16-reviewer-checklist"></a>

- [ ] The first number is chosen deliberately.
- [ ] Reference prices are substantiated.
- [ ] Total cost is visible.
- [ ] Neutral comparison is available.
- [ ] Pricing claims are legally reviewed.

### LAW-31.17 Workshop exercise

<a id="law-31-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-31.18 Documentation excerpt

<a id="law-31-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Anchoring and Adjustment

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Anchoring and Adjustment by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-31.19 Study questions

<a id="law-31-19-study-questions"></a>

- State Anchoring and Adjustment in one sentence without using the word usability.
- Describe a real interface where Anchoring and Adjustment is violated and the user pays the cost.
- What is the strongest evidence for Anchoring and Adjustment, and what is its main limitation?
- How would you measure whether applying Anchoring and Adjustment worked?
- When would it be correct to ignore Anchoring and Adjustment?
- Which of your current screens is most exposed to this principle?

### LAW-31.20 Anti-pattern deep dive

<a id="law-31-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Fake crossed-out prices.** Deceptive anchoring damages trust and may violate consumer law. The corrective action is: Use real historical prices or remove the comparison.

**Leading with the most expensive plan to make others look cheap.** Manipulative framing. The corrective action is: Lead with the recommended plan and explain why.

**Suggested tip percentages that anchor excessively high.** Users feel pressured. The corrective action is: Offer a neutral default and allow custom amounts.

**Hiding the annual total until checkout.** Users feel misled. The corrective action is: Show both monthly and total pricing upfront.

### LAW-31.21 Design critique script

<a id="law-31-21-design-critique-script"></a>

Use this script in a forty-five minute critique. The goal is to surface disagreement with evidence, not to reach consensus quickly.

1. **Restate the user and the job**
   Confirm that everyone agrees on who the user is and what they are trying to do.

2. **Walk the flow without explaining**
   Let the design speak for itself. Note where observers hesitate or ask questions.

3. **Apply this law**
   Ask specifically how the design supports or violates the principle.

4. **Invite evidence**
   Ask what research, metric, or observation supports each claim.

5. **Separate preference from problem**
   Label each observation as preference, hypothesis, or evidence.

6. **Choose one change and one measure**
   End with a specific next step and the metric that will show whether it worked.

### LAW-31.22 Research evidence summary

<a id="law-31-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Extensively replicated, though some effects are smaller in real-world settings. Strong for numeric estimation and price perception. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-31.23 Teaching plan

<a id="law-31-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-31.24 Cross-domain examples

<a id="law-31-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-31.25 Measurement interpretation

<a id="law-31-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-32 - Loss Aversion

<a id="law-32"></a>

| Field | Value |
| --- | --- |
| ID | LAW-32 |
| Also known as | Prospect theory; endowment effect |
| Domain | Judgment and bias |
| Origin | Daniel Kahneman and Amos Tversky, prospect theory (1979) |
| Evidence tier | A |
| Primary tags | choice, trust, payments, safety |
| Order in volume | 32 of 40 |

> **At a glance**
>
> Losses feel roughly twice as painful as equivalent gains feel pleasurable, so people act to avoid losses more strongly than to obtain gains.

### LAW-32.1 Definition and statement

<a id="law-32-1-definition-and-statement"></a>

Losses feel roughly twice as painful as equivalent gains feel pleasurable, so people act to avoid losses more strongly than to obtain gains.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-32.2 Origin and intellectual lineage

<a id="law-32-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Daniel Kahneman and Amos Tversky, prospect theory |
| Year introduced | 1979 |
| Field | Judgment and bias |
| Evidence tier | A - Core finding of prospect theory with extensive replication. Effect size varies by domain, magnitude, and individual differences. |

### LAW-32.3 Mechanism

<a id="law-32-3-mechanism"></a>

Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

Interfaces encounter loss aversion in trials, deletions, plan downgrades, and data export. Users overvalue what they already have and resist losing access, even when the alternative is objectively better.

The effect is powerful and ethically sensitive. Framing a feature as a loss if not adopted can manipulate users into unnecessary purchases or commitments.

### LAW-32.4 Formal model

<a id="law-32-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-32.5 Evidence status and limitations

<a id="law-32-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Core finding of prospect theory with extensive replication. Effect size varies by domain, magnitude, and individual differences.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-32.6 Design rules

<a id="law-32-6-design-rules"></a>

1. **Frame changes in terms of real gains, not only losses.**
   Gain framing avoids unnecessary pressure.

2. **Make trials end with a clear summary of what was created.**
   Users can decide based on actual value.

3. **Avoid threatening language for non-critical upgrades.**
   Fear-based upsells damage trust.

4. **Provide export and deletion paths.**
   Data portability reduces endowment anxiety.

5. **Show the current state clearly before a change.**
   Reference points shape the decision.

6. **Audit downgrades and cancellations for friction.**
   Dark patterns exploit loss aversion.

### LAW-32.7 Anti-patterns

<a id="law-32-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| 'You will lose everything' warnings for a downgraded plan. | Coercive and often misleading. | State exactly what changes and what is preserved. |
| Hard-to-find cancel buttons. | Users feel trapped. | Make cancellation as easy as signup. |
| Countdown timers that expire artificially. | False urgency. | Use real deadlines only. |
| Deleting user content immediately on downgrade. | Punitive and trust-destroying. | Provide read-only access and export. |

### LAW-32.8 Application by surface

<a id="law-32-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Clear before-and-after comparisons for plan changes. |
| Mobile | Simple cancellation flows with saved-data summaries. |
| AI assistant | Explaining what changes when a feature is disabled. |
| Enterprise B2B | Contract renewal and seat reduction with transparent impact. |
| Marketing site | Value framing without fear. |

### LAW-32.9 Implementation playbook

<a id="law-32-9-implementation-playbook"></a>

1. Audit all loss-framed copy.

2. Ensure the loss is real and specific.

3. Offer an export or grace period.

4. Simplify cancellation.

5. Test comprehension of what changes.

6. Review with ethics and legal.

### LAW-32.10 Measurement

<a id="law-32-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-07 | Churn and downgrade rates. |
| M-25 | Complaints about cancellation. |
| M-09 | Perceived fairness. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-32.11 Validation protocol

<a id="law-32-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Comprehension test | Users understand exactly what they will lose. |
| Cancellation test | Users can cancel without obstruction. |
| Fairness test | Users do not feel coerced. |
| Export test | Users can retrieve their data. |

### LAW-32.12 Edge cases and failure modes

<a id="law-32-12-edge-cases-and-failure-modes"></a>

- Loss framing can be appropriate when the loss is real and consequential.

- Cultural differences affect loss sensitivity.

- Repeated exposure to loss framing reduces its effect.

- B2B procurement may respond to different reference points.

### LAW-32.13 Cross-references

<a id="law-32-13-cross-references"></a>

#### Related laws

<a id="related-laws-31"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-33 | Law | Social Proof |
| STATE-10 | UI state | Warning State |
| STATE-40 | UI state | Deprecation & Sunset Notice |

#### Related UI states

<a id="related-ui-states-31"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-10 | UI state | Warning State |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-39 | UI state | Read-Only Mode |
| STATE-07 | UI state | Success State |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-44 | UI state | Storage Limit Reached |

#### Related production controls

<a id="related-production-controls-31"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-099 | Production control | Hallucination Checks |
| PR-077 | Production control | Stripe Webhooks |
| PR-081 | Production control | Sales Tax and VAT |
| PR-079 | Production control | Refunds |
| PR-080 | Production control | Proration |
| PR-008 | Production control | Transactions |

### LAW-32.14 Facilitation prompts

<a id="law-32-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?
- Does our copy respect the user's autonomy?

### LAW-32.15 Common misapplications

<a id="law-32-15-common-misapplications"></a>

- Threatening users with data loss to force upgrades.
- Hiding cancellation paths.
- Creating false scarcity.

### LAW-32.16 Reviewer checklist

<a id="law-32-16-reviewer-checklist"></a>

- [ ] Loss framing is accurate.
- [ ] Export and grace periods exist.
- [ ] Cancellation is unobstructed.
- [ ] Copy is reviewed for coercion.
- [ ] Downgrade impact is explicit.

### LAW-32.17 Workshop exercise

<a id="law-32-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-32.18 Documentation excerpt

<a id="law-32-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Loss Aversion

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Loss Aversion by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-32.19 Study questions

<a id="law-32-19-study-questions"></a>

- State Loss Aversion in one sentence without using the word usability.
- Describe a real interface where Loss Aversion is violated and the user pays the cost.
- What is the strongest evidence for Loss Aversion, and what is its main limitation?
- How would you measure whether applying Loss Aversion worked?
- When would it be correct to ignore Loss Aversion?
- Which of your current screens is most exposed to this principle?

### LAW-32.20 Anti-pattern deep dive

<a id="law-32-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**'You will lose everything' warnings for a downgraded plan.** Coercive and often misleading. The corrective action is: State exactly what changes and what is preserved.

**Hard-to-find cancel buttons.** Users feel trapped. The corrective action is: Make cancellation as easy as signup.

**Countdown timers that expire artificially.** False urgency. The corrective action is: Use real deadlines only.

**Deleting user content immediately on downgrade.** Punitive and trust-destroying. The corrective action is: Provide read-only access and export.

### LAW-32.21 Design critique script

<a id="law-32-21-design-critique-script"></a>

Use this script in a forty-five minute critique. The goal is to surface disagreement with evidence, not to reach consensus quickly.

1. **Restate the user and the job**
   Confirm that everyone agrees on who the user is and what they are trying to do.

2. **Walk the flow without explaining**
   Let the design speak for itself. Note where observers hesitate or ask questions.

3. **Apply this law**
   Ask specifically how the design supports or violates the principle.

4. **Invite evidence**
   Ask what research, metric, or observation supports each claim.

5. **Separate preference from problem**
   Label each observation as preference, hypothesis, or evidence.

6. **Choose one change and one measure**
   End with a specific next step and the metric that will show whether it worked.

### LAW-32.22 Research evidence summary

<a id="law-32-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Core finding of prospect theory with extensive replication. Effect size varies by domain, magnitude, and individual differences. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-32.23 Teaching plan

<a id="law-32-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-32.24 Cross-domain examples

<a id="law-32-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-32.25 Measurement interpretation

<a id="law-32-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-33 - Social Proof

<a id="law-33"></a>

| Field | Value |
| --- | --- |
| ID | LAW-33 |
| Also known as | Conformity; informational social influence |
| Domain | Judgment and bias |
| Origin | Muzafer Sherif and Solomon Asch, conformity research (1935) |
| Evidence tier | A |
| Primary tags | trust, choice, growth, content |
| Order in volume | 33 of 40 |

> **At a glance**
>
> People look to the behavior of others to decide what is correct, especially in ambiguous situations.

### LAW-33.1 Definition and statement

<a id="law-33-1-definition-and-statement"></a>

People look to the behavior of others to decide what is correct, especially in ambiguous situations.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-33.2 Origin and intellectual lineage

<a id="law-33-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Muzafer Sherif and Solomon Asch, conformity research |
| Year introduced | 1935 |
| Field | Judgment and bias |
| Evidence tier | A - Extensively replicated in social psychology. Effects are strongest under ambiguity and perceived similarity. |

### LAW-33.3 Mechanism

<a id="law-33-3-mechanism"></a>

Uncertainty makes other people's behavior informative. If many users choose a restaurant, the crowd provides evidence about quality. If experts endorse a product, their expertise provides a shortcut for judgment.

Social proof works through similarity, numbers, and authority. Testimonials from similar users are more persuasive than generic claims; large numbers signal popularity; expert endorsement signals competence.

The effect is easily fabricated and easily overused. Fake testimonials, inflated user counts, and irrelevant endorsements undermine trust and may violate advertising law.

### LAW-33.4 Formal model

<a id="law-33-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-33.5 Evidence status and limitations

<a id="law-33-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Extensively replicated in social psychology. Effects are strongest under ambiguity and perceived similarity.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-33.6 Design rules

<a id="law-33-6-design-rules"></a>

1. **Use real, verifiable social proof.**
   Fabricated proof is deception and often illegal.

2. **Match proof to the audience.**
   Similarity drives influence.

3. **Show specific numbers rather than vague claims.**
   '12,400 teams' is more credible than 'thousands'.

4. **Use expert endorsement only when relevant.**
   Irrelevant authority misleads.

5. **Place proof near the decision point.**
   Distant proof has less effect.

6. **Refresh proof regularly.**
   Stale logos and outdated counts reduce credibility.

### LAW-33.7 Anti-patterns

<a id="law-33-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Fake testimonials or stock-photo customers. | Deceptive and damaging when discovered. | Use real customers with permission. |
| Inflated user counts. | Misleading. | Report accurately and define the metric. |
| Celebrity endorsements without relevance. | Authority without expertise misleads. | Use domain experts. |
| Logos of customers who did not consent. | Legal and reputational risk. | Obtain written permission. |

### LAW-33.8 Application by surface

<a id="law-33-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Case studies, customer logos, and review scores. |
| Mobile | Ratings and recent activity. |
| AI assistant | Usage signals without fabricated claims. |
| Enterprise B2B | Reference customers and security certifications. |
| Marketing site | Testimonials with names, roles, and companies. |

### LAW-33.9 Implementation playbook

<a id="law-33-9-implementation-playbook"></a>

1. Audit all social proof for authenticity.

2. Obtain consent for customer names and logos.

3. Match proof to target segments.

4. Place proof at the decision point.

5. Refresh quarterly.

6. Review claims with legal.

### LAW-33.10 Measurement

<a id="law-33-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-04 | Conversion with and without proof. |
| M-09 | Perceived trust. |
| M-25 | Questions about credibility. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-33.11 Validation protocol

<a id="law-33-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Authenticity audit | Every claim is substantiated. |
| Relevance test | Proof matches the audience. |
| Placement test | Proof is visible at the decision point. |
| Comprehension test | Users understand what the proof means. |

### LAW-33.12 Edge cases and failure modes

<a id="law-33-12-edge-cases-and-failure-modes"></a>

- B2B buying groups respond to peer proof more than consumer testimonials.

- Cultural differences affect conformity.

- Negative reviews can increase credibility when balanced.

- Overexposure reduces effect.

### LAW-33.13 Cross-references

<a id="law-33-13-cross-references"></a>

#### Related laws

<a id="related-laws-32"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-06 | Law | Peak-End Rule |
| LAW-31 | Law | Anchoring and Adjustment |
| LAW-32 | Law | Loss Aversion |

#### Related UI states

<a id="related-ui-states-32"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-24 | UI state | First-Time User |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-07 | UI state | Success State |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-01 | UI state | Empty State |
| STATE-34 | UI state | Accessibility State |

#### Related production controls

<a id="related-production-controls-32"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-099 | Production control | Hallucination Checks |
| PR-077 | Production control | Stripe Webhooks |
| PR-081 | Production control | Sales Tax and VAT |
| PR-090 | Production control | SEO Basics |
| PR-078 | Production control | Failed Payments |
| PR-088 | Production control | Analytics |

### LAW-33.14 Facilitation prompts

<a id="law-33-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Is our social proof real and verifiable?
- Does it match the audience?
- Where in the funnel does it appear?
- What claims need legal review?

### LAW-33.15 Common misapplications

<a id="law-33-15-common-misapplications"></a>

- Fabricating testimonials or user counts.
- Using authority figures outside their expertise.
- Overloading the page with proof until it loses meaning.

### LAW-33.16 Reviewer checklist

<a id="law-33-16-reviewer-checklist"></a>

- [ ] Proof is authentic.
- [ ] Consent is documented.
- [ ] Proof matches the audience.
- [ ] Proof appears at the decision point.
- [ ] Claims are legally reviewed.

### LAW-33.17 Workshop exercise

<a id="law-33-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-33.18 Documentation excerpt

<a id="law-33-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Social Proof

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Social Proof by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-33.19 Study questions

<a id="law-33-19-study-questions"></a>

- State Social Proof in one sentence without using the word usability.
- Describe a real interface where Social Proof is violated and the user pays the cost.
- What is the strongest evidence for Social Proof, and what is its main limitation?
- How would you measure whether applying Social Proof worked?
- When would it be correct to ignore Social Proof?
- Which of your current screens is most exposed to this principle?

### LAW-33.20 Anti-pattern deep dive

<a id="law-33-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Fake testimonials or stock-photo customers.** Deceptive and damaging when discovered. The corrective action is: Use real customers with permission.

**Inflated user counts.** Misleading. The corrective action is: Report accurately and define the metric.

**Celebrity endorsements without relevance.** Authority without expertise misleads. The corrective action is: Use domain experts.

**Logos of customers who did not consent.** Legal and reputational risk. The corrective action is: Obtain written permission.

### LAW-33.21 Design critique script

<a id="law-33-21-design-critique-script"></a>

Use this script in a forty-five minute critique. The goal is to surface disagreement with evidence, not to reach consensus quickly.

1. **Restate the user and the job**
   Confirm that everyone agrees on who the user is and what they are trying to do.

2. **Walk the flow without explaining**
   Let the design speak for itself. Note where observers hesitate or ask questions.

3. **Apply this law**
   Ask specifically how the design supports or violates the principle.

4. **Invite evidence**
   Ask what research, metric, or observation supports each claim.

5. **Separate preference from problem**
   Label each observation as preference, hypothesis, or evidence.

6. **Choose one change and one measure**
   End with a specific next step and the metric that will show whether it worked.

### LAW-33.22 Research evidence summary

<a id="law-33-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Extensively replicated in social psychology. Effects are strongest under ambiguity and perceived similarity. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-33.23 Teaching plan

<a id="law-33-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-33.24 Cross-domain examples

<a id="law-33-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-33.25 Measurement interpretation

<a id="law-33-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-34 - Goodhart's Law

<a id="law-34"></a>

| Field | Value |
| --- | --- |
| ID | LAW-34 |
| Also known as | Metric gaming; measure-target divergence |
| Domain | Measurement and change |
| Origin | Charles Goodhart, monetary policy; popularized by Marilyn Strathern (1975) |
| Evidence tier | B |
| Primary tags | process, experiment, growth, performance |
| Order in volume | 34 of 40 |

> **At a glance**
>
> When a measure becomes a target, it ceases to be a good measure.

### LAW-34.1 Definition and statement

<a id="law-34-1-definition-and-statement"></a>

When a measure becomes a target, it ceases to be a good measure.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-34.2 Origin and intellectual lineage

<a id="law-34-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Charles Goodhart, monetary policy; popularized by Marilyn Strathern |
| Year introduced | 1975 |
| Field | Measurement and change |
| Evidence tier | B - Strong theoretical and empirical support across economics, education, and software. The magnitude depends on incentive strength and measurement distance. |

### LAW-34.3 Mechanism

<a id="law-34-3-mechanism"></a>

Optimizing a proxy changes behavior in ways that improve the proxy without improving the underlying outcome. Teams focus on the metric they are measured on, and the gap between metric and meaning widens.

Products are full of proxy metrics: engagement, time on site, signups, ticket closure, test coverage. Each can be improved without improving user value, sometimes at its expense.

The defense is a balanced set of metrics, guardrails for harm, and periodic qualitative review to check whether the number still means what it is assumed to mean.

### LAW-34.4 Formal model

<a id="law-34-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-34.5 Evidence status and limitations

<a id="law-34-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Strong theoretical and empirical support across economics, education, and software. The magnitude depends on incentive strength and measurement distance.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-34.6 Design rules

<a id="law-34-6-design-rules"></a>

1. **Pair every target metric with a quality guardrail.**
   Speed paired with satisfaction; volume paired with outcome.

2. **Measure outcomes, not only activity.**
   Activity is a proxy for value.

3. **Review metrics qualitatively.**
   Numbers hide the mechanism.

4. **Avoid incentives tied to a single metric.**
   Single metrics invite gaming.

5. **Change metrics when behavior changes.**
   Stale metrics measure the old system.

6. **Ask what the metric rewards.**
   If it rewards harm, redesign it.

### LAW-34.7 Anti-patterns

<a id="law-34-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Optimizing time on site. | It rewards confusion and addiction. | Measure task success and satisfaction. |
| Rewarding ticket closure speed alone. | Quality drops. | Pair with resolution quality. |
| Chasing signup volume. | Low-quality signups inflate the number. | Pair with activation and retention. |
| Measuring test coverage percentage. | Tests can be written to inflate coverage without verifying behavior. | Pair with mutation testing and defect escape rate. |

### LAW-34.8 Application by surface

<a id="law-34-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Analytics reviewed alongside session recordings. |
| Mobile | Retention paired with uninstall and satisfaction data. |
| AI assistant | Output quality measured by evaluation, not only by volume. |
| Enterprise B2B | Outcome metrics paired with adoption depth. |
| Marketing site | Qualified conversion rather than raw clicks. |

### LAW-34.9 Implementation playbook

<a id="law-34-9-implementation-playbook"></a>

1. List every target metric and the behavior it rewards.

2. Identify perverse incentives.

3. Add guardrail metrics.

4. Review qualitative evidence quarterly.

5. Retire stale metrics.

6. Communicate changes to the team.

### LAW-34.10 Measurement

<a id="law-34-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-04 | Qualified conversion paired with retention. |
| M-25 | Support quality paired with resolution. |
| M-06 | Retention as a guardrail for engagement. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-34.11 Validation protocol

<a id="law-34-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Incentive review | Teams can describe what the metric rewards. |
| Gaming audit | Identify ways to improve the metric without improving value. |
| Guardrail test | Harm is detected. |
| Outcome review | Metric movement matches user outcomes. |

### LAW-34.12 Edge cases and failure modes

<a id="law-34-12-edge-cases-and-failure-modes"></a>

- Some metrics are genuinely aligned and hard to game.

- Small teams may not have enough data for sophisticated measurement.

- Regulated metrics may be mandated.

- Qualitative review is subject to bias too.

### LAW-34.13 Cross-references

<a id="law-34-13-cross-references"></a>

#### Related laws

<a id="related-laws-33"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-14 | Law | Pareto Principle |
| LAW-39 | Law | Hofstadter's Law |
| LAW-38 | Law | Brooks's Law |

#### Related UI states

<a id="related-ui-states-33"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-24 | UI state | First-Time User |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-23 | UI state | Maintenance State |
| STATE-35 | UI state | Update Required |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-02 | UI state | Loading State |

#### Related production controls

<a id="related-production-controls-33"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-066 | Production control | CI/CD |
| PR-035 | Production control | Structured Logs |
| PR-043 | Production control | Feature Flags |
| PR-098 | Production control | Evals |
| PR-078 | Production control | Failed Payments |

### LAW-34.14 Facilitation prompts

<a id="law-34-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What behavior does this metric actually reward?
- How could we improve the number without improving the product?
- What guardrail should accompany it?
- When did we last validate that the metric still means what we think?

### LAW-34.15 Common misapplications

<a id="law-34-15-common-misapplications"></a>

- Abandoning measurement because metrics can be gamed.
- Using the law to resist accountability.
- Adding so many metrics that no one knows what matters.

### LAW-34.16 Reviewer checklist

<a id="law-34-16-reviewer-checklist"></a>

- [ ] Every target has a guardrail.
- [ ] Metrics are reviewed qualitatively.
- [ ] Perverse incentives are identified.
- [ ] Stale metrics are retired.
- [ ] Teams understand the metrics.

### LAW-34.17 Workshop exercise

<a id="law-34-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-34.18 Documentation excerpt

<a id="law-34-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Goodhart's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Goodhart's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-34.19 Study questions

<a id="law-34-19-study-questions"></a>

- State Goodhart's Law in one sentence without using the word usability.
- Describe a real interface where Goodhart's Law is violated and the user pays the cost.
- What is the strongest evidence for Goodhart's Law, and what is its main limitation?
- How would you measure whether applying Goodhart's Law worked?
- When would it be correct to ignore Goodhart's Law?
- Which of your current screens is most exposed to this principle?

### LAW-34.20 Anti-pattern deep dive

<a id="law-34-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Optimizing time on site.** It rewards confusion and addiction. The corrective action is: Measure task success and satisfaction.

**Rewarding ticket closure speed alone.** Quality drops. The corrective action is: Pair with resolution quality.

**Chasing signup volume.** Low-quality signups inflate the number. The corrective action is: Pair with activation and retention.

**Measuring test coverage percentage.** Tests can be written to inflate coverage without verifying behavior. The corrective action is: Pair with mutation testing and defect escape rate.

### LAW-34.21 Design critique script

<a id="law-34-21-design-critique-script"></a>

Use this script in a forty-five minute critique. The goal is to surface disagreement with evidence, not to reach consensus quickly.

1. **Restate the user and the job**
   Confirm that everyone agrees on who the user is and what they are trying to do.

2. **Walk the flow without explaining**
   Let the design speak for itself. Note where observers hesitate or ask questions.

3. **Apply this law**
   Ask specifically how the design supports or violates the principle.

4. **Invite evidence**
   Ask what research, metric, or observation supports each claim.

5. **Separate preference from problem**
   Label each observation as preference, hypothesis, or evidence.

6. **Choose one change and one measure**
   End with a specific next step and the metric that will show whether it worked.

### LAW-34.22 Research evidence summary

<a id="law-34-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Strong theoretical and empirical support across economics, education, and software. The magnitude depends on incentive strength and measurement distance. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-34.23 Teaching plan

<a id="law-34-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-34.24 Cross-domain examples

<a id="law-34-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-34.25 Measurement interpretation

<a id="law-34-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-35 - Hyrum's Law

<a id="law-35"></a>

| Field | Value |
| --- | --- |
| ID | LAW-35 |
| Also known as | Observable behavior becomes dependency |
| Domain | Measurement and change |
| Origin | Hyrum Wright, software engineering folklore (2009) |
| Evidence tier | C |
| Primary tags | process, data, performance, ai |
| Order in volume | 35 of 40 |

> **At a glance**
>
> With enough users, it does not matter what your contract says: all observable behaviors of your system will be depended on by somebody.

### LAW-35.1 Definition and statement

<a id="law-35-1-definition-and-statement"></a>

With enough users, it does not matter what your contract says: all observable behaviors of your system will be depended on by somebody.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-35.2 Origin and intellectual lineage

<a id="law-35-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Hyrum Wright, software engineering folklore |
| Year introduced | 2009 |
| Field | Measurement and change |
| Evidence tier | C - A widely observed engineering pattern, not an empirical law. Its practical value is in change management and API design. |

### LAW-35.3 Mechanism

<a id="law-35-3-mechanism"></a>

Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

This is why removing a technically undocumented behavior can break customers, and why API versioning, deprecation windows, and change communication matter. The contract is not the interface; the observable surface is.

The law applies to UI as well as APIs. Users build habits around pixel positions, animation timing, and error text. Changes that are invisible to the design team can be disruptive to users.

### LAW-35.4 Formal model

<a id="law-35-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-35.5 Evidence status and limitations

<a id="law-35-5-evidence-status-and-limitations"></a>

**Evidence tier: C.** A widely observed engineering pattern, not an empirical law. Its practical value is in change management and API design.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-35.6 Design rules

<a id="law-35-6-design-rules"></a>

1. **Treat observable behavior as contract.**
   If users can see it, someone depends on it.

2. **Version APIs and provide deprecation windows.**
   Breaking changes need migration paths.

3. **Document error shapes and response ordering.**
   Undocumented details become dependencies.

4. **Communicate changes early.**
   Silent changes are the most damaging.

5. **Monitor for unexpected usage patterns.**
   They reveal hidden dependencies.

6. **Use feature flags for risky changes.**
   Limit blast radius.

### LAW-35.7 Anti-patterns

<a id="law-35-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Breaking changes without a deprecation window. | Customers break without warning. | Version and communicate. |
| Relying on undocumented behavior internally. | Internal teams become the hardest customers to migrate. | Document the contract. |
| Silent UI rearrangement. | Users lose muscle memory. | Communicate and provide a transition. |
| Removing error text that users rely on. | Support workflows break. | Keep stable identifiers and improve clarity gradually. |

### LAW-35.8 Application by surface

<a id="law-35-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Stable URLs, predictable navigation, and versioned APIs. |
| Mobile | Predictable gestures and stable screen locations. |
| AI assistant | Stable output format and behavior expectations. |
| Enterprise B2B | Versioned APIs, webhooks, and exports. |
| Marketing site | Stable URLs and redirects. |

### LAW-35.9 Implementation playbook

<a id="law-35-9-implementation-playbook"></a>

1. Inventory observable behaviors, not only documented ones.

2. Classify them as contract, incidental, or accidental.

3. Add versioning and deprecation policy for contract behaviors.

4. Communicate changes with lead time.

5. Monitor for breakage.

6. Maintain a changelog.

### LAW-35.10 Measurement

<a id="law-35-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-18 | Incidents caused by undocumented behavior changes. |
| M-25 | Support tickets after UI or API changes. |
| M-06 | Retention across major interface changes. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-35.11 Validation protocol

<a id="law-35-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Contract audit | Observable behaviors are documented. |
| Deprecation test | Breaking changes have a migration path. |
| Communication test | Users are notified in advance. |
| Monitoring test | Breakage is detected quickly. |

### LAW-35.12 Edge cases and failure modes

<a id="law-35-12-edge-cases-and-failure-modes"></a>

- Security fixes may require immediate breaking changes.

- Some behaviors are harmful and should be removed despite dependence.

- Small products have fewer hidden dependencies but still have some.

- Legal requirements may override backward compatibility.

### LAW-35.13 Cross-references

<a id="law-35-13-cross-references"></a>

#### Related laws

<a id="related-laws-34"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-34 | Law | Goodhart's Law |
| LAW-36 | Law | Chesterton's Fence |
| LAW-39 | Law | Hofstadter's Law |

#### Related UI states

<a id="related-ui-states-34"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-21 | UI state | Background Processing |
| STATE-30 | UI state | Waiting in Queue |
| STATE-20 | UI state | Upload / Download State |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-41 | UI state | Streaming Partial Output |

#### Related production controls

<a id="related-production-controls-34"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-066 | Production control | CI/CD |
| PR-035 | Production control | Structured Logs |
| PR-100 | Production control | Embeddings |
| PR-083 | Production control | Usage Limits |
| PR-101 | Production control | Vector Search |

### LAW-35.14 Facilitation prompts

<a id="law-35-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?
- Which UI changes will break muscle memory?

### LAW-35.15 Common misapplications

<a id="law-35-15-common-misapplications"></a>

- Freezing all change in the name of compatibility.
- Assuming documentation is the only contract.
- Ignoring internal customers.

### LAW-35.16 Reviewer checklist

<a id="law-35-16-reviewer-checklist"></a>

- [ ] Observable behaviors are inventoried.
- [ ] APIs are versioned.
- [ ] Deprecation policy exists.
- [ ] Changes are communicated.
- [ ] Changelog is maintained.

### LAW-35.17 Workshop exercise

<a id="law-35-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-35.18 Documentation excerpt

<a id="law-35-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Hyrum's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Hyrum's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-35.19 Study questions

<a id="law-35-19-study-questions"></a>

- State Hyrum's Law in one sentence without using the word usability.
- Describe a real interface where Hyrum's Law is violated and the user pays the cost.
- What is the strongest evidence for Hyrum's Law, and what is its main limitation?
- How would you measure whether applying Hyrum's Law worked?
- When would it be correct to ignore Hyrum's Law?
- Which of your current screens is most exposed to this principle?

### LAW-35.20 Anti-pattern deep dive

<a id="law-35-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Breaking changes without a deprecation window.** Customers break without warning. The corrective action is: Version and communicate.

**Relying on undocumented behavior internally.** Internal teams become the hardest customers to migrate. The corrective action is: Document the contract.

**Silent UI rearrangement.** Users lose muscle memory. The corrective action is: Communicate and provide a transition.

**Removing error text that users rely on.** Support workflows break. The corrective action is: Keep stable identifiers and improve clarity gradually.

### LAW-35.21 Design critique script

<a id="law-35-21-design-critique-script"></a>

Use this script in a forty-five minute critique. The goal is to surface disagreement with evidence, not to reach consensus quickly.

1. **Restate the user and the job**
   Confirm that everyone agrees on who the user is and what they are trying to do.

2. **Walk the flow without explaining**
   Let the design speak for itself. Note where observers hesitate or ask questions.

3. **Apply this law**
   Ask specifically how the design supports or violates the principle.

4. **Invite evidence**
   Ask what research, metric, or observation supports each claim.

5. **Separate preference from problem**
   Label each observation as preference, hypothesis, or evidence.

6. **Choose one change and one measure**
   End with a specific next step and the metric that will show whether it worked.

### LAW-35.22 Research evidence summary

<a id="law-35-22-research-evidence-summary"></a>

The evidence tier for this principle is C. A widely observed engineering pattern, not an empirical law. Its practical value is in change management and API design. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-35.23 Teaching plan

<a id="law-35-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-35.24 Cross-domain examples

<a id="law-35-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-35.25 Measurement interpretation

<a id="law-35-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-36 - Chesterton's Fence

<a id="law-36"></a>

| Field | Value |
| --- | --- |
| ID | LAW-36 |
| Also known as | Presumption of reasonableness |
| Domain | Measurement and change |
| Origin | G. K. Chesterton, 'The Thing' (essay) (1929) |
| Evidence tier | C |
| Primary tags | process, safety, security |
| Order in volume | 36 of 40 |

> **At a glance**
>
> Do not remove a fence until you know why it was put up.

### LAW-36.1 Definition and statement

<a id="law-36-1-definition-and-statement"></a>

Do not remove a fence until you know why it was put up.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-36.2 Origin and intellectual lineage

<a id="law-36-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | G. K. Chesterton, 'The Thing' (essay) |
| Year introduced | 1929 |
| Field | Measurement and change |
| Evidence tier | C - A heuristic about change management, not an empirical law. Widely useful in engineering and product work. |

### LAW-36.3 Mechanism

<a id="law-36-3-mechanism"></a>

Existing practices often encode hard-won knowledge that is not written down. A rule, workaround, or constraint that looks arbitrary may exist because of a failure that is no longer visible in the current code or process.

The principle is a check on naive simplification. Before deleting a check, a step, a validation, or a policy, the team should reconstruct the reason it exists. If no one knows, investigate before removing.

It is not an argument for preserving everything. Some fences are obsolete, harmful, or built on conditions that no longer hold. The discipline is to understand before removing, and to remove deliberately with monitoring.

### LAW-36.4 Formal model

<a id="law-36-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-36.5 Evidence status and limitations

<a id="law-36-5-evidence-status-and-limitations"></a>

**Evidence tier: C.** A heuristic about change management, not an empirical law. Widely useful in engineering and product work.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-36.6 Design rules

<a id="law-36-6-design-rules"></a>

1. **Investigate before removing.**
   Understand the original problem.

2. **Document the reason when adding a constraint.**
   Future teams need the context.

3. **Distinguish obsolete from protective.**
   Some fences no longer serve a purpose.

4. **Replace rather than remove when the risk remains.**
   A new control may be better than none.

5. **Monitor after removal.**
   If the problem returns, revert quickly.

6. **Ask the people closest to the work.**
   Institutional memory lives in unexpected places.

### LAW-36.7 Anti-patterns

<a id="law-36-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Deleting validation because it blocks a demo. | The validation may be protective. | Investigate and test before removal. |
| Removing legacy code without tests. | Hidden behavior may be load-bearing. | Characterize behavior first. |
| Simplifying a process because it feels bureaucratic. | It may encode a compliance requirement. | Check the regulation. |
| Ignoring a workaround because it is unofficial. | It may be holding the system together. | Understand it, then formalize or replace. |

### LAW-36.8 Application by surface

<a id="law-36-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Legacy checks in forms and permissions. |
| Mobile | Platform permission flows that look redundant. |
| AI assistant | Prompt constraints that look arbitrary. |
| Enterprise B2B | Approval chains and audit fields. |
| Marketing site | Legal disclaimers and consent banners. |

### LAW-36.9 Implementation playbook

<a id="law-36-9-implementation-playbook"></a>

1. Before removing anything, write down its original purpose.

2. Search history, commit messages, and docs.

3. Ask long-tenured team members.

4. Assess whether the original condition still applies.

5. If removing, add monitoring and a rollback plan.

6. Document the decision.

### LAW-36.10 Measurement

<a id="law-36-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-18 | Incidents after removing legacy controls. |
| M-25 | Support issues traced to removed validation. |
| M-13 | Recovery rate if the problem returns. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-36.11 Validation protocol

<a id="law-36-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| History review | The origin of the control is known. |
| Condition check | The original risk still exists or not. |
| Monitoring test | Removal is observable. |
| Rollback test | Reversion is fast. |

### LAW-36.12 Edge cases and failure modes

<a id="law-36-12-edge-cases-and-failure-modes"></a>

- Some practices are genuinely obsolete and should be removed.

- Startups may lack institutional memory; document as you go.

- Regulatory constraints may be non-negotiable.

- Time pressure makes investigation feel expensive but prevents larger costs.

### LAW-36.13 Cross-references

<a id="law-36-13-cross-references"></a>

#### Related laws

<a id="related-laws-35"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-09 | Law | Tesler's Law |
| LAW-34 | Law | Goodhart's Law |
| LAW-35 | Law | Hyrum's Law |

#### Related UI states

<a id="related-ui-states-35"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-35 | UI state | Update Required |
| STATE-23 | UI state | Maintenance State |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-03 | UI state | Saving State |
| STATE-04 | UI state | Progress State |
| STATE-05 | UI state | Error State |

#### Related production controls

<a id="related-production-controls-35"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-066 | Production control | CI/CD |
| PR-035 | Production control | Structured Logs |
| PR-068 | Production control | Dev vs Prod |
| PR-061 | Production control | Dependency Updates |
| PR-062 | Production control | Least Privilege |

### LAW-36.14 Facilitation prompts

<a id="law-36-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Why does this fence exist?
- Who knows the history?
- Does the original condition still apply?
- What monitoring will tell us if removal was wrong?

### LAW-36.15 Common misapplications

<a id="law-36-15-common-misapplications"></a>

- Preserving everything indefinitely.
- Using the principle to resist all change.
- Assuming any existing behavior is justified.

### LAW-36.16 Reviewer checklist

<a id="law-36-16-reviewer-checklist"></a>

- [ ] Original purpose is documented.
- [ ] The condition is reassessed.
- [ ] Stakeholders are consulted.
- [ ] Removal is monitored.
- [ ] Rollback exists.

### LAW-36.17 Workshop exercise

<a id="law-36-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-36.18 Documentation excerpt

<a id="law-36-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Chesterton's Fence

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Chesterton's Fence by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-36.19 Study questions

<a id="law-36-19-study-questions"></a>

- State Chesterton's Fence in one sentence without using the word usability.
- Describe a real interface where Chesterton's Fence is violated and the user pays the cost.
- What is the strongest evidence for Chesterton's Fence, and what is its main limitation?
- How would you measure whether applying Chesterton's Fence worked?
- When would it be correct to ignore Chesterton's Fence?
- Which of your current screens is most exposed to this principle?

### LAW-36.20 Anti-pattern deep dive

<a id="law-36-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Deleting validation because it blocks a demo.** The validation may be protective. The corrective action is: Investigate and test before removal.

**Removing legacy code without tests.** Hidden behavior may be load-bearing. The corrective action is: Characterize behavior first.

**Simplifying a process because it feels bureaucratic.** It may encode a compliance requirement. The corrective action is: Check the regulation.

**Ignoring a workaround because it is unofficial.** It may be holding the system together. The corrective action is: Understand it, then formalize or replace.

### LAW-36.21 Design critique script

<a id="law-36-21-design-critique-script"></a>

Use this script in a forty-five minute critique. The goal is to surface disagreement with evidence, not to reach consensus quickly.

1. **Restate the user and the job**
   Confirm that everyone agrees on who the user is and what they are trying to do.

2. **Walk the flow without explaining**
   Let the design speak for itself. Note where observers hesitate or ask questions.

3. **Apply this law**
   Ask specifically how the design supports or violates the principle.

4. **Invite evidence**
   Ask what research, metric, or observation supports each claim.

5. **Separate preference from problem**
   Label each observation as preference, hypothesis, or evidence.

6. **Choose one change and one measure**
   End with a specific next step and the metric that will show whether it worked.

### LAW-36.22 Research evidence summary

<a id="law-36-22-research-evidence-summary"></a>

The evidence tier for this principle is C. A heuristic about change management, not an empirical law. Widely useful in engineering and product work. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-36.23 Teaching plan

<a id="law-36-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-36.24 Cross-domain examples

<a id="law-36-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-36.25 Measurement interpretation

<a id="law-36-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

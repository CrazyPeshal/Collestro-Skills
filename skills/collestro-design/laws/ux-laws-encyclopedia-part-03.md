# Volume 2 - UX Laws and Perceptual Principles (Part 3 of 7)

## LAW-13 - Parkinson's Law

<a id="law-13"></a>

| Field | Value |
| --- | --- |
| ID | LAW-13 |
| Also known as | Work expansion |
| Domain | Prioritization |
| Origin | C. Northcote Parkinson, 'Parkinson's Law' (satirical essay) (1955) |
| Evidence tier | C |
| Primary tags | process, choice, performance |
| Order in volume | 13 of 40 |

> **At a glance**
>
> Work expands to fill the time available for it.

### LAW-13.1 Definition and statement

<a id="law-13-1-definition-and-statement"></a>

Work expands to fill the time available for it.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-13.2 Origin and intellectual lineage

<a id="law-13-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | C. Northcote Parkinson, 'Parkinson's Law' (satirical essay) |
| Year introduced | 1955 |
| Field | Prioritization |
| Evidence tier | C - A popular observation with mixed empirical support. The underlying dynamics of scope growth and stopping rules are well documented in project research. |

### LAW-13.3 Mechanism

<a id="law-13-3-mechanism"></a>

Without a binding constraint, tasks absorb available time through elaboration, polish, meetings, and scope growth. Deadlines compress effort by forcing prioritization and reducing the value of marginal improvements.

The mechanism is not laziness but the absence of a stopping rule. When quality is ambiguous, people continue until time or attention runs out. A deadline supplies an external stopping rule.

The law is descriptive and can be used destructively. Artificial deadlines create urgency that may improve focus but also produce burnout, corner-cutting, and technical debt. Honest constraints work better than theatrical ones.

### LAW-13.4 Formal model

<a id="law-13-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-13.5 Evidence status and limitations

<a id="law-13-5-evidence-status-and-limitations"></a>

**Evidence tier: C.** A popular observation with mixed empirical support. The underlying dynamics of scope growth and stopping rules are well documented in project research.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-13.6 Design rules

<a id="law-13-6-design-rules"></a>

1. **Set honest timeboxes with a clear definition of done.**
   Constraints improve prioritization when the goal is specific.

2. **Timebox exploration separately from delivery.**
   Open-ended research and fixed-scope delivery need different constraints.

3. **Cut scope rather than quality.**
   When time runs short, remove features before removing tests.

4. **Use deadlines to force decisions, not to skip verification.**
   Compressed schedules increase the value of automated checks.

5. **Avoid fake urgency.**
   Theatrical deadlines erode trust and produce cynicism.

6. **Review whether the constraint improved the outcome.**
   Timeboxing is a hypothesis; measure it.

### LAW-13.7 Anti-patterns

<a id="law-13-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Open-ended projects with no milestone. | Work expands and morale declines. | Define a first releasable milestone within two weeks. |
| Deadline-driven crunch before launch. | Quality and health collapse at the moment quality matters most. | Move verification earlier and cut scope. |
| Meetings without an agenda or end time. | Discussion expands to fill the calendar. | Set an agenda, a decision owner, and a hard stop. |
| Using urgency to bypass review. | Risky changes ship unreviewed. | Keep review mandatory for high-risk changes regardless of deadline. |

### LAW-13.8 Application by surface

<a id="law-13-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Timeboxed design sprints with a testable prototype each week. |
| Mobile | Two-week release trains with feature flags for incomplete work. |
| AI assistant | Fixed evaluation windows for model changes before release. |
| Enterprise B2B | Quarterly OKRs with monthly shipped increments. |
| Marketing site | Launch a minimum credible page, then iterate on evidence. |

### LAW-13.9 Implementation playbook

<a id="law-13-9-implementation-playbook"></a>

1. Define the smallest outcome that can be validated.

2. Set a timebox and a definition of done.

3. Identify what will be cut if the timebox slips.

4. Protect testing and review from schedule pressure.

5. Review the result against the constraint.

6. Adjust future estimates based on observed velocity.

### LAW-13.10 Measurement

<a id="law-13-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Cycle time from idea to validated release. |
| M-18 | Change failure rate under compressed schedules. |
| M-06 | Outcome quality after timeboxed delivery. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-13.11 Validation protocol

<a id="law-13-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Timebox review | Scope was cut rather than quality. |
| Velocity analysis | Estimates become more accurate over time. |
| Retro test | The team reports sustainable pace. |
| Outcome test | The constrained version met the user goal. |

### LAW-13.12 Edge cases and failure modes

<a id="law-13-12-edge-cases-and-failure-modes"></a>

- Creative work may need slack; overly tight constraints reduce originality.

- Safety-critical work must not compress verification.

- Some domains have genuinely fixed deadlines (legal, seasonal) that cannot be negotiated.

- Individual differences in response to time pressure are large.

### LAW-13.13 Cross-references

<a id="law-13-13-cross-references"></a>

#### Related laws

<a id="related-laws-12"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-14 | Law | Pareto Principle |
| LAW-38 | Law | Brooks's Law |
| LAW-39 | Law | Hofstadter's Law |

#### Related UI states

<a id="related-ui-states-12"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-23 | UI state | Maintenance State |
| STATE-35 | UI state | Update Required |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-02 | UI state | Loading State |
| STATE-03 | UI state | Saving State |
| STATE-04 | UI state | Progress State |

#### Related production controls

<a id="related-production-controls-12"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-018 | Production control | Load Testing |
| PR-033 | Production control | Bundle Size |
| PR-030 | Production control | Autoscaling |
| PR-004 | Production control | Migrations |
| PR-034 | Production control | Error Tracking |
| PR-036 | Production control | Uptime Monitoring |

### LAW-13.14 Facilitation prompts

<a id="law-13-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the real stopping rule for this work?
- What would we cut if the deadline moved up a week?
- Is this deadline honest or theatrical?
- Did the constraint improve or damage the outcome?

### LAW-13.15 Common misapplications

<a id="law-13-15-common-misapplications"></a>

- Using the law to justify chronic understaffing.
- Compressing verification to hit a date.
- Confusing busyness with progress.

### LAW-13.16 Reviewer checklist

<a id="law-13-16-reviewer-checklist"></a>

- [ ] Every initiative has a timebox and definition of done.
- [ ] Scope, not quality, is the first lever when time is short.
- [ ] Verification is protected.
- [ ] Deadlines are honest.
- [ ] Outcomes are reviewed against constraints.

### LAW-13.17 Workshop exercise

<a id="law-13-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-13.18 Documentation excerpt

<a id="law-13-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Parkinson's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Parkinson's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-13.19 Study questions

<a id="law-13-19-study-questions"></a>

- State Parkinson's Law in one sentence without using the word usability.
- Describe a real interface where Parkinson's Law is violated and the user pays the cost.
- What is the strongest evidence for Parkinson's Law, and what is its main limitation?
- How would you measure whether applying Parkinson's Law worked?
- When would it be correct to ignore Parkinson's Law?
- Which of your current screens is most exposed to this principle?

### LAW-13.20 Anti-pattern deep dive

<a id="law-13-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Open-ended projects with no milestone.** Work expands and morale declines. The corrective action is: Define a first releasable milestone within two weeks.

**Deadline-driven crunch before launch.** Quality and health collapse at the moment quality matters most. The corrective action is: Move verification earlier and cut scope.

**Meetings without an agenda or end time.** Discussion expands to fill the calendar. The corrective action is: Set an agenda, a decision owner, and a hard stop.

**Using urgency to bypass review.** Risky changes ship unreviewed. The corrective action is: Keep review mandatory for high-risk changes regardless of deadline.

### LAW-13.21 Design critique script

<a id="law-13-21-design-critique-script"></a>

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

### LAW-13.22 Research evidence summary

<a id="law-13-22-research-evidence-summary"></a>

The evidence tier for this principle is C. A popular observation with mixed empirical support. The underlying dynamics of scope growth and stopping rules are well documented in project research. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-13.23 Teaching plan

<a id="law-13-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-13.24 Cross-domain examples

<a id="law-13-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-13.25 Measurement interpretation

<a id="law-13-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-14 - Pareto Principle

<a id="law-14"></a>

| Field | Value |
| --- | --- |
| ID | LAW-14 |
| Also known as | 80/20 rule; law of the vital few |
| Domain | Prioritization |
| Origin | Vilfredo Pareto, observed wealth distribution; generalized by Joseph Juran (1896) |
| Evidence tier | B |
| Primary tags | process, performance, growth |
| Order in volume | 14 of 40 |

> **At a glance**
>
> Roughly 80% of effects come from roughly 20% of causes.

### LAW-14.1 Definition and statement

<a id="law-14-1-definition-and-statement"></a>

Roughly 80% of effects come from roughly 20% of causes.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-14.2 Origin and intellectual lineage

<a id="law-14-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Vilfredo Pareto, observed wealth distribution; generalized by Joseph Juran |
| Year introduced | 1896 |
| Field | Prioritization |
| Evidence tier | B - Power-law and heavy-tailed distributions are well documented. The specific 80/20 split is a mnemonic; the actionable insight is concentration of impact. |

### LAW-14.3 Mechanism

<a id="law-14-3-mechanism"></a>

Distributions in products are rarely uniform. A small number of screens, tasks, features, and defects account for most usage, conversion, support load, and risk. Concentrating effort on the vital few produces disproportionate returns.

The ratio is a heuristic, not a constant. Some products are 90/10, others 60/40. The useful discipline is ranking by contribution and attacking the top of the distribution first.

The principle applies to harm as well as value: a few failure modes cause most incidents, a few confusing screens cause most support tickets, and a few slow queries cause most latency.

### LAW-14.4 Formal model

<a id="law-14-4-formal-model"></a>

```text
80% of outcomes = approximately 20% of causes
```

| Symbol | Meaning |
| --- | --- |
| outcomes | Value, errors, cost, or risk |
| causes | Features, screens, users, queries, or defects |

**Worked example.** Analytics show that 4 of 40 screens account for 78% of session time. Redesigning those four screens first produces most of the available UX gain, while redesigning all 40 equally spreads effort across screens that few users visit.

### LAW-14.5 Evidence status and limitations

<a id="law-14-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Power-law and heavy-tailed distributions are well documented. The specific 80/20 split is a mnemonic; the actionable insight is concentration of impact.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-14.6 Design rules

<a id="law-14-6-design-rules"></a>

1. **Rank before investing.**
   Effort should follow measured contribution, not intuition or seniority.

2. **Attack the top of the distribution first.**
   The first few items deliver most of the return.

3. **Apply the principle to defects and support load.**
   A few root causes usually explain most tickets.

4. **Re-measure after each intervention.**
   The distribution shifts as the top items are fixed.

5. **Do not ignore the long tail of risk.**
   Low-frequency, high-severity events deserve separate treatment.

6. **Avoid spreading effort evenly.**
   Equal investment in unequal items is a common failure mode.

### LAW-14.7 Anti-patterns

<a id="law-14-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Redesigning every screen equally. | Effort is diluted across low-traffic areas. | Rank screens by traffic and task criticality, then focus. |
| Fixing the most-reported bug rather than the most impactful one. | Vocal users are not representative. | Weight by affected users and severity. |
| Treating 80/20 as a precise law. | Teams argue about the ratio instead of ranking. | Use it as a ranking lens. |
| Ignoring the long tail of security and compliance. | Rare catastrophic events can dominate expected loss. | Run a separate severity-weighted risk review. |

### LAW-14.8 Application by surface

<a id="law-14-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Optimize the top five entry pages and the checkout path first. |
| Mobile | Focus on the three most-used tabs and the onboarding funnel. |
| AI assistant | Optimize the most common prompt types before edge cases. |
| Enterprise B2B | Priorize the top five jobs-to-be-done by seat usage. |
| Marketing site | Improve the highest-traffic landing pages and the primary conversion path. |

### LAW-14.9 Implementation playbook

<a id="law-14-9-implementation-playbook"></a>

1. Measure usage, conversion, errors, and support contacts by surface.

2. Rank surfaces by contribution to value and risk.

3. Select the top three to five targets for the quarter.

4. Define the expected impact before starting work.

5. Re-measure after shipping.

6. Keep a separate severity-weighted risk list for the long tail.

### LAW-14.10 Measurement

<a id="law-14-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Task completion on the vital few flows. |
| M-04 | Conversion on the highest-traffic path. |
| M-25 | Support contacts attributable to the top defects. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-14.11 Validation protocol

<a id="law-14-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Contribution analysis | Top items account for a disproportionate share. |
| Impact review | Effort allocation matches contribution. |
| Post-launch analysis | The intended metric moved. |
| Risk review | Long-tail risks have owners. |

### LAW-14.12 Edge cases and failure modes

<a id="law-14-12-edge-cases-and-failure-modes"></a>

- New products lack enough data to rank reliably; use qualitative evidence initially.

- Vital few can change with seasonality and market shifts.

- Accessibility and compliance obligations apply to all users, not just the top 20%.

- Equal treatment may be required for legal or safety reasons even when usage is skewed.

### LAW-14.13 Cross-references

<a id="law-14-13-cross-references"></a>

#### Related laws

<a id="related-laws-13"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-13 | Law | Parkinson's Law |
| LAW-34 | Law | Goodhart's Law |
| LAW-39 | Law | Hofstadter's Law |

#### Related UI states

<a id="related-ui-states-13"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-24 | UI state | First-Time User |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-23 | UI state | Maintenance State |
| STATE-35 | UI state | Update Required |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-02 | UI state | Loading State |

#### Related production controls

<a id="related-production-controls-13"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-018 | Production control | Load Testing |
| PR-033 | Production control | Bundle Size |
| PR-030 | Production control | Autoscaling |
| PR-078 | Production control | Failed Payments |
| PR-088 | Production control | Analytics |
| PR-090 | Production control | SEO Basics |

### LAW-14.14 Facilitation prompts

<a id="law-14-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which few items create most of the value or risk?
- Where is our effort spread evenly despite unequal impact?
- What does the data say about the top of the distribution?
- Which long-tail risks deserve separate attention?

### LAW-14.15 Common misapplications

<a id="law-14-15-common-misapplications"></a>

- Using 80/20 to justify neglecting accessibility or low-frequency high-severity risks.
- Arguing about the ratio instead of ranking.
- Ignoring the long tail entirely.

### LAW-14.16 Reviewer checklist

<a id="law-14-16-reviewer-checklist"></a>

- [ ] Surfaces are ranked by measured contribution.
- [ ] Effort targets the top of the distribution.
- [ ] Long-tail risks have a separate owner.
- [ ] Impact is measured after intervention.
- [ ] The ranking is refreshed periodically.

### LAW-14.17 Workshop exercise

<a id="law-14-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-14.18 Documentation excerpt

<a id="law-14-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Pareto Principle

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Pareto Principle by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-14.19 Study questions

<a id="law-14-19-study-questions"></a>

- State Pareto Principle in one sentence without using the word usability.
- Describe a real interface where Pareto Principle is violated and the user pays the cost.
- What is the strongest evidence for Pareto Principle, and what is its main limitation?
- How would you measure whether applying Pareto Principle worked?
- When would it be correct to ignore Pareto Principle?
- Which of your current screens is most exposed to this principle?

### LAW-14.20 Anti-pattern deep dive

<a id="law-14-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Redesigning every screen equally.** Effort is diluted across low-traffic areas. The corrective action is: Rank screens by traffic and task criticality, then focus.

**Fixing the most-reported bug rather than the most impactful one.** Vocal users are not representative. The corrective action is: Weight by affected users and severity.

**Treating 80/20 as a precise law.** Teams argue about the ratio instead of ranking. The corrective action is: Use it as a ranking lens.

**Ignoring the long tail of security and compliance.** Rare catastrophic events can dominate expected loss. The corrective action is: Run a separate severity-weighted risk review.

### LAW-14.21 Design critique script

<a id="law-14-21-design-critique-script"></a>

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

### LAW-14.22 Research evidence summary

<a id="law-14-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Power-law and heavy-tailed distributions are well documented. The specific 80/20 split is a mnemonic; the actionable insight is concentration of impact. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-14.23 Teaching plan

<a id="law-14-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-14.24 Cross-domain examples

<a id="law-14-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-14.25 Measurement interpretation

<a id="law-14-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-15 - Paradox of the Active User

<a id="law-15"></a>

| Field | Value |
| --- | --- |
| ID | LAW-15 |
| Also known as | Active user paradox |
| Domain | Engagement |
| Origin | John M. Carroll and Mary Beth Rosson, human-computer interaction research (1987) |
| Evidence tier | B |
| Primary tags | onboarding, navigation, content, process |
| Order in volume | 15 of 40 |

> **At a glance**
>
> Users start using software immediately rather than reading instructions, so they learn by doing and often settle for inefficient methods.

### LAW-15.1 Definition and statement

<a id="law-15-1-definition-and-statement"></a>

Users start using software immediately rather than reading instructions, so they learn by doing and often settle for inefficient methods.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-15.2 Origin and intellectual lineage

<a id="law-15-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | John M. Carroll and Mary Beth Rosson, human-computer interaction research |
| Year introduced | 1987 |
| Field | Engagement |
| Evidence tier | B - Well established in HCI research on exploration and minimal reading. The specific mechanisms are robust; the size of the effect varies by task complexity and user expertise. |

### LAW-15.3 Mechanism

<a id="law-15-3-mechanism"></a>

The user's goal is the task, not the tool. Reading documentation is a detour, so users explore just enough to make progress and then stop learning once the immediate goal is met.

This produces stable suboptimal behavior: users repeat workarounds, miss shortcuts, and develop habits that are hard to change. They also resist training because it interrupts the task.

The design response is to make the right action the easiest action at the moment of use, embed guidance in the interface, and provide shortcuts that are discoverable without reading.

### LAW-15.4 Formal model

<a id="law-15-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-15.5 Evidence status and limitations

<a id="law-15-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Well established in HCI research on exploration and minimal reading. The specific mechanisms are robust; the size of the effect varies by task complexity and user expertise.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-15.6 Design rules

<a id="law-15-6-design-rules"></a>

1. **Make the first useful action obvious without instructions.**
   Users will not read a manual to find it.

2. **Embed guidance at the point of use.**
   Tooltips, inline hints, and empty states teach in context.

3. **Provide shortcuts that are discoverable during normal use.**
   A shortcut hidden in a menu is functionally absent.

4. **Design for the workaround, not just the ideal path.**
   Observe what users actually do and formalize the effective workaround.

5. **Keep onboarding skippable.**
   Experienced users should reach the task immediately.

6. **Measure feature discovery separately from feature usage.**
   A powerful feature that nobody finds has zero value.

### LAW-15.7 Anti-patterns

<a id="law-15-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Long upfront tutorials before the first task. | Users skip or forget them. | Teach one action at the moment it is needed. |
| Hiding essential actions in advanced menus. | Active users settle for workarounds. | Surface the frequent action and disclose the rare one. |
| Assuming documentation will fix a confusing interface. | Users do not read it. | Fix the interface; use docs for reference and edge cases. |
| Forcing a tour on every login. | Interruption breeds resentment. | Show the tour once, with a permanent skip. |

### LAW-15.8 Application by surface

<a id="law-15-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Inline hints, keyboard shortcut discoverability, and an always-available help panel. |
| Mobile | Contextual tips at first use, native patterns, and skippable onboarding. |
| AI assistant | Suggested prompts and examples that demonstrate capability without a tutorial. |
| Enterprise B2B | Guided first task, templates, and in-context shortcuts. |
| Marketing site | Show the product doing the job rather than describing it. |

### LAW-15.9 Implementation playbook

<a id="law-15-9-implementation-playbook"></a>

1. Observe first-time users without instruction and note where they stall.

2. Map the workarounds users invent.

3. Surface the most common workaround as a first-class action.

4. Add contextual guidance at the stall point.

5. Instrument feature discovery and usage.

6. Re-test after changes.

### LAW-15.10 Measurement

<a id="law-15-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | First-task completion without assistance. |
| M-06 | Feature adoption after discoverability changes. |
| M-25 | Support tickets about actions that exist but are hard to find. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-15.11 Validation protocol

<a id="law-15-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| No-instruction test | Users complete the first task without reading help. |
| Workaround audit | Observed workarounds are identified and addressed. |
| Discovery test | Users find the shortcut during normal use. |
| Skippable onboarding test | Returning users reach the task in one step. |

### LAW-15.12 Edge cases and failure modes

<a id="law-15-12-edge-cases-and-failure-modes"></a>

- High-risk products may require mandatory training; make it as short and contextual as possible.

- Expert users may deliberately avoid new features; change management requires more than discoverability.

- Documentation still matters for complex, low-frequency tasks.

- Accessibility guidance may need to be more explicit for assistive technology users.

### LAW-15.13 Cross-references

<a id="law-15-13-cross-references"></a>

#### Related laws

<a id="related-laws-14"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-12 | Law | Zeigarnik Effect |
| STATE-24 | UI state | First-Time User |
| STATE-01 | UI state | Empty State |

#### Related UI states

<a id="related-ui-states-14"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-24 | UI state | First-Time User |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-25 | UI state | Completion State |
| STATE-33 | UI state | Multi-Step Form |
| STATE-37 | UI state | OS Permission Primer |

#### Related production controls

<a id="related-production-controls-14"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-029 | Production control | Debouncing |
| PR-023 | Production control | Queues |
| PR-096 | Production control | Streaming |
| PR-072 | Production control | Changelogs |
| PR-014 | Production control | Pagination |
| PR-015 | Production control | Timezones |

### LAW-15.14 Facilitation prompts

<a id="law-15-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What do users do when we give them no instructions?
- Which workarounds have we ignored because the official path exists?
- Where do users stall on the first task?
- What powerful feature is invisible in normal use?

### LAW-15.15 Common misapplications

<a id="law-15-15-common-misapplications"></a>

- Concluding that documentation is unnecessary.
- Using the paradox to justify dumping users into a blank screen.
- Assuming all users are the same; novices and experts need different support.

### LAW-15.16 Reviewer checklist

<a id="law-15-16-reviewer-checklist"></a>

- [ ] First useful action works without instructions.
- [ ] Guidance is contextual and skippable.
- [ ] Common workarounds are formalized.
- [ ] Feature discovery is measured.
- [ ] Documentation exists for complex edge cases.

### LAW-15.17 Workshop exercise

<a id="law-15-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-15.18 Documentation excerpt

<a id="law-15-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Paradox of the Active User

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Paradox of the Active User by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-15.19 Study questions

<a id="law-15-19-study-questions"></a>

- State Paradox of the Active User in one sentence without using the word usability.
- Describe a real interface where Paradox of the Active User is violated and the user pays the cost.
- What is the strongest evidence for Paradox of the Active User, and what is its main limitation?
- How would you measure whether applying Paradox of the Active User worked?
- When would it be correct to ignore Paradox of the Active User?
- Which of your current screens is most exposed to this principle?

### LAW-15.20 Anti-pattern deep dive

<a id="law-15-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Long upfront tutorials before the first task.** Users skip or forget them. The corrective action is: Teach one action at the moment it is needed.

**Hiding essential actions in advanced menus.** Active users settle for workarounds. The corrective action is: Surface the frequent action and disclose the rare one.

**Assuming documentation will fix a confusing interface.** Users do not read it. The corrective action is: Fix the interface; use docs for reference and edge cases.

**Forcing a tour on every login.** Interruption breeds resentment. The corrective action is: Show the tour once, with a permanent skip.

### LAW-15.21 Design critique script

<a id="law-15-21-design-critique-script"></a>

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

### LAW-15.22 Research evidence summary

<a id="law-15-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Well established in HCI research on exploration and minimal reading. The specific mechanisms are robust; the size of the effect varies by task complexity and user expertise. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-15.23 Teaching plan

<a id="law-15-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-15.24 Cross-domain examples

<a id="law-15-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-15.25 Measurement interpretation

<a id="law-15-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-16 - Selective Attention

<a id="law-16"></a>

| Field | Value |
| --- | --- |
| ID | LAW-16 |
| Also known as | Inattentional blindness; attentional filtering |
| Domain | Judgment and bias |
| Origin | Cognitive psychology research on attention and perception (1975) |
| Evidence tier | A |
| Primary tags | attention, error, safety, forms |
| Order in volume | 16 of 40 |

> **At a glance**
>
> People focus on a subset of available information, usually what matches their current goal, and can miss stimuli outside that focus.

### LAW-16.1 Definition and statement

<a id="law-16-1-definition-and-statement"></a>

People focus on a subset of available information, usually what matches their current goal, and can miss stimuli outside that focus.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-16.2 Origin and intellectual lineage

<a id="law-16-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Cognitive psychology research on attention and perception |
| Year introduced | 1975 |
| Field | Judgment and bias |
| Evidence tier | A - Robust experimental literature on attention, inattentional blindness, and change blindness. Effects are strong in controlled tasks and moderate in naturalistic settings. |

### LAW-16.3 Mechanism

<a id="law-16-3-mechanism"></a>

Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

The classic demonstration is inattentional blindness: observers focused on a counting task miss a person in a gorilla suit walking through the scene. Interfaces reproduce this when a critical warning appears in a peripheral region while the user is focused on the form.

The practical implication is placement and timing. Critical information must appear where attention already is, at the moment it is needed, with enough salience to interrupt without alarming.

### LAW-16.4 Formal model

<a id="law-16-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-16.5 Evidence status and limitations

<a id="law-16-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Robust experimental literature on attention, inattentional blindness, and change blindness. Effects are strong in controlled tasks and moderate in naturalistic settings.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-16.6 Design rules

<a id="law-16-6-design-rules"></a>

1. **Place critical information at the point of action.**
   Errors should appear beside the field, not in a distant banner.

2. **Use progressive disclosure to reduce competition.**
   Irrelevant content competes with the current goal.

3. **Time warnings before the consequential action.**
   A warning after the click is a postmortem.

4. **Use salience appropriate to severity.**
   A subtle hint is ignored; a full-screen alert for a minor issue is ignored too.

5. **Test for change blindness after redesigns.**
   Users may not notice moved or restyled elements.

6. **Avoid interrupting flow for non-urgent information.**
   Interruption has a cost even when the content is useful.

### LAW-16.7 Anti-patterns

<a id="law-16-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Error summaries at the top of long forms. | Users fix one field and never see the rest. | Show inline errors beside each field and a summary with anchor links. |
| Banners for critical security warnings. | Users focused on the task miss them. | Interrupt the action with a modal or inline warning at the decision point. |
| Toasts for errors that require action. | They disappear before the user can respond. | Use persistent inline messages for actionable errors. |
| Autoplaying motion in peripheral regions. | It competes with the task and can trigger vestibular discomfort. | Limit motion to state changes the user initiated. |

### LAW-16.8 Application by surface

<a id="law-16-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Inline validation, contextual warnings, and a clear reading order. |
| Mobile | Bottom sheets and inline messages within the thumb zone; avoid banners that require reaching. |
| AI assistant | Streaming output keeps attention on the response; avoid simultaneous unrelated notifications. |
| Enterprise B2B | Warnings adjacent to the control that triggers them. |
| Marketing site | One message per section; avoid competing calls to action. |

### LAW-16.9 Implementation playbook

<a id="law-16-9-implementation-playbook"></a>

1. Identify the user's attentional focus at each step.

2. Move critical information into that focus.

3. Reduce competing visual noise.

4. Time warnings before the action.

5. Test whether users notice the intended message.

6. Audit for important information placed outside the task path.

### LAW-16.10 Measurement

<a id="law-16-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-03 | Errors caused by missed warnings. |
| M-13 | Recovery rate after a missed notice. |
| M-01 | Task completion when critical information is relocated. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-16.11 Validation protocol

<a id="law-16-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Notice test | Users see and act on the critical message. |
| Change blindness test | Users notice important changes after a redesign. |
| Interruption test | Non-urgent interruptions do not disrupt the task. |
| Salience test | Severity and visual weight match. |

### LAW-16.12 Edge cases and failure modes

<a id="law-16-12-edge-cases-and-failure-modes"></a>

- Users with attention differences may need more explicit cues.

- High-stakes environments require redundancy: visual, textual, and sometimes audible.

- Repeated warnings train users to ignore them.

- Mobile screen real estate forces trade-offs between salience and content.

### LAW-16.13 Cross-references

<a id="law-16-13-cross-references"></a>

#### Related laws

<a id="related-laws-15"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-03 | Law | Hick's Law |
| LAW-17 | Law | Cognitive Load Theory |
| STATE-09 | UI state | Validation State |
| STATE-10 | UI state | Warning State |

#### Related UI states

<a id="related-ui-states-15"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-09 | UI state | Validation State |
| STATE-10 | UI state | Warning State |
| STATE-16 | UI state | Disabled State |
| STATE-05 | UI state | Error State |
| STATE-06 | UI state | Permission Denied |
| STATE-18 | UI state | Timeout State |

#### Related production controls

<a id="related-production-controls-15"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-099 | Production control | Hallucination Checks |
| PR-077 | Production control | Stripe Webhooks |
| PR-081 | Production control | Sales Tax and VAT |
| PR-039 | Production control | Error Boundaries |
| PR-040 | Production control | Friendly Error Pages |
| PR-029 | Production control | Debouncing |

### LAW-16.14 Facilitation prompts

<a id="law-16-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?
- Are we warning before or after the consequential action?

### LAW-16.15 Common misapplications

<a id="law-16-15-common-misapplications"></a>

- Using the finding to justify shouting louder with more banners.
- Assuming users will read anything if it is important enough.
- Removing all guidance in the name of reducing clutter.

### LAW-16.16 Reviewer checklist

<a id="law-16-16-reviewer-checklist"></a>

- [ ] Critical messages sit at the point of action.
- [ ] Warnings appear before the action.
- [ ] Non-urgent content is deferred.
- [ ] Salience matches severity.
- [ ] Notice and recovery were tested.

### LAW-16.17 Workshop exercise

<a id="law-16-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-16.18 Documentation excerpt

<a id="law-16-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Selective Attention

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Selective Attention by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-16.19 Study questions

<a id="law-16-19-study-questions"></a>

- State Selective Attention in one sentence without using the word usability.
- Describe a real interface where Selective Attention is violated and the user pays the cost.
- What is the strongest evidence for Selective Attention, and what is its main limitation?
- How would you measure whether applying Selective Attention worked?
- When would it be correct to ignore Selective Attention?
- Which of your current screens is most exposed to this principle?

### LAW-16.20 Anti-pattern deep dive

<a id="law-16-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Error summaries at the top of long forms.** Users fix one field and never see the rest. The corrective action is: Show inline errors beside each field and a summary with anchor links.

**Banners for critical security warnings.** Users focused on the task miss them. The corrective action is: Interrupt the action with a modal or inline warning at the decision point.

**Toasts for errors that require action.** They disappear before the user can respond. The corrective action is: Use persistent inline messages for actionable errors.

**Autoplaying motion in peripheral regions.** It competes with the task and can trigger vestibular discomfort. The corrective action is: Limit motion to state changes the user initiated.

### LAW-16.21 Design critique script

<a id="law-16-21-design-critique-script"></a>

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

### LAW-16.22 Research evidence summary

<a id="law-16-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Robust experimental literature on attention, inattentional blindness, and change blindness. Effects are strong in controlled tasks and moderate in naturalistic settings. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-16.23 Teaching plan

<a id="law-16-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-16.24 Cross-domain examples

<a id="law-16-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-16.25 Measurement interpretation

<a id="law-16-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-17 - Cognitive Load Theory

<a id="law-17"></a>

| Field | Value |
| --- | --- |
| ID | LAW-17 |
| Also known as | Mental effort; intrinsic, extraneous, and germane load |
| Domain | Memory and information processing |
| Origin | John Sweller, educational psychology (1988) |
| Evidence tier | A |
| Primary tags | memory, attention, forms, navigation |
| Order in volume | 17 of 40 |

> **At a glance**
>
> The mental effort required to process information and perform a task is limited, and design can increase or decrease that effort.

### LAW-17.1 Definition and statement

<a id="law-17-1-definition-and-statement"></a>

The mental effort required to process information and perform a task is limited, and design can increase or decrease that effort.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-17.2 Origin and intellectual lineage

<a id="law-17-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | John Sweller, educational psychology |
| Year introduced | 1988 |
| Field | Memory and information processing |
| Evidence tier | A - Strong research base in educational psychology with applied extensions to interface design. Measurement in real products is indirect, typically through time, error, and self-report. |

### LAW-17.3 Mechanism

<a id="law-17-3-mechanism"></a>

Cognitive load has three components. Intrinsic load comes from the inherent complexity of the task and cannot be removed, only sequenced. Extraneous load comes from poor design: unclear labels, unnecessary steps, visual noise, and split attention. Germane load is the effort devoted to building understanding, which is productive.

The design target is to reduce extraneous load, manage intrinsic load through sequencing, and preserve germane load. A simplified interface that removes the information needed to build a correct mental model increases germane load later or produces errors.

Load is cumulative. Five small frictions on one screen can exceed one large friction, because each requires a context switch. This is why consistency and grouping matter more than the raw count of elements.

### LAW-17.4 Formal model

<a id="law-17-4-formal-model"></a>

```text
Total load = Intrinsic load + Extraneous load + Germane load
```

| Symbol | Meaning |
| --- | --- |
| Intrinsic load | Complexity inherent in the task and the user's expertise |
| Extraneous load | Effort imposed by poor design and unnecessary processing |
| Germane load | Effort devoted to building durable understanding |

**Worked example.** A tax form with 12 fields has high intrinsic load. Presenting all 12 at once adds extraneous load through visual search. Grouping them into income, deductions, and credits reduces extraneous load without changing the task.

### LAW-17.5 Evidence status and limitations

<a id="law-17-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Strong research base in educational psychology with applied extensions to interface design. Measurement in real products is indirect, typically through time, error, and self-report.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-17.6 Design rules

<a id="law-17-6-design-rules"></a>

1. **Remove unnecessary elements and steps.**
   Every irrelevant item consumes attention.

2. **Group related information.**
   Chunking reduces the number of separate items held in working memory.

3. **Sequence complex tasks into digestible steps.**
   Intrinsic load is managed by ordering, not by hiding.

4. **Use plain language and familiar patterns.**
   Translation and decoding are extraneous load.

5. **Avoid splitting attention between distant elements.**
   Integrated labels outperform legends that require cross-referencing.

6. **Preserve information needed for correct understanding.**
   Simplification that removes the model creates errors.

### LAW-17.7 Anti-patterns

<a id="law-17-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Dense dashboards with every metric visible. | Users cannot find the signal. | Promote a few key metrics and disclose the rest. |
| Splitting a form label from its field across columns. | Eye travel and memory load increase errors. | Keep labels adjacent to fields. |
| Jargon-heavy microcopy. | Users must translate instead of act. | Use user vocabulary. |
| Removing explanation to look simple. | Users guess and make errors. | Keep a short, clear explanation at the point of need. |

### LAW-17.8 Application by surface

<a id="law-17-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Whitespace, grouping, and visual hierarchy that guides the eye. |
| Mobile | One decision per screen, progressive disclosure, and native controls. |
| AI assistant | Short structured answers with a summary first; avoid ten-section walls of text. |
| Enterprise B2B | Role-based views that show only the relevant domain. |
| Marketing site | One idea per section and a clear reading order. |

### LAW-17.9 Implementation playbook

<a id="law-17-9-implementation-playbook"></a>

1. Audit a screen and count the separate elements the user must process.

2. Classify each as intrinsic, extraneous, or germane.

3. Remove or group extraneous elements.

4. Sequence intrinsic complexity into steps.

5. Preserve germane explanations at the point of need.

6. Test with a novice and measure time, errors, and confidence.

### LAW-17.10 Measurement

<a id="law-17-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time on task after load reduction. |
| M-03 | Error rate per field and per step. |
| M-09 | SUS or perceived difficulty. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-17.11 Validation protocol

<a id="law-17-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Novice test | A first-time user completes the task without external help. |
| Split-attention audit | Labels and explanations are adjacent to their targets. |
| Density preference test | Novices and experts can both work comfortably. |
| Error analysis | Errors cluster on high-load steps. |

### LAW-17.12 Edge cases and failure modes

<a id="law-17-12-edge-cases-and-failure-modes"></a>

- Expert users may prefer density; provide a density or detail preference.

- Some domains require exposing complexity for legal or safety reasons.

- Localization increases text length and can change layout load.

- Stress and fatigue amplify load; design for realistic conditions.

### LAW-17.13 Cross-references

<a id="law-17-13-cross-references"></a>

#### Related laws

<a id="related-laws-16"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-04 | Law | Miller's Law |
| LAW-15 | Law | Paradox of the Active User |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |
| STATE-33 | UI state | Multi-Step Form |

#### Related UI states

<a id="related-ui-states-16"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-33 | UI state | Multi-Step Form |
| STATE-03 | UI state | Saving State |
| STATE-09 | UI state | Validation State |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-16 | UI state | Disabled State |

#### Related production controls

<a id="related-production-controls-16"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-016 | Production control | Caching |
| PR-017 | Production control | Cache Invalidation |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### LAW-17.14 Facilitation prompts

<a id="law-17-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the user holding in mind at this step?
- Which elements are extraneous?
- Where is intrinsic complexity being dumped instead of sequenced?
- What explanation is necessary for a correct mental model?

### LAW-17.15 Common misapplications

<a id="law-17-15-common-misapplications"></a>

- Equating simplicity with removing information.
- Ignoring expert users who need density.
- Treating load as only visual, when language and sequence matter as much.

### LAW-17.16 Reviewer checklist

<a id="law-17-16-reviewer-checklist"></a>

- [ ] Extraneous elements are removed.
- [ ] Related items are grouped.
- [ ] Complex tasks are sequenced.
- [ ] Language is plain.
- [ ] Necessary explanations remain.

### LAW-17.17 Workshop exercise

<a id="law-17-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-17.18 Documentation excerpt

<a id="law-17-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Cognitive Load Theory

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Cognitive Load Theory by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-17.19 Study questions

<a id="law-17-19-study-questions"></a>

- State Cognitive Load Theory in one sentence without using the word usability.
- Describe a real interface where Cognitive Load Theory is violated and the user pays the cost.
- What is the strongest evidence for Cognitive Load Theory, and what is its main limitation?
- How would you measure whether applying Cognitive Load Theory worked?
- When would it be correct to ignore Cognitive Load Theory?
- Which of your current screens is most exposed to this principle?

### LAW-17.20 Anti-pattern deep dive

<a id="law-17-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Dense dashboards with every metric visible.** Users cannot find the signal. The corrective action is: Promote a few key metrics and disclose the rest.

**Splitting a form label from its field across columns.** Eye travel and memory load increase errors. The corrective action is: Keep labels adjacent to fields.

**Jargon-heavy microcopy.** Users must translate instead of act. The corrective action is: Use user vocabulary.

**Removing explanation to look simple.** Users guess and make errors. The corrective action is: Keep a short, clear explanation at the point of need.

### LAW-17.21 Design critique script

<a id="law-17-21-design-critique-script"></a>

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

### LAW-17.22 Research evidence summary

<a id="law-17-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Strong research base in educational psychology with applied extensions to interface design. Measurement in real products is indirect, typically through time, error, and self-report. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-17.23 Teaching plan

<a id="law-17-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-17.24 Cross-domain examples

<a id="law-17-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-17.25 Measurement interpretation

<a id="law-17-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-18 - Flow

<a id="law-18"></a>

| Field | Value |
| --- | --- |
| ID | LAW-18 |
| Also known as | Flow state; optimal experience |
| Domain | Engagement |
| Origin | Mihaly Csikszentmihalyi, positive psychology (1975) |
| Evidence tier | B |
| Primary tags | attention, performance, onboarding, process |
| Order in volume | 18 of 40 |

> **At a glance**
>
> People perform and feel best when challenge matches skill, goals are clear, feedback is immediate, and distractions are minimized.

### LAW-18.1 Definition and statement

<a id="law-18-1-definition-and-statement"></a>

People perform and feel best when challenge matches skill, goals are clear, feedback is immediate, and distractions are minimized.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-18.2 Origin and intellectual lineage

<a id="law-18-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Mihaly Csikszentmihalyi, positive psychology |
| Year introduced | 1975 |
| Field | Engagement |
| Evidence tier | B - Extensively studied in psychology, with reliable self-report measures. Causal claims about specific interface features are harder to isolate. |

### LAW-18.3 Mechanism

<a id="law-18-3-mechanism"></a>

Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

The challenge-skill balance is dynamic. Too little challenge produces boredom; too much produces anxiety. As skill grows, challenge must rise to sustain engagement, which is why progression systems work in learning and games.

Flow is fragile. Interruptions, ambiguous goals, delayed feedback, and unnecessary decisions break it. Products that support flow protect attention rather than fragmenting it.

### LAW-18.4 Formal model

<a id="law-18-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-18.5 Evidence status and limitations

<a id="law-18-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Extensively studied in psychology, with reliable self-report measures. Causal claims about specific interface features are harder to isolate.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-18.6 Design rules

<a id="law-18-6-design-rules"></a>

1. **Set a clear goal for the session.**
   Ambiguity about what to do next breaks absorption.

2. **Provide immediate feedback for every action.**
   Delayed feedback forces the user to check whether the system responded.

3. **Balance challenge with skill.**
   Progressive difficulty sustains engagement in learning and creative tools.

4. **Remove unnecessary interruptions.**
   Notifications and modals are the enemy of flow.

5. **Minimize decisions unrelated to the task.**
   Every settings choice is a context switch.

6. **Protect user control.**
   Flow requires a sense of agency.

### LAW-18.7 Anti-patterns

<a id="law-18-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Modal prompts during focused work. | They break the state and are often dismissed without reading. | Use non-blocking indicators and defer prompts to natural breaks. |
| Autosave with no visible state. | Users stop to check whether work is saved. | Show a subtle persistent indicator. |
| Forced tutorial steps in a creative tool. | Exploration is part of the task. | Teach in context and allow skipping. |
| Frequent full-screen transitions. | Each transition resets attention. | Prefer in-place updates and smooth transitions. |

### LAW-18.8 Application by surface

<a id="law-18-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Keyboard shortcuts, stable layout, and non-blocking notifications. |
| Mobile | Immersive mode for creative tasks, minimal chrome, and interruption controls. |
| AI assistant | Streaming output and minimal interruption during generation. |
| Enterprise B2B | Focus modes, saved views, and batch operations. |
| Marketing site | Not applicable in the same way; prioritize comprehension over immersion. |

### LAW-18.9 Implementation playbook

<a id="law-18-9-implementation-playbook"></a>

1. Map interruptions during a representative work session.

2. Remove or defer non-essential interruptions.

3. Ensure every action produces immediate feedback.

4. Provide shortcuts for repetitive actions.

5. Add a focus or do-not-disturb mode.

6. Measure session length and self-reported immersion.

### LAW-18.10 Measurement

<a id="law-18-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Session duration and uninterrupted work blocks. |
| M-06 | Return rate and session depth. |
| M-09 | Self-reported immersion or satisfaction. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-18.11 Validation protocol

<a id="law-18-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Interruption audit | Count interruptions during a 10-minute focused task. |
| Feedback test | Every action has visible immediate feedback. |
| Shortcut test | Power users can work without leaving the keyboard. |
| Session test | Users report losing track of time. |

### LAW-18.12 Edge cases and failure modes

<a id="law-18-12-edge-cases-and-failure-modes"></a>

- Some tasks should not be immersive, such as compliance or safety checks.

- Accessibility may require explicit interruptions for status changes.

- Flow is not universally desirable; some users prefer quick, transactional sessions.

- Mobile interruptions from the OS cannot be fully controlled.

### LAW-18.13 Cross-references

<a id="law-18-13-cross-references"></a>

#### Related laws

<a id="related-laws-17"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-16 | Law | Selective Attention |
| LAW-17 | Law | Cognitive Load Theory |
| STATE-26 | UI state | Hover / Focus / Pressed |

#### Related UI states

<a id="related-ui-states-17"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-01 | UI state | Empty State |
| STATE-24 | UI state | First-Time User |
| STATE-25 | UI state | Completion State |
| STATE-33 | UI state | Multi-Step Form |
| STATE-36 | UI state | Deferred Deep Link |

#### Related production controls

<a id="related-production-controls-17"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-029 | Production control | Debouncing |
| PR-096 | Production control | Streaming |
| PR-018 | Production control | Load Testing |
| PR-033 | Production control | Bundle Size |
| PR-004 | Production control | Migrations |

### LAW-18.14 Facilitation prompts

<a id="law-18-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?
- Are our notifications worth the interruption?

### LAW-18.15 Common misapplications

<a id="law-18-15-common-misapplications"></a>

- Using flow to justify addictive design.
- Removing necessary warnings to preserve immersion.
- Assuming flow is the goal for every product.

### LAW-18.16 Reviewer checklist

<a id="law-18-16-reviewer-checklist"></a>

- [ ] Session goals are clear.
- [ ] Feedback is immediate.
- [ ] Interruptions are minimized.
- [ ] Shortcuts exist for power users.
- [ ] Necessary warnings remain.

### LAW-18.17 Workshop exercise

<a id="law-18-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-18.18 Documentation excerpt

<a id="law-18-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Flow

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Flow by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-18.19 Study questions

<a id="law-18-19-study-questions"></a>

- State Flow in one sentence without using the word usability.
- Describe a real interface where Flow is violated and the user pays the cost.
- What is the strongest evidence for Flow, and what is its main limitation?
- How would you measure whether applying Flow worked?
- When would it be correct to ignore Flow?
- Which of your current screens is most exposed to this principle?

### LAW-18.20 Anti-pattern deep dive

<a id="law-18-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Modal prompts during focused work.** They break the state and are often dismissed without reading. The corrective action is: Use non-blocking indicators and defer prompts to natural breaks.

**Autosave with no visible state.** Users stop to check whether work is saved. The corrective action is: Show a subtle persistent indicator.

**Forced tutorial steps in a creative tool.** Exploration is part of the task. The corrective action is: Teach in context and allow skipping.

**Frequent full-screen transitions.** Each transition resets attention. The corrective action is: Prefer in-place updates and smooth transitions.

### LAW-18.21 Design critique script

<a id="law-18-21-design-critique-script"></a>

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

### LAW-18.22 Research evidence summary

<a id="law-18-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Extensively studied in psychology, with reliable self-report measures. Causal claims about specific interface features are harder to isolate. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-18.23 Teaching plan

<a id="law-18-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-18.24 Cross-domain examples

<a id="law-18-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-18.25 Measurement interpretation

<a id="law-18-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

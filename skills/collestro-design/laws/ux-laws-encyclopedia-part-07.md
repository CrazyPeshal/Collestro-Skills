# Volume 2 - UX Laws and Perceptual Principles (Part 7 of 7)

## LAW-37 - Conway's Law

<a id="law-37"></a>

| Field | Value |
| --- | --- |
| ID | LAW-37 |
| Also known as | Organizational mirroring |
| Domain | Measurement and change |
| Origin | Melvin Conway, 'How Do Committees Invent?' (1967) |
| Evidence tier | B |
| Primary tags | process, performance, data |
| Order in volume | 37 of 40 |

> **At a glance**
>
> Organizations design systems that mirror their communication structures.

### LAW-37.1 Definition and statement

<a id="law-37-1-definition-and-statement"></a>

Organizations design systems that mirror their communication structures.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-37.2 Origin and intellectual lineage

<a id="law-37-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Melvin Conway, 'How Do Committees Invent?' |
| Year introduced | 1967 |
| Field | Measurement and change |
| Evidence tier | B - Supported by case studies and software architecture research. The mechanism is coordination cost, which is measurable. |

### LAW-37.3 Mechanism

<a id="law-37-3-mechanism"></a>

The paths of communication within an organization become the interfaces of the system. If four teams work on a compiler, the compiler will have four main components. Boundaries between teams become boundaries between modules.

This is not a mystical claim but a practical consequence of coordination cost. Work is split along the lines where people can collaborate easily, and the resulting architecture reflects those lines.

The implication is that organizational change and architectural change are coupled. Reorganizing teams changes the system; changing the system requires changing communication paths. Ignoring this produces slow, conflicted delivery.

### LAW-37.4 Formal model

<a id="law-37-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-37.5 Evidence status and limitations

<a id="law-37-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Supported by case studies and software architecture research. The mechanism is coordination cost, which is measurable.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-37.6 Design rules

<a id="law-37-6-design-rules"></a>

1. **Design teams around the architecture you want.**
   Team boundaries become system boundaries.

2. **Create cross-functional teams for cross-cutting features.**
   Reduces handoffs.

3. **Make communication paths explicit.**
   Hidden dependencies create hidden delays.

4. **Align ownership with data and interfaces.**
   Clear ownership reduces coordination cost.

5. **Expect architectural drift after reorgs.**
   Plan for it.

6. **Use internal platforms to reduce duplicate work.**
   A platform team can serve multiple product teams.

### LAW-37.7 Anti-patterns

<a id="law-37-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Component teams with no end-to-end ownership. | Every feature requires handoffs. | Form cross-functional teams. |
| Reorganizing without considering architecture. | The system drifts. | Plan architectural impact. |
| Multiple teams building the same capability. | Duplicate work and inconsistent UX. | Create a platform owner. |
| Architecture review boards without implementation authority. | Decisions are ignored. | Give teams ownership and standards. |

### LAW-37.8 Application by surface

<a id="law-37-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Frontend platform teams serving product teams. |
| Mobile | Shared mobile platform team. |
| AI assistant | Model platform team separate from product teams. |
| Enterprise B2B | Domain-aligned teams with clear data ownership. |
| Marketing site | Growth team owning the site end to end. |

### LAW-37.9 Implementation playbook

<a id="law-37-9-implementation-playbook"></a>

1. Map teams and their communication paths.

2. Compare with the intended architecture.

3. Identify handoffs and duplicate capabilities.

4. Realign teams around value streams.

5. Define ownership for shared platforms.

6. Review after reorganizations.

### LAW-37.10 Measurement

<a id="law-37-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Lead time for cross-cutting changes. |
| M-18 | Incidents caused by handoff failures. |
| M-06 | Delivery predictability. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-37.11 Validation protocol

<a id="law-37-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Ownership audit | Every capability has an owner. |
| Handoff map | Cross-team dependencies are visible. |
| Duplicate audit | No duplicated capabilities. |
| Reorg review | Architecture impact is assessed. |

### LAW-37.12 Edge cases and failure modes

<a id="law-37-12-edge-cases-and-failure-modes"></a>

- Small startups have flexible communication and can defer structure.

- Regulated environments may require separate teams.

- Platform teams can become bottlenecks.

- Conway's Law is descriptive, not deterministic.

### LAW-37.13 Cross-references

<a id="law-37-13-cross-references"></a>

#### Related laws

<a id="related-laws-36"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-38 | Law | Brooks's Law |
| LAW-39 | Law | Hofstadter's Law |
| LAW-36 | Law | Chesterton's Fence |

#### Related UI states

<a id="related-ui-states-36"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-20 | UI state | Upload / Download State |
| STATE-23 | UI state | Maintenance State |
| STATE-15 | UI state | Partial Success |
| STATE-19 | UI state | Conflict State |
| STATE-31 | UI state | Old Data State |
| STATE-32 | UI state | Sync State |

#### Related production controls

<a id="related-production-controls-36"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-066 | Production control | CI/CD |
| PR-035 | Production control | Structured Logs |
| PR-004 | Production control | Migrations |
| PR-001 | Production control | Indexes |
| PR-002 | Production control | N+1 Queries |

### LAW-37.14 Facilitation prompts

<a id="law-37-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- How does our org chart show up in our architecture?
- Where are handoffs slowing delivery?
- Which capabilities have no clear owner?
- What would change if we reorganized around value streams?

### LAW-37.15 Common misapplications

<a id="law-37-15-common-misapplications"></a>

- Using it to justify the current architecture as inevitable.
- Reorganizing constantly in search of a perfect structure.
- Ignoring informal communication paths.

### LAW-37.16 Reviewer checklist

<a id="law-37-16-reviewer-checklist"></a>

- [ ] Team boundaries align with architecture.
- [ ] Cross-functional ownership exists.
- [ ] Shared platforms have owners.
- [ ] Handoffs are mapped.
- [ ] Reorg impact is assessed.

### LAW-37.17 Workshop exercise

<a id="law-37-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-37.18 Documentation excerpt

<a id="law-37-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Conway's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Conway's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-37.19 Study questions

<a id="law-37-19-study-questions"></a>

- State Conway's Law in one sentence without using the word usability.
- Describe a real interface where Conway's Law is violated and the user pays the cost.
- What is the strongest evidence for Conway's Law, and what is its main limitation?
- How would you measure whether applying Conway's Law worked?
- When would it be correct to ignore Conway's Law?
- Which of your current screens is most exposed to this principle?

### LAW-37.20 Anti-pattern deep dive

<a id="law-37-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Component teams with no end-to-end ownership.** Every feature requires handoffs. The corrective action is: Form cross-functional teams.

**Reorganizing without considering architecture.** The system drifts. The corrective action is: Plan architectural impact.

**Multiple teams building the same capability.** Duplicate work and inconsistent UX. The corrective action is: Create a platform owner.

**Architecture review boards without implementation authority.** Decisions are ignored. The corrective action is: Give teams ownership and standards.

### LAW-37.21 Design critique script

<a id="law-37-21-design-critique-script"></a>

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

### LAW-37.22 Research evidence summary

<a id="law-37-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Supported by case studies and software architecture research. The mechanism is coordination cost, which is measurable. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-37.23 Teaching plan

<a id="law-37-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-37.24 Cross-domain examples

<a id="law-37-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-37.25 Measurement interpretation

<a id="law-37-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-38 - Brooks's Law

<a id="law-38"></a>

| Field | Value |
| --- | --- |
| ID | LAW-38 |
| Also known as | Adding manpower to a late project |
| Domain | Measurement and change |
| Origin | Fred Brooks, 'The Mythical Man-Month' (1975) |
| Evidence tier | B |
| Primary tags | process, performance |
| Order in volume | 38 of 40 |

> **At a glance**
>
> Adding manpower to a late software project makes it later.

### LAW-38.1 Definition and statement

<a id="law-38-1-definition-and-statement"></a>

Adding manpower to a late software project makes it later.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-38.2 Origin and intellectual lineage

<a id="law-38-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Fred Brooks, 'The Mythical Man-Month' |
| Year introduced | 1975 |
| Field | Measurement and change |
| Evidence tier | B - A widely cited project management observation with supporting case evidence. The magnitude depends on task divisibility and onboarding cost. |

### LAW-38.3 Mechanism

<a id="law-38-3-mechanism"></a>

New people require training from existing team members, which reduces productive capacity in the short term. Communication paths grow quadratically with team size, increasing coordination overhead. Some tasks cannot be parallelized, so additional people cannot compress them.

The law is not an argument against adding people ever. It is an argument that adding people is an investment with a delayed payoff, appropriate only when the remaining work is separable and the timeline allows onboarding.

The underlying issue is the confusion between effort and progress. Software progress is constrained by dependencies, communication, and sequential work, not only by hours.

### LAW-38.4 Formal model

<a id="law-38-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-38.5 Evidence status and limitations

<a id="law-38-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** A widely cited project management observation with supporting case evidence. The magnitude depends on task divisibility and onboarding cost.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-38.6 Design rules

<a id="law-38-6-design-rules"></a>

1. **Do not add people to a late project without reducing scope.**
   Capacity does not buy time in the short term.

2. **Onboard before the crunch.**
   Training is a schedule cost.

3. **Split work along clean boundaries.**
   Parallel work requires independence.

4. **Prefer fewer, more senior people for late-stage recovery.**
   Communication cost dominates.

5. **Cut scope to protect the date.**
   Scope is the most flexible variable.

6. **Track the real critical path.**
   Effort is not progress.

### LAW-38.7 Anti-patterns

<a id="law-38-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Doubling the team in the final sprint. | Coordination cost exceeds capacity gain. | Freeze scope and add targeted expertise only. |
| Assigning new hires to the most critical path. | Highest-risk work needs the most context. | Give them independent, well-specified tasks. |
| Measuring progress by hours logged. | Hours do not equal output. | Measure working software. |
| Assuming all tasks are parallelizable. | Sequential dependencies dominate. | Identify the critical path. |

### LAW-38.8 Application by surface

<a id="law-38-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Late frontend work split by route. |
| Mobile | Platform-specific teams with clear boundaries. |
| AI assistant | Model integration as a sequential dependency. |
| Enterprise B2B | Integration work that cannot be parallelized. |
| Marketing site | Content and design as separate tracks. |

### LAW-38.9 Implementation playbook

<a id="law-38-9-implementation-playbook"></a>

1. Identify the critical path.

2. Determine whether remaining work is separable.

3. If adding people, plan onboarding and pair them with mentors.

4. Reduce scope to match capacity.

5. Protect the team from additional interruptions.

6. Review the outcome and update estimates.

### LAW-38.10 Measurement

<a id="law-38-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Delivery against the committed scope. |
| M-18 | Change failure rate during crunches. |
| M-06 | Team health and retention. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-38.11 Validation protocol

<a id="law-38-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Critical path review | Sequential dependencies are identified. |
| Onboarding plan | New people have mentors and defined tasks. |
| Scope review | Scope was cut before adding people. |
| Outcome review | The date and quality were both assessed. |

### LAW-38.12 Edge cases and failure modes

<a id="law-38-12-edge-cases-and-failure-modes"></a>

- Some work is genuinely parallelizable and benefits from more people.

- Expert contractors can add capacity with low onboarding.

- Long projects may need more people to sustain pace.

- Small teams may already be under capacity.

### LAW-38.13 Cross-references

<a id="law-38-13-cross-references"></a>

#### Related laws

<a id="related-laws-37"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-13 | Law | Parkinson's Law |
| LAW-37 | Law | Conway's Law |
| LAW-39 | Law | Hofstadter's Law |

#### Related UI states

<a id="related-ui-states-37"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-23 | UI state | Maintenance State |
| STATE-35 | UI state | Update Required |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-02 | UI state | Loading State |
| STATE-03 | UI state | Saving State |
| STATE-04 | UI state | Progress State |

#### Related production controls

<a id="related-production-controls-37"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-066 | Production control | CI/CD |
| PR-035 | Production control | Structured Logs |
| PR-018 | Production control | Load Testing |
| PR-033 | Production control | Bundle Size |
| PR-004 | Production control | Migrations |

### LAW-38.14 Facilitation prompts

<a id="law-38-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the critical path?
- Is the remaining work separable?
- What scope can we cut instead of adding people?
- Who will onboard new joiners?

### LAW-38.15 Common misapplications

<a id="law-38-15-common-misapplications"></a>

- Refusing to staff adequately.
- Using the law to justify chronic underinvestment.
- Ignoring tasks that do scale with people.

### LAW-38.16 Reviewer checklist

<a id="law-38-16-reviewer-checklist"></a>

- [ ] Critical path is known.
- [ ] Work is separable.
- [ ] Onboarding is planned.
- [ ] Scope is adjusted.
- [ ] Outcome is reviewed.

### LAW-38.17 Workshop exercise

<a id="law-38-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-38.18 Documentation excerpt

<a id="law-38-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Brooks's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Brooks's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-38.19 Study questions

<a id="law-38-19-study-questions"></a>

- State Brooks's Law in one sentence without using the word usability.
- Describe a real interface where Brooks's Law is violated and the user pays the cost.
- What is the strongest evidence for Brooks's Law, and what is its main limitation?
- How would you measure whether applying Brooks's Law worked?
- When would it be correct to ignore Brooks's Law?
- Which of your current screens is most exposed to this principle?

### LAW-38.20 Anti-pattern deep dive

<a id="law-38-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Doubling the team in the final sprint.** Coordination cost exceeds capacity gain. The corrective action is: Freeze scope and add targeted expertise only.

**Assigning new hires to the most critical path.** Highest-risk work needs the most context. The corrective action is: Give them independent, well-specified tasks.

**Measuring progress by hours logged.** Hours do not equal output. The corrective action is: Measure working software.

**Assuming all tasks are parallelizable.** Sequential dependencies dominate. The corrective action is: Identify the critical path.

### LAW-38.21 Design critique script

<a id="law-38-21-design-critique-script"></a>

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

### LAW-38.22 Research evidence summary

<a id="law-38-22-research-evidence-summary"></a>

The evidence tier for this principle is B. A widely cited project management observation with supporting case evidence. The magnitude depends on task divisibility and onboarding cost. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-38.23 Teaching plan

<a id="law-38-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-38.24 Cross-domain examples

<a id="law-38-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-38.25 Measurement interpretation

<a id="law-38-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-39 - Hofstadter's Law

<a id="law-39"></a>

| Field | Value |
| --- | --- |
| ID | LAW-39 |
| Also known as | Planning fallacy in software |
| Domain | Measurement and change |
| Origin | Douglas Hofstadter, 'Gödel, Escher, Bach' (1979) |
| Evidence tier | B |
| Primary tags | process, performance |
| Order in volume | 39 of 40 |

> **At a glance**
>
> It always takes longer than you expect, even when you take into account Hofstadter's Law.

### LAW-39.1 Definition and statement

<a id="law-39-1-definition-and-statement"></a>

It always takes longer than you expect, even when you take into account Hofstadter's Law.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-39.2 Origin and intellectual lineage

<a id="law-39-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Douglas Hofstadter, 'Gödel, Escher, Bach' |
| Year introduced | 1979 |
| Field | Measurement and change |
| Evidence tier | B - Strong evidence for the planning fallacy in behavioral economics. Software-specific estimates show consistent over-optimism. |

### LAW-39.3 Mechanism

<a id="law-39-3-mechanism"></a>

Estimates are built from imagined ideal sequences. Real work includes integration, review, debugging, communication, and unexpected dependencies. People also anchor on the most similar past project and underestimate its differences.

The law describes the planning fallacy: a systematic tendency to underestimate duration and overestimate capacity. It is not pessimism; it is an empirical regularity across domains.

The response is not to multiply every estimate by a constant but to decompose work, use historical data, buffer explicitly, and re-estimate as learning accumulates.

### LAW-39.4 Formal model

<a id="law-39-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-39.5 Evidence status and limitations

<a id="law-39-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Strong evidence for the planning fallacy in behavioral economics. Software-specific estimates show consistent over-optimism.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-39.6 Design rules

<a id="law-39-6-design-rules"></a>

1. **Decompose work into small, estimable units.**
   Large vague items hide unknowns.

2. **Use historical velocity.**
   Past throughput beats intuition.

3. **Buffer explicitly.**
   Hidden buffers become invisible and are consumed silently.

4. **Re-estimate at each milestone.**
   Learning changes the estimate.

5. **Separate effort from elapsed time.**
   Waiting and dependencies add calendar time.

6. **Communicate ranges, not single points.**
   Ranges are more honest and more useful.

### LAW-39.7 Anti-patterns

<a id="law-39-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Single-point estimates presented as commitments. | They create false certainty. | Give ranges and confidence. |
| Padding every task individually. | Buffers multiply and hide the critical path. | Buffer at the project level. |
| Ignoring integration and review time. | They are the largest hidden cost. | Include them explicitly. |
| Cutting testing to protect the date. | Defects cost more later. | Protect verification and cut scope. |

### LAW-39.8 Application by surface

<a id="law-39-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Frontend estimates that omit QA and review. |
| Mobile | Store review time excluded from launch dates. |
| AI assistant | Model evaluation and prompt iteration underestimated. |
| Enterprise B2B | Integration and procurement time omitted. |
| Marketing site | Content and legal review omitted. |

### LAW-39.9 Implementation playbook

<a id="law-39-9-implementation-playbook"></a>

1. Decompose into units of one to three days.

2. Compare with similar past work.

3. Add explicit buffers for integration and review.

4. Communicate a range with a confidence level.

5. Re-estimate at each milestone.

6. Record actuals for future calibration.

### LAW-39.10 Measurement

<a id="law-39-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Estimate accuracy across releases. |
| M-18 | Change failure rate when schedules slip. |
| M-06 | Predictability of delivery. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-39.11 Validation protocol

<a id="law-39-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Retrospective review | Estimates compared with actuals. |
| Decomposition test | No item is larger than three days. |
| Buffer test | Buffers are explicit and visible. |
| Re-estimation test | Estimates are updated at milestones. |

### LAW-39.12 Edge cases and failure modes

<a id="law-39-12-edge-cases-and-failure-modes"></a>

- Some teams are well calibrated; do not over-correct.

- External deadlines may be fixed.

- Repeated tasks become more estimable.

- Incentives can distort estimates.

### LAW-39.13 Cross-references

<a id="law-39-13-cross-references"></a>

#### Related laws

<a id="related-laws-38"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-13 | Law | Parkinson's Law |
| LAW-38 | Law | Brooks's Law |
| LAW-34 | Law | Goodhart's Law |

#### Related UI states

<a id="related-ui-states-38"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-23 | UI state | Maintenance State |
| STATE-35 | UI state | Update Required |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-02 | UI state | Loading State |
| STATE-03 | UI state | Saving State |
| STATE-04 | UI state | Progress State |

#### Related production controls

<a id="related-production-controls-38"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-034 | Production control | Error Tracking |
| PR-066 | Production control | CI/CD |
| PR-035 | Production control | Structured Logs |
| PR-018 | Production control | Load Testing |
| PR-033 | Production control | Bundle Size |
| PR-004 | Production control | Migrations |

### LAW-39.14 Facilitation prompts

<a id="law-39-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What does history say about similar work?
- Are integration and review in the estimate?
- Did we give a range or a false point?
- When will we re-estimate?

### LAW-39.15 Common misapplications

<a id="law-39-15-common-misapplications"></a>

- Multiplying all estimates by a fixed factor.
- Using the law to justify chronic lateness.
- Hiding buffers from stakeholders.

### LAW-39.16 Reviewer checklist

<a id="law-39-16-reviewer-checklist"></a>

- [ ] Work is decomposed.
- [ ] Historical data is used.
- [ ] Buffers are explicit.
- [ ] Ranges are communicated.
- [ ] Actuals are recorded.

### LAW-39.17 Workshop exercise

<a id="law-39-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-39.18 Documentation excerpt

<a id="law-39-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Hofstadter's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Hofstadter's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-39.19 Study questions

<a id="law-39-19-study-questions"></a>

- State Hofstadter's Law in one sentence without using the word usability.
- Describe a real interface where Hofstadter's Law is violated and the user pays the cost.
- What is the strongest evidence for Hofstadter's Law, and what is its main limitation?
- How would you measure whether applying Hofstadter's Law worked?
- When would it be correct to ignore Hofstadter's Law?
- Which of your current screens is most exposed to this principle?

### LAW-39.20 Anti-pattern deep dive

<a id="law-39-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Single-point estimates presented as commitments.** They create false certainty. The corrective action is: Give ranges and confidence.

**Padding every task individually.** Buffers multiply and hide the critical path. The corrective action is: Buffer at the project level.

**Ignoring integration and review time.** They are the largest hidden cost. The corrective action is: Include them explicitly.

**Cutting testing to protect the date.** Defects cost more later. The corrective action is: Protect verification and cut scope.

### LAW-39.21 Design critique script

<a id="law-39-21-design-critique-script"></a>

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

### LAW-39.22 Research evidence summary

<a id="law-39-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Strong evidence for the planning fallacy in behavioral economics. Software-specific estimates show consistent over-optimism. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-39.23 Teaching plan

<a id="law-39-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-39.24 Cross-domain examples

<a id="law-39-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-39.25 Measurement interpretation

<a id="law-39-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-40 - Mere Exposure Effect

<a id="law-40"></a>

| Field | Value |
| --- | --- |
| ID | LAW-40 |
| Also known as | Familiarity preference; repetition effect |
| Domain | Familiarity and learning |
| Origin | Robert Zajonc, social psychology (1968) |
| Evidence tier | A |
| Primary tags | memory, trust, content, process |
| Order in volume | 40 of 40 |

> **At a glance**
>
> Repeated exposure to a stimulus increases liking for it, even without any positive reinforcement.

### LAW-40.1 Definition and statement

<a id="law-40-1-definition-and-statement"></a>

Repeated exposure to a stimulus increases liking for it, even without any positive reinforcement.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-40.2 Origin and intellectual lineage

<a id="law-40-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Robert Zajonc, social psychology |
| Year introduced | 1968 |
| Field | Familiarity and learning |
| Evidence tier | A - Robust and replicated, though effect sizes vary. Strong for ambiguous stimuli and weaker for strongly valenced ones. |

### LAW-40.3 Mechanism

<a id="law-40-3-mechanism"></a>

Familiarity reduces uncertainty. The brain processes familiar stimuli more fluently, and fluency is experienced as pleasant. This is why repeated exposure to a design, brand, or interface increases preference over time.

The effect has limits. Over-exposure can produce boredom or annoyance, and initial negative impressions may not be reversed by repetition alone. The effect is strongest for ambiguous or neutral stimuli.

In product design, mere exposure explains why redesigns often feel wrong at first and better after a few days. It also explains why brand consistency matters and why radical visual changes need time to be judged fairly.

### LAW-40.4 Formal model

<a id="law-40-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-40.5 Evidence status and limitations

<a id="law-40-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Robust and replicated, though effect sizes vary. Strong for ambiguous stimuli and weaker for strongly valenced ones.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-40.6 Design rules

<a id="law-40-6-design-rules"></a>

1. **Give redesigns an adjustment period before judging.**
   Initial reactions are biased toward the familiar.

2. **Maintain brand and pattern consistency.**
   Familiarity compounds into preference.

3. **Do not redesign for novelty alone.**
   Novelty imposes a learning and liking cost.

4. **Use repetition for learning.**
   Repeated exposure aids recognition.

5. **Test after repeated use, not only first exposure.**
   First impressions are not the whole story.

6. **Watch for over-exposure.**
   Repetition can become fatigue.

### LAW-40.7 Anti-patterns

<a id="law-40-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Judging a redesign on first exposure. | Users are biased toward the old design. | Test after several sessions. |
| Changing the visual system every quarter. | Users never become familiar. | Stabilize and iterate gradually. |
| Assuming initial dislike means failure. | Familiarity may change it. | Measure over time. |
| Overusing a jingle or animation. | Repetition becomes annoyance. | Vary and rest. |

### LAW-40.8 Application by surface

<a id="law-40-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Stable layouts and visual language. |
| Mobile | Consistent navigation and gestures. |
| AI assistant | Consistent response structure. |
| Enterprise B2B | Familiar workflows across modules. |
| Marketing site | Consistent brand assets. |

### LAW-40.9 Implementation playbook

<a id="law-40-9-implementation-playbook"></a>

1. Plan a settling period for major redesigns.

2. Measure satisfaction at day 1, day 7, and day 30.

3. Keep familiar elements during transitions.

4. Avoid unnecessary visual churn.

5. Test with repeated use.

6. Monitor for fatigue.

### LAW-40.10 Measurement

<a id="law-40-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-09 | Satisfaction over repeated sessions. |
| M-06 | Retention after redesign. |
| M-25 | Complaints that fade after repeated use. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-40.11 Validation protocol

<a id="law-40-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Repeated-exposure test | Preference stabilizes after several sessions. |
| Novelty test | Changes are not merely novel. |
| Consistency audit | Patterns are stable. |
| Fatigue test | Repeated elements do not annoy. |

### LAW-40.12 Edge cases and failure modes

<a id="law-40-12-edge-cases-and-failure-modes"></a>

- Strongly negative first impressions may not be recoverable.

- Cultural differences affect novelty seeking.

- High-frequency products reach familiarity faster.

- Accessibility issues do not improve with exposure.

### LAW-40.13 Cross-references

<a id="law-40-13-cross-references"></a>

#### Related laws

<a id="related-laws-39"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-28 | Law | Gestalt Past Experience |

#### Related UI states

<a id="related-ui-states-39"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-07 | UI state | Success State |
| STATE-23 | UI state | Maintenance State |
| STATE-35 | UI state | Update Required |
| STATE-01 | UI state | Empty State |
| STATE-24 | UI state | First-Time User |

#### Related production controls

<a id="related-production-controls-39"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-072 | Production control | Changelogs |
| PR-090 | Production control | SEO Basics |
| PR-070 | Production control | Seed Data |
| PR-041 | Production control | Status Page |
| PR-071 | Production control | Versioning |
| PR-015 | Production control | Timezones |

### LAW-40.14 Facilitation prompts

<a id="law-40-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Are we judging a redesign too early?
- How much of our preference is familiarity?
- Are we changing things for novelty alone?
- Have we measured satisfaction after repeated use?

### LAW-40.15 Common misapplications

<a id="law-40-15-common-misapplications"></a>

- Excusing a bad design because users will get used to it.
- Using repetition to normalize dark patterns.
- Resisting necessary change in the name of familiarity.

### LAW-40.16 Reviewer checklist

<a id="law-40-16-reviewer-checklist"></a>

- [ ] Redesigns are measured over time.
- [ ] Consistency is maintained.
- [ ] Novelty is justified.
- [ ] Repeated use is tested.
- [ ] Fatigue is monitored.

### LAW-40.17 Workshop exercise

<a id="law-40-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-40.18 Documentation excerpt

<a id="law-40-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Mere Exposure Effect

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Mere Exposure Effect by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-40.19 Study questions

<a id="law-40-19-study-questions"></a>

- State Mere Exposure Effect in one sentence without using the word usability.
- Describe a real interface where Mere Exposure Effect is violated and the user pays the cost.
- What is the strongest evidence for Mere Exposure Effect, and what is its main limitation?
- How would you measure whether applying Mere Exposure Effect worked?
- When would it be correct to ignore Mere Exposure Effect?
- Which of your current screens is most exposed to this principle?

### LAW-40.20 Anti-pattern deep dive

<a id="law-40-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Judging a redesign on first exposure.** Users are biased toward the old design. The corrective action is: Test after several sessions.

**Changing the visual system every quarter.** Users never become familiar. The corrective action is: Stabilize and iterate gradually.

**Assuming initial dislike means failure.** Familiarity may change it. The corrective action is: Measure over time.

**Overusing a jingle or animation.** Repetition becomes annoyance. The corrective action is: Vary and rest.

### LAW-40.21 Design critique script

<a id="law-40-21-design-critique-script"></a>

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

### LAW-40.22 Research evidence summary

<a id="law-40-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Robust and replicated, though effect sizes vary. Strong for ambiguous stimuli and weaker for strongly valenced ones. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-40.23 Teaching plan

<a id="law-40-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-40.24 Cross-domain examples

<a id="law-40-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-40.25 Measurement interpretation

<a id="law-40-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

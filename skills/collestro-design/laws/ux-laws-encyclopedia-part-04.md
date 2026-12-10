# Volume 2 - UX Laws and Perceptual Principles (Part 4 of 7)

## LAW-19 - Gestalt Proximity

<a id="law-19"></a>

| Field | Value |
| --- | --- |
| ID | LAW-19 |
| Also known as | Law of proximity |
| Domain | Visual perception |
| Origin | Max Wertheimer, Gestalt psychology (1923) |
| Evidence tier | A |
| Primary tags | attention, navigation, forms, desktop |
| Order in volume | 19 of 40 |

> **At a glance**
>
> Elements placed close together are perceived as related, and elements placed far apart are perceived as separate.

### LAW-19.1 Definition and statement

<a id="law-19-1-definition-and-statement"></a>

Elements placed close together are perceived as related, and elements placed far apart are perceived as separate.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-19.2 Origin and intellectual lineage

<a id="law-19-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Max Wertheimer, Gestalt psychology |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Foundational and extensively replicated in perceptual psychology. One of the most reliable grouping principles. |

### LAW-19.3 Mechanism

<a id="law-19-3-mechanism"></a>

The visual system groups by spatial distance before it reads meaning. Proximity is the strongest grouping cue and operates pre-attentively, before conscious attention.

Designers use proximity to encode relationships without borders or labels: a caption close to an image belongs to it; a label close to a field belongs to it; related filters in a cluster read as one control group.

Proximity is relational. Increasing whitespace between groups can clarify structure as effectively as decreasing space within groups, and the ratio between the two matters more than either distance alone.

### LAW-19.4 Formal model

<a id="law-19-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-19.5 Evidence status and limitations

<a id="law-19-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Foundational and extensively replicated in perceptual psychology. One of the most reliable grouping principles.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-19.6 Design rules

<a id="law-19-6-design-rules"></a>

1. **Place labels adjacent to their controls.**
   Distance creates ambiguity about ownership.

2. **Group related actions together.**
   Users scan groups, not individual items.

3. **Use whitespace to separate unrelated groups.**
   Separation is as important as grouping.

4. **Keep spacing consistent within a group.**
   Inconsistent spacing reads as accidental or meaningful.

5. **Use a spacing scale.**
   Arbitrary spacing produces accidental groupings.

6. **Test grouping at different viewport sizes.**
   Proximity relationships can break during responsive reflow.

### LAW-19.7 Anti-patterns

<a id="law-19-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Labels far from their inputs. | Users must trace lines across the screen. | Place labels above or beside their fields. |
| Filter rows with equal spacing across unrelated filters. | Everything reads as one group. | Cluster related filters and separate categories. |
| Cards with equal internal and external padding. | The card boundary is invisible. | Increase external spacing or add a border. |
| Dense tables with no row separation. | Users lose their place across columns. | Use row striping or adequate row height. |

### LAW-19.8 Application by surface

<a id="law-19-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | An 8 pt spacing scale with 24-32 px between sections. |
| Mobile | Compact internal spacing and generous section separation. |
| AI assistant | Message blocks separated by clear whitespace and avatars. |
| Enterprise B2B | Table groups, section headers, and toolbars separated by elevation. |
| Marketing site | Section spacing larger than element spacing within sections. |

### LAW-19.9 Implementation playbook

<a id="law-19-9-implementation-playbook"></a>

1. Audit spacing and identify accidental groupings.

2. Define a spacing scale and apply it consistently.

3. Group related controls and separate unrelated groups.

4. Check labels against their controls.

5. Test at all responsive breakpoints.

6. Squint-test to see whether groups read correctly.

### LAW-19.10 Measurement

<a id="law-19-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to locate a control within a group. |
| M-03 | Errors from misread grouping. |
| M-09 | Perceived clarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-19.11 Validation protocol

<a id="law-19-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Squint test | Groups are visible at a glance. |
| Label association test | Users correctly pair labels with controls. |
| Responsive test | Grouping survives reflow. |
| Scan test | Users find the target group first. |

### LAW-19.12 Edge cases and failure modes

<a id="law-19-12-edge-cases-and-failure-modes"></a>

- Dense expert tools may require tighter spacing; provide density controls.

- Cultural reading patterns affect scanning order.

- Large touch targets can force spacing changes that alter grouping.

- Localization can expand labels and break adjacency.

### LAW-19.13 Cross-references

<a id="law-19-13-cross-references"></a>

#### Related laws

<a id="related-laws-18"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-20 | Law | Gestalt Similarity |
| LAW-23 | Law | Gestalt Common Region |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |
| STATE-26 | UI state | Hover / Focus / Pressed |

#### Related UI states

<a id="related-ui-states-18"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-34 | UI state | Accessibility State |
| STATE-03 | UI state | Saving State |
| STATE-09 | UI state | Validation State |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |

#### Related production controls

<a id="related-production-controls-18"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-031 | Production control | CDN |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |
| PR-089 | Production control | Accessibility |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### LAW-19.14 Facilitation prompts

<a id="law-19-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which elements are being perceived as a group by accident?
- Where is whitespace doing the structural work?
- Do labels sit next to their fields at every breakpoint?
- What does the squint test reveal?

### LAW-19.15 Common misapplications

<a id="law-19-15-common-misapplications"></a>

- Using borders for everything instead of spacing.
- Assuming proximity is only about padding.
- Ignoring responsive reflow.

### LAW-19.16 Reviewer checklist

<a id="law-19-16-reviewer-checklist"></a>

- [ ] Labels are adjacent to controls.
- [ ] Related items are grouped.
- [ ] Groups are separated.
- [ ] Spacing follows a scale.
- [ ] Grouping survives responsive changes.

### LAW-19.17 Workshop exercise

<a id="law-19-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-19.18 Documentation excerpt

<a id="law-19-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Proximity

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Proximity by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-19.19 Study questions

<a id="law-19-19-study-questions"></a>

- State Gestalt Proximity in one sentence without using the word usability.
- Describe a real interface where Gestalt Proximity is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Proximity, and what is its main limitation?
- How would you measure whether applying Gestalt Proximity worked?
- When would it be correct to ignore Gestalt Proximity?
- Which of your current screens is most exposed to this principle?

### LAW-19.20 Anti-pattern deep dive

<a id="law-19-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Labels far from their inputs.** Users must trace lines across the screen. The corrective action is: Place labels above or beside their fields.

**Filter rows with equal spacing across unrelated filters.** Everything reads as one group. The corrective action is: Cluster related filters and separate categories.

**Cards with equal internal and external padding.** The card boundary is invisible. The corrective action is: Increase external spacing or add a border.

**Dense tables with no row separation.** Users lose their place across columns. The corrective action is: Use row striping or adequate row height.

### LAW-19.21 Design critique script

<a id="law-19-21-design-critique-script"></a>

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

### LAW-19.22 Research evidence summary

<a id="law-19-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Foundational and extensively replicated in perceptual psychology. One of the most reliable grouping principles. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-19.23 Teaching plan

<a id="law-19-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-19.24 Cross-domain examples

<a id="law-19-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-19.25 Measurement interpretation

<a id="law-19-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-20 - Gestalt Similarity

<a id="law-20"></a>

| Field | Value |
| --- | --- |
| ID | LAW-20 |
| Also known as | Law of similarity |
| Domain | Visual perception |
| Origin | Max Wertheimer, Gestalt psychology (1923) |
| Evidence tier | A |
| Primary tags | attention, navigation, content, desktop |
| Order in volume | 20 of 40 |

> **At a glance**
>
> Elements that share visual characteristics are perceived as related, and elements that differ are perceived as separate.

### LAW-20.1 Definition and statement

<a id="law-20-1-definition-and-statement"></a>

Elements that share visual characteristics are perceived as related, and elements that differ are perceived as separate.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-20.2 Origin and intellectual lineage

<a id="law-20-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Max Wertheimer, Gestalt psychology |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Foundational and extensively replicated. One of the most reliable perceptual grouping cues. |

### LAW-20.3 Mechanism

<a id="law-20-3-mechanism"></a>

Similarity in color, shape, size, orientation, or typography signals membership in a group. The visual system uses shared features to parse a scene before reading individual items.

Similarity is the basis of design systems: consistent button styles tell users which elements are actions, consistent typography signals hierarchy, and consistent iconography signals meaning.

The principle cuts both ways. Inconsistent styling of the same kind of element makes the interface feel arbitrary, while styling different kinds of elements identically makes them look interchangeable and causes errors.

### LAW-20.4 Formal model

<a id="law-20-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-20.5 Evidence status and limitations

<a id="law-20-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Foundational and extensively replicated. One of the most reliable perceptual grouping cues.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-20.6 Design rules

<a id="law-20-6-design-rules"></a>

1. **Use a consistent component for the same kind of action.**
   Users learn the component once and apply it everywhere.

2. **Reserve distinctive styles for different meanings.**
   Same style plus different behavior is a training trap.

3. **Use typography consistently for hierarchy.**
   Heading levels should be visually predictable.

4. **Use color semantically.**
   A color should mean one thing across the product.

5. **Audit for accidental similarity.**
   Unrelated elements that look alike get grouped mentally.

6. **Maintain a design system to enforce consistency.**
   Memory and goodwill decay without a source of truth.

### LAW-20.7 Anti-patterns

<a id="law-20-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Three different primary button styles. | Users cannot tell which is the real action. | Define one primary button component. |
| Links styled like buttons. | Click expectations differ. | Use distinct visual treatments for navigation versus action. |
| Same icon for different actions. | Users mispredict the result. | Use unique, labeled icons. |
| Color used decoratively and semantically at once. | Meaning collapses. | Separate brand color from status color. |

### LAW-20.8 Application by surface

<a id="law-20-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | A component library with documented variants. |
| Mobile | Platform-standard controls where possible. |
| AI assistant | Consistent message bubbles, action chips, and tool buttons. |
| Enterprise B2B | Status badges with consistent colors and labels. |
| Marketing site | One button system across the site. |

### LAW-20.9 Implementation playbook

<a id="law-20-9-implementation-playbook"></a>

1. Inventory every interactive style in the product.

2. Merge duplicates into one component.

3. Document semantic color and typography.

4. Audit for elements that look alike but behave differently.

5. Enforce consistency through the design system and code review.

6. Re-audit after each major release.

### LAW-20.10 Measurement

<a id="law-20-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-03 | Errors from misclassified controls. |
| M-02 | Time to identify the correct action. |
| M-09 | Perceived consistency. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-20.11 Validation protocol

<a id="law-20-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Component audit | No duplicate styles for the same behavior. |
| Recognition test | Users identify actions correctly. |
| Color meaning test | Users interpret status colors consistently. |
| Cross-screen test | The same action looks the same everywhere. |

### LAW-20.12 Edge cases and failure modes

<a id="law-20-12-edge-cases-and-failure-modes"></a>

- Platform conventions may override internal consistency.

- Accessibility may require additional non-color cues.

- Brand expression can introduce controlled variation, but the meaning must stay stable.

- Legacy migration may require temporary inconsistency; document and time-box it.

### LAW-20.13 Cross-references

<a id="law-20-13-cross-references"></a>

#### Related laws

<a id="related-laws-19"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-19 | Law | Gestalt Proximity |
| LAW-23 | Law | Gestalt Common Region |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |

#### Related UI states

<a id="related-ui-states-19"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-34 | UI state | Accessibility State |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |

#### Related production controls

<a id="related-production-controls-19"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-20.14 Facilitation prompts

<a id="law-20-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Where do similar-looking elements behave differently?
- Where do different elements look interchangeable?
- Does every color have exactly one meaning?
- What does our component inventory reveal?

### LAW-20.15 Common misapplications

<a id="law-20-15-common-misapplications"></a>

- Enforcing visual sameness to the point of blandness.
- Using similarity to imply relationships that do not exist.
- Treating consistency as a substitute for clarity.

### LAW-20.16 Reviewer checklist

<a id="law-20-16-reviewer-checklist"></a>

- [ ] One component per behavior.
- [ ] Semantic colors are documented.
- [ ] Typography hierarchy is consistent.
- [ ] Accidental similarities are resolved.
- [ ] The design system is maintained.

### LAW-20.17 Workshop exercise

<a id="law-20-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-20.18 Documentation excerpt

<a id="law-20-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Similarity

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Similarity by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-20.19 Study questions

<a id="law-20-19-study-questions"></a>

- State Gestalt Similarity in one sentence without using the word usability.
- Describe a real interface where Gestalt Similarity is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Similarity, and what is its main limitation?
- How would you measure whether applying Gestalt Similarity worked?
- When would it be correct to ignore Gestalt Similarity?
- Which of your current screens is most exposed to this principle?

### LAW-20.20 Anti-pattern deep dive

<a id="law-20-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Three different primary button styles.** Users cannot tell which is the real action. The corrective action is: Define one primary button component.

**Links styled like buttons.** Click expectations differ. The corrective action is: Use distinct visual treatments for navigation versus action.

**Same icon for different actions.** Users mispredict the result. The corrective action is: Use unique, labeled icons.

**Color used decoratively and semantically at once.** Meaning collapses. The corrective action is: Separate brand color from status color.

### LAW-20.21 Design critique script

<a id="law-20-21-design-critique-script"></a>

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

### LAW-20.22 Research evidence summary

<a id="law-20-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Foundational and extensively replicated. One of the most reliable perceptual grouping cues. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-20.23 Teaching plan

<a id="law-20-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-20.24 Cross-domain examples

<a id="law-20-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-20.25 Measurement interpretation

<a id="law-20-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-21 - Gestalt Closure

<a id="law-21"></a>

| Field | Value |
| --- | --- |
| ID | LAW-21 |
| Also known as | Law of closure; reification |
| Domain | Visual perception |
| Origin | Gestalt psychology, continuing work of Wertheimer, Koffka, and Kohler (1923) |
| Evidence tier | A |
| Primary tags | attention, content, navigation, mobile |
| Order in volume | 21 of 40 |

> **At a glance**
>
> People perceive incomplete shapes as complete, filling in missing information based on expectation and prior experience.

### LAW-21.1 Definition and statement

<a id="law-21-1-definition-and-statement"></a>

People perceive incomplete shapes as complete, filling in missing information based on expectation and prior experience.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-21.2 Origin and intellectual lineage

<a id="law-21-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology, continuing work of Wertheimer, Koffka, and Kohler |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Foundational perceptual principle with robust experimental support. Recognition accuracy depends on familiarity and the amount of missing information. |

### LAW-21.3 Mechanism

<a id="law-21-3-mechanism"></a>

The visual system prefers complete, stable objects. When a contour is interrupted, the mind supplies the missing segment, a phenomenon called reification. This is why a few lines can read as a circle and why a partially hidden icon remains recognizable.

Closure reduces the visual information needed for recognition, which is useful for iconography and illustration. It also creates risk: users can complete a shape incorrectly, especially when the missing part carries meaning.

Closure depends on familiarity. A familiar object is completed quickly; an unfamiliar one is completed unpredictably. Complex or ambiguous shapes produce pareidolia and misrecognition.

### LAW-21.4 Formal model

<a id="law-21-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-21.5 Evidence status and limitations

<a id="law-21-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Foundational perceptual principle with robust experimental support. Recognition accuracy depends on familiarity and the amount of missing information.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-21.6 Design rules

<a id="law-21-6-design-rules"></a>

1. **Use simplified, recognizable shapes.**
   Closure makes minimal icons work.

2. **Keep critical contours intact.**
   Do not remove the part that carries meaning.

3. **Test icons with target users.**
   Completion depends on shared experience.

4. **Pair ambiguous icons with labels.**
   Labels resolve miscompletion.

5. **Avoid overly clever abstractions.**
   Novel shapes are completed unpredictably.

6. **Check recognition at small sizes.**
   Fine details disappear and closure changes.

### LAW-21.7 Anti-patterns

<a id="law-21-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Icons that rely on a missing critical detail. | Users complete them incorrectly. | Keep the distinguishing feature visible. |
| Abstract logos that read as unrelated objects. | The brand becomes a Rorschach test. | Test recognition before committing. |
| Illustrations with ambiguous occlusion. | Depth and meaning reverse. | Clarify overlaps and contrast. |
| Sparse data visualizations. | Users fill gaps with wrong patterns. | Use adequate marks and interpolation cues. |

### LAW-21.8 Application by surface

<a id="law-21-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | 16-24 px icons with simple silhouettes. |
| Mobile | 24-28 px icons tested at display size. |
| AI assistant | Simple, familiar glyphs for tools and states. |
| Enterprise B2B | Recognizable status and action icons with labels. |
| Marketing site | Illustrations that do not require interpretation. |

### LAW-21.9 Implementation playbook

<a id="law-21-9-implementation-playbook"></a>

1. Audit icons at actual render size.

2. Test recognition with five-second exposure.

3. Add labels where recognition fails.

4. Simplify shapes without losing distinguishing features.

5. Check contrast and dark mode.

6. Re-test after visual redesigns.

### LAW-21.10 Measurement

<a id="law-21-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to recognize an icon's meaning. |
| M-03 | Misrecognition rate. |
| M-09 | Perceived clarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-21.11 Validation protocol

<a id="law-21-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Recognition test | At least 80% identify the intended meaning. |
| Small-size test | Recognition holds at 16 px. |
| Contrast test | Shape survives low contrast and dark mode. |
| Label test | Labels resolve ambiguity where needed. |

### LAW-21.12 Edge cases and failure modes

<a id="law-21-12-edge-cases-and-failure-modes"></a>

- Cultural symbols differ in meaning across markets.

- Accessibility may require text alternatives.

- High-density screens require simpler icons.

- Novel categories lack shared visual conventions.

### LAW-21.13 Cross-references

<a id="law-21-13-cross-references"></a>

#### Related laws

<a id="related-laws-20"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-20 | Law | Gestalt Similarity |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |
| STATE-26 | UI state | Hover / Focus / Pressed |

#### Related UI states

<a id="related-ui-states-20"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-34 | UI state | Accessibility State |
| STATE-35 | UI state | Update Required |
| STATE-37 | UI state | OS Permission Primer |
| STATE-45 | UI state | Background Refresh (Pull-to-Refresh) |
| STATE-01 | UI state | Empty State |

#### Related production controls

<a id="related-production-controls-20"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-21.14 Facilitation prompts

<a id="law-21-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which icons depend on the user filling in a gap?
- Does the gap carry meaning?
- What do users actually see at 16 px?
- Where do we need a label instead of a clever glyph?

### LAW-21.15 Common misapplications

<a id="law-21-15-common-misapplications"></a>

- Assuming minimal always means recognizable.
- Removing detail that carries meaning.
- Testing icons at presentation size rather than render size.

### LAW-21.16 Reviewer checklist

<a id="law-21-16-reviewer-checklist"></a>

- [ ] Icons are tested at render size.
- [ ] Critical contours are intact.
- [ ] Ambiguous icons have labels.
- [ ] Recognition was measured.
- [ ] Dark mode was checked.

### LAW-21.17 Workshop exercise

<a id="law-21-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-21.18 Documentation excerpt

<a id="law-21-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Closure

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Closure by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-21.19 Study questions

<a id="law-21-19-study-questions"></a>

- State Gestalt Closure in one sentence without using the word usability.
- Describe a real interface where Gestalt Closure is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Closure, and what is its main limitation?
- How would you measure whether applying Gestalt Closure worked?
- When would it be correct to ignore Gestalt Closure?
- Which of your current screens is most exposed to this principle?

### LAW-21.20 Anti-pattern deep dive

<a id="law-21-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Icons that rely on a missing critical detail.** Users complete them incorrectly. The corrective action is: Keep the distinguishing feature visible.

**Abstract logos that read as unrelated objects.** The brand becomes a Rorschach test. The corrective action is: Test recognition before committing.

**Illustrations with ambiguous occlusion.** Depth and meaning reverse. The corrective action is: Clarify overlaps and contrast.

**Sparse data visualizations.** Users fill gaps with wrong patterns. The corrective action is: Use adequate marks and interpolation cues.

### LAW-21.21 Design critique script

<a id="law-21-21-design-critique-script"></a>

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

### LAW-21.22 Research evidence summary

<a id="law-21-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Foundational perceptual principle with robust experimental support. Recognition accuracy depends on familiarity and the amount of missing information. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-21.23 Teaching plan

<a id="law-21-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-21.24 Cross-domain examples

<a id="law-21-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-21.25 Measurement interpretation

<a id="law-21-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-22 - Gestalt Continuity

<a id="law-22"></a>

| Field | Value |
| --- | --- |
| ID | LAW-22 |
| Also known as | Law of good continuation |
| Domain | Visual perception |
| Origin | Gestalt psychology (1923) |
| Evidence tier | A |
| Primary tags | attention, navigation, content, desktop |
| Order in volume | 22 of 40 |

> **At a glance**
>
> Elements arranged on a line or curve are perceived as more related than elements not on that line.

### LAW-22.1 Definition and statement

<a id="law-22-1-definition-and-statement"></a>

Elements arranged on a line or curve are perceived as more related than elements not on that line.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-22.2 Origin and intellectual lineage

<a id="law-22-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Foundational and well replicated. Effects are strongest with clear smooth paths and weak or ambiguous intersections. |

### LAW-22.3 Mechanism

<a id="law-22-3-mechanism"></a>

The visual system follows smooth paths. When lines intersect, perception tends to continue along the smoothest trajectory rather than turning sharply, which is why overlapping lines are tracked by their direction.

Continuity supports reading order, timelines, progress indicators, and connected flows. It also creates interference: an unrelated element placed on a strong visual path will be read as part of that path.

The principle interacts with proximity and similarity. A line of similar items is read as a sequence, and breaking the line breaks the perceived sequence even if the items are unchanged.

### LAW-22.4 Formal model

<a id="law-22-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-22.5 Evidence status and limitations

<a id="law-22-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Foundational and well replicated. Effects are strongest with clear smooth paths and weak or ambiguous intersections.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-22.6 Design rules

<a id="law-22-6-design-rules"></a>

1. **Use connectors to indicate sequence.**
   Lines communicate order without labels.

2. **Align related content along a reading path.**
   Misalignment breaks the perceived flow.

3. **Avoid crossing unrelated elements through a path.**
   They get absorbed into the wrong sequence.

4. **Keep connector direction consistent.**
   Left-to-right and top-to-bottom follow reading order.

5. **Use continuity to guide the eye to the primary action.**
   A path can lead attention where it is needed.

6. **Test whether the path is perceived as intended.**
   Complex diagrams often create unintended paths.

### LAW-22.7 Anti-patterns

<a id="law-22-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Zigzag reading order in a multi-step flow. | Users lose the sequence. | Use a single dominant direction. |
| Unrelated decorative lines crossing content. | They imply relationships that do not exist. | Remove or reroute decorative lines. |
| Disconnected progress steps. | Users see independent tasks instead of a journey. | Reconnect with a visible line or numbering. |
| Crisscrossing connector lines in diagrams. | The eye follows the smoothest line, not the intended one. | Redesign layout to minimize crossings. |

### LAW-22.8 Application by surface

<a id="law-22-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Stepper connectors, timelines, and aligned grids. |
| Mobile | Vertical step indicators with a clear thread. |
| AI assistant | Linear conversation flow with clear turn separation. |
| Enterprise B2B | Process diagrams with minimal crossings. |
| Marketing site | Numbered sections with a clear reading path. |

### LAW-22.9 Implementation playbook

<a id="law-22-9-implementation-playbook"></a>

1. Identify the intended reading path.

2. Align content along it.

3. Remove competing lines.

4. Test eye movement or first-click order.

5. Check that steps read as a sequence.

6. Re-test after layout changes.

### LAW-22.10 Measurement

<a id="law-22-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-10 | First-click accuracy following the intended path. |
| M-02 | Time to complete a sequenced flow. |
| M-03 | Errors from misread sequence. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-22.11 Validation protocol

<a id="law-22-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Path test | Users follow the intended order. |
| Connection test | Steps are perceived as related. |
| Crossing audit | No unintended line crossings. |
| Responsive test | Path survives reflow. |

### LAW-22.12 Edge cases and failure modes

<a id="law-22-12-edge-cases-and-failure-modes"></a>

- Right-to-left languages reverse reading order.

- Complex diagrams may need explicit numbering instead of relying on continuity.

- Accessibility requires sequence be conveyed semantically, not only visually.

- Mobile reflow can destroy horizontal continuity.

### LAW-22.13 Cross-references

<a id="law-22-13-cross-references"></a>

#### Related laws

<a id="related-laws-21"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-19 | Law | Gestalt Proximity |
| LAW-23 | Law | Gestalt Common Region |
| LAW-25 | Law | Gestalt Uniform Connectedness |

#### Related UI states

<a id="related-ui-states-21"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-34 | UI state | Accessibility State |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |

#### Related production controls

<a id="related-production-controls-21"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-22.14 Facilitation prompts

<a id="law-22-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What path does the eye follow here?
- Do our connectors imply the right sequence?
- Which decorative lines create false relationships?
- Does the sequence survive mobile reflow?

### LAW-22.15 Common misapplications

<a id="law-22-15-common-misapplications"></a>

- Using lines decoratively across unrelated content.
- Assuming alignment alone communicates order.
- Relying on continuity where explicit numbering is needed.

### LAW-22.16 Reviewer checklist

<a id="law-22-16-reviewer-checklist"></a>

- [ ] Reading path is clear.
- [ ] Connectors match the real sequence.
- [ ] No unintended crossings.
- [ ] Sequence is conveyed semantically.
- [ ] Reflow was tested.

### LAW-22.17 Workshop exercise

<a id="law-22-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-22.18 Documentation excerpt

<a id="law-22-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Continuity

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Continuity by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-22.19 Study questions

<a id="law-22-19-study-questions"></a>

- State Gestalt Continuity in one sentence without using the word usability.
- Describe a real interface where Gestalt Continuity is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Continuity, and what is its main limitation?
- How would you measure whether applying Gestalt Continuity worked?
- When would it be correct to ignore Gestalt Continuity?
- Which of your current screens is most exposed to this principle?

### LAW-22.20 Anti-pattern deep dive

<a id="law-22-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Zigzag reading order in a multi-step flow.** Users lose the sequence. The corrective action is: Use a single dominant direction.

**Unrelated decorative lines crossing content.** They imply relationships that do not exist. The corrective action is: Remove or reroute decorative lines.

**Disconnected progress steps.** Users see independent tasks instead of a journey. The corrective action is: Reconnect with a visible line or numbering.

**Crisscrossing connector lines in diagrams.** The eye follows the smoothest line, not the intended one. The corrective action is: Redesign layout to minimize crossings.

### LAW-22.21 Design critique script

<a id="law-22-21-design-critique-script"></a>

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

### LAW-22.22 Research evidence summary

<a id="law-22-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Foundational and well replicated. Effects are strongest with clear smooth paths and weak or ambiguous intersections. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-22.23 Teaching plan

<a id="law-22-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-22.24 Cross-domain examples

<a id="law-22-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-22.25 Measurement interpretation

<a id="law-22-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-23 - Gestalt Common Region

<a id="law-23"></a>

| Field | Value |
| --- | --- |
| ID | LAW-23 |
| Also known as | Law of common region; enclosedness |
| Domain | Visual perception |
| Origin | Gestalt psychology; formalized in later perceptual research (1923) |
| Evidence tier | A |
| Primary tags | attention, navigation, content, desktop |
| Order in volume | 23 of 40 |

> **At a glance**
>
> Elements inside a shared boundary are perceived as a group, more strongly than elements that are merely close.

### LAW-23.1 Definition and statement

<a id="law-23-1-definition-and-statement"></a>

Elements inside a shared boundary are perceived as a group, more strongly than elements that are merely close.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-23.2 Origin and intellectual lineage

<a id="law-23-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology; formalized in later perceptual research |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Strong and well replicated. Common region is one of the most powerful grouping cues in interface design. |

### LAW-23.3 Mechanism

<a id="law-23-3-mechanism"></a>

A boundary, background, or container creates a strong grouping cue. Common region typically overrides proximity: two items inside the same card read as related even if they are farther apart than two items in different cards.

This makes cards, panels, and modals powerful structural tools. It also makes them dangerous: a border can imply a relationship that does not exist, and a container can trap content that belongs elsewhere.

Background color is a common region even without a visible border. Alternating row colors, tinted panels, and highlighted sections all create grouping that users interpret as meaningful.

### LAW-23.4 Formal model

<a id="law-23-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-23.5 Evidence status and limitations

<a id="law-23-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Strong and well replicated. Common region is one of the most powerful grouping cues in interface design.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-23.6 Design rules

<a id="law-23-6-design-rules"></a>

1. **Use containers deliberately.**
   Borders and backgrounds create meaning.

2. **Do not box everything.**
   If everything is a card, no grouping survives.

3. **Keep container membership accurate.**
   Do not place unrelated controls in one panel.

4. **Use background tint consistently.**
   Tint implies state or category.

5. **Pair containers with headings.**
   A label explains why the group exists.

6. **Audit responsive behavior.**
   Cards can collapse into confusing stacks on mobile.

### LAW-23.7 Anti-patterns

<a id="law-23-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Every element wrapped in a card. | Visual noise and false grouping. | Use whitespace for most grouping; reserve containers for true groups. |
| Unrelated actions inside a modal. | Users assume they belong together. | Separate by task. |
| Tinted rows without semantic meaning. | Users infer status. | Use tint only when it means something. |
| Nested cards inside cards. | Hierarchy becomes unreadable. | Flatten and use typography instead. |

### LAW-23.8 Application by surface

<a id="law-23-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Cards for discrete objects, panels for settings groups. |
| Mobile | List groups with section headers rather than heavy borders. |
| AI assistant | Message bubbles as common regions. |
| Enterprise B2B | Panels for configuration groups. |
| Marketing site | Feature cards with consistent boundaries. |

### LAW-23.9 Implementation playbook

<a id="law-23-9-implementation-playbook"></a>

1. Audit containers and ask what each one groups.

2. Remove decorative containers.

3. Ensure tint and borders carry meaning.

4. Add headings to groups.

5. Test whether users perceive the intended groups.

6. Check mobile collapse behavior.

### LAW-23.10 Measurement

<a id="law-23-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to locate an item within a group. |
| M-03 | Errors from false grouping. |
| M-09 | Perceived structure. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-23.11 Validation protocol

<a id="law-23-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Grouping test | Users correctly identify what belongs together. |
| Card audit | Every container has a purpose. |
| Tint test | Users interpret background meaning correctly. |
| Responsive test | Groups survive reflow. |

### LAW-23.12 Edge cases and failure modes

<a id="law-23-12-edge-cases-and-failure-modes"></a>

- Dense interfaces may need containers to manage complexity.

- Accessibility requires semantic grouping in addition to visual containers.

- Brand systems may use strong shapes; ensure they do not imply false relationships.

- Localization can expand content and break container sizes.

### LAW-23.13 Cross-references

<a id="law-23-13-cross-references"></a>

#### Related laws

<a id="related-laws-22"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-19 | Law | Gestalt Proximity |
| LAW-20 | Law | Gestalt Similarity |
| STATE-26 | UI state | Hover / Focus / Pressed |

#### Related UI states

<a id="related-ui-states-22"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-34 | UI state | Accessibility State |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |

#### Related production controls

<a id="related-production-controls-22"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-23.14 Facilitation prompts

<a id="law-23-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What does each container group, and is that grouping real?
- Which cards are decorative?
- Does our tint carry meaning?
- What happens to these groups on mobile?

### LAW-23.15 Common misapplications

<a id="law-23-15-common-misapplications"></a>

- Boxing everything to create structure.
- Using containers to hide hierarchy problems.
- Assuming a border is neutral.

### LAW-23.16 Reviewer checklist

<a id="law-23-16-reviewer-checklist"></a>

- [ ] Containers reflect real groups.
- [ ] Tint has semantic meaning.
- [ ] Groups have headings.
- [ ] No decorative boxing.
- [ ] Mobile behavior is verified.

### LAW-23.17 Workshop exercise

<a id="law-23-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-23.18 Documentation excerpt

<a id="law-23-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Common Region

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Common Region by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-23.19 Study questions

<a id="law-23-19-study-questions"></a>

- State Gestalt Common Region in one sentence without using the word usability.
- Describe a real interface where Gestalt Common Region is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Common Region, and what is its main limitation?
- How would you measure whether applying Gestalt Common Region worked?
- When would it be correct to ignore Gestalt Common Region?
- Which of your current screens is most exposed to this principle?

### LAW-23.20 Anti-pattern deep dive

<a id="law-23-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Every element wrapped in a card.** Visual noise and false grouping. The corrective action is: Use whitespace for most grouping; reserve containers for true groups.

**Unrelated actions inside a modal.** Users assume they belong together. The corrective action is: Separate by task.

**Tinted rows without semantic meaning.** Users infer status. The corrective action is: Use tint only when it means something.

**Nested cards inside cards.** Hierarchy becomes unreadable. The corrective action is: Flatten and use typography instead.

### LAW-23.21 Design critique script

<a id="law-23-21-design-critique-script"></a>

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

### LAW-23.22 Research evidence summary

<a id="law-23-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Strong and well replicated. Common region is one of the most powerful grouping cues in interface design. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-23.23 Teaching plan

<a id="law-23-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-23.24 Cross-domain examples

<a id="law-23-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-23.25 Measurement interpretation

<a id="law-23-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-24 - Gestalt Figure/Ground

<a id="law-24"></a>

| Field | Value |
| --- | --- |
| ID | LAW-24 |
| Also known as | Figure-ground segregation |
| Domain | Visual perception |
| Origin | Gestalt psychology; Edgar Rubin's vase-face illusion (1915) |
| Evidence tier | A |
| Primary tags | attention, accessibility, content, desktop |
| Order in volume | 24 of 40 |

> **At a glance**
>
> People separate a focal figure from a background, and ambiguous arrangements can flip between the two interpretations.

### LAW-24.1 Definition and statement

<a id="law-24-1-definition-and-statement"></a>

People separate a focal figure from a background, and ambiguous arrangements can flip between the two interpretations.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-24.2 Origin and intellectual lineage

<a id="law-24-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology; Edgar Rubin's vase-face illusion |
| Year introduced | 1915 |
| Field | Visual perception |
| Evidence tier | A - Foundational and robust. Figure-ground segregation is a core mechanism of visual perception. |

### LAW-24.3 Mechanism

<a id="law-24-3-mechanism"></a>

Perception organizes scenes into a figure that occupies attention and a ground that recedes. Contrast, sharpness, size, and position determine which element becomes the figure.

Interfaces use figure/ground to establish focus: a modal over a dimmed backdrop, a focused input, a highlighted row. The backdrop is not neutral; it signals that the figure is currently active.

Ambiguous figure/ground relationships cause visual instability. Low contrast, similar shapes, and competing focal points make users work to determine what is foreground, increasing load and error.

### LAW-24.4 Formal model

<a id="law-24-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-24.5 Evidence status and limitations

<a id="law-24-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Foundational and robust. Figure-ground segregation is a core mechanism of visual perception.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-24.6 Design rules

<a id="law-24-6-design-rules"></a>

1. **Establish one clear focal point per context.**
   Competing figures create instability.

2. **Use contrast and backdrop for overlays.**
   The background must recede.

3. **Keep focused elements visibly focused.**
   Focus is a figure state.

4. **Avoid camouflage patterns.**
   Content that blends into the background is lost.

5. **Use depth sparingly.**
   Excessive shadows create noise.

6. **Test contrast in all themes.**
   Dark mode can invert figure and ground unexpectedly.

### LAW-24.7 Anti-patterns

<a id="law-24-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Low-contrast text on a busy background. | The figure disappears. | Increase contrast or simplify the background. |
| Modals without backdrops. | The dialog competes with the page. | Add a scrim and disable background interaction. |
| Multiple competing focal points. | Users cannot decide where to look. | Establish hierarchy. |
| Heavy shadows everywhere. | Everything appears elevated and nothing recedes. | Reserve elevation for true overlays. |

### LAW-24.8 Application by surface

<a id="law-24-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Scrims for modals, focus rings for inputs. |
| Mobile | Native sheets and dialogs with clear separation. |
| AI assistant | Message bubbles that separate user and assistant turns. |
| Enterprise B2B | Highlight the active row or panel. |
| Marketing site | Hero content that stands out from the background. |

### LAW-24.9 Implementation playbook

<a id="law-24-9-implementation-playbook"></a>

1. Identify the intended figure on each screen.

2. Increase contrast between figure and ground.

3. Remove competing focal elements.

4. Verify focus states.

5. Test light and dark themes.

6. Check overlays for proper scrim behavior.

### LAW-24.10 Measurement

<a id="law-24-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to locate the primary element. |
| M-03 | Errors from missed content. |
| M-09 | Perceived clarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-24.11 Validation protocol

<a id="law-24-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Contrast audit | Text and controls meet contrast requirements. |
| Focus test | Focus is visible and unambiguous. |
| Overlay test | Background is visually and functionally inert. |
| Theme test | Figure/ground holds in dark mode. |

### LAW-24.12 Edge cases and failure modes

<a id="law-24-12-edge-cases-and-failure-modes"></a>

- Accessibility requires strong contrast and visible focus.

- Cultural and personal differences affect figure preferences.

- Low-vision users may need enhanced contrast modes.

- Complex illustrations can create accidental figure/ground flips.

### LAW-24.13 Cross-references

<a id="law-24-13-cross-references"></a>

#### Related laws

<a id="related-laws-23"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-23 | Law | Gestalt Common Region |
| STATE-26 | UI state | Hover / Focus / Pressed |

#### Related UI states

<a id="related-ui-states-23"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-34 | UI state | Accessibility State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-01 | UI state | Empty State |
| STATE-07 | UI state | Success State |

#### Related production controls

<a id="related-production-controls-23"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-089 | Production control | Accessibility |
| PR-032 | Production control | Image Optimization |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-096 | Production control | Streaming |
| PR-015 | Production control | Timezones |

### LAW-24.14 Facilitation prompts

<a id="law-24-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the figure on this screen?
- Does the background recede or compete?
- Is focus visible in every theme?
- Where does low contrast hide content?

### LAW-24.15 Common misapplications

<a id="law-24-15-common-misapplications"></a>

- Using contrast for decoration rather than focus.
- Assuming dark mode preserves figure/ground.
- Creating multiple competing focal points.

### LAW-24.16 Reviewer checklist

<a id="law-24-16-reviewer-checklist"></a>

- [ ] One clear focal point.
- [ ] Overlays have proper scrims.
- [ ] Focus is visible.
- [ ] Contrast meets standards.
- [ ] Both themes are tested.

### LAW-24.17 Workshop exercise

<a id="law-24-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-24.18 Documentation excerpt

<a id="law-24-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Figure/Ground

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Figure/Ground by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-24.19 Study questions

<a id="law-24-19-study-questions"></a>

- State Gestalt Figure/Ground in one sentence without using the word usability.
- Describe a real interface where Gestalt Figure/Ground is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Figure/Ground, and what is its main limitation?
- How would you measure whether applying Gestalt Figure/Ground worked?
- When would it be correct to ignore Gestalt Figure/Ground?
- Which of your current screens is most exposed to this principle?

### LAW-24.20 Anti-pattern deep dive

<a id="law-24-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Low-contrast text on a busy background.** The figure disappears. The corrective action is: Increase contrast or simplify the background.

**Modals without backdrops.** The dialog competes with the page. The corrective action is: Add a scrim and disable background interaction.

**Multiple competing focal points.** Users cannot decide where to look. The corrective action is: Establish hierarchy.

**Heavy shadows everywhere.** Everything appears elevated and nothing recedes. The corrective action is: Reserve elevation for true overlays.

### LAW-24.21 Design critique script

<a id="law-24-21-design-critique-script"></a>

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

### LAW-24.22 Research evidence summary

<a id="law-24-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Foundational and robust. Figure-ground segregation is a core mechanism of visual perception. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-24.23 Teaching plan

<a id="law-24-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-24.24 Cross-domain examples

<a id="law-24-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-24.25 Measurement interpretation

<a id="law-24-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

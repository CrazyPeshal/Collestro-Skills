# Volume 2 - UX Laws and Perceptual Principles (Part 5 of 7)

## LAW-25 - Gestalt Uniform Connectedness

<a id="law-25"></a>

| Field | Value |
| --- | --- |
| ID | LAW-25 |
| Also known as | Law of connectedness |
| Domain | Visual perception |
| Origin | Gestalt psychology; later formalized by Palmer and Rock (1923) |
| Evidence tier | A |
| Primary tags | attention, navigation, content, data |
| Order in volume | 25 of 40 |

> **At a glance**
>
> Elements connected by lines, arrows, or shared backgrounds are perceived as more related than unconnected elements.

### LAW-25.1 Definition and statement

<a id="law-25-1-definition-and-statement"></a>

Elements connected by lines, arrows, or shared backgrounds are perceived as more related than unconnected elements.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-25.2 Origin and intellectual lineage

<a id="law-25-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology; later formalized by Palmer and Rock |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Strong and well replicated. Connectedness is among the strongest grouping principles in perceptual research. |

### LAW-25.3 Mechanism

<a id="law-25-3-mechanism"></a>

A visible connector is a stronger grouping cue than proximity or similarity. A line between two nodes overrides distance and style, which is why diagrams, trees, and flowcharts are legible despite spatial separation.

Connectedness also carries direction. An arrow implies a relationship with a direction, a plain line implies association, and a shared background implies membership.

Connectors are powerful enough to mislead. A line drawn between unrelated items asserts a relationship that users will accept unless it contradicts other cues.

### LAW-25.4 Formal model

<a id="law-25-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-25.5 Evidence status and limitations

<a id="law-25-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Strong and well replicated. Connectedness is among the strongest grouping principles in perceptual research.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-25.6 Design rules

<a id="law-25-6-design-rules"></a>

1. **Use connectors to show real relationships.**
   Only connect what is actually related.

2. **Choose the right connector semantics.**
   Arrows for direction, lines for association.

3. **Avoid crossing connectors.**
   Crossings create ambiguity.

4. **Label complex relationships.**
   A line alone may not explain the relationship.

5. **Keep connector styling consistent.**
   Dashed, solid, and colored lines should each mean something.

6. **Test diagrams with users.**
   Intended structure is not always perceived.

### LAW-25.7 Anti-patterns

<a id="law-25-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Decorative connector lines. | They assert relationships that do not exist. | Remove decoration from diagrams. |
| Crossing lines in flowcharts. | Users follow the wrong path. | Redesign layout to reduce crossings. |
| Unclear arrow direction. | Users misread causality. | Use consistent arrowheads and labels. |
| Connectors without labels. | The relationship type is ambiguous. | Label or use a legend. |

### LAW-25.8 Application by surface

<a id="law-25-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Flowcharts, org charts, and dependency graphs. |
| Mobile | Vertical trees with simple connectors. |
| AI assistant | Threaded conversation branches if shown. |
| Enterprise B2B | Pipeline and dependency diagrams. |
| Marketing site | Process diagrams with clear arrows. |

### LAW-25.9 Implementation playbook

<a id="law-25-9-implementation-playbook"></a>

1. List every connector and the relationship it claims.

2. Verify each relationship is real.

3. Standardize connector styles.

4. Reduce crossings through layout.

5. Label ambiguous relationships.

6. Test comprehension.

### LAW-25.10 Measurement

<a id="law-25-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to understand a diagram. |
| M-03 | Misinterpretation of relationships. |
| M-09 | Perceived clarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-25.11 Validation protocol

<a id="law-25-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Comprehension test | Users correctly describe the relationships. |
| Crossing audit | No ambiguous crossings. |
| Direction test | Arrow direction is understood. |
| Legend test | Connector styles are interpreted correctly. |

### LAW-25.12 Edge cases and failure modes

<a id="law-25-12-edge-cases-and-failure-modes"></a>

- Complex systems may require interactive filtering instead of a single diagram.

- Accessibility requires textual descriptions of relationships.

- Mobile width limits diagram complexity.

- Color-blind users need non-color connector cues.

### LAW-25.13 Cross-references

<a id="law-25-13-cross-references"></a>

#### Related laws

<a id="related-laws-24"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-22 | Law | Gestalt Continuity |
| LAW-23 | Law | Gestalt Common Region |
| LAW-19 | Law | Gestalt Proximity |

#### Related UI states

<a id="related-ui-states-24"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-07 | UI state | Success State |
| STATE-24 | UI state | First-Time User |

#### Related production controls

<a id="related-production-controls-24"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-015 | Production control | Timezones |

### LAW-25.14 Facilitation prompts

<a id="law-25-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What relationship does each connector claim?
- Is that relationship real?
- Do our arrows point the right way?
- Where do crossings create ambiguity?

### LAW-25.15 Common misapplications

<a id="law-25-15-common-misapplications"></a>

- Using connectors decoratively.
- Drawing arrows that imply causality without evidence.
- Assuming a line explains the relationship.

### LAW-25.16 Reviewer checklist

<a id="law-25-16-reviewer-checklist"></a>

- [ ] Every connector represents a real relationship.
- [ ] Connector styles are standardized.
- [ ] Crossings are minimized.
- [ ] Ambiguous relationships are labeled.
- [ ] Comprehension was tested.

### LAW-25.17 Workshop exercise

<a id="law-25-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-25.18 Documentation excerpt

<a id="law-25-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Uniform Connectedness

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Uniform Connectedness by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-25.19 Study questions

<a id="law-25-19-study-questions"></a>

- State Gestalt Uniform Connectedness in one sentence without using the word usability.
- Describe a real interface where Gestalt Uniform Connectedness is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Uniform Connectedness, and what is its main limitation?
- How would you measure whether applying Gestalt Uniform Connectedness worked?
- When would it be correct to ignore Gestalt Uniform Connectedness?
- Which of your current screens is most exposed to this principle?

### LAW-25.20 Anti-pattern deep dive

<a id="law-25-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Decorative connector lines.** They assert relationships that do not exist. The corrective action is: Remove decoration from diagrams.

**Crossing lines in flowcharts.** Users follow the wrong path. The corrective action is: Redesign layout to reduce crossings.

**Unclear arrow direction.** Users misread causality. The corrective action is: Use consistent arrowheads and labels.

**Connectors without labels.** The relationship type is ambiguous. The corrective action is: Label or use a legend.

### LAW-25.21 Design critique script

<a id="law-25-21-design-critique-script"></a>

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

### LAW-25.22 Research evidence summary

<a id="law-25-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Strong and well replicated. Connectedness is among the strongest grouping principles in perceptual research. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-25.23 Teaching plan

<a id="law-25-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-25.24 Cross-domain examples

<a id="law-25-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-25.25 Measurement interpretation

<a id="law-25-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-26 - Gestalt Common Fate

<a id="law-26"></a>

| Field | Value |
| --- | --- |
| ID | LAW-26 |
| Also known as | Law of common fate; synchrony |
| Domain | Visual perception |
| Origin | Gestalt psychology (1923) |
| Evidence tier | B |
| Primary tags | attention, feedback, accessibility, mobile |
| Order in volume | 26 of 40 |

> **At a glance**
>
> Elements that move together, in the same direction and at the same time, are perceived as related.

### LAW-26.1 Definition and statement

<a id="law-26-1-definition-and-statement"></a>

Elements that move together, in the same direction and at the same time, are perceived as related.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-26.2 Origin and intellectual lineage

<a id="law-26-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | B - Well supported in perceptual psychology. Interface effects are robust but sensitive to timing, direction, and user expectations. |

### LAW-26.3 Mechanism

<a id="law-26-3-mechanism"></a>

Motion is a powerful grouping cue. Elements that share direction and timing are perceived as a single group or system, even when they are visually dissimilar and spatially separated.

This is the basis of coordinated animation: a card and its shadow moving together read as one object; a set of rows animating in sequence read as a list being loaded; a connected set of nodes moving together read as a cluster.

Motion also implies causality. An element that moves immediately after an action is perceived as the result of that action, which is why delayed or unrelated motion breaks the perceived cause-effect chain.

### LAW-26.4 Formal model

<a id="law-26-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-26.5 Evidence status and limitations

<a id="law-26-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Well supported in perceptual psychology. Interface effects are robust but sensitive to timing, direction, and user expectations.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-26.6 Design rules

<a id="law-26-6-design-rules"></a>

1. **Animate related elements together.**
   Shared motion creates a perceived group.

2. **Keep timing synchronized.**
   Asynchronous motion implies separate objects.

3. **Use motion to reinforce cause and effect.**
   Immediate response is read as causal.

4. **Respect reduced-motion preferences.**
   Motion can cause discomfort and is not universally helpful.

5. **Keep motion short.**
   Long animations delay interaction.

6. **Do not animate unrelated elements in unison.**
   It creates false relationships.

### LAW-26.7 Anti-patterns

<a id="law-26-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Independent animations for a single conceptual object. | The object feels fragmented. | Synchronize the parts. |
| Delayed feedback animation. | The causal link breaks. | Respond within 100 ms. |
| Excessive parallax and scroll effects. | Motion competes with content. | Use restraint and honor reduced motion. |
| Decorative confetti on every action. | Motion loses meaning. | Reserve celebration for meaningful completion. |

### LAW-26.8 Application by surface

<a id="law-26-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Coordinated hover, expand, and reorder animations. |
| Mobile | Shared-element transitions and gesture feedback. |
| AI assistant | Streaming text with a stable cursor. |
| Enterprise B2B | Reorder and bulk-action feedback. |
| Marketing site | Scroll reveals that guide rather than distract. |

### LAW-26.9 Implementation playbook

<a id="law-26-9-implementation-playbook"></a>

1. Audit animations and identify what they group.

2. Synchronize related motion.

3. Add immediate feedback for every action.

4. Honor reduced-motion settings.

5. Shorten long animations.

6. Test for distraction and accessibility.

### LAW-26.10 Measurement

<a id="law-26-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to understand a transition. |
| M-03 | Errors caused by missed feedback. |
| M-09 | Perceived responsiveness. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-26.11 Validation protocol

<a id="law-26-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Causality test | Users connect the animation to the action. |
| Synchrony test | Related elements move together. |
| Reduced-motion test | Experience remains complete without animation. |
| Duration test | Animations do not delay interaction. |

### LAW-26.12 Edge cases and failure modes

<a id="law-26-12-edge-cases-and-failure-modes"></a>

- Vestibular disorders require reduced-motion support.

- Low-end devices may drop frames and break synchrony.

- Some cultures and contexts expect less motion.

- Accessibility guidelines constrain flashing and motion.

### LAW-26.13 Cross-references

<a id="law-26-13-cross-references"></a>

#### Related laws

<a id="related-laws-25"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-10 | Law | Doherty Threshold |
| LAW-22 | Law | Gestalt Continuity |
| STATE-26 | UI state | Hover / Focus / Pressed |

#### Related UI states

<a id="related-ui-states-25"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-34 | UI state | Accessibility State |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-35 | UI state | Update Required |
| STATE-37 | UI state | OS Permission Primer |

#### Related production controls

<a id="related-production-controls-25"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-089 | Production control | Accessibility |
| PR-032 | Production control | Image Optimization |
| PR-033 | Production control | Bundle Size |
| PR-031 | Production control | CDN |
| PR-096 | Production control | Streaming |

### LAW-26.14 Facilitation prompts

<a id="law-26-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What does this animation group or explain?
- Are related elements moving together?
- Does motion reinforce cause and effect?
- Is the experience complete with reduced motion?

### LAW-26.15 Common misapplications

<a id="law-26-15-common-misapplications"></a>

- Using motion as decoration.
- Animating everything to feel modern.
- Ignoring reduced-motion preferences.

### LAW-26.16 Reviewer checklist

<a id="law-26-16-reviewer-checklist"></a>

- [ ] Related elements move together.
- [ ] Motion reinforces causality.
- [ ] Reduced motion is supported.
- [ ] Animations are short.
- [ ] Motion was tested on low-end devices.

### LAW-26.17 Workshop exercise

<a id="law-26-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-26.18 Documentation excerpt

<a id="law-26-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Common Fate

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Common Fate by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-26.19 Study questions

<a id="law-26-19-study-questions"></a>

- State Gestalt Common Fate in one sentence without using the word usability.
- Describe a real interface where Gestalt Common Fate is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Common Fate, and what is its main limitation?
- How would you measure whether applying Gestalt Common Fate worked?
- When would it be correct to ignore Gestalt Common Fate?
- Which of your current screens is most exposed to this principle?

### LAW-26.20 Anti-pattern deep dive

<a id="law-26-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Independent animations for a single conceptual object.** The object feels fragmented. The corrective action is: Synchronize the parts.

**Delayed feedback animation.** The causal link breaks. The corrective action is: Respond within 100 ms.

**Excessive parallax and scroll effects.** Motion competes with content. The corrective action is: Use restraint and honor reduced motion.

**Decorative confetti on every action.** Motion loses meaning. The corrective action is: Reserve celebration for meaningful completion.

### LAW-26.21 Design critique script

<a id="law-26-21-design-critique-script"></a>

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

### LAW-26.22 Research evidence summary

<a id="law-26-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Well supported in perceptual psychology. Interface effects are robust but sensitive to timing, direction, and user expectations. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-26.23 Teaching plan

<a id="law-26-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-26.24 Cross-domain examples

<a id="law-26-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-26.25 Measurement interpretation

<a id="law-26-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-27 - Gestalt Symmetry

<a id="law-27"></a>

| Field | Value |
| --- | --- |
| ID | LAW-27 |
| Also known as | Law of symmetry; balance |
| Domain | Visual perception |
| Origin | Gestalt psychology (1923) |
| Evidence tier | A |
| Primary tags | attention, content, navigation, desktop |
| Order in volume | 27 of 40 |

> **At a glance**
>
> Symmetrical elements are perceived as belonging together and as forming a coherent whole, even when separated.

### LAW-27.1 Definition and statement

<a id="law-27-1-definition-and-statement"></a>

Symmetrical elements are perceived as belonging together and as forming a coherent whole, even when separated.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-27.2 Origin and intellectual lineage

<a id="law-27-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Well established in perceptual psychology. Symmetry detection is fast and automatic. |

### LAW-27.3 Mechanism

<a id="law-27-3-mechanism"></a>

Symmetry signals structure and completeness. The visual system detects balanced arrangements quickly and treats them as a single unit. This is why symmetric layouts feel orderly and why paired elements are read as related.

Symmetry can be exact or approximate. Approximate symmetry is often more usable because exact symmetry can feel rigid and ignore content needs.

Asymmetry is not disorder when it is intentional. Deliberate asymmetry creates hierarchy and focus; accidental asymmetry creates visual instability.

### LAW-27.4 Formal model

<a id="law-27-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-27.5 Evidence status and limitations

<a id="law-27-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Well established in perceptual psychology. Symmetry detection is fast and automatic.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-27.6 Design rules

<a id="law-27-6-design-rules"></a>

1. **Use symmetry for paired or comparative content.**
   Balance signals equivalence.

2. **Use asymmetry deliberately for hierarchy.**
   Asymmetry can direct attention.

3. **Avoid accidental misalignment.**
   It reads as sloppiness.

4. **Keep grids consistent.**
   Alignment is the underlying structure.

5. **Balance visual weight, not only dimensions.**
   A heavy image can balance a large text block.

6. **Test symmetry at different aspect ratios.**
   Responsive layouts can break balance.

### LAW-27.7 Anti-patterns

<a id="law-27-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Slightly misaligned columns. | Users perceive error. | Snap to the grid. |
| Symmetric layouts that force unequal content into equal boxes. | Content is distorted. | Let content drive proportions. |
| Random asymmetry without purpose. | Visual instability. | Decide the focal point and balance around it. |
| Overly rigid symmetry. | The page feels static and formal. | Introduce controlled variation. |

### LAW-27.8 Application by surface

<a id="law-27-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Balanced two-column comparisons and centered content. |
| Mobile | Single-column layouts with intentional asymmetry for hierarchy. |
| AI assistant | Alternating but consistent message alignment. |
| Enterprise B2B | Symmetric comparison tables. |
| Marketing site | Balanced hero and feature grids. |

### LAW-27.9 Implementation playbook

<a id="law-27-9-implementation-playbook"></a>

1. Audit alignment across the layout.

2. Identify accidental asymmetry.

3. Decide where symmetry supports comparison.

4. Balance visual weight.

5. Test across breakpoints.

6. Use a grid system.

### LAW-27.10 Measurement

<a id="law-27-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to compare options. |
| M-09 | Perceived order and quality. |
| M-03 | Errors from misread comparisons. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-27.11 Validation protocol

<a id="law-27-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Alignment audit | No accidental misalignment. |
| Comparison test | Users can compare paired items quickly. |
| Balance test | Visual weight feels intentional. |
| Responsive test | Balance holds across breakpoints. |

### LAW-27.12 Edge cases and failure modes

<a id="law-27-12-edge-cases-and-failure-modes"></a>

- Right-to-left languages mirror layout expectations.

- Brand systems may require intentional asymmetry.

- Accessibility is unaffected by symmetry but affected by reading order.

- Mobile layouts often need deliberate asymmetry.

### LAW-27.13 Cross-references

<a id="law-27-13-cross-references"></a>

#### Related laws

<a id="related-laws-26"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-19 | Law | Gestalt Proximity |
| LAW-23 | Law | Gestalt Common Region |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |

#### Related UI states

<a id="related-ui-states-26"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-34 | UI state | Accessibility State |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |

#### Related production controls

<a id="related-production-controls-26"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-27.14 Facilitation prompts

<a id="law-27-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Is our asymmetry intentional or accidental?
- Where does symmetry support comparison?
- Does visual weight balance?
- What happens to balance on mobile?

### LAW-27.15 Common misapplications

<a id="law-27-15-common-misapplications"></a>

- Forcing exact symmetry on unequal content.
- Assuming asymmetry is always more dynamic.
- Ignoring alignment.

### LAW-27.16 Reviewer checklist

<a id="law-27-16-reviewer-checklist"></a>

- [ ] Alignment is intentional.
- [ ] Comparisons are balanced.
- [ ] Visual weight is considered.
- [ ] Responsive balance is tested.
- [ ] Grid is consistent.

### LAW-27.17 Workshop exercise

<a id="law-27-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-27.18 Documentation excerpt

<a id="law-27-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Symmetry

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Symmetry by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-27.19 Study questions

<a id="law-27-19-study-questions"></a>

- State Gestalt Symmetry in one sentence without using the word usability.
- Describe a real interface where Gestalt Symmetry is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Symmetry, and what is its main limitation?
- How would you measure whether applying Gestalt Symmetry worked?
- When would it be correct to ignore Gestalt Symmetry?
- Which of your current screens is most exposed to this principle?

### LAW-27.20 Anti-pattern deep dive

<a id="law-27-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Slightly misaligned columns.** Users perceive error. The corrective action is: Snap to the grid.

**Symmetric layouts that force unequal content into equal boxes.** Content is distorted. The corrective action is: Let content drive proportions.

**Random asymmetry without purpose.** Visual instability. The corrective action is: Decide the focal point and balance around it.

**Overly rigid symmetry.** The page feels static and formal. The corrective action is: Introduce controlled variation.

### LAW-27.21 Design critique script

<a id="law-27-21-design-critique-script"></a>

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

### LAW-27.22 Research evidence summary

<a id="law-27-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Well established in perceptual psychology. Symmetry detection is fast and automatic. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-27.23 Teaching plan

<a id="law-27-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-27.24 Cross-domain examples

<a id="law-27-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-27.25 Measurement interpretation

<a id="law-27-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-28 - Gestalt Past Experience

<a id="law-28"></a>

| Field | Value |
| --- | --- |
| ID | LAW-28 |
| Also known as | Law of familiarity; prior knowledge |
| Domain | Familiarity and learning |
| Origin | Gestalt psychology, later elaborated in schema theory (1923) |
| Evidence tier | A |
| Primary tags | memory, attention, navigation, content |
| Order in volume | 28 of 40 |

> **At a glance**
>
> Prior experience shapes perception, so the same visual stimulus can be interpreted differently by users with different backgrounds.

### LAW-28.1 Definition and statement

<a id="law-28-1-definition-and-statement"></a>

Prior experience shapes perception, so the same visual stimulus can be interpreted differently by users with different backgrounds.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-28.2 Origin and intellectual lineage

<a id="law-28-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Gestalt psychology, later elaborated in schema theory |
| Year introduced | 1923 |
| Field | Familiarity and learning |
| Evidence tier | A - Strongly supported by perceptual learning and schema research. Effects are highly context- and culture-dependent. |

### LAW-28.3 Mechanism

<a id="law-28-3-mechanism"></a>

Perception is not a neutral recording. Schemas built from prior experience guide what is noticed, how it is categorized, and what it is predicted to do. A folder icon means a container to users who have used desktop computers; it may mean nothing to a first-time smartphone user.

This principle is the perceptual counterpart of Jakob's Law. Jakob's Law concerns interaction conventions; past experience concerns interpretation of individual elements. Together they explain why familiar products feel easy and unfamiliar products feel opaque.

Design implications include audience research, localization, icon testing, and avoiding assumptions based on the designer's own experience.

### LAW-28.4 Formal model

<a id="law-28-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-28.5 Evidence status and limitations

<a id="law-28-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Strongly supported by perceptual learning and schema research. Effects are highly context- and culture-dependent.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-28.6 Design rules

<a id="law-28-6-design-rules"></a>

1. **Research the audience's prior experience.**
   Designers are not representative users.

2. **Use familiar symbols for the target audience.**
   Recognition depends on shared experience.

3. **Test icons and metaphors with real users.**
   Designers overestimate recognizability.

4. **Localize symbols where meanings differ.**
   A gesture or icon can be offensive or meaningless elsewhere.

5. **Provide labels for ambiguous symbols.**
   Labels compensate for varied experience.

6. **Re-test when the audience changes.**
   New markets bring new schemas.

### LAW-28.7 Anti-patterns

<a id="law-28-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Designing for your own mental model. | The team is not the user. | Test with representative users. |
| Using obsolete metaphors. | New users lack the referent. | Use abstract but clear symbols with labels. |
| Assuming global icon consistency. | Meanings vary by culture. | Localize and test. |
| Ignoring first-generation smartphone users. | Their schemas differ. | Research the full audience range. |

### LAW-28.8 Application by surface

<a id="law-28-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Standard desktop conventions for the target audience. |
| Mobile | Platform-native symbols and gestures. |
| AI assistant | Conversational conventions rather than tool metaphors. |
| Enterprise B2B | Domain-specific terminology and symbols. |
| Marketing site | Category conventions that match the audience. |

### LAW-28.9 Implementation playbook

<a id="law-28-9-implementation-playbook"></a>

1. Define audience segments and their prior experience.

2. Audit symbols and metaphors for each segment.

3. Test recognition with representative users.

4. Localize where meanings differ.

5. Add labels for ambiguous cases.

6. Re-test after market expansion.

### LAW-28.10 Measurement

<a id="law-28-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to recognize symbols. |
| M-03 | Misinterpretation rate. |
| M-09 | Perceived familiarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-28.11 Validation protocol

<a id="law-28-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Recognition test | Target users identify symbols correctly. |
| Segment comparison | Recognition holds across experience levels. |
| Localization test | Symbols work in target markets. |
| Label test | Labels resolve ambiguity. |

### LAW-28.12 Edge cases and failure modes

<a id="law-28-12-edge-cases-and-failure-modes"></a>

- Expert domains have rich schemas that support density.

- New categories require teaching new schemas.

- Generational differences change symbol familiarity.

- Cultural differences change color and gesture meanings.

### LAW-28.13 Cross-references

<a id="law-28-13-cross-references"></a>

#### Related laws

<a id="related-laws-27"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-20 | Law | Gestalt Similarity |
| LAW-21 | Law | Gestalt Closure |

#### Related UI states

<a id="related-ui-states-27"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-07 | UI state | Success State |
| STATE-24 | UI state | First-Time User |

#### Related production controls

<a id="related-production-controls-27"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-072 | Production control | Changelogs |
| PR-090 | Production control | SEO Basics |
| PR-070 | Production control | Seed Data |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |
| PR-015 | Production control | Timezones |

### LAW-28.14 Facilitation prompts

<a id="law-28-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Whose experience are we designing for?
- Which symbols assume a schema our users may not have?
- Have we tested recognition with the actual audience?
- What changes when we enter a new market?

### LAW-28.15 Common misapplications

<a id="law-28-15-common-misapplications"></a>

- Assuming the design team represents users.
- Using outdated metaphors.
- Ignoring localization.

### LAW-28.16 Reviewer checklist

<a id="law-28-16-reviewer-checklist"></a>

- [ ] Audience segments are defined.
- [ ] Symbols are tested with target users.
- [ ] Localization is considered.
- [ ] Ambiguous symbols have labels.
- [ ] Recognition is re-tested for new markets.

### LAW-28.17 Workshop exercise

<a id="law-28-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-28.18 Documentation excerpt

<a id="law-28-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Gestalt Past Experience

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Gestalt Past Experience by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-28.19 Study questions

<a id="law-28-19-study-questions"></a>

- State Gestalt Past Experience in one sentence without using the word usability.
- Describe a real interface where Gestalt Past Experience is violated and the user pays the cost.
- What is the strongest evidence for Gestalt Past Experience, and what is its main limitation?
- How would you measure whether applying Gestalt Past Experience worked?
- When would it be correct to ignore Gestalt Past Experience?
- Which of your current screens is most exposed to this principle?

### LAW-28.20 Anti-pattern deep dive

<a id="law-28-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Designing for your own mental model.** The team is not the user. The corrective action is: Test with representative users.

**Using obsolete metaphors.** New users lack the referent. The corrective action is: Use abstract but clear symbols with labels.

**Assuming global icon consistency.** Meanings vary by culture. The corrective action is: Localize and test.

**Ignoring first-generation smartphone users.** Their schemas differ. The corrective action is: Research the full audience range.

### LAW-28.21 Design critique script

<a id="law-28-21-design-critique-script"></a>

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

### LAW-28.22 Research evidence summary

<a id="law-28-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Strongly supported by perceptual learning and schema research. Effects are highly context- and culture-dependent. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-28.23 Teaching plan

<a id="law-28-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-28.24 Cross-domain examples

<a id="law-28-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-28.25 Measurement interpretation

<a id="law-28-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-29 - Prägnanz (Occam's Razor for perception)

<a id="law-29"></a>

| Field | Value |
| --- | --- |
| ID | LAW-29 |
| Also known as | Law of good figure; law of simplicity |
| Domain | Visual perception |
| Origin | Max Wertheimer and Gestalt psychologists (1923) |
| Evidence tier | A |
| Primary tags | attention, content, navigation |
| Order in volume | 29 of 40 |

> **At a glance**
>
> People interpret ambiguous shapes in the simplest possible way, preferring regular, symmetric, and stable interpretations.

### LAW-29.1 Definition and statement

<a id="law-29-1-definition-and-statement"></a>

People interpret ambiguous shapes in the simplest possible way, preferring regular, symmetric, and stable interpretations.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-29.2 Origin and intellectual lineage

<a id="law-29-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Max Wertheimer and Gestalt psychologists |
| Year introduced | 1923 |
| Field | Visual perception |
| Evidence tier | A - Foundational and robust. The simplicity principle is a core organizing idea in perception. |

### LAW-29.3 Mechanism

<a id="law-29-3-mechanism"></a>

The visual system minimizes complexity. When a shape is ambiguous, the interpretation requiring the fewest assumptions wins. This is why overlapping circles are seen as a Venn diagram rather than two unrelated arcs.

Simplicity is not minimalism. A screen can be visually sparse and cognitively complex if relationships are unclear, or visually rich and cognitively simple if structure is obvious.

The principle supports clarity in diagrams, iconography, and layout, and warns against unnecessary ambiguity that forces users to resolve uncertainty.

### LAW-29.4 Formal model

<a id="law-29-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-29.5 Evidence status and limitations

<a id="law-29-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Foundational and robust. The simplicity principle is a core organizing idea in perception.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-29.6 Design rules

<a id="law-29-6-design-rules"></a>

1. **Reduce ambiguity in diagrams.**
   Users will pick the simplest interpretation, which may be wrong.

2. **Use regular shapes and alignment.**
   Regularity supports stable interpretation.

3. **Remove decorative complexity.**
   Noise increases interpretation cost.

4. **Prefer direct labeling over legends.**
   Cross-referencing adds complexity.

5. **Simplify charts before adding features.**
   A clear chart beats a feature-rich but unreadable one.

6. **Test whether the simplest interpretation is the intended one.**
   Ambiguity is invisible to the designer.

### LAW-29.7 Anti-patterns

<a id="law-29-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Overlapping chart series without separation. | Users see a blob. | Separate, facet, or simplify. |
| Ambiguous icons. | Users complete them unpredictably. | Simplify and test. |
| Cluttered backgrounds. | The figure is lost. | Reduce noise. |
| Complex diagrams with many crossing lines. | The simplest path may not be the intended one. | Redesign layout. |

### LAW-29.8 Application by surface

<a id="law-29-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Clean layouts with clear hierarchy. |
| Mobile | Single-focus screens. |
| AI assistant | Simple message structure. |
| Enterprise B2B | Clear tables and charts. |
| Marketing site | One idea per section. |

### LAW-29.9 Implementation playbook

<a id="law-29-9-implementation-playbook"></a>

1. Audit each screen for ambiguity.

2. Simplify shapes and layouts.

3. Directly label charts.

4. Remove decorative noise.

5. Test interpretation with users.

6. Re-simplify after adding features.

### LAW-29.10 Measurement

<a id="law-29-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time to interpret a visual. |
| M-03 | Misinterpretation errors. |
| M-09 | Perceived clarity. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-29.11 Validation protocol

<a id="law-29-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Interpretation test | Users describe the intended meaning. |
| Squint test | The structure reads at a glance. |
| Chart test | Users extract the intended insight. |
| Ambiguity audit | No ambiguous shapes remain. |

### LAW-29.12 Edge cases and failure modes

<a id="law-29-12-edge-cases-and-failure-modes"></a>

- Expert users may prefer denser visuals.

- Some complexity is inherent and cannot be simplified.

- Brand expression may require richer visuals.

- Accessibility may require additional explanation.

### LAW-29.13 Cross-references

<a id="law-29-13-cross-references"></a>

#### Related laws

<a id="related-laws-28"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-21 | Law | Gestalt Closure |
| LAW-24 | Law | Gestalt Figure/Ground |

#### Related UI states

<a id="related-ui-states-28"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-07 | UI state | Success State |
| STATE-24 | UI state | First-Time User |

#### Related production controls

<a id="related-production-controls-28"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-29.14 Facilitation prompts

<a id="law-29-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the simplest interpretation of this screen?
- Is that the interpretation we intended?
- Where does decoration create ambiguity?
- Can this chart be simpler?

### LAW-29.15 Common misapplications

<a id="law-29-15-common-misapplications"></a>

- Equating simplicity with emptiness.
- Removing necessary information.
- Assuming simple means fewer features.

### LAW-29.16 Reviewer checklist

<a id="law-29-16-reviewer-checklist"></a>

- [ ] Shapes are unambiguous.
- [ ] Diagrams are simplified.
- [ ] Charts are directly labeled.
- [ ] Noise is removed.
- [ ] Interpretation was tested.

### LAW-29.17 Workshop exercise

<a id="law-29-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-29.18 Documentation excerpt

<a id="law-29-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Prägnanz (Occam's Razor for perception)

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Prägnanz (Occam's Razor for perception) by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-29.19 Study questions

<a id="law-29-19-study-questions"></a>

- State Prägnanz (Occam's Razor for perception) in one sentence without using the word usability.
- Describe a real interface where Prägnanz (Occam's Razor for perception) is violated and the user pays the cost.
- What is the strongest evidence for Prägnanz (Occam's Razor for perception), and what is its main limitation?
- How would you measure whether applying Prägnanz (Occam's Razor for perception) worked?
- When would it be correct to ignore Prägnanz (Occam's Razor for perception)?
- Which of your current screens is most exposed to this principle?

### LAW-29.20 Anti-pattern deep dive

<a id="law-29-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Overlapping chart series without separation.** Users see a blob. The corrective action is: Separate, facet, or simplify.

**Ambiguous icons.** Users complete them unpredictably. The corrective action is: Simplify and test.

**Cluttered backgrounds.** The figure is lost. The corrective action is: Reduce noise.

**Complex diagrams with many crossing lines.** The simplest path may not be the intended one. The corrective action is: Redesign layout.

### LAW-29.21 Design critique script

<a id="law-29-21-design-critique-script"></a>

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

### LAW-29.22 Research evidence summary

<a id="law-29-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Foundational and robust. The simplicity principle is a core organizing idea in perception. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-29.23 Teaching plan

<a id="law-29-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-29.24 Cross-domain examples

<a id="law-29-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-29.25 Measurement interpretation

<a id="law-29-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-30 - Serial Position Effect

<a id="law-30"></a>

| Field | Value |
| --- | --- |
| ID | LAW-30 |
| Also known as | Primacy and recency effects |
| Domain | Memory and information processing |
| Origin | Hermann Ebbinghaus, memory research; later serial position studies (1885) |
| Evidence tier | A |
| Primary tags | memory, attention, navigation, choice |
| Order in volume | 30 of 40 |

> **At a glance**
>
> In a sequence, people remember the first items (primacy) and the last items (recency) better than the middle.

### LAW-30.1 Definition and statement

<a id="law-30-1-definition-and-statement"></a>

In a sequence, people remember the first items (primacy) and the last items (recency) better than the middle.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-30.2 Origin and intellectual lineage

<a id="law-30-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Hermann Ebbinghaus, memory research; later serial position studies |
| Year introduced | 1885 |
| Field | Memory and information processing |
| Evidence tier | A - One of the most replicated findings in memory research. Effects are strong in laboratory recall and moderate in naturalistic interface use. |

### LAW-30.3 Mechanism

<a id="law-30-3-mechanism"></a>

Primacy arises from rehearsal: early items have more time to be transferred to long-term memory. Recency arises from the contents of working memory at the time of recall: the last items are still active and available.

In interfaces, the effect shapes list design, navigation, onboarding sequences, and pricing tables. Items at the top and bottom receive disproportionate attention; middle items are overlooked.

The effect is strongest for immediate recall and weakens over time. Recency fades quickly; primacy persists longer. This means a strong first impression lasts, while a strong closing impression may not survive a delay.

### LAW-30.4 Formal model

<a id="law-30-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-30.5 Evidence status and limitations

<a id="law-30-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** One of the most replicated findings in memory research. Effects are strong in laboratory recall and moderate in naturalistic interface use.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-30.6 Design rules

<a id="law-30-6-design-rules"></a>

1. **Put the most important item first or last.**
   Middle positions are disadvantaged.

2. **Keep lists short enough to avoid a long middle.**
   Chunking reduces the lost middle.

3. **Repeat critical information.**
   Repetition compensates for position effects.

4. **Order onboarding steps so the essential action is first.**
   The first step is remembered and acted on.

5. **Design pricing and navigation with position in mind.**
   Placement is a prioritization tool.

6. **Test recall after a delay.**
   Immediate recall overweights recency.

### LAW-30.7 Anti-patterns

<a id="law-30-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Burying the primary action in the middle of a list. | It is overlooked. | Move it to the top or make it visually distinct. |
| Long onboarding sequences with the value step in the middle. | Users drop off before reaching it. | Move the aha moment earlier. |
| Pricing tiers ordered arbitrarily. | Position biases selection. | Deliberately place the recommended tier. |
| Assuming all list items are equally seen. | Middle items are disadvantaged. | Use hierarchy and grouping. |

### LAW-30.8 Application by surface

<a id="law-30-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Navigation with primary destinations first; pricing with a deliberate order. |
| Mobile | Primary actions at the top or bottom, not the middle. |
| AI assistant | Key conclusion first or last, not buried. |
| Enterprise B2B | Primary workflow first, secondary tools after. |
| Marketing site | Primary message first, supporting proof after. |

### LAW-30.9 Implementation playbook

<a id="law-30-9-implementation-playbook"></a>

1. Map the order of every list and sequence.

2. Place the most important items at the ends.

3. Group middle items to reduce the lost middle.

4. Repeat critical information in another modality.

5. Test recall after a delay.

6. Re-order based on measured attention.

### LAW-30.10 Measurement

<a id="law-30-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-10 | First-click accuracy by position. |
| M-01 | Step completion by sequence position. |
| M-04 | Selection rate by list position. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-30.11 Validation protocol

<a id="law-30-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Recall test | Users remember the intended first and last items. |
| Position analysis | Middle items are not systematically overlooked. |
| Delay test | Recall persists after a delay. |
| Reorder test | Moving an item changes its selection rate. |

### LAW-30.12 Edge cases and failure modes

<a id="law-30-12-edge-cases-and-failure-modes"></a>

- Alphabetical and chronological orders may be required for scanning.

- Expert users may scan differently.

- Localization can change list length and position.

- Accessibility requires semantic order independent of visual position.

### LAW-30.13 Cross-references

<a id="law-30-13-cross-references"></a>

#### Related laws

<a id="related-laws-29"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-04 | Law | Miller's Law |
| LAW-14 | Law | Pareto Principle |
| LAW-08 | Law | Von Restorff Effect |

#### Related UI states

<a id="related-ui-states-29"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-42 | UI state | Infinite Scroll End |

#### Related production controls

<a id="related-production-controls-29"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-016 | Production control | Caching |
| PR-017 | Production control | Cache Invalidation |
| PR-029 | Production control | Debouncing |

### LAW-30.14 Facilitation prompts

<a id="law-30-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which items are buried in the middle?
- Where is the primary action positioned?
- Does our ordering reflect priority or accident?
- What do users remember after leaving the screen?

### LAW-30.15 Common misapplications

<a id="law-30-15-common-misapplications"></a>

- Manipulating order to hide important information.
- Assuming position effects are deterministic.
- Ignoring semantic order requirements.

### LAW-30.16 Reviewer checklist

<a id="law-30-16-reviewer-checklist"></a>

- [ ] Primary items are first or last.
- [ ] Middle items are grouped or visually supported.
- [ ] Order is deliberate.
- [ ] Recall was tested after a delay.
- [ ] Accessibility order is preserved.

### LAW-30.17 Workshop exercise

<a id="law-30-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-30.18 Documentation excerpt

<a id="law-30-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Serial Position Effect

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Serial Position Effect by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-30.19 Study questions

<a id="law-30-19-study-questions"></a>

- State Serial Position Effect in one sentence without using the word usability.
- Describe a real interface where Serial Position Effect is violated and the user pays the cost.
- What is the strongest evidence for Serial Position Effect, and what is its main limitation?
- How would you measure whether applying Serial Position Effect worked?
- When would it be correct to ignore Serial Position Effect?
- Which of your current screens is most exposed to this principle?

### LAW-30.20 Anti-pattern deep dive

<a id="law-30-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Burying the primary action in the middle of a list.** It is overlooked. The corrective action is: Move it to the top or make it visually distinct.

**Long onboarding sequences with the value step in the middle.** Users drop off before reaching it. The corrective action is: Move the aha moment earlier.

**Pricing tiers ordered arbitrarily.** Position biases selection. The corrective action is: Deliberately place the recommended tier.

**Assuming all list items are equally seen.** Middle items are disadvantaged. The corrective action is: Use hierarchy and grouping.

### LAW-30.21 Design critique script

<a id="law-30-21-design-critique-script"></a>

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

### LAW-30.22 Research evidence summary

<a id="law-30-22-research-evidence-summary"></a>

The evidence tier for this principle is A. One of the most replicated findings in memory research. Effects are strong in laboratory recall and moderate in naturalistic interface use. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-30.23 Teaching plan

<a id="law-30-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-30.24 Cross-domain examples

<a id="law-30-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-30.25 Measurement interpretation

<a id="law-30-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

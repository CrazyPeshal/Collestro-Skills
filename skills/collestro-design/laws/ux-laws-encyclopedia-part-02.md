# Volume 2 - UX Laws and Perceptual Principles (Part 2 of 7)

## LAW-07 - Aesthetic-Usability Effect

<a id="law-07"></a>

| Field | Value |
| --- | --- |
| ID | LAW-07 |
| Also known as | Beauty bias; aesthetic usability |
| Domain | Emotional experience |
| Origin | Masaaki Kurosu and Kaori Kashimura, 'Apparent usability vs. inherent usability' (1995) |
| Evidence tier | B |
| Primary tags | trust, attention, content, performance |
| Order in volume | 7 of 40 |

> **At a glance**
>
> Users perceive aesthetically pleasing designs as more usable, and are more tolerant of minor flaws in them.

### LAW-07.1 Definition and statement

<a id="law-07-1-definition-and-statement"></a>

Users perceive aesthetically pleasing designs as more usable, and are more tolerant of minor flaws in them.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-07.2 Origin and intellectual lineage

<a id="law-07-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Masaaki Kurosu and Kaori Kashimura, 'Apparent usability vs. inherent usability' |
| Year introduced | 1995 |
| Field | Emotional experience |
| Evidence tier | B - Replicated in several studies, with debate about magnitude and boundary conditions. Strongest for first impressions and low-stakes tasks; weaker where users have clear goals and repeated experience. |

### LAW-07.3 Mechanism

<a id="law-07-3-mechanism"></a>

Aesthetic quality acts as a halo. Attractive interfaces signal care, competence, and modernity, and users transfer that judgment to unrelated attributes such as ease of use, accuracy, and trustworthiness.

The effect can operate before any real interaction. First impressions form in milliseconds and shape how subsequent evidence is interpreted. A polished screen can cause users to blame themselves for errors, while an ugly screen causes them to blame the product.

The effect is real but shallow. It improves perceived usability, patience, and trust; it does not repair broken task flows, unclear labels, slow performance, or inaccessible interaction. Treating beauty as a substitute for usability produces products that test well in impressions and fail in tasks.

### LAW-07.4 Formal model

<a id="law-07-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-07.5 Evidence status and limitations

<a id="law-07-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Replicated in several studies, with debate about magnitude and boundary conditions. Strongest for first impressions and low-stakes tasks; weaker where users have clear goals and repeated experience.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-07.6 Design rules

<a id="law-07-6-design-rules"></a>

1. **Invest in visual quality as a trust signal.**
   Polish raises patience and reduces the chance that users abandon before discovering value.

2. **Do not use aesthetics to mask interaction problems.**
   Beauty buys attention, not forgiveness; broken flows still fail.

3. **Keep visual quality consistent across states.**
   A polished happy path with an ugly error state reads as unreliable.

4. **Align aesthetic choices with brand and audience.**
   Decoration that conflicts with user expectations costs credibility.

5. **Measure both perceived and actual usability.**
   SUS or satisfaction alongside task completion prevents beauty from hiding failure.

6. **Treat accessibility as part of aesthetics.**
   Low contrast and tiny type are not stylistic choices; they are exclusions.

### LAW-07.7 Anti-patterns

<a id="law-07-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Prioritizing a hero animation over form usability. | Users admire the entry and fail at the task. | Budget visual effort proportionally to task criticality. |
| Dark patterns dressed in premium styling. | Polish increases trust and therefore the harm of deception. | Audit for harm independent of visual quality. |
| Polished marketing site with an unpolished product. | The mismatch feels like a bait-and-switch. | Carry the visual system into the app. |
| Decorative micro-interactions that delay input. | Delight becomes friction on repeat use. | Keep motion short, interruptible, and optional. |

### LAW-07.8 Application by surface

<a id="law-07-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Consistent spacing scale, restrained color, and deliberate typography. |
| Mobile | Native feel, appropriate motion, and visual hierarchy that survives small screens. |
| AI assistant | Calm, legible typography; avoid decorative chrome around generated content. |
| Enterprise B2B | Density with clear hierarchy; polish without sacrificing information density. |
| Marketing site | Strong first screen, but the product must match the promise. |

### LAW-07.9 Implementation playbook

<a id="law-07-9-implementation-playbook"></a>

1. Define the visual quality bar for each surface and state, including errors and loading.

2. Run a five-second impression test on the first screen.

3. Pair every aesthetic change with a task-based usability test.

4. Audit contrast, type size, and motion as accessibility requirements.

5. Measure satisfaction and completion together.

6. Review the least-polished state in the product monthly.

### LAW-07.10 Measurement

<a id="law-07-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-09 | SUS alongside completion; a high SUS with low completion signals masking. |
| M-06 | Retention after a visual redesign, controlling for feature changes. |
| M-25 | Support contacts that mention trust or credibility. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-07.11 Validation protocol

<a id="law-07-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Five-second test | Users can identify the product's purpose and primary action. |
| A/B test | Visual polish improves completion or reduces abandonment, not only preference. |
| Accessibility audit | No success criterion is sacrificed for style. |
| Task test | Users complete core tasks in the polished build. |

### LAW-07.12 Edge cases and failure modes

<a id="law-07-12-edge-cases-and-failure-modes"></a>

- In safety-critical or regulated contexts, plainness can outperform polish because it signals seriousness.

- Aesthetic preferences vary by culture, age, and category; validate rather than universalize.

- Over-styled interfaces can increase cognitive load by competing with content.

- Dark mode and high-contrast modes can change the visual result; test them.

### LAW-07.13 Cross-references

<a id="law-07-13-cross-references"></a>

#### Related laws

<a id="related-laws-6"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-06 | Law | Peak-End Rule |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |
| STATE-02 | UI state | Loading State |
| STATE-05 | UI state | Error State |

#### Related UI states

<a id="related-ui-states-6"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-05 | UI state | Error State |
| STATE-02 | UI state | Loading State |
| STATE-07 | UI state | Success State |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-23 | UI state | Maintenance State |

#### Related production controls

<a id="related-production-controls-6"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-041 | Production control | Status Page |
| PR-034 | Production control | Error Tracking |
| PR-036 | Production control | Uptime Monitoring |
| PR-072 | Production control | Changelogs |
| PR-032 | Production control | Image Optimization |
| PR-046 | Production control | Fallbacks |

### LAW-07.14 Facilitation prompts

<a id="law-07-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Does our visual polish match our actual task performance?
- Which state is the least polished, and what does it signal?
- Are we using beauty to hide a flaw?
- Would this design still feel trustworthy in dark mode and at 200% zoom?

### LAW-07.15 Common misapplications

<a id="law-07-15-common-misapplications"></a>

- Treating visual redesign as a substitute for fixing navigation or performance.
- Assuming attractive means accessible.
- Over-indexing on novelty in visual language at the cost of familiarity.

### LAW-07.16 Reviewer checklist

<a id="law-07-16-reviewer-checklist"></a>

- [ ] Visual quality is consistent across all states.
- [ ] Aesthetic changes were tested against task completion.
- [ ] Contrast and type meet accessibility standards.
- [ ] Polish does not delay input or feedback.
- [ ] Perceived and actual usability are measured separately.

### LAW-07.17 Workshop exercise

<a id="law-07-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-07.18 Documentation excerpt

<a id="law-07-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Aesthetic-Usability Effect

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Aesthetic-Usability Effect by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-07.19 Study questions

<a id="law-07-19-study-questions"></a>

- State Aesthetic-Usability Effect in one sentence without using the word usability.
- Describe a real interface where Aesthetic-Usability Effect is violated and the user pays the cost.
- What is the strongest evidence for Aesthetic-Usability Effect, and what is its main limitation?
- How would you measure whether applying Aesthetic-Usability Effect worked?
- When would it be correct to ignore Aesthetic-Usability Effect?
- Which of your current screens is most exposed to this principle?

### LAW-07.20 Anti-pattern deep dive

<a id="law-07-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Prioritizing a hero animation over form usability.** Users admire the entry and fail at the task. The corrective action is: Budget visual effort proportionally to task criticality.

**Dark patterns dressed in premium styling.** Polish increases trust and therefore the harm of deception. The corrective action is: Audit for harm independent of visual quality.

**Polished marketing site with an unpolished product.** The mismatch feels like a bait-and-switch. The corrective action is: Carry the visual system into the app.

**Decorative micro-interactions that delay input.** Delight becomes friction on repeat use. The corrective action is: Keep motion short, interruptible, and optional.

### LAW-07.21 Design critique script

<a id="law-07-21-design-critique-script"></a>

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

### LAW-07.22 Research evidence summary

<a id="law-07-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Replicated in several studies, with debate about magnitude and boundary conditions. Strongest for first impressions and low-stakes tasks; weaker where users have clear goals and repeated experience. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-07.23 Teaching plan

<a id="law-07-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-07.24 Cross-domain examples

<a id="law-07-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-07.25 Measurement interpretation

<a id="law-07-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-08 - Von Restorff Effect

<a id="law-08"></a>

| Field | Value |
| --- | --- |
| ID | LAW-08 |
| Also known as | Isolation effect; distinctiveness effect |
| Domain | Visual perception |
| Origin | Hedwig von Restorff, memory studies on isolated items (1933) |
| Evidence tier | B |
| Primary tags | attention, choice, navigation, content |
| Order in volume | 8 of 40 |

> **At a glance**
>
> Among similar items, the one that differs is more likely to be noticed and remembered.

### LAW-08.1 Definition and statement

<a id="law-08-1-definition-and-statement"></a>

Among similar items, the one that differs is more likely to be noticed and remembered.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-08.2 Origin and intellectual lineage

<a id="law-08-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Hedwig von Restorff, memory studies on isolated items |
| Year introduced | 1933 |
| Field | Visual perception |
| Evidence tier | B - Replicated in memory research; effect size depends on isolation, list length, and encoding task. Strong for recall, weaker for complex interfaces. |

### LAW-08.3 Mechanism

<a id="law-08-3-mechanism"></a>

Attention is drawn to difference. Distinctiveness creates a local contrast that captures attention during encoding and provides a unique retrieval cue later. The isolated item is remembered because it is separable from the background pattern.

The effect depends on the surrounding similarity. A red button among gray buttons stands out; a red button among red, orange, and pink buttons does not. Emphasis is a relational property, not an absolute one.

The same mechanism creates risk. If everything is emphasized, the background becomes the exception and nothing stands out. Distinctiveness also carries semantic weight: users assume a visually different element is more important, so decorative emphasis can mislead.

### LAW-08.4 Formal model

<a id="law-08-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-08.5 Evidence status and limitations

<a id="law-08-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Replicated in memory research; effect size depends on isolation, list length, and encoding task. Strong for recall, weaker for complex interfaces.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-08.6 Design rules

<a id="law-08-6-design-rules"></a>

1. **Reserve visual distinction for one element per decision.**
   A single high-contrast action is noticed; five are not.

2. **Use color plus shape, weight, or position.**
   Color alone fails for color-blind users and in grayscale.

3. **Keep the emphasized element consistent in meaning.**
   A style that sometimes means primary and sometimes means warning trains users to ignore it.

4. **Do not emphasize decorative content.**
   Users interpret difference as importance.

5. **Test emphasis in context, not in isolation.**
   Contrast depends on neighbors.

6. **Re-evaluate emphasis after adding new elements.**
   Every addition shifts the background.

### LAW-08.7 Anti-patterns

<a id="law-08-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Highlighting every card and call to action. | The page becomes a highlight reel and nothing is prioritized. | Define one primary action per screen and demote the rest. |
| Using red for both errors and promotional emphasis. | Users cannot tell whether red means danger or discount. | Reserve semantic colors for their meaning. |
| Animated banners competing with primary actions. | Motion captures attention and pulls it away from the task. | Limit motion to feedback and state changes. |
| Bold text for entire paragraphs. | Bold stops signaling emphasis when everything is bold. | Use weight for headings and key terms only. |

### LAW-08.8 Application by surface

<a id="law-08-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | One primary button per view, secondary actions as text links or quieter buttons. |
| Mobile | One primary action in the thumb zone; badges reserved for new or critical state. |
| AI assistant | One suggested next action; avoid a grid of equally weighted tool buttons. |
| Enterprise B2B | Highlight only the action that advances the primary job; use row-level menus for the rest. |
| Marketing site | One hero call to action; social proof quieter than the action. |

### LAW-08.9 Implementation playbook

<a id="law-08-9-implementation-playbook"></a>

1. List every visually emphasized element on the screen and count them.

2. Define the single most important action and give it the strongest emphasis.

3. Demote everything else by at least two visual steps.

4. Check that emphasis survives grayscale and color-blind simulation.

5. Verify with a five-second test that users name the intended action.

6. Re-audit whenever a new component is added.

### LAW-08.10 Measurement

<a id="law-08-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-10 | First-click accuracy on the intended primary action. |
| M-04 | Conversion after emphasis consolidation. |
| M-02 | Time to locate the primary action. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-08.11 Validation protocol

<a id="law-08-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Five-second test | Users identify the intended primary action. |
| Grayscale test | Hierarchy survives without color. |
| Eye-tracking or heatmap | Attention lands on the intended target first. |
| A/B test | Reducing emphasis improves conversion. |

### LAW-08.12 Edge cases and failure modes

<a id="law-08-12-edge-cases-and-failure-modes"></a>

- Accessibility requires status not be conveyed by color alone; pair with icon and text.

- In dense expert tools, subtle emphasis may be preferred over bold emphasis.

- Cultural color meanings differ; validate semantic color choices.

- Repeated exposure erodes distinctiveness; rotate or remove decorative emphasis.

### LAW-08.13 Cross-references

<a id="law-08-13-cross-references"></a>

#### Related laws

<a id="related-laws-7"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-03 | Law | Hick's Law |
| LAW-16 | Law | Selective Attention |
| LAW-19 | Law | Gestalt Proximity |
| STATE-16 | UI state | Disabled State |

#### Related UI states

<a id="related-ui-states-7"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-16 | UI state | Disabled State |
| STATE-01 | UI state | Empty State |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-07 | UI state | Success State |

#### Related production controls

<a id="related-production-controls-7"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-032 | Production control | Image Optimization |
| PR-089 | Production control | Accessibility |
| PR-031 | Production control | CDN |
| PR-033 | Production control | Bundle Size |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |

### LAW-08.14 Facilitation prompts

<a id="law-08-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- How many elements are competing to be the most important?
- What is the one thing the user should do here?
- Does our emphasis still work in grayscale?
- Which emphasized elements are decorative rather than meaningful?

### LAW-08.15 Common misapplications

<a id="law-08-15-common-misapplications"></a>

- Emphasizing everything to make the interface feel important.
- Using novelty for decoration and training users to ignore it.
- Confusing visual loudness with actual priority.

### LAW-08.16 Reviewer checklist

<a id="law-08-16-reviewer-checklist"></a>

- [ ] One primary action is emphasized.
- [ ] Emphasis uses more than color.
- [ ] Semantic colors are reserved for their meaning.
- [ ] Emphasis was tested in context.
- [ ] New components did not dilute the hierarchy.

### LAW-08.17 Workshop exercise

<a id="law-08-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-08.18 Documentation excerpt

<a id="law-08-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Von Restorff Effect

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Von Restorff Effect by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-08.19 Study questions

<a id="law-08-19-study-questions"></a>

- State Von Restorff Effect in one sentence without using the word usability.
- Describe a real interface where Von Restorff Effect is violated and the user pays the cost.
- What is the strongest evidence for Von Restorff Effect, and what is its main limitation?
- How would you measure whether applying Von Restorff Effect worked?
- When would it be correct to ignore Von Restorff Effect?
- Which of your current screens is most exposed to this principle?

### LAW-08.20 Anti-pattern deep dive

<a id="law-08-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Highlighting every card and call to action.** The page becomes a highlight reel and nothing is prioritized. The corrective action is: Define one primary action per screen and demote the rest.

**Using red for both errors and promotional emphasis.** Users cannot tell whether red means danger or discount. The corrective action is: Reserve semantic colors for their meaning.

**Animated banners competing with primary actions.** Motion captures attention and pulls it away from the task. The corrective action is: Limit motion to feedback and state changes.

**Bold text for entire paragraphs.** Bold stops signaling emphasis when everything is bold. The corrective action is: Use weight for headings and key terms only.

### LAW-08.21 Design critique script

<a id="law-08-21-design-critique-script"></a>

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

### LAW-08.22 Research evidence summary

<a id="law-08-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Replicated in memory research; effect size depends on isolation, list length, and encoding task. Strong for recall, weaker for complex interfaces. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-08.23 Teaching plan

<a id="law-08-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-08.24 Cross-domain examples

<a id="law-08-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-08.25 Measurement interpretation

<a id="law-08-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-09 - Tesler's Law

<a id="law-09"></a>

| Field | Value |
| --- | --- |
| ID | LAW-09 |
| Also known as | Law of conservation of complexity |
| Domain | System behavior |
| Origin | Larry Tesler, human-computer interaction (1984) |
| Evidence tier | C |
| Primary tags | choice, trust, safety, ai |
| Order in volume | 9 of 40 |

> **At a glance**
>
> Every system contains a certain amount of irreducible complexity; it must be handled by the user, the product, or the underlying system.

### LAW-09.1 Definition and statement

<a id="law-09-1-definition-and-statement"></a>

Every system contains a certain amount of irreducible complexity; it must be handled by the user, the product, or the underlying system.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-09.2 Origin and intellectual lineage

<a id="law-09-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Larry Tesler, human-computer interaction |
| Year introduced | 1984 |
| Field | System behavior |
| Evidence tier | C - A design heuristic with strong logical grounding. Not an empirical law, but a durable way to reason about where effort should live. |

### LAW-09.3 Mechanism

<a id="law-09-3-mechanism"></a>

Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

Moving complexity to the system is usually right when the logic is deterministic, repetitive, and low-risk: formatting, sorting, validation, defaults, and calculation. Moving it to the user is right when the decision depends on context, values, or risk the system cannot know.

Hiding complexity is dangerous when the user must understand it to make a safe choice. A tax app can automate calculations, but it cannot hide which deductions were applied. The interface may be simple; the model must remain inspectable.

### LAW-09.4 Formal model

<a id="law-09-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-09.5 Evidence status and limitations

<a id="law-09-5-evidence-status-and-limitations"></a>

**Evidence tier: C.** A design heuristic with strong logical grounding. Not an empirical law, but a durable way to reason about where effort should live.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-09.6 Design rules

<a id="law-09-6-design-rules"></a>

1. **Automate deterministic, repetitive work.**
   Machines are better at consistency than users are.

2. **Keep consequential decisions visible.**
   Users must be able to inspect what the system did on their behalf.

3. **Prefer sensible defaults with easy override.**
   Defaults move complexity without removing control.

4. **Expose a summary rather than the full model.**
   Complexity can be hidden behind an understandable summary and a detail path.

5. **Give experts access to the full model.**
   Simplification for novices must not become a ceiling for power users.

6. **Measure whether hidden complexity resurfaces as errors.**
   If users must reverse-engineer the system, the complexity was not actually absorbed.

### LAW-09.7 Anti-patterns

<a id="law-09-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Hiding fee calculations behind a single total. | Users cannot verify what they are paying and trust erodes. | Show an itemized breakdown with an expandable detail. |
| Automatically applying defaults that change meaning. | A wrong default silently produces wrong outcomes. | Make defaults explicit and easy to change before commitment. |
| Removing advanced controls to simplify the screen. | Experts route around the product or leave. | Provide an advanced mode or API. |
| burying security choices inside a wizard. | Users cannot make informed decisions about risk. | Keep consent and risk information visible at the moment of choice. |

### LAW-09.8 Application by surface

<a id="law-09-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Smart defaults, inline summaries, and expandable detail for calculations. |
| Mobile | Progressive disclosure with a clear path to advanced settings. |
| AI assistant | Automate drafting while showing sources and allowing review; never hide uncertainty. |
| Enterprise B2B | Role-based defaults with full configuration for administrators. |
| Marketing site | Simple pricing calculator with an itemized breakdown available. |

### LAW-09.9 Implementation playbook

<a id="law-09-9-implementation-playbook"></a>

1. List the complexity in the flow and classify it as deterministic, contextual, or consequential.

2. Automate the deterministic parts and verify the output.

3. Keep the consequential parts visible and explain them in plain language.

4. Add a summary layer for users who do not need the model.

5. Provide an expert path to the full model.

6. Test whether users can correctly predict what the system will do.

### LAW-09.10 Measurement

<a id="law-09-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-03 | Errors caused by misunderstood automation. |
| M-13 | Recovery rate after an automated default is wrong. |
| M-25 | Support tickets asking what the system did. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-09.11 Validation protocol

<a id="law-09-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Mental model test | Users can explain what the system will do before it acts. |
| Default test | The default is correct for the majority and visibly changeable. |
| Expert test | Advanced users can reach the full model without friction. |
| Audit test | Every automated decision has an inspectable trace. |

### LAW-09.12 Edge cases and failure modes

<a id="law-09-12-edge-cases-and-failure-modes"></a>

- Regulated contexts may require showing all inputs, not just a summary.

- Some complexity is irreducible and must be taught; onboarding is the right place for that teaching.

- Automation can create false confidence; expose confidence and limitations.

- Outsourcing complexity to another team is not the same as eliminating it.

### LAW-09.13 Cross-references

<a id="law-09-13-cross-references"></a>

#### Related laws

<a id="related-laws-8"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-17 | Law | Cognitive Load Theory |
| STATE-31 | UI state | Old Data State |

#### Related UI states

<a id="related-ui-states-8"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-31 | UI state | Old Data State |
| STATE-30 | UI state | Waiting in Queue |
| STATE-38 | UI state | Quota / Credit Exhausted |
| STATE-40 | UI state | Deprecation & Sunset Notice |
| STATE-05 | UI state | Error State |
| STATE-06 | UI state | Permission Denied |

#### Related production controls

<a id="related-production-controls-8"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-045 | Production control | Circuit Breakers |
| PR-021 | Production control | Retries with Backoff |
| PR-099 | Production control | Hallucination Checks |
| PR-091 | Production control | Prompt Injection |
| PR-093 | Production control | Spend Caps |

### LAW-09.14 Facilitation prompts

<a id="law-09-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?
- Can users explain what the system just did?

### LAW-09.15 Common misapplications

<a id="law-09-15-common-misapplications"></a>

- Using the law to justify hiding important information.
- Confusing a simple screen with a simple system.
- Removing expert controls and calling it simplification.

### LAW-09.16 Reviewer checklist

<a id="law-09-16-reviewer-checklist"></a>

- [ ] Deterministic complexity is automated.
- [ ] Consequential decisions remain visible.
- [ ] Defaults are explicit and overridable.
- [ ] An expert path exists.
- [ ] Users can explain the system's behavior.

### LAW-09.17 Workshop exercise

<a id="law-09-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-09.18 Documentation excerpt

<a id="law-09-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Tesler's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Tesler's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-09.19 Study questions

<a id="law-09-19-study-questions"></a>

- State Tesler's Law in one sentence without using the word usability.
- Describe a real interface where Tesler's Law is violated and the user pays the cost.
- What is the strongest evidence for Tesler's Law, and what is its main limitation?
- How would you measure whether applying Tesler's Law worked?
- When would it be correct to ignore Tesler's Law?
- Which of your current screens is most exposed to this principle?

### LAW-09.20 Anti-pattern deep dive

<a id="law-09-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Hiding fee calculations behind a single total.** Users cannot verify what they are paying and trust erodes. The corrective action is: Show an itemized breakdown with an expandable detail.

**Automatically applying defaults that change meaning.** A wrong default silently produces wrong outcomes. The corrective action is: Make defaults explicit and easy to change before commitment.

**Removing advanced controls to simplify the screen.** Experts route around the product or leave. The corrective action is: Provide an advanced mode or API.

** burying security choices inside a wizard.** Users cannot make informed decisions about risk. The corrective action is: Keep consent and risk information visible at the moment of choice.

### LAW-09.21 Design critique script

<a id="law-09-21-design-critique-script"></a>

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

### LAW-09.22 Research evidence summary

<a id="law-09-22-research-evidence-summary"></a>

The evidence tier for this principle is C. A design heuristic with strong logical grounding. Not an empirical law, but a durable way to reason about where effort should live. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-09.23 Teaching plan

<a id="law-09-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-09.24 Cross-domain examples

<a id="law-09-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-09.25 Measurement interpretation

<a id="law-09-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-10 - Doherty Threshold

<a id="law-10"></a>

| Field | Value |
| --- | --- |
| ID | LAW-10 |
| Also known as | Response-time threshold |
| Domain | System behavior |
| Origin | Walter J. Doherty and Ahrvind J. Thadani, IBM Systems Journal (1982) |
| Evidence tier | B |
| Primary tags | performance, feedback, loading, ai |
| Order in volume | 10 of 40 |

> **At a glance**
>
> Productivity improves when system response time stays under approximately 400 milliseconds, because the user can stay in the flow of thought.

### LAW-10.1 Definition and statement

<a id="law-10-1-definition-and-statement"></a>

Productivity improves when system response time stays under approximately 400 milliseconds, because the user can stay in the flow of thought.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-10.2 Origin and intellectual lineage

<a id="law-10-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Walter J. Doherty and Ahrvind J. Thadani, IBM Systems Journal |
| Year introduced | 1982 |
| Field | System behavior |
| Evidence tier | B - The original research is dated and task-specific, but the underlying finding about feedback and engagement is robust and widely replicated in HCI literature. |

### LAW-10.3 Mechanism

<a id="law-10-3-mechanism"></a>

Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

The threshold is not a law of physics but a perceptual and cognitive boundary. It varies with task, expectation, and feedback. A one-second response with an immediate acknowledgment can feel faster than a 300 ms response with no feedback, because the user's question is not only when the result arrives but whether the system heard them.

Perceived performance is therefore a design target in its own right. Feedback within 100 ms feels immediate; progress indicators matter between 100 ms and several seconds; beyond roughly ten seconds, users need estimates and the ability to leave.

### LAW-10.4 Formal model

<a id="law-10-4-formal-model"></a>

```text
Response time < 400 ms
```

| Symbol | Meaning |
| --- | --- |
| Response time | Time from user action to visible system response |

**Worked example.** A filter that returns results in 900 ms feels slow if the screen freezes, but responsive if the active filter chip appears in 80 ms and results stream in at 900 ms. The acknowledgment resets the perceived clock even though the total time is unchanged.

### LAW-10.5 Evidence status and limitations

<a id="law-10-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** The original research is dated and task-specific, but the underlying finding about feedback and engagement is robust and widely replicated in HCI literature.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-10.6 Design rules

<a id="law-10-6-design-rules"></a>

1. **Acknowledge every action within 100 ms.**
   Immediate feedback keeps intention and result connected.

2. **Target under 400 ms for perceived-instant interactions.**
   This is the boundary where waiting becomes conscious.

3. **Show progress for anything longer than one second.**
   Unbounded waiting is more stressful than a known duration.

4. **Use streaming for generative work.**
   Partial output proves the system is working and reduces abandonment.

5. **Optimistic updates when the action is easily reversible.**
   The UI can respond immediately and reconcile with the server.

6. **Measure perceived and actual latency separately.**
   A fast backend with no feedback still feels broken.

### LAW-10.7 Anti-patterns

<a id="law-10-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Blank screens during navigation. | Users cannot tell whether the tap registered. | Render a skeleton or preserve the previous frame until the new one is ready. |
| Blocking spinners for background work. | The user is prevented from doing anything else. | Move work off the critical path and allow navigation. |
| Fake progress bars that jump to 99% and stall. | The estimate becomes a lie and trust collapses. | Use indeterminate progress or honest estimates. |
| Delaying the entire page for a non-critical widget. | The critical content is hostage to the slowest component. | Stream or lazy-load the secondary content. |

### LAW-10.8 Application by surface

<a id="law-10-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Skeletons, optimistic UI, prefetching on hover, and streaming responses. |
| Mobile | Instant tap feedback, skeleton screens, and background sync. |
| AI assistant | Token streaming, stop control, and an early acknowledgment of the request. |
| Enterprise B2B | Background exports with notification and a resumable status page. |
| Marketing site | Critical CSS inline, images lazy-loaded, and fonts preloaded. |

### LAW-10.9 Implementation playbook

<a id="law-10-9-implementation-playbook"></a>

1. Instrument the full latency distribution for every critical action, including p50, p95, and p99.

2. Add immediate feedback wherever the p95 exceeds 100 ms.

3. Add progress indication wherever it exceeds one second.

4. Move work off the critical path with queues and background jobs.

5. Test on a throttled network and a mid-range device.

6. Track perceived performance through user-reported speed, not only telemetry.

### LAW-10.10 Measurement

<a id="law-10-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-14 | p95 response time per critical action. |
| M-15 | Apdex against a defined satisfaction threshold. |
| M-06 | Retention correlation with perceived speed. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-10.11 Validation protocol

<a id="law-10-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Throttled network test | No frozen screens at Slow 3G; skeletons appear immediately. |
| Interaction latency test | Tap feedback under 100 ms on the slowest supported device. |
| Progress honesty test | Estimates match actual duration within a stated tolerance. |
| Streaming test | First token or first byte arrives within the target window. |

### LAW-10.12 Edge cases and failure modes

<a id="law-10-12-edge-cases-and-failure-modes"></a>

- Some operations cannot be fast; the right response is honest expectation-setting, not artificial speed.

- Voice and gestural interfaces have different perception thresholds.

- Users on congested networks may never reach the threshold; design for graceful degradation.

- Perceived speed can be improved by reducing uncertainty rather than reducing time.

### LAW-10.13 Cross-references

<a id="law-10-13-cross-references"></a>

#### Related laws

<a id="related-laws-9"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-18 | Law | Flow |
| STATE-02 | UI state | Loading State |
| STATE-21 | UI state | Background Processing |
| STATE-41 | UI state | Streaming Partial Output |

#### Related UI states

<a id="related-ui-states-9"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-21 | UI state | Background Processing |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-02 | UI state | Loading State |
| STATE-04 | UI state | Progress State |
| STATE-20 | UI state | Upload / Download State |
| STATE-30 | UI state | Waiting in Queue |

#### Related production controls

<a id="related-production-controls-9"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-021 | Production control | Retries with Backoff |
| PR-045 | Production control | Circuit Breakers |
| PR-023 | Production control | Queues |
| PR-092 | Production control | Token Costs |
| PR-094 | Production control | Context Limits |

### LAW-10.14 Facilitation prompts

<a id="law-10-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?
- Are our progress indicators honest?

### LAW-10.15 Common misapplications

<a id="law-10-15-common-misapplications"></a>

- Optimizing backend latency while leaving the interface frozen.
- Using fake progress to appear fast.
- Assuming 400 ms applies identically to every interaction and device.

### LAW-10.16 Reviewer checklist

<a id="law-10-16-reviewer-checklist"></a>

- [ ] Every action has immediate feedback.
- [ ] Critical interactions meet the latency budget.
- [ ] Long operations show progress and allow cancellation.
- [ ] Perceived performance is measured.
- [ ] Throttled-network testing is part of release QA.

### LAW-10.17 Workshop exercise

<a id="law-10-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-10.18 Documentation excerpt

<a id="law-10-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Doherty Threshold

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Doherty Threshold by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-10.19 Study questions

<a id="law-10-19-study-questions"></a>

- State Doherty Threshold in one sentence without using the word usability.
- Describe a real interface where Doherty Threshold is violated and the user pays the cost.
- What is the strongest evidence for Doherty Threshold, and what is its main limitation?
- How would you measure whether applying Doherty Threshold worked?
- When would it be correct to ignore Doherty Threshold?
- Which of your current screens is most exposed to this principle?

### LAW-10.20 Anti-pattern deep dive

<a id="law-10-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Blank screens during navigation.** Users cannot tell whether the tap registered. The corrective action is: Render a skeleton or preserve the previous frame until the new one is ready.

**Blocking spinners for background work.** The user is prevented from doing anything else. The corrective action is: Move work off the critical path and allow navigation.

**Fake progress bars that jump to 99% and stall.** The estimate becomes a lie and trust collapses. The corrective action is: Use indeterminate progress or honest estimates.

**Delaying the entire page for a non-critical widget.** The critical content is hostage to the slowest component. The corrective action is: Stream or lazy-load the secondary content.

### LAW-10.21 Design critique script

<a id="law-10-21-design-critique-script"></a>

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

### LAW-10.22 Research evidence summary

<a id="law-10-22-research-evidence-summary"></a>

The evidence tier for this principle is B. The original research is dated and task-specific, but the underlying finding about feedback and engagement is robust and widely replicated in HCI literature. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-10.23 Teaching plan

<a id="law-10-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-10.24 Cross-domain examples

<a id="law-10-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-10.25 Measurement interpretation

<a id="law-10-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-11 - Goal-Gradient Effect

<a id="law-11"></a>

| Field | Value |
| --- | --- |
| ID | LAW-11 |
| Also known as | Goal gradient hypothesis |
| Domain | Motivation |
| Origin | Clark Hull, behaviorist research on approach gradients (1932) |
| Evidence tier | B |
| Primary tags | motivation, onboarding, feedback, forms |
| Order in volume | 11 of 40 |

> **At a glance**
>
> Motivation and effort increase as people perceive themselves getting closer to a goal.

### LAW-11.1 Definition and statement

<a id="law-11-1-definition-and-statement"></a>

Motivation and effort increase as people perceive themselves getting closer to a goal.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-11.2 Origin and intellectual lineage

<a id="law-11-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Clark Hull, behaviorist research on approach gradients |
| Year introduced | 1932 |
| Field | Motivation |
| Evidence tier | B - Replicated in behavioral economics and consumer research, including the endowed-progress effect. Boundary conditions include task difficulty, perceived attainability, and whether progress is credible. |

### LAW-11.3 Mechanism

<a id="law-11-3-mechanism"></a>

Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

Perceived progress matters more than absolute progress. A loyalty card with two stamps pre-filled changes the starting point from zero to two and increases completion, even though the number of required purchases is unchanged. The manipulation is powerful and therefore ethically sensitive.

The effect is strongest when progress is visible, incremental, and believable. Artificial progress that resets or jumps unpredictably destroys the signal and can reduce motivation.

### LAW-11.4 Formal model

<a id="law-11-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-11.5 Evidence status and limitations

<a id="law-11-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Replicated in behavioral economics and consumer research, including the endowed-progress effect. Boundary conditions include task difficulty, perceived attainability, and whether progress is credible.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-11.6 Design rules

<a id="law-11-6-design-rules"></a>

1. **Show progress and remaining effort at every step.**
   Invisible progress feels like an endless task.

2. **Make early progress visible quickly.**
   The first step should be easy and immediately marked complete.

3. **Use believable increments.**
   Fake percentages train users to distrust the indicator.

4. **Celebrate milestones without over-celebrating.**
   Recognition should match the size of the achievement.

5. **Offer a skip for users who do not need the journey.**
   Motivation is irrelevant when the user already knows what to do.

6. **Never manufacture false progress or scarcity.**
   Endowed progress is acceptable when transparent; deception is not.

### LAW-11.7 Anti-patterns

<a id="law-11-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Showing a progress bar that jumps from 20% to 80% unpredictably. | Users cannot calibrate effort and lose trust. | Use even, measurable increments. |
| Resetting progress on a minor error. | The user loses the motivational investment and abandons. | Preserve completed steps and allow correction without restart. |
| Endless loading with no percentage. | The wait feels infinite. | Show determinate progress or an honest estimate. |
| Artificial countdowns that reset when the user returns. | The system cries wolf and urgency loses meaning. | Use real deadlines only. |

### LAW-11.8 Application by surface

<a id="law-11-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Stepper indicators, checklists, and progress rings for multi-step flows. |
| Mobile | Compact progress in the header, with a clear remaining-step count. |
| AI assistant | Streaming output and step progress for long tasks. |
| Enterprise B2B | Setup checklists and percentage-complete dashboards. |
| Marketing site | Pricing calculators that show savings increasing with selection. |

### LAW-11.9 Implementation playbook

<a id="law-11-9-implementation-playbook"></a>

1. Define the goal and the smallest meaningful unit of progress.

2. Make the first step complete in under a minute.

3. Display progress at every transition.

4. Audit for resets, jumps, or lost progress after errors.

5. Test whether the indicator changes completion behavior.

6. Remove fake urgency and unverifiable percentages.

### LAW-11.10 Measurement

<a id="law-11-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Step completion and overall completion rate. |
| M-04 | Conversion with and without visible progress. |
| M-06 | Return rate to unfinished multi-step flows. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-11.11 Validation protocol

<a id="law-11-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Step-drop analysis | Identify where users abandon and whether progress visibility changes it. |
| A/B test | Visible progress improves completion without increasing later regret. |
| Error recovery test | Progress survives a validation error. |
| Credibility test | Users believe the indicator reflects real work. |

### LAW-11.12 Edge cases and failure modes

<a id="law-11-12-edge-cases-and-failure-modes"></a>

- For expert users, progress indicators can be noise; allow them to be dismissed.

- Progress that reveals how much remains can discourage users if the task is genuinely long.

- Cultural attitudes toward persistence vary.

- Accessibility requires progress be announced without flooding screen readers.

### LAW-11.13 Cross-references

<a id="law-11-13-cross-references"></a>

#### Related laws

<a id="related-laws-10"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-12 | Law | Zeigarnik Effect |
| LAW-13 | Law | Parkinson's Law |
| LAW-33 | Law | Social Proof |
| STATE-33 | UI state | Multi-Step Form |

#### Related UI states

<a id="related-ui-states-10"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-33 | UI state | Multi-Step Form |
| STATE-25 | UI state | Completion State |
| STATE-24 | UI state | First-Time User |
| STATE-03 | UI state | Saving State |
| STATE-16 | UI state | Disabled State |
| STATE-01 | UI state | Empty State |

#### Related production controls

<a id="related-production-controls-10"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-083 | Production control | Usage Limits |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### LAW-11.14 Facilitation prompts

<a id="law-11-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?
- Is our progress indicator honest?

### LAW-11.15 Common misapplications

<a id="law-11-15-common-misapplications"></a>

- Endowing fake progress to manipulate completion.
- Using artificial scarcity to accelerate decisions.
- Showing progress that does not correspond to real work.

### LAW-11.16 Reviewer checklist

<a id="law-11-16-reviewer-checklist"></a>

- [ ] Progress is visible at every step.
- [ ] The first step is fast and immediately marked complete.
- [ ] No error resets completed work.
- [ ] Indicators reflect real progress.
- [ ] Users can skip the journey if they choose.

### LAW-11.17 Workshop exercise

<a id="law-11-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-11.18 Documentation excerpt

<a id="law-11-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Goal-Gradient Effect

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Goal-Gradient Effect by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-11.19 Study questions

<a id="law-11-19-study-questions"></a>

- State Goal-Gradient Effect in one sentence without using the word usability.
- Describe a real interface where Goal-Gradient Effect is violated and the user pays the cost.
- What is the strongest evidence for Goal-Gradient Effect, and what is its main limitation?
- How would you measure whether applying Goal-Gradient Effect worked?
- When would it be correct to ignore Goal-Gradient Effect?
- Which of your current screens is most exposed to this principle?

### LAW-11.20 Anti-pattern deep dive

<a id="law-11-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Showing a progress bar that jumps from 20% to 80% unpredictably.** Users cannot calibrate effort and lose trust. The corrective action is: Use even, measurable increments.

**Resetting progress on a minor error.** The user loses the motivational investment and abandons. The corrective action is: Preserve completed steps and allow correction without restart.

**Endless loading with no percentage.** The wait feels infinite. The corrective action is: Show determinate progress or an honest estimate.

**Artificial countdowns that reset when the user returns.** The system cries wolf and urgency loses meaning. The corrective action is: Use real deadlines only.

### LAW-11.21 Design critique script

<a id="law-11-21-design-critique-script"></a>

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

### LAW-11.22 Research evidence summary

<a id="law-11-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Replicated in behavioral economics and consumer research, including the endowed-progress effect. Boundary conditions include task difficulty, perceived attainability, and whether progress is credible. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-11.23 Teaching plan

<a id="law-11-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-11.24 Cross-domain examples

<a id="law-11-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-11.25 Measurement interpretation

<a id="law-11-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-12 - Zeigarnik Effect

<a id="law-12"></a>

| Field | Value |
| --- | --- |
| ID | LAW-12 |
| Also known as | Task tension; incomplete-task memory |
| Domain | Motivation |
| Origin | Bluma Zeigarnik, memory research with Kurt Lewin (1927) |
| Evidence tier | B |
| Primary tags | motivation, forms, recovery, onboarding |
| Order in volume | 12 of 40 |

> **At a glance**
>
> People remember interrupted or incomplete tasks better than completed ones.

### LAW-12.1 Definition and statement

<a id="law-12-1-definition-and-statement"></a>

People remember interrupted or incomplete tasks better than completed ones.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-12.2 Origin and intellectual lineage

<a id="law-12-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Bluma Zeigarnik, memory research with Kurt Lewin |
| Year introduced | 1927 |
| Field | Motivation |
| Evidence tier | B - Classic findings have been difficult to replicate in some modern studies. Treat the effect as a plausible design hypothesis rather than a guaranteed mechanism. |

### LAW-12.3 Mechanism

<a id="law-12-3-mechanism"></a>

An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

The effect supports resumption cues: showing what is unfinished helps users return and finish. It also explains why abandoned carts and incomplete profiles are effective re-engagement targets, provided the reminders are relevant and not manipulative.

The strength of the effect depends on involvement and autonomy. Tasks imposed against the user's will produce tension without productive return; tasks the user chose produce a pull to resume.

### LAW-12.4 Formal model

<a id="law-12-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-12.5 Evidence status and limitations

<a id="law-12-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Classic findings have been difficult to replicate in some modern studies. Treat the effect as a plausible design hypothesis rather than a guaranteed mechanism.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-12.6 Design rules

<a id="law-12-6-design-rules"></a>

1. **Preserve state when users leave a multi-step task.**
   Resuming from zero destroys the tension and the work.

2. **Surface unfinished work on return.**
   A resume card or draft indicator converts tension into action.

3. **Show the exact next step.**
   Vague continuation cues do not resolve the tension.

4. **Save drafts automatically and visibly.**
   Users must trust that leaving is safe.

5. **Send reminders only when they are useful and permitted.**
   Notification pressure can become harassment.

6. **Let users dismiss or archive unfinished tasks.**
   Unresolved tension can become anxiety.

### LAW-12.7 Anti-patterns

<a id="law-12-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Clearing form data on session expiry. | The user loses work and the tension becomes resentment. | Persist drafts locally and restore after re-authentication. |
| Generic return messages. | Users cannot tell what remains. | Name the task, the step, and the next action. |
| Re-engagement emails that shame the user. | Tension is converted into avoidance. | Offer value and an easy resume link. |
| Forced completion before allowing export. | Users feel trapped. | Allow saving progress and leaving. |

### LAW-12.8 Application by surface

<a id="law-12-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Draft autosave, resume cards, and visible step state. |
| Mobile | Draft persistence across app kills and offline periods. |
| AI assistant | Preserve conversation state and show a resume prompt for unfinished generations. |
| Enterprise B2B | Saved reports, draft configurations, and resumable imports. |
| Marketing site | Abandoned-cart reminders with a direct resume link. |

### LAW-12.9 Implementation playbook

<a id="law-12-9-implementation-playbook"></a>

1. Identify multi-step tasks and the points where users leave.

2. Persist state at every step and confirm that restoration works.

3. Design a resume cue that names the task and the next step.

4. Add a visible saved-state indicator.

5. Test resumption after session expiry, app kill, and device change.

6. Review notification cadence for usefulness.

### LAW-12.10 Measurement

<a id="law-12-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-06 | Return rate to unfinished tasks. |
| M-01 | Completion after resumption. |
| M-13 | Recovery rate when a draft fails to restore. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-12.11 Validation protocol

<a id="law-12-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Interruption test | Users can leave and resume at the exact step. |
| Restore test | Drafts survive session expiry and app restart. |
| Resume cue test | Users choose the resume action without searching. |
| Notification test | Reminders increase completion without increasing opt-outs. |

### LAW-12.12 Edge cases and failure modes

<a id="law-12-12-edge-cases-and-failure-modes"></a>

- Some users find visible unfinished tasks stressful; provide an archive or dismiss option.

- Privacy-sensitive drafts should not be exposed on shared screens.

- The effect may reverse for tasks the user wants to avoid.

- Accessibility requires draft status be announced politely, not repeatedly.

### LAW-12.13 Cross-references

<a id="law-12-13-cross-references"></a>

#### Related laws

<a id="related-laws-11"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-17 | Law | Cognitive Load Theory |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-33 | UI state | Multi-Step Form |

#### Related UI states

<a id="related-ui-states-11"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-33 | UI state | Multi-Step Form |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-24 | UI state | First-Time User |
| STATE-25 | UI state | Completion State |
| STATE-36 | UI state | Deferred Deep Link |

#### Related production controls

<a id="related-production-controls-11"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-023 | Production control | Queues |
| PR-024 | Production control | Background Jobs |
| PR-083 | Production control | Usage Limits |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |
| PR-013 | Production control | Soft Deletes |

### LAW-12.14 Facilitation prompts

<a id="law-12-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?
- Are our reminders helpful or pressuring?

### LAW-12.15 Common misapplications

<a id="law-12-15-common-misapplications"></a>

- Using unfinished states to create anxiety and force completion.
- Sending repeated reminders without consent.
- Holding user data hostage until a task is finished.

### LAW-12.16 Reviewer checklist

<a id="law-12-16-reviewer-checklist"></a>

- [ ] State is persisted at every step.
- [ ] A resume cue names the task and next step.
- [ ] Drafts survive session expiry.
- [ ] Users can dismiss unfinished work.
- [ ] Reminders are permissioned and useful.

### LAW-12.17 Workshop exercise

<a id="law-12-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-12.18 Documentation excerpt

<a id="law-12-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Zeigarnik Effect

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Zeigarnik Effect by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-12.19 Study questions

<a id="law-12-19-study-questions"></a>

- State Zeigarnik Effect in one sentence without using the word usability.
- Describe a real interface where Zeigarnik Effect is violated and the user pays the cost.
- What is the strongest evidence for Zeigarnik Effect, and what is its main limitation?
- How would you measure whether applying Zeigarnik Effect worked?
- When would it be correct to ignore Zeigarnik Effect?
- Which of your current screens is most exposed to this principle?

### LAW-12.20 Anti-pattern deep dive

<a id="law-12-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Clearing form data on session expiry.** The user loses work and the tension becomes resentment. The corrective action is: Persist drafts locally and restore after re-authentication.

**Generic return messages.** Users cannot tell what remains. The corrective action is: Name the task, the step, and the next action.

**Re-engagement emails that shame the user.** Tension is converted into avoidance. The corrective action is: Offer value and an easy resume link.

**Forced completion before allowing export.** Users feel trapped. The corrective action is: Allow saving progress and leaving.

### LAW-12.21 Design critique script

<a id="law-12-21-design-critique-script"></a>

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

### LAW-12.22 Research evidence summary

<a id="law-12-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Classic findings have been difficult to replicate in some modern studies. Treat the effect as a plausible design hypothesis rather than a guaranteed mechanism. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-12.23 Teaching plan

<a id="law-12-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-12.24 Cross-domain examples

<a id="law-12-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-12.25 Measurement interpretation

<a id="law-12-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

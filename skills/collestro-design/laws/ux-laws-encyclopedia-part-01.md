# Volume 2 - UX Laws and Perceptual Principles (Part 1 of 7)

# Volume 2 - UX laws and perceptual principles

<a id="volume-2-ux-laws-and-perceptual-principles"></a>

This volume contains forty laws and principles drawn from psychology, human factors, and design practice. Each entry states the principle, explains the mechanism, records the evidence status, and translates the principle into design rules, anti-patterns, validation methods, and metrics. The entries are deliberately critical: a principle is only useful when its limits are understood.

Use the volume in two ways. In review, read the entry that matches the friction you observed. In study, read the entries in order and complete the workshop exercise for each. The order moves from movement and decision, through memory and perception, to emotion, motivation, and organizational behavior.

| Group | Laws |
| --- | --- |
| Movement and targeting | LAW-02 |
| Decision making | LAW-03, LAW-14, LAW-31, LAW-32 |
| Memory and information processing | LAW-04, LAW-17, LAW-30 |
| Familiarity and learning | LAW-01, LAW-28, LAW-40 |
| Visual perception | LAW-08, LAW-19, LAW-20, LAW-21, LAW-22, LAW-23, LAW-24, LAW-25, LAW-26, LAW-27, LAW-29 |
| Emotional experience | LAW-06, LAW-07, LAW-33 |
| Motivation | LAW-11, LAW-12 |
| System behavior | LAW-05, LAW-09, LAW-10 |
| Prioritization | LAW-13, LAW-14 |
| Engagement | LAW-15, LAW-18 |
| Judgment and bias | LAW-16, LAW-31, LAW-32, LAW-33 |
| Measurement and change | LAW-34, LAW-35, LAW-36, LAW-37, LAW-38, LAW-39 |

## LAW-01 - Jakob's Law

<a id="law-01"></a>

| Field | Value |
| --- | --- |
| ID | LAW-01 |
| Also known as | Law of familiarity; consistency principle |
| Domain | Familiarity and learning |
| Origin | Jakob Nielsen, 'End of Web Design', Nielsen Norman Group (2000) |
| Evidence tier | B |
| Primary tags | memory, choice, navigation, trust |
| Order in volume | 1 of 40 |

> **At a glance**
>
> Users spend most of their time on other products, so they expect your product to behave like the products they already know.

### LAW-01.1 Definition and statement

<a id="law-01-1-definition-and-statement"></a>

Users spend most of their time on other products, so they expect your product to behave like the products they already know.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-01.2 Origin and intellectual lineage

<a id="law-01-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Jakob Nielsen, 'End of Web Design', Nielsen Norman Group |
| Year introduced | 2000 |
| Field | Familiarity and learning |
| Evidence tier | B - Supported by transfer-of-learning and mental-model research, plus extensive practitioner evidence. Effect size is context-dependent: novelty is cheaper for expert users, simple tasks, and low-frequency use. |

### LAW-01.3 Mechanism

<a id="law-01-3-mechanism"></a>

Users arrive with mental models assembled from every interface they have used. A mental model is an internal simulation of how a system behaves: what a cart icon holds, what a back button does, where settings live, and what happens after a payment is submitted. When a new product matches those simulations, users predict correctly without conscious effort.

Familiarity lowers the cost of prediction. The user does not need to read, explore, or reason about routine mechanics; recognition replaces recall, and attention is freed for the actual task. Familiar patterns also act as trust signals because predictability implies competence and safety.

Novelty is not free. Every deviation from convention forces the user to build a new model, update it as the product evolves, and reconcile it with prior habits. The cost is paid in time, errors, support load, and abandonment, and it is paid again whenever the user returns after a break.

### LAW-01.4 Formal model

<a id="law-01-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-01.5 Evidence status and limitations

<a id="law-01-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Supported by transfer-of-learning and mental-model research, plus extensive practitioner evidence. Effect size is context-dependent: novelty is cheaper for expert users, simple tasks, and low-frequency use.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-01.6 Design rules

<a id="law-01-6-design-rules"></a>

1. **Use platform conventions for routine, frequent, and high-stakes tasks.**
   Conventions carry the accumulated learning of millions of users; deviating imposes a learning tax exactly where errors are most costly.

2. **Reserve novelty for the part of the product that creates differentiated value.**
   Innovation should be concentrated where it changes the outcome, not scattered across navigation, forms, and settings.

3. **Preserve familiar sequencing in signup, checkout, settings, and recovery.**
   Sequence is part of the mental model; a familiar screen in an unfamiliar order still feels foreign.

4. **Use familiar terminology instead of internal taxonomy.**
   Users search their own vocabulary, not the company's org chart.

5. **Make any necessary novelty explainable in one step.**
   If the new model cannot be taught in a single, contextual moment, it will not be learned at all.

6. **Validate every deliberate departure with first-click and time-on-task tests.**
   Designers routinely overestimate how self-evident a novel pattern is; measurement is the only reliable check.

### LAW-01.7 Anti-patterns

<a id="law-01-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Inventing navigation to look distinctive. | Users hunt for familiar landmarks and leave when they cannot find them. | Keep the conventional structure and differentiate through content, typography, and interaction quality. |
| Replacing standard icons with bespoke glyphs. | Recognition collapses and every icon needs a label. | Use familiar icons; if a custom glyph is essential, pair it with a persistent text label. |
| Renaming standard actions to sound on-brand. | Users must translate the brand vocabulary into task vocabulary on every use. | Keep verbs such as Save, Delete, Pay, and Send; put personality in surrounding copy. |
| Reordering checkout to match internal fulfillment logic. | The user's mental model of checkout is well formed and violation increases abandonment. | Mirror the expected order: identity, shipping, payment, review, confirmation. |

### LAW-01.8 Application by surface

<a id="law-01-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Conventional header with logo-to-home, visible primary navigation, breadcrumbs on deep hierarchies, and predictable footer links. |
| Mobile | Platform-standard back behavior, bottom tabs for primary destinations, and native controls for date pickers, sheets, and permissions. |
| AI assistant | Chat-shaped conversation with send, stop, copy, regenerate, and new conversation in familiar positions. |
| Enterprise B2B | Tables with sortable columns, filters above results, bulk actions in a toolbar, and settings grouped by administrative domain. |
| Marketing site | One primary call to action, logo linked to home, and conventional section order for proof, features, and pricing. |

### LAW-01.9 Implementation playbook

<a id="law-01-9-implementation-playbook"></a>

1. Inventory the conventions already used by your category and platform, and mark which ones users will import into your product.

2. Classify each task as routine, frequent, or high-stakes; apply conventions strictly to those three classes.

3. For every deliberate deviation, write down the user benefit, the learning cost, and the evidence that justifies the trade.

4. Test the deviation in a first-click study with at least five representative users before building.

5. Provide a one-step, contextual explanation at the moment of first use, not a tour.

6. Measure task completion, time on task, and support contacts for the deviating flow against the conventional baseline.

### LAW-01.10 Measurement

<a id="law-01-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-10 | First-click success on the novel pattern; below 70% indicates a model mismatch. |
| M-02 | Time on task compared with the conventional baseline. |
| M-25 | Support contacts per active user for the affected flow. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-01.11 Validation protocol

<a id="law-01-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| First-click test | At least 80% of participants click the intended target first. |
| Tree test | At least 80% find the destination without backtracking. |
| Five-second test | Participants can state the primary action and purpose of the screen. |
| A/B test | No significant degradation in completion or conversion versus the conventional variant. |

### LAW-01.12 Edge cases and failure modes

<a id="law-01-12-edge-cases-and-failure-modes"></a>

- A genuinely new category may have no convention to inherit; in that case borrow the closest adjacent mental model rather than inventing from zero.

- Expert users hold strong domain mental models that may conflict with consumer conventions; segment rather than average.

- A convention can be less accessible than an alternative; accessibility requirements outrank familiarity, but pair the alternative with clear instruction.

- Conventions differ by locale and platform; an icon that is standard in one market may be meaningless or offensive in another.

### LAW-01.13 Cross-references

<a id="law-01-13-cross-references"></a>

#### Related laws

<a id="related-laws"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-04 | Law | Miller's Law |
| LAW-09 | Law | Tesler's Law |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-28 | Law | Gestalt Past Experience |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |

#### Related UI states

<a id="related-ui-states"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-01 | UI state | Empty State |
| STATE-08 | UI state | No Results State |
| STATE-36 | UI state | Deferred Deep Link |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-05 | UI state | Error State |
| STATE-06 | UI state | Permission Denied |

#### Related production controls

<a id="related-production-controls"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-072 | Production control | Changelogs |
| PR-070 | Production control | Seed Data |
| PR-090 | Production control | SEO Basics |
| PR-014 | Production control | Pagination |
| PR-029 | Production control | Debouncing |
| PR-040 | Production control | Friendly Error Pages |

### LAW-01.14 Facilitation prompts

<a id="law-01-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which conventions are our users already importing from other products, and where are we forcing them to unlearn those habits?
- For each deliberate deviation, what measurable user benefit justifies the learning cost?
- Which of our screens would be instantly usable if we simply copied the category-standard structure?
- Where does our brand voice override task vocabulary, and what does that cost in comprehension?

### LAW-01.15 Common misapplications

<a id="law-01-15-common-misapplications"></a>

- Treating Jakob's Law as permission to clone competitors feature-for-feature, which erases differentiation and imports their flaws.
- Using consistency to justify an internal system that users have never seen, confusing internal coherence with external familiarity.
- Assuming familiarity is universal when the audience is new to the category or the device.

### LAW-01.16 Reviewer checklist

<a id="law-01-16-reviewer-checklist"></a>

- [ ] Every routine task uses a recognizable category convention.
- [ ] Every deliberate deviation has a written justification and test evidence.
- [ ] Terminology matches user vocabulary, confirmed by search logs or interviews.
- [ ] Novel patterns are explained contextually in one step.
- [ ] Conventions are re-validated when the platform or audience changes.

### LAW-01.17 Workshop exercise

<a id="law-01-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-01.18 Documentation excerpt

<a id="law-01-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Jakob's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Jakob's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-01.19 Study questions

<a id="law-01-19-study-questions"></a>

- State Jakob's Law in one sentence without using the word usability.
- Describe a real interface where Jakob's Law is violated and the user pays the cost.
- What is the strongest evidence for Jakob's Law, and what is its main limitation?
- How would you measure whether applying Jakob's Law worked?
- When would it be correct to ignore Jakob's Law?
- Which of your current screens is most exposed to this principle?

### LAW-01.20 Anti-pattern deep dive

<a id="law-01-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Inventing navigation to look distinctive.** Users hunt for familiar landmarks and leave when they cannot find them. The corrective action is: Keep the conventional structure and differentiate through content, typography, and interaction quality.

**Replacing standard icons with bespoke glyphs.** Recognition collapses and every icon needs a label. The corrective action is: Use familiar icons; if a custom glyph is essential, pair it with a persistent text label.

**Renaming standard actions to sound on-brand.** Users must translate the brand vocabulary into task vocabulary on every use. The corrective action is: Keep verbs such as Save, Delete, Pay, and Send; put personality in surrounding copy.

**Reordering checkout to match internal fulfillment logic.** The user's mental model of checkout is well formed and violation increases abandonment. The corrective action is: Mirror the expected order: identity, shipping, payment, review, confirmation.

### LAW-01.21 Design critique script

<a id="law-01-21-design-critique-script"></a>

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

### LAW-01.22 Research evidence summary

<a id="law-01-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Supported by transfer-of-learning and mental-model research, plus extensive practitioner evidence. Effect size is context-dependent: novelty is cheaper for expert users, simple tasks, and low-frequency use. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-01.23 Teaching plan

<a id="law-01-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-01.24 Cross-domain examples

<a id="law-01-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-01.25 Measurement interpretation

<a id="law-01-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-02 - Fitts's Law

<a id="law-02"></a>

| Field | Value |
| --- | --- |
| ID | LAW-02 |
| Also known as | Law of pointing; speed-accuracy trade-off |
| Domain | Movement and targeting |
| Origin | Paul M. Fitts, 'The Information Capacity of the Human Motor System in Controlling the Amplitude of Movement' (1954) |
| Evidence tier | A |
| Primary tags | movement, accessibility, mobile, desktop, safety |
| Order in volume | 2 of 40 |

> **At a glance**
>
> The time to acquire a target is a function of the distance to the target and the size of the target: larger and closer targets are faster and more accurate to hit.

### LAW-02.1 Definition and statement

<a id="law-02-1-definition-and-statement"></a>

The time to acquire a target is a function of the distance to the target and the size of the target: larger and closer targets are faster and more accurate to hit.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-02.2 Origin and intellectual lineage

<a id="law-02-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Paul M. Fitts, 'The Information Capacity of the Human Motor System in Controlling the Amplitude of Movement' |
| Year introduced | 1954 |
| Field | Movement and targeting |
| Evidence tier | A - One of the most replicated results in human motor control, with robust effects across pointer, touch, and stylus input. Constants vary by device, posture, age, and precision requirements. |

### LAW-02.3 Mechanism

<a id="law-02-3-mechanism"></a>

Aiming is a feedback loop. The user makes an initial ballistic movement toward the target, then corrects with smaller adjustments until the pointer lands inside the target. Larger targets allow the initial movement to succeed without correction; smaller targets demand additional correction cycles, each costing time and adding error risk.

Distance increases the amplitude of the initial movement and the number of corrections. Width determines how much error the movement can tolerate. The relationship is logarithmic, which is why doubling target width yields a bounded improvement rather than a linear one.

The law describes aimed movement, not decision or comprehension. A large button that users do not understand is still a failed interaction, and a small target that is the only option on screen may be acquired quickly because there is no competition.

### LAW-02.4 Formal model

<a id="law-02-4-formal-model"></a>

```text
MT = a + b * log2(D / W + 1)
```

| Symbol | Meaning |
| --- | --- |
| MT | Movement time to acquire the target |
| D | Distance from the starting point to the target center |
| W | Target width along the axis of movement |
| a | Intercept constant for the device and user |
| b | Slope constant, often expressed in milliseconds per bit |

**Worked example.** With a = 100 ms and b = 150 ms per bit: a 100 px target 600 px away has ID = log2(7) = 2.81 bits and MT is about 521 ms. Halving the distance to 300 px gives ID = log2(4) = 2 bits and MT is about 400 ms. Doubling width to 200 px at 600 px gives ID = log2(4) = 2 bits, the same gain as halving the distance.

### LAW-02.5 Evidence status and limitations

<a id="law-02-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** One of the most replicated results in human motor control, with robust effects across pointer, touch, and stylus input. Constants vary by device, posture, age, and precision requirements.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-02.6 Design rules

<a id="law-02-6-design-rules"></a>

1. **Make primary actions large and visually distinct.**
   Size directly reduces correction cycles and errors on the most important path.

2. **Place frequent actions close to the user's current focus or thumb.**
   Distance is the second lever; proximity reduces travel without consuming visual space.

3. **Separate destructive actions from safe actions with space and styling.**
   Adjacent opposing actions convert small slips into irreversible mistakes.

4. **Expand the hit area independently of the visible control.**
   Icon buttons and dense rows can keep visual compactness while remaining tappable.

5. **Respect minimum target sizes for the input method and user ability.**
   Touch, tremor, gloves, and screen density all raise the effective width requirement.

6. **Test on real devices with real hands.**
   Desktop pointer ergonomics do not transfer to a five-inch screen held in one hand.

### LAW-02.7 Anti-patterns

<a id="law-02-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Tiny icon-only buttons with no expanded hit area. | Missed taps, accidental neighboring actions, and abandonment. | Wrap the icon in a 44-48 px touch target and verify with device testing. |
| Full-row delete links next to primary row actions. | A small slip destroys data or triggers an irreversible flow. | Move destructive actions into an overflow menu and require confirmation for irreversible results. |
| Primary calls to action placed in far corners on large phones. | One-handed reach fails and the action feels physically awkward. | Move primary actions into the thumb arc or provide a bottom-anchored action area. |
| Overcrowded toolbars with adjacent targets of similar appearance. | Users hit the wrong control and cannot tell which one fired. | Group, space, and visually separate controls; add a confirmation state for high-cost errors. |

### LAW-02.8 Application by surface

<a id="law-02-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | At least a 24 px hit height for compact controls, 32-40 px for primary actions, and generous spacing in dense toolbars. |
| Mobile | 44 x 44 pt on iOS, 48 x 48 dp on Android, with primary actions in the bottom third of the screen. |
| AI assistant | Send, stop, copy, and regenerate controls spaced apart; the send target should remain reachable while typing. |
| Enterprise B2B | Row actions need adequate spacing and overflow grouping; bulk-action checkboxes need large touch and pointer targets. |
| Marketing site | One large primary call to action with at least 16 px internal padding and clear separation from secondary links. |

### LAW-02.9 Implementation playbook

<a id="law-02-9-implementation-playbook"></a>

1. List every interactive target and record its rendered size, spacing, and distance from the previous control in the flow.

2. Classify targets by cost of error: safe, recoverable, or irreversible.

3. Resize or reposition every target that fails the platform minimum or sits in a high-error position.

4. Separate opposing actions, such as Save and Delete, by at least one clear visual boundary.

5. Verify with a device matrix that includes the smallest supported screen and the least precise input method.

6. Instrument mis-taps and accidental activations to catch residual targeting problems.

### LAW-02.10 Measurement

<a id="law-02-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-03 | Mis-tap and accidental activation rate per control. |
| M-02 | Time to complete the target-acquisition step. |
| M-24 | Undo usage after destructive actions, which may reveal poor target separation. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-02.11 Validation protocol

<a id="law-02-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Device matrix test | Every primary target is comfortably operable on the smallest supported screen. |
| Reach test | Primary actions are reachable in one-handed use without repositioning the hand. |
| Slip test | Rapid repeated taps never trigger an adjacent destructive action. |
| Accessibility test | Targets meet platform minimums and remain operable with switch or voice control. |

### LAW-02.12 Edge cases and failure modes

<a id="law-02-12-edge-cases-and-failure-modes"></a>

- Screen edges behave as infinitely large targets for pointer input, which is why edge-anchored menus and docks are fast to acquire.

- Touch targets need more room than pointer targets because the finger obscures the contact point.

- Moving targets, such as carousel controls, invalidate simple distance calculations and should be avoided for critical actions.

- Users with motor impairments may need targets well above platform minimums; test with assistive settings enabled.

### LAW-02.13 Cross-references

<a id="law-02-13-cross-references"></a>

#### Related laws

<a id="related-laws-1"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-03 | Law | Hick's Law |
| LAW-16 | Law | Selective Attention |
| LAW-23 | Law | Gestalt Common Region |

#### Related UI states

<a id="related-ui-states-1"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-26 | UI state | Hover / Focus / Pressed |
| STATE-34 | UI state | Accessibility State |
| STATE-35 | UI state | Update Required |
| STATE-41 | UI state | Streaming Partial Output |
| STATE-42 | UI state | Infinite Scroll End |
| STATE-37 | UI state | OS Permission Primer |

#### Related production controls

<a id="related-production-controls-1"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-089 | Production control | Accessibility |
| PR-033 | Production control | Bundle Size |
| PR-039 | Production control | Error Boundaries |
| PR-096 | Production control | Streaming |
| PR-032 | Production control | Image Optimization |
| PR-005 | Production control | Migration Rollbacks |

### LAW-02.14 Facilitation prompts

<a id="law-02-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which of our targets are small, far, or adjacent to a destructive neighbor?
- Where do users have to reposition their hand or hunt for the primary action?
- Which controls could keep their visual size but gain a larger hit area?
- What does our mis-tap telemetry say about the last redesign?

### LAW-02.15 Common misapplications

<a id="law-02-15-common-misapplications"></a>

- Concluding that every button must be enormous, which destroys hierarchy and pushes content off screen.
- Applying pointer-derived constants to touch, voice, or gaze input without recalibration.
- Optimizing target size while leaving the action ambiguous, producing fast taps on the wrong control.

### LAW-02.16 Reviewer checklist

<a id="law-02-16-reviewer-checklist"></a>

- [ ] Primary actions exceed platform target minimums.
- [ ] Destructive actions are visually and spatially separated from safe actions.
- [ ] Icon-only controls have expanded hit areas and accessible names.
- [ ] Primary mobile actions sit within thumb reach.
- [ ] Target sizes are verified on real devices with real users.

### LAW-02.17 Workshop exercise

<a id="law-02-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-02.18 Documentation excerpt

<a id="law-02-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Fitts's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Fitts's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-02.19 Study questions

<a id="law-02-19-study-questions"></a>

- State Fitts's Law in one sentence without using the word usability.
- Describe a real interface where Fitts's Law is violated and the user pays the cost.
- What is the strongest evidence for Fitts's Law, and what is its main limitation?
- How would you measure whether applying Fitts's Law worked?
- When would it be correct to ignore Fitts's Law?
- Which of your current screens is most exposed to this principle?

### LAW-02.20 Anti-pattern deep dive

<a id="law-02-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Tiny icon-only buttons with no expanded hit area.** Missed taps, accidental neighboring actions, and abandonment. The corrective action is: Wrap the icon in a 44-48 px touch target and verify with device testing.

**Full-row delete links next to primary row actions.** A small slip destroys data or triggers an irreversible flow. The corrective action is: Move destructive actions into an overflow menu and require confirmation for irreversible results.

**Primary calls to action placed in far corners on large phones.** One-handed reach fails and the action feels physically awkward. The corrective action is: Move primary actions into the thumb arc or provide a bottom-anchored action area.

**Overcrowded toolbars with adjacent targets of similar appearance.** Users hit the wrong control and cannot tell which one fired. The corrective action is: Group, space, and visually separate controls; add a confirmation state for high-cost errors.

### LAW-02.21 Design critique script

<a id="law-02-21-design-critique-script"></a>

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

### LAW-02.22 Research evidence summary

<a id="law-02-22-research-evidence-summary"></a>

The evidence tier for this principle is A. One of the most replicated results in human motor control, with robust effects across pointer, touch, and stylus input. Constants vary by device, posture, age, and precision requirements. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-02.23 Teaching plan

<a id="law-02-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-02.24 Cross-domain examples

<a id="law-02-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-02.25 Measurement interpretation

<a id="law-02-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-03 - Hick's Law

<a id="law-03"></a>

| Field | Value |
| --- | --- |
| ID | LAW-03 |
| Also known as | Hick-Hyman Law; choice reaction time |
| Domain | Decision making |
| Origin | William Edmund Hick and Ray Hyman, choice-reaction-time experiments (1952) |
| Evidence tier | A |
| Primary tags | choice, attention, navigation, forms |
| Order in volume | 3 of 40 |

> **At a glance**
>
> Decision time increases logarithmically with the number and complexity of equally likely choices.

### LAW-03.1 Definition and statement

<a id="law-03-1-definition-and-statement"></a>

Decision time increases logarithmically with the number and complexity of equally likely choices.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-03.2 Origin and intellectual lineage

<a id="law-03-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | William Edmund Hick and Ray Hyman, choice-reaction-time experiments |
| Year introduced | 1952 |
| Field | Decision making |
| Evidence tier | A - Robust for simple choice-reaction tasks. Extension to complex product decisions is an analogy, not a precise prediction; treat the logarithmic shape as directional. |

### LAW-03.3 Mechanism

<a id="law-03-3-mechanism"></a>

Each option adds a comparison the user must perform before acting. The relationship is not linear: going from two to four options costs more than going from eight to sixteen, which is why pruning the first few irrelevant options has outsized impact.

The law assumes equally likely alternatives and a simple detection task. Real interfaces violate both assumptions constantly: options differ in probability, labels differ in clarity, and users carry preferences. The practical consequence is that structure, defaults, and relevance matter as much as raw count.

Choice paralysis is not only about count. Ambiguity, consequence, and lack of information each add decision cost, which is why a small set of unclear options can feel worse than a larger set of well-described ones.

### LAW-03.4 Formal model

<a id="law-03-4-formal-model"></a>

```text
RT = a + b * log2(n + 1)
```

| Symbol | Meaning |
| --- | --- |
| RT | Reaction time from stimulus to response |
| n | Number of equally likely alternatives |
| a | Base response time |
| b | Empirical slope constant |

**Worked example.** With a = 200 ms and b = 150 ms per bit, seven options produce log2(8) = 3 bits and RT is about 650 ms. Fifteen options produce log2(16) = 4 bits and RT is about 800 ms. Removing four low-value options from fifteen to eleven saves roughly 100 ms and, more importantly, reduces comparison errors.

### LAW-03.5 Evidence status and limitations

<a id="law-03-5-evidence-status-and-limitations"></a>

**Evidence tier: A.** Robust for simple choice-reaction tasks. Extension to complex product decisions is an analogy, not a precise prediction; treat the logarithmic shape as directional.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-03.6 Design rules

<a id="law-03-6-design-rules"></a>

1. **Show the most relevant options first and demote the rest.**
   Order and hierarchy reduce the comparison set before the user even scans it.

2. **Group related options into meaningful categories.**
   Chunking converts many items into a few decisions, then a second decision inside the chosen group.

3. **Provide a recommended default and make it visibly recommended.**
   A default converts a choice into a confirmation for the majority who would choose it anyway.

4. **Use search and autocomplete for large catalogs.**
   Search replaces scanning with direct retrieval, collapsing thousands of options into one query.

5. **Split consequential decisions into sequential steps.**
   Staged decisions keep the active option set small while preserving overall choice.

6. **Remove options that serve the organization rather than the user.**
   Internal convenience is not a reason to burden every user with an extra comparison.

### LAW-03.7 Anti-patterns

<a id="law-03-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Displaying every filter, plan, and action at once. | Comparison cost rises and users either freeze or choose arbitrarily. | Prioritize three to five top filters, expose advanced options behind disclosure, and default to the most common configuration. |
| Pricing pages with five undifferentiated tiers. | Users cannot map features to needs and often pick the cheapest or leave. | Limit to three tiers, highlight one recommended plan, and use a comparison table for details. |
| Settings screens organized as one long alphabetical list. | Users must read the whole list to find one preference. | Group by user goal and add search. |
| Checkbox grids of dozens of optional permissions. | Each checkbox is a separate decision with no guidance. | Use sensible presets and explain each permission contextually. |

### LAW-03.8 Application by surface

<a id="law-03-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Mega-menus limited to five to seven top-level items, with secondary disclosure for the long tail. |
| Mobile | Bottom navigation with three to five destinations and a single primary action per screen. |
| AI assistant | Two or three suggested follow-ups rather than a large menu of tools; progressive disclosure for advanced controls. |
| Enterprise B2B | Saved views and role-based defaults instead of exposing every configuration option on every screen. |
| Marketing site | One primary call to action and one secondary, with pricing reduced to three visible tiers. |

### LAW-03.9 Implementation playbook

<a id="law-03-9-implementation-playbook"></a>

1. Write down the decision the user is trying to make at this screen in one sentence.

2. List every option currently visible and mark which ones 80% of users actually need.

3. Remove, merge, or demote everything outside that core set.

4. Add a default or recommendation and label it explicitly.

5. Re-test the decision with a first-click study and measure time to decision.

6. Revisit the option set quarterly as usage data accumulates.

### LAW-03.10 Measurement

<a id="law-03-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-02 | Time from screen entry to first meaningful action. |
| M-10 | First-click accuracy on the intended primary option. |
| M-04 | Conversion or completion after reducing the visible option set. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-03.11 Validation protocol

<a id="law-03-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| First-click test | At least 70-80% select the intended option first. |
| Time-to-decision study | Median decision time falls after pruning without increasing later regret. |
| Card sorting | Categories match user mental models rather than internal structure. |
| A/B test | Completion improves without a rise in support requests for the removed options. |

### LAW-03.12 Edge cases and failure modes

<a id="law-03-12-edge-cases-and-failure-modes"></a>

- Expert users may prefer more visible options because they know exactly what they want; hide complexity behind a mode, not removal.

- Legal, medical, and financial contexts may require disclosing options that users would rather not see; disclose clearly rather than prune silently.

- Emergency interfaces may need fewer options and more direct actions, while routine interfaces can afford richer choice.

- Localization can expand option labels enough to change scanning behavior; test with longer strings.

### LAW-03.13 Cross-references

<a id="law-03-13-cross-references"></a>

#### Related laws

<a id="related-laws-2"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-02 | Law | Fitts's Law |
| LAW-04 | Law | Miller's Law |
| LAW-17 | Law | Cognitive Load Theory |
| LAW-29 | Law | Prägnanz (Occam's Razor for perception) |

#### Related UI states

<a id="related-ui-states-2"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-03 | UI state | Saving State |
| STATE-09 | UI state | Validation State |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-16 | UI state | Disabled State |
| STATE-33 | UI state | Multi-Step Form |

#### Related production controls

<a id="related-production-controls-2"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-029 | Production control | Debouncing |
| PR-014 | Production control | Pagination |
| PR-083 | Production control | Usage Limits |
| PR-048 | Production control | Input Validation |

### LAW-03.14 Facilitation prompts

<a id="law-03-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What decision is the user actually making here, and how many options are competing for it?
- Which options could become a default or a recommendation?
- What would we remove if we had to cut the visible choices in half?
- Where are we exposing internal complexity because it was easier for us?

### LAW-03.15 Common misapplications

<a id="law-03-15-common-misapplications"></a>

- Interpreting the law as a mandate for three options everywhere, which can remove necessary user control.
- Assuming hidden options are free; discovery cost replaces scanning cost and may be worse for infrequent but critical actions.
- Using the logarithm to justify large menus, when real decision cost is driven by ambiguity and consequence.

### LAW-03.16 Reviewer checklist

<a id="law-03-16-reviewer-checklist"></a>

- [ ] The visible option set matches the 80% use case.
- [ ] A recommended default is present and labeled.
- [ ] Advanced options are disclosed progressively, not deleted.
- [ ] Large catalogs are searchable and sortable.
- [ ] Decision time and first-click accuracy were measured after the change.

### LAW-03.17 Workshop exercise

<a id="law-03-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-03.18 Documentation excerpt

<a id="law-03-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Hick's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Hick's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-03.19 Study questions

<a id="law-03-19-study-questions"></a>

- State Hick's Law in one sentence without using the word usability.
- Describe a real interface where Hick's Law is violated and the user pays the cost.
- What is the strongest evidence for Hick's Law, and what is its main limitation?
- How would you measure whether applying Hick's Law worked?
- When would it be correct to ignore Hick's Law?
- Which of your current screens is most exposed to this principle?

### LAW-03.20 Anti-pattern deep dive

<a id="law-03-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Displaying every filter, plan, and action at once.** Comparison cost rises and users either freeze or choose arbitrarily. The corrective action is: Prioritize three to five top filters, expose advanced options behind disclosure, and default to the most common configuration.

**Pricing pages with five undifferentiated tiers.** Users cannot map features to needs and often pick the cheapest or leave. The corrective action is: Limit to three tiers, highlight one recommended plan, and use a comparison table for details.

**Settings screens organized as one long alphabetical list.** Users must read the whole list to find one preference. The corrective action is: Group by user goal and add search.

**Checkbox grids of dozens of optional permissions.** Each checkbox is a separate decision with no guidance. The corrective action is: Use sensible presets and explain each permission contextually.

### LAW-03.21 Design critique script

<a id="law-03-21-design-critique-script"></a>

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

### LAW-03.22 Research evidence summary

<a id="law-03-22-research-evidence-summary"></a>

The evidence tier for this principle is A. Robust for simple choice-reaction tasks. Extension to complex product decisions is an analogy, not a precise prediction; treat the logarithmic shape as directional. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-03.23 Teaching plan

<a id="law-03-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-03.24 Cross-domain examples

<a id="law-03-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-03.25 Measurement interpretation

<a id="law-03-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-04 - Miller's Law

<a id="law-04"></a>

| Field | Value |
| --- | --- |
| ID | LAW-04 |
| Also known as | Magical number seven, plus or minus two |
| Domain | Memory and information processing |
| Origin | George A. Miller, 'The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information' (1956) |
| Evidence tier | B |
| Primary tags | memory, attention, navigation, forms |
| Order in volume | 4 of 40 |

> **At a glance**
>
> Working memory can hold roughly seven plus or minus two chunks of information at once, and the effective unit is the chunk, not the item.

### LAW-04.1 Definition and statement

<a id="law-04-1-definition-and-statement"></a>

Working memory can hold roughly seven plus or minus two chunks of information at once, and the effective unit is the chunk, not the item.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-04.2 Origin and intellectual lineage

<a id="law-04-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | George A. Miller, 'The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information' |
| Year introduced | 1956 |
| Field | Memory and information processing |
| Evidence tier | B - The original paper examined absolute judgment and short-term memory spans; modern estimates for simple item spans are often closer to three to five. The enduring value is chunking, not the specific number. |

### LAW-04.3 Mechanism

<a id="law-04-3-mechanism"></a>

Working memory is a limited temporary workspace. Chunks are meaningful units: a single digit is a chunk for most adults, a ten-digit string is ten chunks, but a familiar phone number formatted as three groups may be three chunks.

Chunking depends on long-term knowledge. A chess master sees a board position as a few meaningful patterns while a novice sees 32 pieces. The same display can be three chunks for an expert and thirty for a newcomer.

The practical target is not a magic number of menu items. It is the number of unresolved, unrelated decisions the user must hold simultaneously. Structure, labels, and defaults reduce that number regardless of total item count.

### LAW-04.4 Formal model

<a id="law-04-4-formal-model"></a>

```text
Working memory capacity = 7 +/- 2 chunks
```

| Symbol | Meaning |
| --- | --- |
| chunk | A meaningful unit built from prior knowledge and pattern |

**Worked example.** A raw string 9841234567 is ten unrelated digits and strains working memory. Formatted as 984 123 4567 it becomes three groups, each recalled as one chunk. A navigation bar with seven labeled destinations is also seven chunks, but grouping them under three headings reduces the simultaneous load to three chunks plus a secondary decision.

### LAW-04.5 Evidence status and limitations

<a id="law-04-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** The original paper examined absolute judgment and short-term memory spans; modern estimates for simple item spans are often closer to three to five. The enduring value is chunking, not the specific number.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-04.6 Design rules

<a id="law-04-6-design-rules"></a>

1. **Group related items into meaningful categories.**
   Groups become single chunks and reduce simultaneous load.

2. **Limit simultaneous unrelated decisions, not total items.**
   A long settings page is manageable if only one section is active at a time.

3. **Use progressive disclosure to defer complexity.**
   Visible-now information should match the current decision, not the entire domain.

4. **Prefer recognition over recall.**
   Visible options, recent items, and saved state avoid consuming working memory.

5. **Design for the novice chunk size, not the expert's.**
   Experts compress automatically; novices need explicit structure.

6. **Use consistent grouping across screens.**
   Inconsistent categories force re-chunking and relearning on every visit.

### LAW-04.7 Anti-patterns

<a id="law-04-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Long unstructured menus with more than nine peer items. | Users scan repeatedly and miss items outside the first screen. | Group into labeled sections or move rare items into search. |
| Dashboards showing every metric simultaneously. | No hierarchy means every number competes for the same limited workspace. | Promote three to five key metrics and disclose the rest. |
| Multi-step forms that present all fields on one screen. | The user must hold the entire schema in mind while completing it. | Split into named steps with visible progress. |
| Inline help that explains every option in a paragraph. | Help text competes with the decision it supports. | Summarize in one line and link to detail. |

### LAW-04.8 Application by surface

<a id="law-04-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Top-level navigation capped around seven items, with grouping and mega-menu disclosure for breadth. |
| Mobile | Three to five bottom destinations and one primary action per screen. |
| AI assistant | Responses structured into short sections with a summary first; avoid ten-point lists without grouping. |
| Enterprise B2B | Dashboard tabs by job function, not by database entity. |
| Marketing site | Three benefit pillars rather than a feature wall. |

### LAW-04.9 Implementation playbook

<a id="law-04-9-implementation-playbook"></a>

1. List every piece of information the user must hold to complete the current step.

2. Convert loose items into labeled groups with a clear heading.

3. Move anything not needed for the current decision behind progressive disclosure.

4. Add recognition aids: recents, saved values, defaults, examples.

5. Test recall by asking users to explain the screen after a brief exposure.

6. Re-check grouping when adding features; groups decay silently.

### LAW-04.10 Measurement

<a id="law-04-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-01 | Task completion on structured versus unstructured variants. |
| M-02 | Time to locate an item in navigation. |
| M-25 | Support questions that indicate lost or forgotten context. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-04.11 Validation protocol

<a id="law-04-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Tree test | Users find items within a grouped structure without training. |
| Recall test | Users can describe the main sections after a short exposure. |
| Card sorting | Group labels match user expectations. |
| A/B test | Completion improves when grouping is introduced. |

### LAW-04.12 Edge cases and failure modes

<a id="law-04-12-edge-cases-and-failure-modes"></a>

- Some tasks genuinely require many items; use search, filters, and virtualization instead of arbitrary deletion.

- Expert users chunk differently and may prefer denser views; offer a density preference.

- Localization changes label length and can break visual grouping; test with the longest supported locale.

- Cognitive load varies with stress, fatigue, and distraction; design for the worst realistic context.

### LAW-04.13 Cross-references

<a id="law-04-13-cross-references"></a>

#### Related laws

<a id="related-laws-3"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-03 | Law | Hick's Law |
| LAW-17 | Law | Cognitive Load Theory |

#### Related UI states

<a id="related-ui-states-3"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-03 | UI state | Saving State |
| STATE-09 | UI state | Validation State |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |
| STATE-16 | UI state | Disabled State |
| STATE-33 | UI state | Multi-Step Form |

#### Related production controls

<a id="related-production-controls-3"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-014 | Production control | Pagination |
| PR-016 | Production control | Caching |
| PR-017 | Production control | Cache Invalidation |
| PR-029 | Production control | Debouncing |
| PR-048 | Production control | Input Validation |

### LAW-04.14 Facilitation prompts

<a id="law-04-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- How many unrelated decisions is the user holding at once on this screen?
- What would make this one chunk instead of five?
- Which items are only there for internal completeness?
- Where does our structure force users to remember things we could display?

### LAW-04.15 Common misapplications

<a id="law-04-15-common-misapplications"></a>

- Treating seven as a hard cap and deleting necessary options.
- Counting visual items instead of semantic chunks.
- Assuming grouping is enough when labels are unclear.

### LAW-04.16 Reviewer checklist

<a id="law-04-16-reviewer-checklist"></a>

- [ ] Information is grouped under meaningful headings.
- [ ] Only the current decision is visible.
- [ ] Recognition aids are available for returning users.
- [ ] Grouping is consistent across screens.
- [ ] The novice path was tested, not just the expert path.

### LAW-04.17 Workshop exercise

<a id="law-04-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-04.18 Documentation excerpt

<a id="law-04-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Miller's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Miller's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-04.19 Study questions

<a id="law-04-19-study-questions"></a>

- State Miller's Law in one sentence without using the word usability.
- Describe a real interface where Miller's Law is violated and the user pays the cost.
- What is the strongest evidence for Miller's Law, and what is its main limitation?
- How would you measure whether applying Miller's Law worked?
- When would it be correct to ignore Miller's Law?
- Which of your current screens is most exposed to this principle?

### LAW-04.20 Anti-pattern deep dive

<a id="law-04-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Long unstructured menus with more than nine peer items.** Users scan repeatedly and miss items outside the first screen. The corrective action is: Group into labeled sections or move rare items into search.

**Dashboards showing every metric simultaneously.** No hierarchy means every number competes for the same limited workspace. The corrective action is: Promote three to five key metrics and disclose the rest.

**Multi-step forms that present all fields on one screen.** The user must hold the entire schema in mind while completing it. The corrective action is: Split into named steps with visible progress.

**Inline help that explains every option in a paragraph.** Help text competes with the decision it supports. The corrective action is: Summarize in one line and link to detail.

### LAW-04.21 Design critique script

<a id="law-04-21-design-critique-script"></a>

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

### LAW-04.22 Research evidence summary

<a id="law-04-22-research-evidence-summary"></a>

The evidence tier for this principle is B. The original paper examined absolute judgment and short-term memory spans; modern estimates for simple item spans are often closer to three to five. The enduring value is chunking, not the specific number. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-04.23 Teaching plan

<a id="law-04-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-04.24 Cross-domain examples

<a id="law-04-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-04.25 Measurement interpretation

<a id="law-04-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-05 - Postel's Law

<a id="law-05"></a>

| Field | Value |
| --- | --- |
| ID | LAW-05 |
| Also known as | Robustness principle |
| Domain | System behavior |
| Origin | Jon Postel, RFC 761, transmission control protocol specification (1980) |
| Evidence tier | C |
| Primary tags | forms, validation, trust, data |
| Order in volume | 5 of 40 |

> **At a glance**
>
> Be liberal in what you accept and conservative in what you send.

### LAW-05.1 Definition and statement

<a id="law-05-1-definition-and-statement"></a>

Be liberal in what you accept and conservative in what you send.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-05.2 Origin and intellectual lineage

<a id="law-05-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Jon Postel, RFC 761, transmission control protocol specification |
| Year introduced | 1980 |
| Field | System behavior |
| Evidence tier | C - An engineering design principle with strong practitioner consensus and clear theoretical basis in protocol design. Not a behavioral law; its UX application is an analogy about tolerance and predictability. |

### LAW-05.3 Mechanism

<a id="law-05-3-mechanism"></a>

Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

The outgoing side must be strict because other systems depend on predictable structure. Tolerant input plus predictable output produces interoperability; tolerant output produces chaos downstream.

The principle has a safety boundary. Accepting variation must not mean guessing on high-stakes actions or silently discarding data. Normalization should be visible, reversible, and logged where the meaning could change.

### LAW-05.4 Formal model

<a id="law-05-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-05.5 Evidence status and limitations

<a id="law-05-5-evidence-status-and-limitations"></a>

**Evidence tier: C.** An engineering design principle with strong practitioner consensus and clear theoretical basis in protocol design. Not a behavioral law; its UX application is an analogy about tolerance and predictability.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-05.6 Design rules

<a id="law-05-6-design-rules"></a>

1. **Normalize input where the intent is unambiguous.**
   Spaces in card numbers and parentheses in phone numbers should never cause rejection.

2. **Show the normalized value before submission.**
   Normalization that surprises the user destroys trust even when the result is correct.

3. **Return consistent, documented output shapes.**
   Downstream consumers should never branch on unpredictable structure.

4. **Ask for clarification instead of guessing on consequential input.**
   Ambiguity about money, identity, or medical data must be resolved, not inferred.

5. **Preserve the original input alongside the normalized version.**
   Reversibility and auditability require the source of truth.

6. **Log rejected input to find the gaps in tolerance.**
   Every rejection is evidence of a rule that may be too strict.

### LAW-05.7 Anti-patterns

<a id="law-05-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Rejecting phone numbers because of punctuation. | Users cannot see the invalid character and conclude the form is broken. | Strip formatting, validate the significant digits, and show the normalized format. |
| Silently truncating overlong input. | Users believe the full value was saved. | Show a character count and preserve the full value or explicitly warn before truncation. |
| Guessing the date when the format is ambiguous. | 03/04 can mean March 4 or April 3; a wrong guess can be costly. | Use an unambiguous picker or explicit format hints. |
| Returning different error shapes for different failure types. | Clients must handle every variation and eventually miss one. | Define a stable error envelope with a machine-readable code and a human message. |

### LAW-05.8 Application by surface

<a id="law-05-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Paste-friendly inputs, visible formatting, and clear normalization on blur. |
| Mobile | Native keyboards and autofill, with formatting applied without trapping the cursor. |
| AI assistant | Interpret reasonable prompt variation and ask clarifying questions when intent is ambiguous. |
| Enterprise B2B | Accept multiple identifier formats but echo the canonical value in confirmations. |
| Marketing site | Accept common email variants and never reject a valid address because of surrounding whitespace. |

### LAW-05.9 Implementation playbook

<a id="law-05-9-implementation-playbook"></a>

1. Audit every input for formatting that users commonly add and that the system rejects.

2. Write normalization rules that operate on a copy, preserving the original.

3. Display the normalized result and allow the user to correct it.

4. Define one error envelope and document it for every consumer.

5. Instrument rejections and review the top twenty monthly.

6. Re-test with pasted, international, and assistive-technology input.

### LAW-05.10 Measurement

<a id="law-05-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-03 | Input rejection rate by field and error code. |
| M-13 | Recovery rate after a formatting rejection. |
| M-25 | Support tickets mentioning invalid input. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-05.11 Validation protocol

<a id="law-05-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Fuzz input test | Reasonable variations are accepted and normalized. |
| Internationalization test | Phone, postal code, name, and date formats from target markets pass. |
| Round-trip test | Normalized values survive a save and reload without corruption. |
| Error contract test | Every client handles the documented error envelope. |

### LAW-05.12 Edge cases and failure modes

<a id="law-05-12-edge-cases-and-failure-modes"></a>

- Security-sensitive parsing must remain strict; tolerance can become an injection vector.

- Some normalization is irreversible, such as trimming meaningful whitespace in code snippets; confirm before transforming.

- Assistive technology and autofill may submit formats the manual test plan never produced.

- Regulated industries may require retaining the exact submitted value for audit.

### LAW-05.13 Cross-references

<a id="law-05-13-cross-references"></a>

#### Related laws

<a id="related-laws-4"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-01 | Law | Jakob's Law |
| LAW-09 | Law | Tesler's Law |
| STATE-09 | UI state | Validation State |
| STATE-05 | UI state | Error State |

#### Related UI states

<a id="related-ui-states-4"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-09 | UI state | Validation State |
| STATE-05 | UI state | Error State |
| STATE-16 | UI state | Disabled State |
| STATE-03 | UI state | Saving State |
| STATE-13 | UI state | Session Expired |
| STATE-14 | UI state | Unsaved Changes |

#### Related production controls

<a id="related-production-controls-4"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-020 | Production control | Timeouts |
| PR-021 | Production control | Retries with Backoff |
| PR-045 | Production control | Circuit Breakers |
| PR-048 | Production control | Input Validation |
| PR-029 | Production control | Debouncing |
| PR-001 | Production control | Indexes |

### LAW-05.14 Facilitation prompts

<a id="law-05-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?
- What does our rejection log tell us about over-strict rules?

### LAW-05.15 Common misapplications

<a id="law-05-15-common-misapplications"></a>

- Using tolerance to avoid validation altogether, which pushes errors downstream.
- Guessing on ambiguous high-stakes input in the name of friendliness.
- Applying protocol robustness to human communication without showing the normalized result.

### LAW-05.16 Reviewer checklist

<a id="law-05-16-reviewer-checklist"></a>

- [ ] Common formatting variants are accepted.
- [ ] Normalization is visible and reversible.
- [ ] Error responses use one documented envelope.
- [ ] High-stakes ambiguity is clarified, not guessed.
- [ ] Rejection reasons are logged and reviewed.

### LAW-05.17 Workshop exercise

<a id="law-05-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-05.18 Documentation excerpt

<a id="law-05-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Postel's Law

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Postel's Law by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-05.19 Study questions

<a id="law-05-19-study-questions"></a>

- State Postel's Law in one sentence without using the word usability.
- Describe a real interface where Postel's Law is violated and the user pays the cost.
- What is the strongest evidence for Postel's Law, and what is its main limitation?
- How would you measure whether applying Postel's Law worked?
- When would it be correct to ignore Postel's Law?
- Which of your current screens is most exposed to this principle?

### LAW-05.20 Anti-pattern deep dive

<a id="law-05-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Rejecting phone numbers because of punctuation.** Users cannot see the invalid character and conclude the form is broken. The corrective action is: Strip formatting, validate the significant digits, and show the normalized format.

**Silently truncating overlong input.** Users believe the full value was saved. The corrective action is: Show a character count and preserve the full value or explicitly warn before truncation.

**Guessing the date when the format is ambiguous.** 03/04 can mean March 4 or April 3; a wrong guess can be costly. The corrective action is: Use an unambiguous picker or explicit format hints.

**Returning different error shapes for different failure types.** Clients must handle every variation and eventually miss one. The corrective action is: Define a stable error envelope with a machine-readable code and a human message.

### LAW-05.21 Design critique script

<a id="law-05-21-design-critique-script"></a>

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

### LAW-05.22 Research evidence summary

<a id="law-05-22-research-evidence-summary"></a>

The evidence tier for this principle is C. An engineering design principle with strong practitioner consensus and clear theoretical basis in protocol design. Not a behavioral law; its UX application is an analogy about tolerance and predictability. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-05.23 Teaching plan

<a id="law-05-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-05.24 Cross-domain examples

<a id="law-05-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-05.25 Measurement interpretation

<a id="law-05-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

## LAW-06 - Peak-End Rule

<a id="law-06"></a>

| Field | Value |
| --- | --- |
| ID | LAW-06 |
| Also known as | Remembered utility; peak and ending |
| Domain | Emotional experience |
| Origin | Daniel Kahneman, Barbara Fredrickson, and colleagues, research on experienced versus remembered utility (1993) |
| Evidence tier | B |
| Primary tags | trust, feedback, content, onboarding |
| Order in volume | 6 of 40 |

> **At a glance**
>
> People judge an experience largely by its most intense moment and how it ended, rather than by the sum or average of every moment.

### LAW-06.1 Definition and statement

<a id="law-06-1-definition-and-statement"></a>

People judge an experience largely by its most intense moment and how it ended, rather than by the sum or average of every moment.

The practical value of this principle is not the slogan but the design consequence it implies. Read the statement as a hypothesis about user behavior, then translate it into a testable change in the interface. If a team cannot describe what would be different in the product because of this law, the law is being used as decoration rather than as a design tool.

### LAW-06.2 Origin and intellectual lineage

<a id="law-06-2-origin-and-intellectual-lineage"></a>

| Attribute | Detail |
| --- | --- |
| Creator or tradition | Daniel Kahneman, Barbara Fredrickson, and colleagues, research on experienced versus remembered utility |
| Year introduced | 1993 |
| Field | Emotional experience |
| Evidence tier | B - Well-replicated in laboratory and field studies of pain, film, and consumer experiences. Effects vary with culture, expectation, and the type of experience. |

### LAW-06.3 Mechanism

<a id="law-06-3-mechanism"></a>

Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

Because retrospective evaluation drives repeat behavior, a modest experience with a strong finish can be remembered more favorably than a superior experience with a frustrating ending. This is not a license to neglect the middle; it is a reminder that the ending is disproportionately weighted.

The rule is descriptive, not prescriptive. Designing honest peaks and endings improves memory, but engineering fake delight at the end of a bad experience produces cynicism.

### LAW-06.4 Formal model

<a id="law-06-4-formal-model"></a>

This principle is descriptive rather than formally modeled. It should be applied as a review lens and validated with behavioral measurement, not treated as a predictive equation.

### LAW-06.5 Evidence status and limitations

<a id="law-06-5-evidence-status-and-limitations"></a>

**Evidence tier: B.** Well-replicated in laboratory and field studies of pain, film, and consumer experiences. Effects vary with culture, expectation, and the type of experience.

Limitations matter because principles are often overextended. The original context, the population studied, and the measurement method all constrain how far a finding generalizes. Treat effect sizes as directional and re-validate in your own product with your own users. A law that is true in a laboratory choice task may be weak in a messy real-world workflow, and a principle that works for novices may constrain experts unnecessarily.

### LAW-06.6 Design rules

<a id="law-06-6-design-rules"></a>

1. **Design a deliberate positive peak around the moment of value.**
   The peak should be the point where the user achieves something meaningful, not a decorative animation.

2. **Invest disproportionately in the ending.**
   Confirmation, summary, next step, and reassurance are remembered more than the tenth intermediate screen.

3. **Remove or soften the worst moment.**
   A single frustrating peak can dominate memory even if the rest is excellent.

4. **End with evidence of success.**
   Show the receipt number, delivery date, saved state, or created artifact.

5. **Provide a clear next action at the end.**
   An ending without direction reads as abandonment.

6. **Measure remembered experience, not only task metrics.**
   Post-task recall interviews reveal what actually stuck.

### LAW-06.7 Anti-patterns

<a id="law-06-7-anti-patterns"></a>

| Anti-pattern | Why it fails | Corrective action |
| --- | --- | --- |
| Ending checkout on a blank dashboard. | The user cannot tell whether the order succeeded and remembers uncertainty. | Show a confirmation with order number, summary, and delivery estimate. |
| Celebrating before the action is actually complete. | A confetti moment followed by an error destroys trust. | Reserve celebration for confirmed success. |
| Ending onboarding with no forward path. | Users feel dumped and do not return. | End with the first real task or a clear next step. |
| Ending support interactions with a survey before resolution. | The last memory becomes paperwork. | Resolve, summarize, then ask for feedback. |

### LAW-06.8 Application by surface

<a id="law-06-8-application-by-surface"></a>

| Surface | How to apply it |
| --- | --- |
| Web desktop | Confirmation pages with receipt, summary, and next action; success toasts for minor actions. |
| Mobile | Full-screen completion for major milestones; lightweight haptics and animation for small wins. |
| AI assistant | A complete final answer with a clear next action, not a trailing apology or unfinished thought. |
| Enterprise B2B | Setup completion with a summary of what was configured and a direct link to the first real workflow. |
| Marketing site | Thank-you page that sets expectations and offers the next useful step. |

### LAW-06.9 Implementation playbook

<a id="law-06-9-implementation-playbook"></a>

1. Map the journey and mark the emotional high and low points.

2. Identify the true moment of value and design a peak there.

3. Audit the last screen of every critical flow.

4. Add a concrete confirmation artifact: number, date, file, summary.

5. Remove one source of frustration near the end of the flow.

6. Run a retrospective interview asking users to describe the experience afterward.

### LAW-06.10 Measurement

<a id="law-06-10-measurement"></a>

| Metric | How to read it |
| --- | --- |
| M-08 | NPS or satisfaction collected after the full experience, not mid-task. |
| M-06 | Repeat usage after a redesigned ending. |
| M-13 | Recovery rate when the final step fails. |

Measure before and after the change, and keep the measurement window consistent. A metric that moves for unrelated reasons is worse than no metric because it creates false confidence in a design decision.

### LAW-06.11 Validation protocol

<a id="law-06-11-validation-protocol"></a>

| Test | Pass criterion |
| --- | --- |
| Retrospective interview | Users spontaneously recall the intended peak and ending. |
| Journey mapping | The lowest point is identified and has a mitigation plan. |
| A/B test | A strengthened ending improves repeat usage without harming completion. |
| Diary study | Day-seven recall matches the designed experience. |

### LAW-06.12 Edge cases and failure modes

<a id="law-06-12-edge-cases-and-failure-modes"></a>

- High-stakes experiences should end with clarity rather than celebration; sobriety can be the right emotional register.

- Peaks can be negative and dominate memory more strongly than positive ones; fix the worst moment first.

- Cultural context changes which endings feel appropriate.

- The rule applies to episodic memories more than to continuous use; dashboards used daily may be judged by recent usability instead.

### LAW-06.13 Cross-references

<a id="law-06-13-cross-references"></a>

#### Related laws

<a id="related-laws-5"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| LAW-07 | Law | Aesthetic-Usability Effect |
| LAW-11 | Law | Goal-Gradient Effect |
| LAW-12 | Law | Zeigarnik Effect |
| STATE-07 | UI state | Success State |
| STATE-25 | UI state | Completion State |

#### Related UI states

<a id="related-ui-states-5"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| STATE-25 | UI state | Completion State |
| STATE-07 | UI state | Success State |
| STATE-01 | UI state | Empty State |
| STATE-24 | UI state | First-Time User |
| STATE-37 | UI state | OS Permission Primer |
| STATE-33 | UI state | Multi-Step Form |

#### Related production controls

<a id="related-production-controls-5"></a>

| ID | Type | Related entry |
| --- | --- | --- |
| PR-041 | Production control | Status Page |
| PR-034 | Production control | Error Tracking |
| PR-036 | Production control | Uptime Monitoring |
| PR-072 | Production control | Changelogs |
| PR-015 | Production control | Timezones |
| PR-032 | Production control | Image Optimization |

### LAW-06.14 Facilitation prompts

<a id="law-06-14-facilitation-prompts"></a>

Use these questions in design critiques, sprint planning, or research synthesis. They are written to surface disagreement rather than to confirm a decision.

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?
- Does the ending prove that the action worked?

### LAW-06.15 Common misapplications

<a id="law-06-15-common-misapplications"></a>

- Adding confetti to compensate for a broken core flow.
- Manipulating endings to obscure real problems, which is a dark pattern.
- Assuming a strong ending excuses a mediocre middle for repeat-use products.

### LAW-06.16 Reviewer checklist

<a id="law-06-16-reviewer-checklist"></a>

- [ ] The peak is tied to real user value.
- [ ] The final screen includes confirmation evidence.
- [ ] A clear next action follows completion.
- [ ] The worst moment has been identified and softened.
- [ ] Remembered experience was measured, not assumed.

### LAW-06.17 Workshop exercise

<a id="law-06-17-workshop-exercise"></a>

Pick one live screen that the team believes is finished. Apply this law to that screen for thirty minutes without discussing solutions. Write every observed friction on a sticky note, group the notes by finding, understanding, choosing, moving, waiting, or recovering, and then choose the single highest-cost group. The exercise is complete when the team can name one change and one measurement that would test it.

### LAW-06.18 Documentation excerpt

<a id="law-06-18-documentation-excerpt"></a>

```markdown
### Decision record: applying Peak-End Rule

**Context:** [Describe the screen, user, and task.]

**Decision:** Apply Peak-End Rule by [specific change].

**Alternatives considered:** [List at least two.]

**Consequences:** [What improves, what becomes harder.]

**Evidence:** [Study, metric, or experiment.]

**Review date:** [Date.]

**Owner:** [Role.]
```

### LAW-06.19 Study questions

<a id="law-06-19-study-questions"></a>

- State Peak-End Rule in one sentence without using the word usability.
- Describe a real interface where Peak-End Rule is violated and the user pays the cost.
- What is the strongest evidence for Peak-End Rule, and what is its main limitation?
- How would you measure whether applying Peak-End Rule worked?
- When would it be correct to ignore Peak-End Rule?
- Which of your current screens is most exposed to this principle?

### LAW-06.20 Anti-pattern deep dive

<a id="law-06-20-anti-pattern-deep-dive"></a>

Each anti-pattern below is a common way to defeat the principle while appearing to follow it. The pattern is usually adopted for a good local reason: speed, brand expression, or a stakeholder request. The cost appears later as user error, support load, or lost trust.

**Ending checkout on a blank dashboard.** The user cannot tell whether the order succeeded and remembers uncertainty. The corrective action is: Show a confirmation with order number, summary, and delivery estimate.

**Celebrating before the action is actually complete.** A confetti moment followed by an error destroys trust. The corrective action is: Reserve celebration for confirmed success.

**Ending onboarding with no forward path.** Users feel dumped and do not return. The corrective action is: End with the first real task or a clear next step.

**Ending support interactions with a survey before resolution.** The last memory becomes paperwork. The corrective action is: Resolve, summarize, then ask for feedback.

### LAW-06.21 Design critique script

<a id="law-06-21-design-critique-script"></a>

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

### LAW-06.22 Research evidence summary

<a id="law-06-22-research-evidence-summary"></a>

The evidence tier for this principle is B. Well-replicated in laboratory and field studies of pain, film, and consumer experiences. Effects vary with culture, expectation, and the type of experience. The summary is not a substitute for reading the original research, but it tells the team how much confidence to place in the principle and where to invest in validation.

When citing this principle in a decision record, state the evidence tier and the limitation. A team that says 'Fitts's Law proves this button must be huge' has overclaimed. A team that says 'Fitts's Law predicts a targeting cost that we measured as 120 ms per tap, so we increased the target to 48 px' has used the principle well.

### LAW-06.23 Teaching plan

<a id="law-06-23-teaching-plan"></a>

Teach this principle in three movements. First, demonstrate the effect with a live example rather than a slide. Second, ask learners to find the same pattern in their own product. Third, have them design a fix and define the measurement that would prove it worked.

- Demonstration: show a real screen where the principle is visible.
- Guided practice: identify the friction and name the mechanism.
- Independent practice: design a fix and a test.
- Debrief: compare approaches and discuss trade-offs.
- Assessment: explain the principle, its limits, and one measurement.

### LAW-06.24 Cross-domain examples

<a id="law-06-24-cross-domain-examples"></a>

The principle expresses differently across domains. A pattern that is delightful in a consumer product may be inappropriate in a regulated tool. Use the table below to adapt the principle to the context.

| Domain | Expression of the principle |
| --- | --- |
| E-commerce | Reduce uncertainty about product, price, and delivery; make the purchase action easy to reach and understand. |
| Fintech | Prioritize certainty and reversibility; an extra confirmation is acceptable when money is at stake. |
| Healthcare | Clarity is a safety requirement; ambiguity can cause real harm. |
| Education | Progress and feedback sustain motivation; avoid hiding how much remains. |
| AI products | Make uncertainty legible; show what the model knows, what it does not, and what it is doing. |
| Enterprise software | Respect expert efficiency while keeping the first-run path clear. |

### LAW-06.25 Measurement interpretation

<a id="law-06-25-measurement-interpretation"></a>

A metric associated with this principle can move for reasons unrelated to the design. Time on task can fall because users give up. Error rate can fall because users avoid the feature. Satisfaction can rise because the sample changed. Interpret every metric alongside completion, retention, and qualitative evidence.

| Metric movement | Possible benign explanation | Possible harmful explanation |
| --- | --- | --- |
| Time on task falls | The task is more efficient. | Users are abandoning early. |
| Error rate falls | The interface prevents errors. | Users are avoiding the feature. |
| Satisfaction rises | The experience improved. | The sample is more forgiving. |
| Conversion rises | The flow is clearer. | A dark pattern pushed users through. |
| Support contacts fall | Self-service improved. | The contact path became harder to find. |

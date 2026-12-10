# Volume 11 - Design Review Scenarios (Part 1 of 3)

# Volume 11 - Design review scenarios

<a id="volume-11-design-review-scenarios"></a>

This volume contains two hundred review scenarios. Each scenario pairs a UI state with a law that is likely to be violated in that state. The scenarios are written as prompts for critique, not as prescriptions. Use them to warm up a design review, to train new reviewers, or to audit a screen before a release.

A scenario is useful only if it leads to a specific observation. After reading one, apply it to a live screen and write down the evidence. If no evidence exists, the scenario is a hypothesis to test, not a finding.

## Scenario 1: Background Processing meets Doherty Threshold

<a id="scenario-1-background-processing-meets-doherty-threshold"></a>

**Context.** A user is in the background processing while trying to complete a task where Doherty Threshold applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Reassurance to leave - Tells users they can safely close or navigate away.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-21 - Background Processing |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | ai, feedback, loading, performance |

## Scenario 2: Multi-Step Form meets Zeigarnik Effect

<a id="scenario-2-multi-step-form-meets-zeigarnik-effect"></a>

**Context.** A user is in the multi-step form while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Numbered progress indicator - Shows the current step, total steps, and upcoming stages.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-33 - Multi-Step Form |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | forms, motivation, onboarding, recovery |

## Scenario 3: Empty State meets Paradox of the Active User

<a id="scenario-3-empty-state-meets-paradox-of-the-active-user"></a>

**Context.** A user is in the empty state while trying to complete a task where Paradox of the Active User applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Long upfront tutorials before the first task. Users skip or forget them.

**Likely mechanism.** The user's goal is the task, not the tool. Reading documentation is a detour, so users explore just enough to make progress and then stop learning once the immediate goal is met.

**Diagnostic questions.**

- What do users do when we give them no instructions?
- Which workarounds have we ignored because the official path exists?
- Where do users stall on the first task?

**Recommended response.** Make the first useful action obvious without instructions. Users will not read a manual to find it.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-01 - First-task completion without assistance.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-15 - Paradox of the Active User |
| Shared tags | content, navigation, onboarding |

## Scenario 4: Loading State meets Doherty Threshold

<a id="scenario-4-loading-state-meets-doherty-threshold"></a>

**Context.** A user is in the loading state while trying to complete a task where Doherty Threshold applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Skeleton placeholders - Mirror the shape of incoming cards and text.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-02 - Loading State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback, loading, performance |

## Scenario 5: Progress State meets Doherty Threshold

<a id="scenario-5-progress-state-meets-doherty-threshold"></a>

**Context.** A user is in the progress state while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Exact progress bar - Displays a real percentage and transferred bytes.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-04 - Progress State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback, loading, performance |

## Scenario 6: Success State meets Peak-End Rule

<a id="scenario-6-success-state-meets-peak-end-rule"></a>

**Context.** A user is in the success state while trying to complete a task where Peak-End Rule applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | content, feedback, trust |

## Scenario 7: Upload / Download State meets Doherty Threshold

<a id="scenario-7-upload-download-state-meets-doherty-threshold"></a>

**Context.** A user is in the upload / download state while trying to complete a task where Doherty Threshold applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Per-file progress - Individual progress bars and transfer speeds.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-20 - Upload / Download State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback, loading, performance |

## Scenario 8: Completion State meets Peak-End Rule

<a id="scenario-8-completion-state-meets-peak-end-rule"></a>

**Context.** A user is in the completion state while trying to complete a task where Peak-End Rule applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Celebratory visual - A completion badge or subtle celebration graphic.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-25 - Completion State |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | feedback, onboarding, trust |

## Scenario 9: Completion State meets Goal-Gradient Effect

<a id="scenario-9-completion-state-meets-goal-gradient-effect"></a>

**Context.** A user is in the completion state while trying to complete a task where Goal-Gradient Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Celebratory visual - A completion badge or subtle celebration graphic.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-25 - Completion State |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback, motivation, onboarding |

## Scenario 10: Hover / Focus / Pressed meets Fitts's Law

<a id="scenario-10-hover-focus-pressed-meets-fitts-s-law"></a>

**Context.** A user is in the hover / focus / pressed while trying to complete a task where Fitts's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Tiny icon-only buttons with no expanded hit area. Missed taps, accidental neighboring actions, and abandonment.

**Likely mechanism.** Aiming is a feedback loop. The user makes an initial ballistic movement toward the target, then corrects with smaller adjustments until the pointer lands inside the target. Larger targets allow the initial movement to succeed without correction; smaller targets demand additional correction cycles, each costing time and adding error risk.

**Diagnostic questions.**

- Which of our targets are small, far, or adjacent to a destructive neighbor?
- Where do users have to reposition their hand or hunt for the primary action?
- Which controls could keep their visual size but gain a larger hit area?

**Recommended response.** Make primary actions large and visually distinct. Size directly reduces correction cycles and errors on the most important path.

**State requirement.** Distinct hover state - Slight elevation and color darkening on hover.

**Measurement.** M-03 - Mis-tap and accidental activation rate per control.

| Reference | Entry |
| --- | --- |
| State | STATE-26 - Hover / Focus / Pressed |
| Law | LAW-02 - Fitts's Law |
| Shared tags | accessibility, desktop, mobile |

## Scenario 11: Hover / Focus / Pressed meets Gestalt Common Fate

<a id="scenario-11-hover-focus-pressed-meets-gestalt-common-fate"></a>

**Context.** A user is in the hover / focus / pressed while trying to complete a task where Gestalt Common Fate applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Independent animations for a single conceptual object. The object feels fragmented.

**Likely mechanism.** Motion is a powerful grouping cue. Elements that share direction and timing are perceived as a single group or system, even when they are visually dissimilar and spatially separated.

**Diagnostic questions.**

- What does this animation group or explain?
- Are related elements moving together?
- Does motion reinforce cause and effect?

**Recommended response.** Animate related elements together. Shared motion creates a perceived group.

**State requirement.** Distinct hover state - Slight elevation and color darkening on hover.

**Measurement.** M-02 - Time to understand a transition.

| Reference | Entry |
| --- | --- |
| State | STATE-26 - Hover / Focus / Pressed |
| Law | LAW-26 - Gestalt Common Fate |
| Shared tags | accessibility, feedback, mobile |

## Scenario 12: Waiting in Queue meets Doherty Threshold

<a id="scenario-12-waiting-in-queue-meets-doherty-threshold"></a>

**Context.** A user is in the waiting in queue while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Real queue position - Displays the current spot in line.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-30 - Waiting in Queue |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | ai, loading, performance |

## Scenario 13: Multi-Step Form meets Goal-Gradient Effect

<a id="scenario-13-multi-step-form-meets-goal-gradient-effect"></a>

**Context.** A user is in the multi-step form while trying to complete a task where Goal-Gradient Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Numbered progress indicator - Shows the current step, total steps, and upcoming stages.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-33 - Multi-Step Form |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | forms, motivation, onboarding |

## Scenario 14: Accessibility State meets Fitts's Law

<a id="scenario-14-accessibility-state-meets-fitts-s-law"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Fitts's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Tiny icon-only buttons with no expanded hit area. Missed taps, accidental neighboring actions, and abandonment.

**Likely mechanism.** Aiming is a feedback loop. The user makes an initial ballistic movement toward the target, then corrects with smaller adjustments until the pointer lands inside the target. Larger targets allow the initial movement to succeed without correction; smaller targets demand additional correction cycles, each costing time and adding error risk.

**Diagnostic questions.**

- Which of our targets are small, far, or adjacent to a destructive neighbor?
- Where do users have to reposition their hand or hunt for the primary action?
- Which controls could keep their visual size but gain a larger hit area?

**Recommended response.** Make primary actions large and visually distinct. Size directly reduces correction cycles and errors on the most important path.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-03 - Mis-tap and accidental activation rate per control.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-02 - Fitts's Law |
| Shared tags | accessibility, desktop, mobile |

## Scenario 15: Accessibility State meets Gestalt Figure/Ground

<a id="scenario-15-accessibility-state-meets-gestalt-figure-ground"></a>

**Context.** A user is in the accessibility state while trying to complete a task where Gestalt Figure/Ground applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Low-contrast text on a busy background. The figure disappears.

**Likely mechanism.** Perception organizes scenes into a figure that occupies attention and a ground that recedes. Contrast, sharpness, size, and position determine which element becomes the figure.

**Diagnostic questions.**

- What is the figure on this screen?
- Does the background recede or compete?
- Is focus visible in every theme?

**Recommended response.** Establish one clear focal point per context. Competing figures create instability.

**State requirement.** High contrast colors - At least a 4.5:1 text-to-background ratio for AA.

**Measurement.** M-02 - Time to locate the primary element.

| Reference | Entry |
| --- | --- |
| State | STATE-34 - Accessibility State |
| Law | LAW-24 - Gestalt Figure/Ground |
| Shared tags | accessibility, content, desktop |

## Scenario 16: Read-Only Mode meets Loss Aversion

<a id="scenario-16-read-only-mode-meets-loss-aversion"></a>

**Context.** A user is in the read-only mode while trying to complete a task where Loss Aversion applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Clear mode indicator - A persistent banner explaining why editing is disabled.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-39 - Read-Only Mode |
| Law | LAW-32 - Loss Aversion |
| Shared tags | payments, safety, trust |

## Scenario 17: Streaming Partial Output meets Doherty Threshold

<a id="scenario-17-streaming-partial-output-meets-doherty-threshold"></a>

**Context.** A user is in the streaming partial output while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Streaming text - Tokens appear as they are generated.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-41 - Streaming Partial Output |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | ai, feedback, loading |

## Scenario 18: Empty State meets Peak-End Rule

<a id="scenario-18-empty-state-meets-peak-end-rule"></a>

**Context.** A user is in the empty state while trying to complete a task where Peak-End Rule applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | content, onboarding |

## Scenario 19: Empty State meets Von Restorff Effect

<a id="scenario-19-empty-state-meets-von-restorff-effect"></a>

**Context.** A user is in the empty state while trying to complete a task where Von Restorff Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Highlighting every card and call to action. The page becomes a highlight reel and nothing is prioritized.

**Likely mechanism.** Attention is drawn to difference. Distinctiveness creates a local contrast that captures attention during encoding and provides a unique retrieval cue later. The isolated item is remembered because it is separable from the background pattern.

**Diagnostic questions.**

- How many elements are competing to be the most important?
- What is the one thing the user should do here?
- Does our emphasis still work in grayscale?

**Recommended response.** Reserve visual distinction for one element per decision. A single high-contrast action is noticed; five are not.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-10 - First-click accuracy on the intended primary action.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-08 - Von Restorff Effect |
| Shared tags | content, navigation |

## Scenario 20: Saving State meets Doherty Threshold

<a id="scenario-20-saving-state-meets-doherty-threshold"></a>

**Context.** A user is in the saving state while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** In-button spinner - Replaces the button label with a saving indicator.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-03 - Saving State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback, performance |

## Scenario 21: Saving State meets Selective Attention

<a id="scenario-21-saving-state-meets-selective-attention"></a>

**Context.** A user is in the saving state while trying to complete a task where Selective Attention applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** In-button spinner - Replaces the button label with a saving indicator.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-03 - Saving State |
| Law | LAW-16 - Selective Attention |
| Shared tags | forms, safety |

## Scenario 22: Error State meets Tesler's Law

<a id="scenario-22-error-state-meets-tesler-s-law"></a>

**Context.** A user is in the error state while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Friendly explanation - Uses plain language instead of HTTP codes.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-05 - Error State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety, trust |

## Scenario 23: Error State meets Selective Attention

<a id="scenario-23-error-state-meets-selective-attention"></a>

**Context.** A user is in the error state while trying to complete a task where Selective Attention applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Friendly explanation - Uses plain language instead of HTTP codes.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-05 - Error State |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, safety |

## Scenario 24: Error State meets Loss Aversion

<a id="scenario-24-error-state-meets-loss-aversion"></a>

**Context.** A user is in the error state while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Friendly explanation - Uses plain language instead of HTTP codes.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-05 - Error State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety, trust |

## Scenario 25: Permission Denied meets Tesler's Law

<a id="scenario-25-permission-denied-meets-tesler-s-law"></a>

**Context.** A user is in the permission denied while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** The exact required role - Explains what permission level is missing.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-06 - Permission Denied |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety, trust |

## Scenario 26: Permission Denied meets Selective Attention

<a id="scenario-26-permission-denied-meets-selective-attention"></a>

**Context.** A user is in the permission denied while trying to complete a task where Selective Attention applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** The exact required role - Explains what permission level is missing.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-06 - Permission Denied |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, safety |

## Scenario 27: Permission Denied meets Loss Aversion

<a id="scenario-27-permission-denied-meets-loss-aversion"></a>

**Context.** A user is in the permission denied while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** The exact required role - Explains what permission level is missing.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-06 - Permission Denied |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety, trust |

## Scenario 28: Success State meets Loss Aversion

<a id="scenario-28-success-state-meets-loss-aversion"></a>

**Context.** A user is in the success state while trying to complete a task where Loss Aversion applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | payments, trust |

## Scenario 29: Validation State meets Postel's Law

<a id="scenario-29-validation-state-meets-postel-s-law"></a>

**Context.** A user is in the validation state while trying to complete a task where Postel's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** High-contrast error border - Clearly outlines the specific field.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-09 - Validation State |
| Law | LAW-05 - Postel's Law |
| Shared tags | forms, validation |

## Scenario 30: Validation State meets Selective Attention

<a id="scenario-30-validation-state-meets-selective-attention"></a>

**Context.** A user is in the validation state while trying to complete a task where Selective Attention applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** High-contrast error border - Clearly outlines the specific field.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-09 - Validation State |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, forms |

## Scenario 31: Warning State meets Tesler's Law

<a id="scenario-31-warning-state-meets-tesler-s-law"></a>

**Context.** A user is in the warning state while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Prominent warning symbol - An amber or red badge highlighting permanent danger.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-10 - Warning State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety, trust |

## Scenario 32: Warning State meets Loss Aversion

<a id="scenario-32-warning-state-meets-loss-aversion"></a>

**Context.** A user is in the warning state while trying to complete a task where Loss Aversion applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Prominent warning symbol - An amber or red badge highlighting permanent danger.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-10 - Warning State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety, trust |

## Scenario 33: Reconnecting State meets Doherty Threshold

<a id="scenario-33-reconnecting-state-meets-doherty-threshold"></a>

**Context.** A user is in the reconnecting state while trying to complete a task where Doherty Threshold applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Gentle status banner - A top notification showing an active reconnect attempt.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-12 - Reconnecting State |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback, performance |

## Scenario 34: Session Expired meets Zeigarnik Effect

<a id="scenario-34-session-expired-meets-zeigarnik-effect"></a>

**Context.** A user is in the session expired while trying to complete a task where Zeigarnik Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Plain security reason - Explains that the session timed out to protect the account.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-13 - Session Expired |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | forms, recovery |

## Scenario 35: Unsaved Changes meets Zeigarnik Effect

<a id="scenario-35-unsaved-changes-meets-zeigarnik-effect"></a>

**Context.** A user is in the unsaved changes while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Explicit loss warning - States that edits will be discarded if closed.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-14 - Unsaved Changes |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | forms, recovery |

## Scenario 36: Disabled State meets Postel's Law

<a id="scenario-36-disabled-state-meets-postel-s-law"></a>

**Context.** A user is in the disabled state while trying to complete a task where Postel's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Reduced visual weight - Faded color and a not-allowed cursor.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-16 - Disabled State |
| Law | LAW-05 - Postel's Law |
| Shared tags | forms, validation |

## Scenario 37: Disabled State meets Selective Attention

<a id="scenario-37-disabled-state-meets-selective-attention"></a>

**Context.** A user is in the disabled state while trying to complete a task where Selective Attention applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Reduced visual weight - Faded color and a not-allowed cursor.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-16 - Disabled State |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, forms |

## Scenario 38: Confirmation State meets Tesler's Law

<a id="scenario-38-confirmation-state-meets-tesler-s-law"></a>

**Context.** A user is in the confirmation state while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Named subject - Explicitly names the item or person affected.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-17 - Confirmation State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety, trust |

## Scenario 39: Confirmation State meets Loss Aversion

<a id="scenario-39-confirmation-state-meets-loss-aversion"></a>

**Context.** A user is in the confirmation state while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Named subject - Explicitly names the item or person affected.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-17 - Confirmation State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety, trust |

## Scenario 40: Timeout State meets Selective Attention

<a id="scenario-40-timeout-state-meets-selective-attention"></a>

**Context.** A user is in the timeout state while trying to complete a task where Selective Attention applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Explicit timeout notice - Explains that the server exceeded the response deadline.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-18 - Timeout State |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, safety |

## Scenario 41: Timeout State meets Loss Aversion

<a id="scenario-41-timeout-state-meets-loss-aversion"></a>

**Context.** A user is in the timeout state while trying to complete a task where Loss Aversion applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Explicit timeout notice - Explains that the server exceeded the response deadline.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-18 - Timeout State |
| Law | LAW-32 - Loss Aversion |
| Shared tags | payments, safety |

## Scenario 42: Maintenance State meets Hyrum's Law

<a id="scenario-42-maintenance-state-meets-hyrum-s-law"></a>

**Context.** A user is in the maintenance state while trying to complete a task where Hyrum's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Friendly, calm explanation - Explains that downtime is scheduled improvement, not a crash.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-23 - Maintenance State |
| Law | LAW-35 - Hyrum's Law |
| Shared tags | performance, process |

## Scenario 43: First-Time User meets Peak-End Rule

<a id="scenario-43-first-time-user-meets-peak-end-rule"></a>

**Context.** A user is in the first-time user while trying to complete a task where Peak-End Rule applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | content, onboarding |

## Scenario 44: First-Time User meets Goal-Gradient Effect

<a id="scenario-44-first-time-user-meets-goal-gradient-effect"></a>

**Context.** A user is in the first-time user while trying to complete a task where Goal-Gradient Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | motivation, onboarding |

## Scenario 45: First-Time User meets Paradox of the Active User

<a id="scenario-45-first-time-user-meets-paradox-of-the-active-user"></a>

**Context.** A user is in the first-time user while trying to complete a task where Paradox of the Active User applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Long upfront tutorials before the first task. Users skip or forget them.

**Likely mechanism.** The user's goal is the task, not the tool. Reading documentation is a detour, so users explore just enough to make progress and then stop learning once the immediate goal is met.

**Diagnostic questions.**

- What do users do when we give them no instructions?
- Which workarounds have we ignored because the official path exists?
- Where do users stall on the first task?

**Recommended response.** Make the first useful action obvious without instructions. Users will not read a manual to find it.

**State requirement.** Warm personalized greeting - Welcomes the user by name with an encouraging tone.

**Measurement.** M-01 - First-task completion without assistance.

| Reference | Entry |
| --- | --- |
| State | STATE-24 - First-Time User |
| Law | LAW-15 - Paradox of the Active User |
| Shared tags | content, onboarding |

## Scenario 46: Instant Update & Undo (Optimistic UI) meets Doherty Threshold

<a id="scenario-46-instant-update-undo-optimistic-ui-meets-doherty-threshold"></a>

**Context.** A user is in the instant update & undo (optimistic ui) while trying to complete a task where Doherty Threshold applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Instant state toggle - The checkbox marks instantly without waiting for the network.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-27 - Instant Update & Undo (Optimistic UI) |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | feedback, performance |

## Scenario 47: Too Many Requests meets Selective Attention

<a id="scenario-47-too-many-requests-meets-selective-attention"></a>

**Context.** A user is in the too many requests while trying to complete a task where Selective Attention applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Transparent reason - Explains that rate limiting is a security measure.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-29 - Too Many Requests |
| Law | LAW-16 - Selective Attention |
| Shared tags | error, safety |

## Scenario 48: Old Data State meets Postel's Law

<a id="scenario-48-old-data-state-meets-postel-s-law"></a>

**Context.** A user is in the old data state while trying to complete a task where Postel's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Plain cache timestamp - States exactly when data was last retrieved.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-31 - Old Data State |
| Law | LAW-05 - Postel's Law |
| Shared tags | data, trust |

## Scenario 49: Update Required meets Chesterton's Fence

<a id="scenario-49-update-required-meets-chesterton-s-fence"></a>

**Context.** A user is in the update required while trying to complete a task where Chesterton's Fence applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Deleting validation because it blocks a demo. The validation may be protective.

**Likely mechanism.** Existing practices often encode hard-won knowledge that is not written down. A rule, workaround, or constraint that looks arbitrary may exist because of a failure that is no longer visible in the current code or process.

**Diagnostic questions.**

- Why does this fence exist?
- Who knows the history?
- Does the original condition still apply?

**Recommended response.** Investigate before removing. Understand the original problem.

**State requirement.** Transparent upgrade reason - Explains why the update is required.

**Measurement.** M-18 - Incidents after removing legacy controls.

| Reference | Entry |
| --- | --- |
| State | STATE-35 - Update Required |
| Law | LAW-36 - Chesterton's Fence |
| Shared tags | process, safety |

## Scenario 50: Deferred Deep Link meets Zeigarnik Effect

<a id="scenario-50-deferred-deep-link-meets-zeigarnik-effect"></a>

**Context.** A user is in the deferred deep link while trying to complete a task where Zeigarnik Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Intent capture - Stores the destination before authentication.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-36 - Deferred Deep Link |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | onboarding, recovery |

## Scenario 51: Quota / Credit Exhausted meets Tesler's Law

<a id="scenario-51-quota-credit-exhausted-meets-tesler-s-law"></a>

**Context.** A user is in the quota / credit exhausted while trying to complete a task where Tesler's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Exact usage and limit - Shows what was consumed and what remains.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-38 - Quota / Credit Exhausted |
| Law | LAW-09 - Tesler's Law |
| Shared tags | ai, trust |

## Scenario 52: Read-Only Mode meets Postel's Law

<a id="scenario-52-read-only-mode-meets-postel-s-law"></a>

**Context.** A user is in the read-only mode while trying to complete a task where Postel's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Clear mode indicator - A persistent banner explaining why editing is disabled.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-39 - Read-Only Mode |
| Law | LAW-05 - Postel's Law |
| Shared tags | data, trust |

## Scenario 53: Deprecation & Sunset Notice meets Hyrum's Law

<a id="scenario-53-deprecation-sunset-notice-meets-hyrum-s-law"></a>

**Context.** A user is in the deprecation & sunset notice while trying to complete a task where Hyrum's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Breaking changes without a deprecation window. Customers break without warning.

**Likely mechanism.** Users do not consume only the documented interface. They consume the timing, formatting, ordering, error messages, and incidental behaviors that happen to be observable. Once observed, those behaviors become load-bearing.

**Diagnostic questions.**

- What observable behavior are users depending on that we never promised?
- How would customers react if this changed tomorrow?
- Do we have a deprecation policy?

**Recommended response.** Treat observable behavior as contract. If users can see it, someone depends on it.

**State requirement.** Clear timeline - States when the change takes effect.

**Measurement.** M-18 - Incidents caused by undocumented behavior changes.

| Reference | Entry |
| --- | --- |
| State | STATE-40 - Deprecation & Sunset Notice |
| Law | LAW-35 - Hyrum's Law |
| Shared tags | ai, process |

## Scenario 54: Idle Timeout Warning meets Zeigarnik Effect

<a id="scenario-54-idle-timeout-warning-meets-zeigarnik-effect"></a>

**Context.** A user is in the idle timeout warning while trying to complete a task where Zeigarnik Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Time-remaining warning - States how long until the session ends.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-43 - Idle Timeout Warning |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | forms, recovery |

## Scenario 55: Idle Timeout Warning meets Selective Attention

<a id="scenario-55-idle-timeout-warning-meets-selective-attention"></a>

**Context.** A user is in the idle timeout warning while trying to complete a task where Selective Attention applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Error summaries at the top of long forms. Users fix one field and never see the rest.

**Likely mechanism.** Attention is a limited resource allocated by goals and expectations. When a user is focused on completing a task, unrelated banners, notices, and even obvious changes can go unnoticed.

**Diagnostic questions.**

- Where is the user looking at this moment?
- Which critical message is outside that focus?
- What competes for attention on this screen?

**Recommended response.** Place critical information at the point of action. Errors should appear beside the field, not in a distant banner.

**State requirement.** Time-remaining warning - States how long until the session ends.

**Measurement.** M-03 - Errors caused by missed warnings.

| Reference | Entry |
| --- | --- |
| State | STATE-43 - Idle Timeout Warning |
| Law | LAW-16 - Selective Attention |
| Shared tags | forms, safety |

## Scenario 56: Background Refresh (Pull-to-Refresh) meets Doherty Threshold

<a id="scenario-56-background-refresh-pull-to-refresh-meets-doherty-threshold"></a>

**Context.** A user is in the background refresh (pull-to-refresh) while trying to complete a task where Doherty Threshold applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Blank screens during navigation. Users cannot tell whether the tap registered.

**Likely mechanism.** Below the threshold, the interaction feels instantaneous: the user's intention, the action, and the result remain connected in working memory. Above it, the user begins to consciously wait, attention drifts, and the task decomposes into separate episodes.

**Diagnostic questions.**

- What is the p95 latency of our most critical action?
- Does the user get feedback within 100 ms?
- Which waits are unbounded and could become background tasks?

**Recommended response.** Acknowledge every action within 100 ms. Immediate feedback keeps intention and result connected.

**State requirement.** Pull gesture indicator - Shows the refresh threshold and progress.

**Measurement.** M-14 - p95 response time per critical action.

| Reference | Entry |
| --- | --- |
| State | STATE-45 - Background Refresh (Pull-to-Refresh) |
| Law | LAW-10 - Doherty Threshold |
| Shared tags | loading, performance |

## Scenario 57: Empty State meets Jakob's Law

<a id="scenario-57-empty-state-meets-jakob-s-law"></a>

**Context.** A user is in the empty state while trying to complete a task where Jakob's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Inventing navigation to look distinctive. Users hunt for familiar landmarks and leave when they cannot find them.

**Likely mechanism.** Users arrive with mental models assembled from every interface they have used. A mental model is an internal simulation of how a system behaves: what a cart icon holds, what a back button does, where settings live, and what happens after a payment is submitted. When a new product matches those simulations, users predict correctly without conscious effort.

**Diagnostic questions.**

- Which conventions are our users already importing from other products, and where are we forcing them to unlearn those habits?
- For each deliberate deviation, what measurable user benefit justifies the learning cost?
- Which of our screens would be instantly usable if we simply copied the category-standard structure?

**Recommended response.** Use platform conventions for routine, frequent, and high-stakes tasks. Conventions carry the accumulated learning of millions of users; deviating imposes a learning tax exactly where errors are most costly.

**State requirement.** Clear message - States what is missing in plain language, without blame.

**Measurement.** M-10 - First-click success on the novel pattern; below 70% indicates a model mismatch.

| Reference | Entry |
| --- | --- |
| State | STATE-01 - Empty State |
| Law | LAW-01 - Jakob's Law |
| Shared tags | navigation |

## Scenario 58: Loading State meets Goal-Gradient Effect

<a id="scenario-58-loading-state-meets-goal-gradient-effect"></a>

**Context.** A user is in the loading state while trying to complete a task where Goal-Gradient Effect applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Skeleton placeholders - Mirror the shape of incoming cards and text.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-02 - Loading State |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback |

## Scenario 59: Loading State meets Flow

<a id="scenario-59-loading-state-meets-flow"></a>

**Context.** A user is in the loading state while trying to complete a task where Flow applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Skeleton placeholders - Mirror the shape of incoming cards and text.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-02 - Loading State |
| Law | LAW-18 - Flow |
| Shared tags | performance |

## Scenario 60: Loading State meets Gestalt Common Fate

<a id="scenario-60-loading-state-meets-gestalt-common-fate"></a>

**Context.** A user is in the loading state while trying to complete a task where Gestalt Common Fate applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Independent animations for a single conceptual object. The object feels fragmented.

**Likely mechanism.** Motion is a powerful grouping cue. Elements that share direction and timing are perceived as a single group or system, even when they are visually dissimilar and spatially separated.

**Diagnostic questions.**

- What does this animation group or explain?
- Are related elements moving together?
- Does motion reinforce cause and effect?

**Recommended response.** Animate related elements together. Shared motion creates a perceived group.

**State requirement.** Skeleton placeholders - Mirror the shape of incoming cards and text.

**Measurement.** M-02 - Time to understand a transition.

| Reference | Entry |
| --- | --- |
| State | STATE-02 - Loading State |
| Law | LAW-26 - Gestalt Common Fate |
| Shared tags | feedback |

## Scenario 61: Saving State meets Tesler's Law

<a id="scenario-61-saving-state-meets-tesler-s-law"></a>

**Context.** A user is in the saving state while trying to complete a task where Tesler's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** In-button spinner - Replaces the button label with a saving indicator.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-03 - Saving State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 62: Progress State meets Goal-Gradient Effect

<a id="scenario-62-progress-state-meets-goal-gradient-effect"></a>

**Context.** A user is in the progress state while trying to complete a task where Goal-Gradient Effect applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Showing a progress bar that jumps from 20% to 80% unpredictably. Users cannot calibrate effort and lose trust.

**Likely mechanism.** Progress is a motivational signal. Early in a journey, the remaining distance dominates and effort feels expensive; near the end, the same increment of progress feels larger and the finish becomes salient.

**Diagnostic questions.**

- Where does the user feel closest to the goal, and is that moment visible?
- Can we make the first step complete faster?
- Does any error reset progress?

**Recommended response.** Show progress and remaining effort at every step. Invisible progress feels like an endless task.

**State requirement.** Exact progress bar - Displays a real percentage and transferred bytes.

**Measurement.** M-01 - Step completion and overall completion rate.

| Reference | Entry |
| --- | --- |
| State | STATE-04 - Progress State |
| Law | LAW-11 - Goal-Gradient Effect |
| Shared tags | feedback |

## Scenario 63: Progress State meets Flow

<a id="scenario-63-progress-state-meets-flow"></a>

**Context.** A user is in the progress state while trying to complete a task where Flow applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Modal prompts during focused work. They break the state and are often dismissed without reading.

**Likely mechanism.** Flow is a state of deep absorption in which action and awareness merge. It requires a clear goal, immediate feedback, a balance between challenge and skill, a sense of control, and low distraction.

**Diagnostic questions.**

- What breaks focus in this workflow?
- Does every action produce immediate feedback?
- Can an expert work without unnecessary decisions?

**Recommended response.** Set a clear goal for the session. Ambiguity about what to do next breaks absorption.

**State requirement.** Exact progress bar - Displays a real percentage and transferred bytes.

**Measurement.** M-02 - Session duration and uninterrupted work blocks.

| Reference | Entry |
| --- | --- |
| State | STATE-04 - Progress State |
| Law | LAW-18 - Flow |
| Shared tags | performance |

## Scenario 64: Error State meets Postel's Law

<a id="scenario-64-error-state-meets-postel-s-law"></a>

**Context.** A user is in the error state while trying to complete a task where Postel's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Friendly explanation - Uses plain language instead of HTTP codes.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-05 - Error State |
| Law | LAW-05 - Postel's Law |
| Shared tags | trust |

## Scenario 65: Permission Denied meets Postel's Law

<a id="scenario-65-permission-denied-meets-postel-s-law"></a>

**Context.** A user is in the permission denied while trying to complete a task where Postel's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** The exact required role - Explains what permission level is missing.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-06 - Permission Denied |
| Law | LAW-05 - Postel's Law |
| Shared tags | trust |

## Scenario 66: Success State meets Tesler's Law

<a id="scenario-66-success-state-meets-tesler-s-law"></a>

**Context.** A user is in the success state while trying to complete a task where Tesler's Law applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-09 - Tesler's Law |
| Shared tags | trust |

## Scenario 67: Success State meets Anchoring and Adjustment

<a id="scenario-67-success-state-meets-anchoring-and-adjustment"></a>

**Context.** A user is in the success state while trying to complete a task where Anchoring and Adjustment applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Fake crossed-out prices. Deceptive anchoring damages trust and may violate consumer law.

**Likely mechanism.** An anchor provides a starting point for estimation. Even when the anchor is arbitrary or irrelevant, it shifts subsequent judgments because adjustment from it is typically insufficient.

**Diagnostic questions.**

- What is the first number the user sees?
- Is our reference price real and relevant?
- Does the anchor clarify or distort?

**Recommended response.** Choose the first number deliberately. The first figure frames every subsequent comparison.

**State requirement.** Positive visual badge - A clear confirmation that the action succeeded.

**Measurement.** M-04 - Conversion with different anchor orders.

| Reference | Entry |
| --- | --- |
| State | STATE-07 - Success State |
| Law | LAW-31 - Anchoring and Adjustment |
| Shared tags | content, payments, trust |

## Scenario 68: No Results State meets Jakob's Law

<a id="scenario-68-no-results-state-meets-jakob-s-law"></a>

**Context.** A user is in the no results state while trying to complete a task where Jakob's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Inventing navigation to look distinctive. Users hunt for familiar landmarks and leave when they cannot find them.

**Likely mechanism.** Users arrive with mental models assembled from every interface they have used. A mental model is an internal simulation of how a system behaves: what a cart icon holds, what a back button does, where settings live, and what happens after a payment is submitted. When a new product matches those simulations, users predict correctly without conscious effort.

**Diagnostic questions.**

- Which conventions are our users already importing from other products, and where are we forcing them to unlearn those habits?
- For each deliberate deviation, what measurable user benefit justifies the learning cost?
- Which of our screens would be instantly usable if we simply copied the category-standard structure?

**Recommended response.** Use platform conventions for routine, frequent, and high-stakes tasks. Conventions carry the accumulated learning of millions of users; deviating imposes a learning tax exactly where errors are most costly.

**State requirement.** The exact search query - Displays the words and filters applied.

**Measurement.** M-10 - First-click success on the novel pattern; below 70% indicates a model mismatch.

| Reference | Entry |
| --- | --- |
| State | STATE-08 - No Results State |
| Law | LAW-01 - Jakob's Law |
| Shared tags | navigation |

## Scenario 69: No Results State meets Von Restorff Effect

<a id="scenario-69-no-results-state-meets-von-restorff-effect"></a>

**Context.** A user is in the no results state while trying to complete a task where Von Restorff Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Highlighting every card and call to action. The page becomes a highlight reel and nothing is prioritized.

**Likely mechanism.** Attention is drawn to difference. Distinctiveness creates a local contrast that captures attention during encoding and provides a unique retrieval cue later. The isolated item is remembered because it is separable from the background pattern.

**Diagnostic questions.**

- How many elements are competing to be the most important?
- What is the one thing the user should do here?
- Does our emphasis still work in grayscale?

**Recommended response.** Reserve visual distinction for one element per decision. A single high-contrast action is noticed; five are not.

**State requirement.** The exact search query - Displays the words and filters applied.

**Measurement.** M-10 - First-click accuracy on the intended primary action.

| Reference | Entry |
| --- | --- |
| State | STATE-08 - No Results State |
| Law | LAW-08 - Von Restorff Effect |
| Shared tags | navigation |

## Scenario 70: No Results State meets Paradox of the Active User

<a id="scenario-70-no-results-state-meets-paradox-of-the-active-user"></a>

**Context.** A user is in the no results state while trying to complete a task where Paradox of the Active User applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Long upfront tutorials before the first task. Users skip or forget them.

**Likely mechanism.** The user's goal is the task, not the tool. Reading documentation is a detour, so users explore just enough to make progress and then stop learning once the immediate goal is met.

**Diagnostic questions.**

- What do users do when we give them no instructions?
- Which workarounds have we ignored because the official path exists?
- Where do users stall on the first task?

**Recommended response.** Make the first useful action obvious without instructions. Users will not read a manual to find it.

**State requirement.** The exact search query - Displays the words and filters applied.

**Measurement.** M-01 - First-task completion without assistance.

| Reference | Entry |
| --- | --- |
| State | STATE-08 - No Results State |
| Law | LAW-15 - Paradox of the Active User |
| Shared tags | navigation |

## Scenario 71: Warning State meets Peak-End Rule

<a id="scenario-71-warning-state-meets-peak-end-rule"></a>

**Context.** A user is in the warning state while trying to complete a task where Peak-End Rule applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Ending checkout on a blank dashboard. The user cannot tell whether the order succeeded and remembers uncertainty.

**Likely mechanism.** Memory is not a recording. It is a reconstruction that samples emotionally salient moments. The peak carries the signal of how good or bad the experience was; the end carries the final interpretation and often the last available evidence.

**Diagnostic questions.**

- What is the emotional peak of this journey, and is it the moment we intended?
- What is the last thing the user sees, and what will they remember?
- Where is the worst moment, and can we remove it?

**Recommended response.** Design a deliberate positive peak around the moment of value. The peak should be the point where the user achieves something meaningful, not a decorative animation.

**State requirement.** Prominent warning symbol - An amber or red badge highlighting permanent danger.

**Measurement.** M-08 - NPS or satisfaction collected after the full experience, not mid-task.

| Reference | Entry |
| --- | --- |
| State | STATE-10 - Warning State |
| Law | LAW-06 - Peak-End Rule |
| Shared tags | trust |

## Scenario 72: Offline State meets Zeigarnik Effect

<a id="scenario-72-offline-state-meets-zeigarnik-effect"></a>

**Context.** A user is in the offline state while trying to complete a task where Zeigarnik Effect applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** Clearing form data on session expiry. The user loses work and the tension becomes resentment.

**Likely mechanism.** An unfinished task creates cognitive tension that keeps it accessible in memory. Completion releases the tension, and the episode is filed away. This is why an interrupted sentence or an unfinished draft intrudes on attention hours later.

**Diagnostic questions.**

- Where do users abandon, and do we preserve their state?
- What does the user see when they return?
- Does our resume cue name the exact next step?

**Recommended response.** Preserve state when users leave a multi-step task. Resuming from zero destroys the tension and the work.

**State requirement.** Persistent offline banner - A subtle top bar indicating offline mode.

**Measurement.** M-06 - Return rate to unfinished tasks.

| Reference | Entry |
| --- | --- |
| State | STATE-11 - Offline State |
| Law | LAW-12 - Zeigarnik Effect |
| Shared tags | recovery |

## Scenario 73: Session Expired meets Postel's Law

<a id="scenario-73-session-expired-meets-postel-s-law"></a>

**Context.** A user is in the session expired while trying to complete a task where Postel's Law applies. The screen is present and legible; the question is whether the interaction model supports the task the user is actually trying to complete.

**Observed symptom.** Rejecting phone numbers because of punctuation. Users cannot see the invalid character and conclude the form is broken.

**Likely mechanism.** Real-world input is messy: users type spaces in card numbers, mix date formats, paste text with invisible characters, and send data that is technically wrong but humanly obvious. A system that accepts reasonable variation removes friction without changing intent.

**Diagnostic questions.**

- Which inputs do we reject for formatting rather than meaning?
- Where do we normalize silently and surprise the user?
- Is our error output predictable enough for every client?

**Recommended response.** Normalize input where the intent is unambiguous. Spaces in card numbers and parentheses in phone numbers should never cause rejection.

**State requirement.** Plain security reason - Explains that the session timed out to protect the account.

**Measurement.** M-03 - Input rejection rate by field and error code.

| Reference | Entry |
| --- | --- |
| State | STATE-13 - Session Expired |
| Law | LAW-05 - Postel's Law |
| Shared tags | forms |

## Scenario 74: Session Expired meets Tesler's Law

<a id="scenario-74-session-expired-meets-tesler-s-law"></a>

**Context.** A user is in the session expired while trying to complete a task where Tesler's Law applies. A state can be visible without being supportive. This scenario tests whether the design underneath the state helps or hinders the user.

**Observed symptom.** Hiding fee calculations behind a single total. Users cannot verify what they are paying and trust erodes.

**Likely mechanism.** Complexity cannot be destroyed, only moved. A simple interface often hides complex logic in software, infrastructure, or someone else's workflow. The design question is not whether complexity exists but who pays for it and whether that allocation is appropriate.

**Diagnostic questions.**

- Where is this complexity currently living, and who is paying for it?
- Which parts are deterministic enough to automate safely?
- Which decisions must remain visible for the user to be safe?

**Recommended response.** Automate deterministic, repetitive work. Machines are better at consistency than users are.

**State requirement.** Plain security reason - Explains that the session timed out to protect the account.

**Measurement.** M-03 - Errors caused by misunderstood automation.

| Reference | Entry |
| --- | --- |
| State | STATE-13 - Session Expired |
| Law | LAW-09 - Tesler's Law |
| Shared tags | safety |

## Scenario 75: Session Expired meets Loss Aversion

<a id="scenario-75-session-expired-meets-loss-aversion"></a>

**Context.** A user is in the session expired while trying to complete a task where Loss Aversion applies. The state is doing its job at the surface level, but the underlying design may be working against the user.

**Observed symptom.** 'You will lose everything' warnings for a downgraded plan. Coercive and often misleading.

**Likely mechanism.** Value is evaluated relative to a reference point, not in absolute terms. A loss from the current state looms larger than an equivalent gain, which produces status quo bias, endowment effects, and risk-seeking behavior when facing a sure loss.

**Diagnostic questions.**

- Are we framing a real loss or manufacturing one?
- Can users export their data before losing access?
- Is cancellation as easy as signup?

**Recommended response.** Frame changes in terms of real gains, not only losses. Gain framing avoids unnecessary pressure.

**State requirement.** Plain security reason - Explains that the session timed out to protect the account.

**Measurement.** M-07 - Churn and downgrade rates.

| Reference | Entry |
| --- | --- |
| State | STATE-13 - Session Expired |
| Law | LAW-32 - Loss Aversion |
| Shared tags | safety |
